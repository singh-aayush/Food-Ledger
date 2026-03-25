import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Expense } from '../expenses/schemas/expense.schema';

@Injectable()
export class AnalyticsService {
  constructor(@InjectModel(Expense.name) private expenseModel: Model<Expense>) {}

  async getByCategory(userId: string) {
    return this.expenseModel.aggregate([
      { $match: { userId: new Types.ObjectId(userId) } },
      { $group: {
          _id: '$categoryId',
          totalSpent: { $sum: '$amount' },
          count: { $sum: 1 }
      }},
      { $lookup: {
          from: 'categories',
          localField: '_id',
          foreignField: '_id',
          as: 'category'
      }},
      { $unwind: '$category' },
      { $project: {
          _id: 1,
          name: '$category.name',
          icon: '$category.icon',
          color: '$category.color',
          totalSpent: 1,
          count: 1
      }}
    ]);
  }

  async getDailySpend(userId: string, days: number = 7) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    return this.expenseModel.aggregate([
      { $match: { 
          userId: new Types.ObjectId(userId),
          date: { $gte: startDate }
      }},
      { $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
          totalSpent: { $sum: '$amount' }
      }},
      { $sort: { _id: 1 } }
    ]);
  }
}
