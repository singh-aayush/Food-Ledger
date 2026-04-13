import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User } from '../users/schemas/user.schema';
import { Expense } from '../expenses/schemas/expense.schema';

@Injectable()
export class LeaderboardService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(Expense.name) private expenseModel: Model<Expense>,
  ) {}

  async getGlobal(period: string = 'monthly') {
    // Basic implementation: rank by totalSpent denormalized field for performance
    // For more accuracy, we could aggregate expenses by date range
    return this.userModel.find()
      .sort({ totalSpent: -1 })
      .limit(10)
      .select('name avatar totalSpent currency')
      .lean()
      .exec();
  }

  async getGroupLeaderboard(groupId: string) {
    return this.expenseModel.aggregate([
      { $match: { groupId: new Types.ObjectId(groupId) } },
      { $group: {
          _id: '$userId',
          totalSpent: { $sum: '$amount' }
      }},
      { $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user'
      }},
      { $unwind: '$user' },
      { $project: {
          _id: 1,
          name: '$user.name',
          avatar: '$user.avatar',
          totalSpent: 1,
          currency: '$user.currency'
      }},
      { $sort: { totalSpent: -1 } }
    ]);
  }
}
