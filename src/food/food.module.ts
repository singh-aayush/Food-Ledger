import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FoodService } from './food.service';
import { FoodController } from './food.controller';
import { FoodItem, FoodItemSchema } from './schemas/food-item.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: FoodItem.name, schema: FoodItemSchema }]),
  ],
  providers: [FoodService],
  controllers: [FoodController],
  exports: [FoodService],
})
export class FoodModule {}
