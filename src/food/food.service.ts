import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { FoodItem } from './schemas/food-item.schema';
import { CreateFoodItemDto } from './dto/create-food-item.dto';

@Injectable()
export class FoodService {
  constructor(@InjectModel(FoodItem.name) private foodItemModel: Model<FoodItem>) {}

  async search(query: string, userId: string) {
    return this.foodItemModel.find({
      $and: [
        { name: new RegExp(query, 'i') },
        { $or: [{ isPreset: true }, { createdBy: new Types.ObjectId(userId) }] }
      ]
    }).limit(20).exec();
  }

  async createCustom(userId: string, createFoodItemDto: CreateFoodItemDto) {
    const foodItem = new this.foodItemModel({
      ...createFoodItemDto,
      isPreset: false,
      createdBy: new Types.ObjectId(userId),
    });
    return foodItem.save();
  }

  async getPresets() {
    return this.foodItemModel.find({ isPreset: true }).exec();
  }
}
