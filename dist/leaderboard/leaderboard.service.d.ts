import { Model, Types } from 'mongoose';
import { User } from '../users/schemas/user.schema';
import { Expense } from '../expenses/schemas/expense.schema';
export declare class LeaderboardService {
    private userModel;
    private expenseModel;
    constructor(userModel: Model<User>, expenseModel: Model<Expense>);
    getGlobal(period?: string): Promise<(User & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    getGroupLeaderboard(groupId: string): Promise<any[]>;
}
