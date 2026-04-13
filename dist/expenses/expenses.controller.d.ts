import { ExpensesService } from './expenses.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
export declare class ExpensesController {
    private readonly expensesService;
    constructor(expensesService: ExpensesService);
    create(req: any, createExpenseDto: CreateExpenseDto): Promise<import("./schemas/expense.schema").Expense>;
    findAll(req: any, query: any): Promise<{
        expenses: (import("./schemas/expense.schema").Expense & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        total: number;
        page: any;
        lastPage: number;
    }>;
    findRecent(req: any): Promise<{
        recentExpenses: (import("./schemas/expense.schema").Expense & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        totalEntireHistoryExpense: number;
    }>;
    findByGroup(req: any, groupId: string): Promise<(import("./schemas/expense.schema").Expense & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    findPersonal(req: any, query: any): Promise<{
        expenses: (import("./schemas/expense.schema").Expense & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        totalAmount: any;
        totalCount: number;
        page: any;
        lastPage: number;
    }>;
    findOne(req: any, id: string): Promise<import("./schemas/expense.schema").Expense>;
    remove(req: any, id: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/expense.schema").Expense, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/expense.schema").Expense & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
