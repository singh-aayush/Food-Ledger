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
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const expense_schema_1 = require("../expenses/schemas/expense.schema");
let AnalyticsService = class AnalyticsService {
    expenseModel;
    constructor(expenseModel) {
        this.expenseModel = expenseModel;
    }
    async getByCategory(userId, startDate, endDate, onlyPersonal = false) {
        const match = { userId: new mongoose_2.Types.ObjectId(userId) };
        if (onlyPersonal) {
            match.$or = [{ groupId: { $exists: false } }, { groupId: null }];
        }
        if (startDate || endDate) {
            match.date = {};
            if (startDate)
                match.date.$gte = new Date(startDate);
            if (endDate)
                match.date.$lte = new Date(endDate);
        }
        return this.expenseModel.aggregate([
            { $match: match },
            { $group: {
                    _id: '$categoryId',
                    totalSpent: { $sum: '$amount' },
                    count: { $sum: 1 }
                } },
            { $lookup: {
                    from: 'categories',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'category'
                } },
            { $unwind: '$category' },
            { $project: {
                    _id: 1,
                    name: '$category.name',
                    icon: '$category.icon',
                    color: '$category.color',
                    totalSpent: 1,
                    count: 1
                } },
            { $sort: { totalSpent: -1 } }
        ]);
    }
    async getByProduct(userId, startDate, endDate, onlyPersonal = false) {
        const match = { userId: new mongoose_2.Types.ObjectId(userId) };
        if (onlyPersonal) {
            match.$or = [{ groupId: { $exists: false } }, { groupId: null }];
        }
        if (startDate || endDate) {
            match.date = {};
            if (startDate)
                match.date.$gte = new Date(startDate);
            if (endDate)
                match.date.$lte = new Date(endDate);
        }
        return this.expenseModel.aggregate([
            { $match: match },
            { $group: {
                    _id: '$foodItemId',
                    customName: { $first: '$customName' },
                    totalSpent: { $sum: '$amount' },
                    count: { $sum: 1 }
                } },
            { $lookup: {
                    from: 'fooditems',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'product'
                } },
            { $unwind: { path: '$product', preserveNullAndEmptyArrays: true } },
            { $project: {
                    _id: 1,
                    name: { $ifNull: ['$product.name', '$customName', 'Unknown'] },
                    totalSpent: 1,
                    count: 1
                } },
            { $sort: { totalSpent: -1 } }
        ]);
    }
    async getByGroup(userId, startDate, endDate) {
        if (!mongoose_2.Types.ObjectId.isValid(userId))
            throw new Error('Invalid User ID');
        const match = { userId: new mongoose_2.Types.ObjectId(userId), groupId: { $exists: true, $ne: null } };
        if (startDate || endDate) {
            match.date = {};
            if (startDate)
                match.date.$gte = new Date(startDate);
            if (endDate)
                match.date.$lte = new Date(endDate);
        }
        return this.expenseModel.aggregate([
            { $match: match },
            { $group: {
                    _id: '$groupId',
                    totalSpent: { $sum: '$amount' },
                    count: { $sum: 1 }
                } },
            { $lookup: {
                    from: 'groups',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'group'
                } },
            { $unwind: '$group' },
            { $project: {
                    _id: 1,
                    name: '$group.name',
                    totalSpent: 1,
                    count: 1
                } },
            { $sort: { totalSpent: -1 } }
        ]);
    }
    async getTimeSeries(userId, options) {
        const { startDate, endDate, interval = 'day', onlyPersonal = false } = options;
        const match = { userId: new mongoose_2.Types.ObjectId(userId) };
        if (onlyPersonal) {
            match.$or = [{ groupId: { $exists: false } }, { groupId: null }];
        }
        if (startDate || endDate) {
            match.date = {};
            if (startDate)
                match.date.$gte = new Date(startDate);
            if (endDate)
                match.date.$lte = new Date(endDate);
        }
        let format = '%Y-%m-%d';
        if (interval === 'month')
            format = '%Y-%m';
        if (interval === 'week')
            format = '%Y-W%U';
        return this.expenseModel.aggregate([
            { $match: match },
            { $group: {
                    _id: { $dateToString: { format, date: '$date' } },
                    totalSpent: { $sum: '$amount' },
                    count: { $sum: 1 }
                } },
            { $sort: { _id: 1 } }
        ]);
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(expense_schema_1.Expense.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map