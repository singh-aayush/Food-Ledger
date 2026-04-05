import { Model } from 'mongoose';
import { Group } from './schemas/group.schema';
import { Debt } from './schemas/debt.schema';
import { CreateGroupDto } from './dto/create-group.dto';
import { User } from '../users/schemas/user.schema';
import { Expense } from '../expenses/schemas/expense.schema';
import { CloudinaryService } from '../common/cloudinary/cloudinary.service';
export declare class GroupsService {
    private groupModel;
    private userModel;
    private expenseModel;
    private debtModel;
    private cloudinaryService;
    constructor(groupModel: Model<Group>, userModel: Model<User>, expenseModel: Model<Expense>, debtModel: Model<Debt>, cloudinaryService: CloudinaryService);
    private generateInviteCode;
    create(userId: string, createGroupDto: CreateGroupDto): Promise<Group>;
    join(userId: string, inviteCode: string): Promise<Group>;
    refreshInviteCode(groupId: string, userId: string): Promise<Group | null>;
    findAll(userId: string): Promise<Group[]>;
    findOne(id: string, userId: string): Promise<any>;
    addDebt(groupId: string, payerId: string, createDebtDto: any): Promise<Debt>;
    getMemberDebtHistory(groupId: string, targetUserId: string): Promise<any[]>;
    settleDebt(groupId: string, adminOrPayerId: string, debtId: string): Promise<Debt | null>;
    updateGroup(id: string, userId: string, updateGroupDto: any, file?: Express.Multer.File): Promise<Group | null>;
    removeMember(groupId: string, adminId: string, targetUserId: string): Promise<Group | null>;
    updateMemberRole(groupId: string, adminId: string, targetUserId: string, role: string): Promise<Group | null>;
}
