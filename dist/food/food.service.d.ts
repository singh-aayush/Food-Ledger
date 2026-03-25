import { Model, Types } from 'mongoose';
import { FoodItem } from './schemas/food-item.schema';
import { CreateFoodItemDto } from './dto/create-food-item.dto';
export declare class FoodService {
    private foodItemModel;
    constructor(foodItemModel: Model<FoodItem>);
    search(query: string, userId: string): Promise<(import("mongoose").Document<unknown, {}, FoodItem, {}, import("mongoose").DefaultSchemaOptions> & FoodItem & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    createCustom(userId: string, createFoodItemDto: CreateFoodItemDto): Promise<import("mongoose").Document<unknown, {}, FoodItem, {}, import("mongoose").DefaultSchemaOptions> & FoodItem & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getPresets(): Promise<(import("mongoose").Document<unknown, {}, FoodItem, {}, import("mongoose").DefaultSchemaOptions> & FoodItem & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
}
