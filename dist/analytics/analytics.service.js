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
    async getByCategory(userId) {
        return this.expenseModel.aggregate([
            { $match: { userId: new mongoose_2.Types.ObjectId(userId) } },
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
                } }
        ]);
    }
    async getDailySpend(userId, days = 7) {
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);
        return this.expenseModel.aggregate([
            { $match: {
                    userId: new mongoose_2.Types.ObjectId(userId),
                    date: { $gte: startDate }
                } },
            { $group: {
                    _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
                    totalSpent: { $sum: '$amount' }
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