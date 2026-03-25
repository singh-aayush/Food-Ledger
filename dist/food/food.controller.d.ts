import { FoodService } from './food.service';
import { CreateFoodItemDto } from './dto/create-food-item.dto';
export declare class FoodController {
    private readonly foodService;
    constructor(foodService: FoodService);
    search(req: any, query: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/food-item.schema").FoodItem, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/food-item.schema").FoodItem & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createCustom(req: any, createFoodItemDto: CreateFoodItemDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/food-item.schema").FoodItem, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/food-item.schema").FoodItem & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getPresets(): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/food-item.schema").FoodItem, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/food-item.schema").FoodItem & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
}
