import { Model, Types } from 'mongoose';
import { User } from '../users/schemas/user.schema';
import { Expense } from '../expenses/schemas/expense.schema';
export declare class LeaderboardService {
    private userModel;
    private expenseModel;
    constructor(userModel: Model<User>, expenseModel: Model<Expense>);
    getGlobal(period?: string): Promise<(import("mongoose").Document<unknown, {}, User, {}, import("mongoose").DefaultSchemaOptions> & User & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    getGroupLeaderboard(groupId: string): Promise<any[]>;
}
