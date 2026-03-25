import { Model, Types } from 'mongoose';
import { Expense } from './schemas/expense.schema';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { User } from '../users/schemas/user.schema';
export declare class ExpensesService {
    private expenseModel;
    private userModel;
    constructor(expenseModel: Model<Expense>, userModel: Model<User>);
    create(userId: string, createExpenseDto: CreateExpenseDto): Promise<Expense>;
    findAll(userId: string, filters: any): Promise<{
        expenses: (import("mongoose").Document<unknown, {}, Expense, {}, import("mongoose").DefaultSchemaOptions> & Expense & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        total: number;
        page: any;
        lastPage: number;
    }>;
    findOne(id: string, userId: string): Promise<Expense>;
    remove(id: string, userId: string): Promise<(import("mongoose").Document<unknown, {}, Expense, {}, import("mongoose").DefaultSchemaOptions> & Expense & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
