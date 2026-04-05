import { Model, Types } from 'mongoose';
import { Expense } from './schemas/expense.schema';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { User } from '../users/schemas/user.schema';
import { Category } from '../categories/schemas/category.schema';
import { Group } from '../groups/schemas/group.schema';
export declare class ExpensesService {
    private expenseModel;
    private userModel;
    private categoryModel;
    private groupModel;
    constructor(expenseModel: Model<Expense>, userModel: Model<User>, categoryModel: Model<Category>, groupModel: Model<Group>);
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
    findRecent(userId: string): Promise<{
        recentExpenses: (import("mongoose").Document<unknown, {}, Expense, {}, import("mongoose").DefaultSchemaOptions> & Expense & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        totalEntireHistoryExpense: number;
    }>;
    findByGroup(groupId: string, userId: string): Promise<(import("mongoose").Document<unknown, {}, Expense, {}, import("mongoose").DefaultSchemaOptions> & Expense & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findPersonal(userId: string, filters: any): Promise<{
        expenses: (import("mongoose").Document<unknown, {}, Expense, {}, import("mongoose").DefaultSchemaOptions> & Expense & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        totalAmount: any;
        totalCount: number;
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
