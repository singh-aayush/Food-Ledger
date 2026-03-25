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
exports.FoodController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const food_service_1 = require("./food.service");
const create_food_item_dto_1 = require("./dto/create-food-item.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let FoodController = class FoodController {
    foodService;
    constructor(foodService) {
        this.foodService = foodService;
    }
    search(req, query) {
        return this.foodService.search(query, req.user.id);
    }
    createCustom(req, createFoodItemDto) {
        return this.foodService.createCustom(req.user.id, createFoodItemDto);
    }
    getPresets() {
        return this.foodService.getPresets();
    }
};
exports.FoodController = FoodController;
__decorate([
    (0, common_1.Get)('search'),
    (0, swagger_1.ApiOperation)({ summary: 'Search food items' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], FoodController.prototype, "search", null);
__decorate([
    (0, common_1.Post)('custom'),
    (0, swagger_1.ApiOperation)({ summary: 'Create a custom food item' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_food_item_dto_1.CreateFoodItemDto]),
    __metadata("design:returntype", void 0)
], FoodController.prototype, "createCustom", null);
__decorate([
    (0, common_1.Get)('presets'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all preset food items' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FoodController.prototype, "getPresets", null);
exports.FoodController = FoodController = __decorate([
    (0, swagger_1.ApiTags)('food'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('food'),
    __metadata("design:paramtypes", [food_service_1.FoodService])
], FoodController);
//# sourceMappingURL=food.controller.js.map