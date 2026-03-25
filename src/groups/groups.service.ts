import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Group } from './schemas/group.schema';
import { CreateGroupDto } from './dto/create-group.dto';
import { User } from '../users/schemas/user.schema';

@Injectable()
export class GroupsService {
  constructor(
    @InjectModel(Group.name) private groupModel: Model<Group>,
    @InjectModel(User.name) private userModel: Model<User>,
  ) {}

  async create(userId: string, createGroupDto: CreateGroupDto): Promise<Group> {
    const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const group = new this.groupModel({
      ...createGroupDto,
      adminId: new Types.ObjectId(userId),
      inviteCode,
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

  async findAll(userId: string): Promise<Group[]> {
    return this.groupModel.find({ 'members.userId': new Types.ObjectId(userId) }).exec();
  }

  async findOne(id: string, userId: string): Promise<Group> {
    const group = await this.groupModel.findOne({ _id: id, 'members.userId': userId }).populate('members.userId', 'name email avatar').exec();
    if (!group) throw new NotFoundException('Group not found');
    return group;
  }
}
