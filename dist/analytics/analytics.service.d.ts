import { Model } from 'mongoose';
import { Expense } from '../expenses/schemas/expense.schema';
export declare class AnalyticsService {
    private expenseModel;
    constructor(expenseModel: Model<Expense>);
    getByCategory(userId: string, startDate?: string, endDate?: string, onlyPersonal?: boolean): Promise<any[]>;
    getByProduct(userId: string, startDate?: string, endDate?: string, onlyPersonal?: boolean): Promise<any[]>;
    getByGroup(userId: string, startDate?: string, endDate?: string): Promise<any[]>;
    getTimeSeries(userId: string, options: {
        startDate?: string;
        endDate?: string;
        interval?: 'day' | 'week' | 'month';
        onlyPersonal?: boolean;
    }): Promise<any[]>;
}
