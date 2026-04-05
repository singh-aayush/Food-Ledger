import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Expense } from '../expenses/schemas/expense.schema';

@Injectable()
export class AnalyticsService {
  constructor(@InjectModel(Expense.name) private expenseModel: Model<Expense>) {}

  async getByCategory(userId: string, startDate?: string, endDate?: string, onlyPersonal: boolean = false) {
    const match: any = { userId: new Types.ObjectId(userId) };
    if (onlyPersonal) {
      match.$or = [{ groupId: { $exists: false } }, { groupId: null }];
    }
    if (startDate || endDate) {
      match.date = {};
      if (startDate) match.date.$gte = new Date(startDate);
      if (endDate) match.date.$lte = new Date(endDate);
    }

    return this.expenseModel.aggregate([
      { $match: match },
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
      }},
      { $sort: { totalSpent: -1 } }
    ]);
  }

  async getByProduct(userId: string, startDate?: string, endDate?: string, onlyPersonal: boolean = false) {
    const match: any = { userId: new Types.ObjectId(userId) };
    if (onlyPersonal) {
      match.$or = [{ groupId: { $exists: false } }, { groupId: null }];
    }
    if (startDate || endDate) {
      match.date = {};
      if (startDate) match.date.$gte = new Date(startDate);
      if (endDate) match.date.$lte = new Date(endDate);
    }

    return this.expenseModel.aggregate([
      { $match: match },
      { $group: {
          _id: '$foodItemId',
          customName: { $first: '$customName' },
          totalSpent: { $sum: '$amount' },
          count: { $sum: 1 }
      }},
      { $lookup: {
          from: 'fooditems',
          localField: '_id',
          foreignField: '_id',
          as: 'product'
      }},
      { $unwind: { path: '$product', preserveNullAndEmptyArrays: true } },
      { $project: {
          _id: 1,
          name: { $ifNull: ['$product.name', '$customName', 'Unknown'] },
          totalSpent: 1,
          count: 1
      }},
      { $sort: { totalSpent: -1 } }
    ]);
  }

  async getByGroup(userId: string, startDate?: string, endDate?: string) {
    if (!Types.ObjectId.isValid(userId)) throw new Error('Invalid User ID');
    const match: any = { userId: new Types.ObjectId(userId), groupId: { $exists: true, $ne: null } };
    if (startDate || endDate) {
      match.date = {};
      if (startDate) match.date.$gte = new Date(startDate);
      if (endDate) match.date.$lte = new Date(endDate);
    }

    return this.expenseModel.aggregate([
      { $match: match },
      { $group: {
          _id: '$groupId',
          totalSpent: { $sum: '$amount' },
          count: { $sum: 1 }
      }},
      { $lookup: {
          from: 'groups',
          localField: '_id',
          foreignField: '_id',
          as: 'group'
      }},
      { $unwind: '$group' },
      { $project: {
          _id: 1,
          name: '$group.name',
          totalSpent: 1,
          count: 1
      }},
      { $sort: { totalSpent: -1 } }
    ]);
  }

  async getTimeSeries(userId: string, options: { startDate?: string, endDate?: string, interval?: 'day' | 'week' | 'month', onlyPersonal?: boolean }) {
    const { startDate, endDate, interval = 'day', onlyPersonal = false } = options;
    const match: any = { userId: new Types.ObjectId(userId) };
    
    if (onlyPersonal) {
      match.$or = [{ groupId: { $exists: false } }, { groupId: null }];
    }
    if (startDate || endDate) {
      match.date = {};
      if (startDate) match.date.$gte = new Date(startDate);
      if (endDate) match.date.$lte = new Date(endDate);
    }

    let format = '%Y-%m-%d';
    if (interval === 'month') format = '%Y-%m';
    if (interval === 'week') format = '%Y-W%U';

    return this.expenseModel.aggregate([
      { $match: match },
      { $group: {
          _id: { $dateToString: { format, date: '$date' } },
          totalSpent: { $sum: '$amount' },
          count: { $sum: 1 }
      }},
      { $sort: { _id: 1 } }
    ]);
  }
}
