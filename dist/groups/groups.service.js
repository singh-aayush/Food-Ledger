"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GroupsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const group_schema_1 = require("./schemas/group.schema");
const debt_schema_1 = require("./schemas/debt.schema");
const user_schema_1 = require("../users/schemas/user.schema");
const expense_schema_1 = require("../expenses/schemas/expense.schema");
const cloudinary_service_1 = require("../common/cloudinary/cloudinary.service");
let GroupsService = class GroupsService {
    groupModel;
    userModel;
    expenseModel;
    debtModel;
    cloudinaryService;
    constructor(groupModel, userModel, expenseModel, debtModel, cloudinaryService) {
        this.groupModel = groupModel;
        this.userModel = userModel;
        this.expenseModel = expenseModel;
        this.debtModel = debtModel;
        this.cloudinaryService = cloudinaryService;
    }
    generateInviteCode() {
        const code = Math.random().toString(36).substring(2, 8).toUpperCase();
        const expiresAt = new Date();
        expiresAt.setMinutes(expiresAt.getMinutes() + 5);
        return { code, expiresAt };
    }
    async create(userId, createGroupDto) {
        const { code, expiresAt } = this.generateInviteCode();
        const group = new this.groupModel({
            ...createGroupDto,
            adminId: new mongoose_2.Types.ObjectId(userId),
            inviteCode: code,
            inviteCodeExpiresAt: expiresAt,
            members: [{ userId: new mongoose_2.Types.ObjectId(userId), role: 'admin' }],
        });
        const savedGroup = await group.save();
        await this.userModel.findByIdAndUpdate(userId, {
            $push: { groups: savedGroup._id },
        });
        return savedGroup;
    }
    async join(userId, inviteCode) {
        const group = await this.groupModel.findOne({ inviteCode, isActive: true }).exec();
        if (!group)
            throw new common_1.NotFoundException('Invalid invite code or group inactive');
        if (group.inviteCodeExpiresAt && new Date() > group.inviteCodeExpiresAt) {
            throw new common_1.BadRequestException('Invite code has expired');
        }
        const isMember = group.members.some(m => m.userId.toString() === userId);
        if (isMember)
            throw new common_1.BadRequestException('Already a member of this group');
        await this.groupModel.findByIdAndUpdate(group._id, {
            $push: { members: { userId: new mongoose_2.Types.ObjectId(userId), role: 'member' } },
        });
        await this.userModel.findByIdAndUpdate(userId, {
            $push: { groups: group._id },
        });
        return group;
    }
    async refreshInviteCode(groupId, userId) {
        const group = await this.groupModel.findOne({ _id: groupId, 'members.userId': userId, 'members.role': 'admin' }).exec();
        if (!group)
            throw new common_1.NotFoundException('Group not found or you are not an admin');
        const { code, expiresAt } = this.generateInviteCode();
        return this.groupModel.findByIdAndUpdate(groupId, { inviteCode: code, inviteCodeExpiresAt: expiresAt }, { returnDocument: 'after' }).exec();
    }
    async findAll(userId) {
        return this.groupModel.find({ 'members.userId': new mongoose_2.Types.ObjectId(userId) }).lean().exec();
    }
    async findOne(id, userId) {
        const group = await this.groupModel.findOne({ _id: id, 'members.userId': userId }).populate('members.userId', 'name email avatar').lean().exec();
        if (!group)
            throw new common_1.NotFoundException('Group not found');
        const contributions = await this.expenseModel.aggregate([
            { $match: { groupId: new mongoose_2.Types.ObjectId(id) } },
            { $group: {
                    _id: '$userId',
                    totalPaid: { $sum: '$amount' }
                } }
        ]);
        const activeDebts = await this.debtModel.aggregate([
            { $match: { groupId: new mongoose_2.Types.ObjectId(id), isSettled: false } },
            { $lookup: {
                    from: 'users',
                    localField: 'payerId',
                    foreignField: '_id',
                    as: 'payer'
                } },
            { $unwind: '$payer' }
        ]);
        const membersWithData = group.members.map(member => {
            const contrib = contributions.find(c => c._id.toString() === member.userId._id.toString());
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
        membersWithData.sort((a, b) => {
            if (b.currentDebt > 0 && a.currentDebt === 0)
                return 1;
            if (a.currentDebt > 0 && b.currentDebt === 0)
                return -1;
            return 0;
        });
        return {
            ...group,
            members: membersWithData
        };
    }
    async addDebt(groupId, payerId, createDebtDto) {
        if (payerId === createDebtDto.debtorId) {
            throw new common_1.BadRequestException('You cannot record a debt against yourself');
        }
        const group = await this.groupModel.findById(groupId).exec();
        if (!group)
            throw new common_1.NotFoundException('Group not found');
        const debt = new this.debtModel({
            ...createDebtDto,
            groupId: new mongoose_2.Types.ObjectId(groupId),
            payerId: new mongoose_2.Types.ObjectId(payerId),
            debtorId: new mongoose_2.Types.ObjectId(createDebtDto.debtorId),
        });
        return debt.save();
    }
    async getMemberDebtHistory(groupId, targetUserId) {
        return this.debtModel.find({
            groupId: new mongoose_2.Types.ObjectId(groupId),
            debtorId: new mongoose_2.Types.ObjectId(targetUserId)
        })
            .populate('payerId', 'name avatar')
            .sort({ createdAt: -1 })
            .lean()
            .exec();
    }
    async settleDebt(groupId, adminOrPayerId, debtId) {
        const debt = await this.debtModel.findById(debtId).exec();
        if (!debt)
            throw new common_1.NotFoundException('Debt record not found');
        const group = await this.groupModel.findOne({
            _id: groupId,
            'members.userId': adminOrPayerId
        }).exec();
        if (!group)
            throw new common_1.NotFoundException('Group not found');
        const isAdmin = group.members.some(m => m.userId.toString() === adminOrPayerId && m.role === 'admin');
        const isPayer = debt.payerId.toString() === adminOrPayerId;
        if (!isAdmin && !isPayer) {
            throw new common_1.BadRequestException('Only admins or the payer can settle this debt');
        }
        return this.debtModel.findByIdAndUpdate(debtId, { isSettled: true, settledAt: new Date() }, { returnDocument: 'after' }).exec();
    }
    async updateGroup(id, userId, updateGroupDto, file) {
        const group = await this.groupModel.findOne({ _id: id, 'members.userId': userId, 'members.role': 'admin' }).exec();
        if (!group)
            throw new common_1.NotFoundException('Group not found or you are not an admin');
        const updateData = { ...updateGroupDto };
        if (file) {
            if (group.avatar) {
                const publicId = this.cloudinaryService.getPublicId(group.avatar);
                if (publicId) {
                    await this.cloudinaryService.deleteImage(publicId);
                }
            }
            const result = (await this.cloudinaryService.uploadImage(file));
            updateData.avatar = result.secure_url;
        }
        return this.groupModel.findByIdAndUpdate(id, updateData, { returnDocument: 'after' }).exec();
    }
    async removeMember(groupId, adminId, targetUserId) {
        const group = await this.groupModel.findOne({ _id: groupId, 'members.userId': adminId, 'members.role': 'admin' }).exec();
        if (!group)
            throw new common_1.NotFoundException('Group not found or you are not an admin');
        if (group.adminId.toString() === targetUserId) {
            throw new common_1.BadRequestException('Group creator cannot be removed');
        }
        const isMember = group.members.some(m => m.userId.toString() === targetUserId);
        if (!isMember)
            throw new common_1.NotFoundException('Target user is not a member of this group');
        const userExpenses = await this.expenseModel.find({ groupId: new mongoose_2.Types.ObjectId(groupId), userId: new mongoose_2.Types.ObjectId(targetUserId) }).exec();
        const totalToSubtract = userExpenses.reduce((sum, exp) => sum + exp.amount, 0);
        await this.expenseModel.deleteMany({ groupId: new mongoose_2.Types.ObjectId(groupId), userId: new mongoose_2.Types.ObjectId(targetUserId) }).exec();
        await this.groupModel.findByIdAndUpdate(groupId, {
            $inc: { totalSpent: -totalToSubtract },
            $pull: { members: { userId: new mongoose_2.Types.ObjectId(targetUserId) } }
        });
        await this.userModel.findByIdAndUpdate(targetUserId, {
            $inc: { totalSpent: -totalToSubtract },
            $pull: { groups: new mongoose_2.Types.ObjectId(groupId) }
        });
        return this.groupModel.findById(groupId).exec();
    }
    async updateMemberRole(groupId, adminId, targetUserId, role) {
        const group = await this.groupModel.findOne({ _id: groupId, 'members.userId': adminId, 'members.role': 'admin' }).exec();
        if (!group)
            throw new common_1.NotFoundException('Group not found or you are not an admin');
        if (group.adminId.toString() === targetUserId) {
            throw new common_1.BadRequestException('Group creator role cannot be changed');
        }
        return this.groupModel.findOneAndUpdate({ _id: groupId, 'members.userId': targetUserId }, { $set: { 'members.$.role': role } }, { returnDocument: 'after' }).exec();
    }
};
exports.GroupsService = GroupsService;
exports.GroupsService = GroupsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(group_schema_1.Group.name)),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(2, (0, mongoose_1.InjectModel)(expense_schema_1.Expense.name)),
    __param(3, (0, mongoose_1.InjectModel)(debt_schema_1.Debt.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        cloudinary_service_1.CloudinaryService])
], GroupsService);
//# sourceMappingURL=groups.service.js.map