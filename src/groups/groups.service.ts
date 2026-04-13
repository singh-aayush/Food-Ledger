import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Group } from './schemas/group.schema';
import { Debt } from './schemas/debt.schema';
import { CreateGroupDto } from './dto/create-group.dto';
import { User } from '../users/schemas/user.schema';
import { Expense } from '../expenses/schemas/expense.schema';
import { CloudinaryService } from '../common/cloudinary/cloudinary.service';

@Injectable()
export class GroupsService {
  constructor(
    @InjectModel(Group.name) private groupModel: Model<Group>,
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(Expense.name) private expenseModel: Model<Expense>,
    @InjectModel(Debt.name) private debtModel: Model<Debt>,
    private cloudinaryService: CloudinaryService,
  ) {}


  private generateInviteCode(): { code: string; expiresAt: Date } {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 5);
    return { code, expiresAt };
  }

  async create(userId: string, createGroupDto: CreateGroupDto): Promise<Group> {
    const { code, expiresAt } = this.generateInviteCode();
    const group = new this.groupModel({
      ...createGroupDto,
      adminId: new Types.ObjectId(userId),
      inviteCode: code,
      inviteCodeExpiresAt: expiresAt,
      members: [{ userId: new Types.ObjectId(userId), role: 'admin' }],
    });

    const savedGroup = await group.save();

    // Add group to user's group list
    await this.userModel.findByIdAndUpdate(userId, {
      $push: { groups: savedGroup._id },
    });

    return savedGroup;
  }

  async join(userId: string, inviteCode: string): Promise<Group> {
    const group = await this.groupModel.findOne({ inviteCode, isActive: true }).exec();
    if (!group) throw new NotFoundException('Invalid invite code or group inactive');

    // Check expiry
    if (group.inviteCodeExpiresAt && new Date() > group.inviteCodeExpiresAt) {
      throw new BadRequestException('Invite code has expired');
    }

    const isMember = group.members.some(m => m.userId.toString() === userId);
    if (isMember) throw new BadRequestException('Already a member of this group');

    await this.groupModel.findByIdAndUpdate(group._id, {
      $push: { members: { userId: new Types.ObjectId(userId), role: 'member' } },
    });

    await this.userModel.findByIdAndUpdate(userId, {
      $push: { groups: group._id },
    });

    return group;
  }

  async refreshInviteCode(groupId: string, userId: string): Promise<Group | null> {
    const group = await this.groupModel.findOne({ _id: groupId, 'members.userId': userId, 'members.role': 'admin' }).exec();
    if (!group) throw new NotFoundException('Group not found or you are not an admin');

    const { code, expiresAt } = this.generateInviteCode();
    
    return this.groupModel.findByIdAndUpdate(
      groupId,
      { inviteCode: code, inviteCodeExpiresAt: expiresAt },
      { returnDocument: 'after' }
    ).exec();
  }

  async findAll(userId: string): Promise<Group[]> {
    return this.groupModel.find({ 'members.userId': new Types.ObjectId(userId) }).lean().exec() as any;
  }

  async findOne(id: string, userId: string): Promise<any> {
    const group = await this.groupModel.findOne({ _id: id, 'members.userId': userId }).populate('members.userId', 'name email avatar').lean().exec();
    if (!group) throw new NotFoundException('Group not found');

    // 1. Aggregate individual contributions (what they paid) in this group
    const contributions = await this.expenseModel.aggregate([
      { $match: { groupId: new Types.ObjectId(id) } },
      { $group: {
          _id: '$userId',
          totalPaid: { $sum: '$amount' }
      }}
    ]);

    // 2. Aggregate active (unpaid) debts in this group
    const activeDebts = await this.debtModel.aggregate([
      { $match: { groupId: new Types.ObjectId(id), isSettled: false } },
      { $lookup: {
          from: 'users',
          localField: 'payerId',
          foreignField: '_id',
          as: 'payer'
      }},
      { $unwind: '$payer' }
    ]);

    // 3. Map everything to members
    const membersWithData = group.members.map(member => {
      const contrib = contributions.find(c => c._id.toString() === member.userId._id.toString());
      
      // Find all active debts where this member is the debtor
      const userDebts = activeDebts.filter(d => d.debtorId.toString() === member.userId._id.toString());
      const totalDebt = userDebts.reduce((sum, d) => sum + d.amount, 0);

      return {
        ...member,
        totalContribution: contrib ? contrib.totalPaid : 0,
        currentDebt: totalDebt,
        activeDebts: userDebts.map(d => ({
          debtId: d._id,
          amount: d.amount,
          note: d.note,
          payerName: d.payer.name,
          date: d.createdAt
        }))
      };
    });

    // 4. Sort: Members with debt come to the top
    membersWithData.sort((a, b) => {
      if (b.currentDebt > 0 && a.currentDebt === 0) return 1;
      if (a.currentDebt > 0 && b.currentDebt === 0) return -1;
      return 0;
    });

    return {
      ...group,
      members: membersWithData
    };
  }

  async addDebt(groupId: string, payerId: string, createDebtDto: any): Promise<Debt> {
    if (payerId === createDebtDto.debtorId) {
      throw new BadRequestException('You cannot record a debt against yourself');
    }

    const group = await this.groupModel.findById(groupId).exec();
    if (!group) throw new NotFoundException('Group not found');

    const debt = new this.debtModel({
      ...createDebtDto,
      groupId: new Types.ObjectId(groupId),
      payerId: new Types.ObjectId(payerId),
      debtorId: new Types.ObjectId(createDebtDto.debtorId),
    });

    return debt.save();
  }

  async getMemberDebtHistory(groupId: string, targetUserId: string): Promise<any[]> {
    return this.debtModel.find({ 
      groupId: new Types.ObjectId(groupId), 
      debtorId: new Types.ObjectId(targetUserId) 
    })
    .populate('payerId', 'name avatar')
    .sort({ createdAt: -1 })
    .lean()
    .exec();
  }

  async settleDebt(groupId: string, adminOrPayerId: string, debtId: string): Promise<Debt | null> {
    const debt = await this.debtModel.findById(debtId).exec();
    if (!debt) throw new NotFoundException('Debt record not found');

    // Check if group exists and requester is admin OR the payer
    const group = await this.groupModel.findOne({ 
      _id: groupId, 
      'members.userId': adminOrPayerId 
    }).exec();
    
    if (!group) throw new NotFoundException('Group not found');
    
    const isAdmin = group.members.some(m => m.userId.toString() === adminOrPayerId && m.role === 'admin');
    const isPayer = debt.payerId.toString() === adminOrPayerId;

    if (!isAdmin && !isPayer) {
      throw new BadRequestException('Only admins or the payer can settle this debt');
    }

    return this.debtModel.findByIdAndUpdate(
      debtId, 
      { isSettled: true, settledAt: new Date() }, 
      { returnDocument: 'after' }
    ).exec();
  }

  async updateGroup(id: string, userId: string, updateGroupDto: any, file?: Express.Multer.File): Promise<Group | null> {
    const group = await this.groupModel.findOne({ _id: id, 'members.userId': userId, 'members.role': 'admin' }).exec();
    if (!group) throw new NotFoundException('Group not found or you are not an admin');

    const updateData = { ...updateGroupDto };

    // Handle image upload if a file is provided
    if (file) {
      // 1. Delete old avatar if it exists on Cloudinary
      if (group.avatar) {
        const publicId = this.cloudinaryService.getPublicId(group.avatar);
        if (publicId) {
          await this.cloudinaryService.deleteImage(publicId);
        }
      }

      // 2. Upload new avatar
      const result = (await this.cloudinaryService.uploadImage(file)) as any;
      updateData.avatar = result.secure_url;
    }

    return this.groupModel.findByIdAndUpdate(id, updateData, { returnDocument: 'after' }).exec();
  }

  async removeMember(groupId: string, adminId: string, targetUserId: string): Promise<Group | null> {
    const group = await this.groupModel.findOne({ _id: groupId, 'members.userId': adminId, 'members.role': 'admin' }).exec();
    if (!group) throw new NotFoundException('Group not found or you are not an admin');

    // Creator protection
    if (group.adminId.toString() === targetUserId) {
      throw new BadRequestException('Group creator cannot be removed');
    }

    // Check if target is a member
    const isMember = group.members.some(m => m.userId.toString() === targetUserId);
    if (!isMember) throw new NotFoundException('Target user is not a member of this group');

    // 1. Data Cleanup: Find all user expenses in this group
    const userExpenses = await this.expenseModel.find({ groupId: new Types.ObjectId(groupId), userId: new Types.ObjectId(targetUserId) }).exec();
    const totalToSubtract = userExpenses.reduce((sum, exp) => sum + exp.amount, 0);

    // 2. Delete all those expenses
    await this.expenseModel.deleteMany({ groupId: new Types.ObjectId(groupId), userId: new Types.ObjectId(targetUserId) }).exec();

    // 3. Update Group Total
    await this.groupModel.findByIdAndUpdate(groupId, {
      $inc: { totalSpent: -totalToSubtract },
      $pull: { members: { userId: new Types.ObjectId(targetUserId) } }
    });

    // 4. Update User Profile and group list
    await this.userModel.findByIdAndUpdate(targetUserId, {
      $inc: { totalSpent: -totalToSubtract },
      $pull: { groups: new Types.ObjectId(groupId) }
    });

    return this.groupModel.findById(groupId).exec();
  }

  async updateMemberRole(groupId: string, adminId: string, targetUserId: string, role: string): Promise<Group | null> {
    const group = await this.groupModel.findOne({ _id: groupId, 'members.userId': adminId, 'members.role': 'admin' }).exec();
    if (!group) throw new NotFoundException('Group not found or you are not an admin');

    // Creator protection
    if (group.adminId.toString() === targetUserId) {
      throw new BadRequestException('Group creator role cannot be changed');
    }

    return this.groupModel.findOneAndUpdate(
      { _id: groupId, 'members.userId': targetUserId },
      { $set: { 'members.$.role': role } },
      { returnDocument: 'after' }
    ).exec();
  }
}
