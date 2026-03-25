import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Expense } from './schemas/expense.schema';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { User } from '../users/schemas/user.schema';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectModel(Expense.name) private expenseModel: Model<Expense>,
    @InjectModel(User.name) private userModel: Model<User>,
  ) {}

  async create(userId: string, createExpenseDto: CreateExpenseDto): Promise<Expense> {
    const expense = new this.expenseModel({
      ...createExpenseDto,
      userId: new Types.ObjectId(userId),
    });

    const savedExpense = await expense.save();

    // Update user's denormalized totalSpent
    await this.userModel.findByIdAndUpdate(userId, {
      $inc: { totalSpent: createExpenseDto.amount },
    });

    return savedExpense;
  }

  async findAll(userId: string, filters: any) {
    const { page = 1, limit = 20, startDate, endDate, categoryId, groupId } = filters;
    const query: any = { userId: new Types.ObjectId(userId) };

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    if (categoryId) query.categoryId = new Types.ObjectId(categoryId);
    if (groupId) query.groupId = new Types.ObjectId(groupId);

    const expenses = await this.expenseModel
      .find(query)
      .sort({ date: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('categoryId')
      .populate('foodItemId')
      .exec();

    const total = await this.expenseModel.countDocuments(query);

    return { expenses, total, page, lastPage: Math.ceil(total / limit) };
  }

  async findOne(id: string, userId: string): Promise<Expense> {
    const expense = await this.expenseModel.findOne({ _id: id, userId }).exec();
    if (!expense) throw new NotFoundException('Expense not found');
    return expense;
  }

  async remove(id: string, userId: string) {
    const expense = await this.expenseModel.findOne({ _id: id, userId }).exec();
    if (!expense) throw new NotFoundException('Expense not found');

    await this.userModel.findByIdAndUpdate(userId, {
      $inc: { totalSpent: -expense.amount },
    });

    return this.expenseModel.findByIdAndDelete(id).exec();
  }
}
