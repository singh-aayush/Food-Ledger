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
exports.LeaderboardService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("../users/schemas/user.schema");
const expense_schema_1 = require("../expenses/schemas/expense.schema");
let LeaderboardService = class LeaderboardService {
    userModel;
    expenseModel;
    constructor(userModel, expenseModel) {
        this.userModel = userModel;
        this.expenseModel = expenseModel;
    }
    async getGlobal(period = 'monthly') {
        return this.userModel.find()
            .sort({ totalSpent: -1 })
            .limit(10)
            .select('name avatar totalSpent currency')
            .lean()
            .exec();
    }
    async getGroupLeaderboard(groupId) {
        return this.expenseModel.aggregate([
            { $match: { groupId: new mongoose_2.Types.ObjectId(groupId) } },
            { $group: {
                    _id: '$userId',
                    totalSpent: { $sum: '$amount' }
                } },
            { $lookup: {
                    from: 'users',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'user'
                } },
            { $unwind: '$user' },
            { $project: {
                    _id: 1,
                    name: '$user.name',
                    avatar: '$user.avatar',
                    totalSpent: 1,
                    currency: '$user.currency'
                } },
            { $sort: { totalSpent: -1 } }
        ]);
    }
};
exports.LeaderboardService = LeaderboardService;
exports.LeaderboardService = LeaderboardService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(1, (0, mongoose_1.InjectModel)(expense_schema_1.Expense.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], LeaderboardService);
//# sourceMappingURL=leaderboard.service.js.map