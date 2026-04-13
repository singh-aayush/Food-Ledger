"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpensesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const expense_schema_1 = require("./schemas/expense.schema");
const user_schema_1 = require("../users/schemas/user.schema");
const category_schema_1 = require("../categories/schemas/category.schema");
const group_schema_1 = require("../groups/schemas/group.schema");
let ExpensesService = class ExpensesService {
    expenseModel;
    userModel;
    categoryModel;
    groupModel;
    constructor(expenseModel, userModel, categoryModel, groupModel) {
        this.expenseModel = expenseModel;
        this.userModel = userModel;
        this.categoryModel = categoryModel;
        this.groupModel = groupModel;
    }
    async create(userId, createExpenseDto) {
        let categoryId = createExpenseDto.categoryId;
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
            throw new common_1.BadRequestException('Category ID or Name is required');
        }
        if (categoryId && !mongoose_2.Types.ObjectId.isValid(categoryId)) {
            throw new common_1.BadRequestException('Invalid Category ID format');
        }
        const expense = new this.expenseModel({
            ...createExpenseDto,
            categoryId: categoryId ? new mongoose_2.Types.ObjectId(categoryId) : undefined,
            userId: new mongoose_2.Types.ObjectId(userId),
        });
        const savedExpense = await expense.save();
        await this.userModel.findByIdAndUpdate(userId, {
            $inc: { totalSpent: createExpenseDto.amount },
        });
        if (createExpenseDto.groupId) {
            await this.groupModel.findByIdAndUpdate(createExpenseDto.groupId, {
                $inc: { totalSpent: createExpenseDto.amount },
            });
        }
        return savedExpense;
    }
    async findAll(userId, filters) {
        const { page = 1, limit = 20, startDate, endDate, categoryId, groupId } = filters;
        const query = { userId: new mongoose_2.Types.ObjectId(userId) };
        if (startDate || endDate) {
            query.date = {};
            if (startDate)
                query.date.$gte = new Date(startDate);
            if (endDate)
                query.date.$lte = new Date(endDate);
        }
        if (categoryId && mongoose_2.Types.ObjectId.isValid(categoryId))
            query.categoryId = new mongoose_2.Types.ObjectId(categoryId);
        if (groupId && mongoose_2.Types.ObjectId.isValid(groupId))
            query.groupId = new mongoose_2.Types.ObjectId(groupId);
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
    async findRecent(userId) {
        const expenses = await this.expenseModel
            .find({ userId: new mongoose_2.Types.ObjectId(userId) })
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
    async findByGroup(groupId, userId) {
        const expenses = await this.expenseModel
            .find({ groupId: new mongoose_2.Types.ObjectId(groupId) })
            .sort({ date: -1 })
            .populate('userId', 'name avatar')
            .populate('categoryId')
            .lean()
            .exec();
        return expenses;
    }
    async findPersonal(userId, filters) {
        const { page = 1, limit = 20, startDate, endDate, categoryId } = filters;
        const query = {
            userId: new mongoose_2.Types.ObjectId(userId),
            $or: [{ groupId: { $exists: false } }, { groupId: null }]
        };
        if (startDate || endDate) {
            query.date = {};
            if (startDate)
                query.date.$gte = new Date(startDate);
            if (endDate)
                query.date.$lte = new Date(endDate);
        }
        if (categoryId && mongoose_2.Types.ObjectId.isValid(categoryId))
            query.categoryId = new mongoose_2.Types.ObjectId(categoryId);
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
    async findOne(id, userId) {
        if (!mongoose_2.Types.ObjectId.isValid(id))
            throw new common_1.BadRequestException('Invalid Expense ID');
        const expense = await this.expenseModel.findOne({ _id: id, userId }).exec();
        if (!expense)
            throw new common_1.NotFoundException('Expense not found');
        return expense;
    }
    async remove(id, userId) {
        const expense = await this.expenseModel.findOne({ _id: id, userId }).exec();
        if (!expense)
            throw new common_1.NotFoundException('Expense not found');
        await this.userModel.findByIdAndUpdate(userId, {
            $inc: { totalSpent: -expense.amount },
        }, { returnDocument: 'after' });
        if (expense.groupId) {
            await this.groupModel.findByIdAndUpdate(expense.groupId, {
                $inc: { totalSpent: -expense.amount },
            }, { returnDocument: 'after' });
        }
        return this.expenseModel.findByIdAndDelete(id).exec();
    }
};
exports.ExpensesService = ExpensesService;
exports.ExpensesService = ExpensesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(expense_schema_1.Expense.name)),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(2, (0, mongoose_1.InjectModel)(category_schema_1.Category.name)),
    __param(3, (0, mongoose_1.InjectModel)(group_schema_1.Group.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], ExpensesService);
//# sourceMappingURL=expenses.service.js.map