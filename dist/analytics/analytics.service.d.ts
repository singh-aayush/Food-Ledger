import { Model } from 'mongoose';
import { Expense } from '../expenses/schemas/expense.schema';
export declare class AnalyticsService {
    private expenseModel;
    constructor(expenseModel: Model<Expense>);
    getByCategory(userId: string): Promise<any[]>;
    getDailySpend(userId: string, days?: number): Promise<any[]>;
}
