"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeaderboardModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const leaderboard_service_1 = require("./leaderboard.service");
const leaderboard_controller_1 = require("./leaderboard.controller");
const user_schema_1 = require("../users/schemas/user.schema");
const expense_schema_1 = require("../expenses/schemas/expense.schema");
let LeaderboardModule = class LeaderboardModule {
};
exports.LeaderboardModule = LeaderboardModule;
exports.LeaderboardModule = LeaderboardModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: user_schema_1.User.name, schema: user_schema_1.UserSchema },
                { name: expense_schema_1.Expense.name, schema: expense_schema_1.ExpenseSchema },
            ]),
        ],
        providers: [leaderboard_service_1.LeaderboardService],
        controllers: [leaderboard_controller_1.LeaderboardController],
    })
], LeaderboardModule);
//# sourceMappingURL=leaderboard.module.js.map