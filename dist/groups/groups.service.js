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
const user_schema_1 = require("../users/schemas/user.schema");
let GroupsService = class GroupsService {
    groupModel;
    userModel;
    constructor(groupModel, userModel) {
        this.groupModel = groupModel;
        this.userModel = userModel;
    }
    async create(userId, createGroupDto) {
        const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase();
        const group = new this.groupModel({
            ...createGroupDto,
            adminId: new mongoose_2.Types.ObjectId(userId),
            inviteCode,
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
    async findAll(userId) {
        return this.groupModel.find({ 'members.userId': new mongoose_2.Types.ObjectId(userId) }).exec();
    }
    async findOne(id, userId) {
        const group = await this.groupModel.findOne({ _id: id, 'members.userId': userId }).populate('members.userId', 'name email avatar').exec();
        if (!group)
            throw new common_1.NotFoundException('Group not found');
        return group;
    }
};
exports.GroupsService = GroupsService;
exports.GroupsService = GroupsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(group_schema_1.Group.name)),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], GroupsService);
//# sourceMappingURL=groups.service.js.map