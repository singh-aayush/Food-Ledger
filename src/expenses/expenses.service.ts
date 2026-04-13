import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Expense } from './schemas/expense.schema';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { User } from '../users/schemas/user.schema';
import { Category } from '../categories/schemas/category.schema';
import { Group } from '../groups/schemas/group.schema';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectModel(Expense.name) private expenseModel: Model<Expense>,
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(Category.name) private categoryModel: Model<Category>,
    @InjectModel(Group.name) private groupModel: Model<Group>,
  ) {}

  async create(userId: string, createExpenseDto: CreateExpenseDto): Promise<Expense> {
    let categoryId = createExpenseDto.categoryId;

    // Handle auto-category creation
    if (!categoryId && createExpenseDto.categoryName) {
      let category = await this.categoryModel.findOne({ 
        name: { $regex: new RegExp(`^${createExpenseDto.categoryName}$`, 'i') } 
      }).exec();
      
      if (!category) {
        category = new this.categoryModel({ name: createExpenseDto.categoryName });
        await category.save();
      }
      categoryId = category._id.toString();
    }

    if (!categoryId) {
      throw new BadRequestException('Category ID or Name is required');
    }

    if (categoryId && !Types.ObjectId.isValid(categoryId)) {
      throw new BadRequestException('Invalid Category ID format');
    }

    const expense = new this.expenseModel({
      ...createExpenseDto,
      categoryId: categoryId ? new Types.ObjectId(categoryId) : undefined,
      userId: new Types.ObjectId(userId),
    });

    const savedExpense = await expense.save();

    // Update user's cumulative totalSpent
    await this.userModel.findByIdAndUpdate(userId, {
      $inc: { totalSpent: createExpenseDto.amount },
    });

    // Update group's cumulative totalSpent if applicable
    if (createExpenseDto.groupId) {
      await this.groupModel.findByIdAndUpdate(createExpenseDto.groupId, {
        $inc: { totalSpent: createExpenseDto.amount },
      });
    }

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

    if (categoryId && Types.ObjectId.isValid(categoryId)) query.categoryId = new Types.ObjectId(categoryId);
    if (groupId && Types.ObjectId.isValid(groupId)) query.groupId = new Types.ObjectId(groupId);

    const expenses = await this.expenseModel
      .find(query)
      .sort({ date: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('categoryId')
      .populate('foodItemId')
      .lean()
      .exec();

    const total = await this.expenseModel.countDocuments(query);

    return { expenses, total, page, lastPage: Math.ceil(total / limit) };
  }

  async findRecent(userId: string) {
    const expenses = await this.expenseModel
      .find({ userId: new Types.ObjectId(userId) })
      .sort({ date: -1 })
      .limit(5)
      .populate('categoryId')
      .populate('foodItemId')
      .lean()
      .exec();

    const user = await this.userModel.findById(userId).select('totalSpent').lean().exec();

    return {
      recentExpenses: expenses,
      totalEntireHistoryExpense: user?.totalSpent || 0,
    };
  }

  async findByGroup(groupId: string, userId: string) {
    const expenses = await this.expenseModel
      .find({ groupId: new Types.ObjectId(groupId) })
      .sort({ date: -1 })
      .populate('userId', 'name avatar')
      .populate('categoryId')
      .lean()
      .exec();

    return expenses;
  }

  async findPersonal(userId: string, filters: any) {
    const { page = 1, limit = 20, startDate, endDate, categoryId } = filters;
    const query: any = { 
      userId: new Types.ObjectId(userId),
      $or: [{ groupId: { $exists: false } }, { groupId: null }]
    };

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    if (categoryId && Types.ObjectId.isValid(categoryId)) query.categoryId = new Types.ObjectId(categoryId);

    const expenses = await this.expenseModel
      .find(query)
      .sort({ date: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('categoryId')
      .populate('foodItemId')
      .lean()
      .exec();

    const totalCount = await this.expenseModel.countDocuments(query);
    
    // Calculate total personal spend
    const aggregateTotal = await this.expenseModel.aggregate([
      { $match: query },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const totalAmount = aggregateTotal.length > 0 ? aggregateTotal[0].total : 0;

    return { 
      expenses, 
      totalAmount, 
      totalCount, 
      page, 
      lastPage: Math.ceil(totalCount / limit) 
    };
  }

  async findOne(id: string, userId: string): Promise<Expense> {
    if (!Types.ObjectId.isValid(id)) throw new BadRequestException('Invalid Expense ID');
    const expense = await this.expenseModel.findOne({ _id: id, userId }).exec();
    if (!expense) throw new NotFoundException('Expense not found');
    return expense;
  }

  async remove(id: string, userId: string) {
    const expense = await this.expenseModel.findOne({ _id: id, userId }).exec();
    if (!expense) throw new NotFoundException('Expense not found');

    // Sync User total
    await this.userModel.findByIdAndUpdate(userId, {
      $inc: { totalSpent: -expense.amount },
    }, { returnDocument: 'after' });

    // Sync Group total
    if (expense.groupId) {
      await this.groupModel.findByIdAndUpdate(expense.groupId, {
        $inc: { totalSpent: -expense.amount },
      }, { returnDocument: 'after' });
    }

    return this.expenseModel.findByIdAndDelete(id).exec();
  }
}
