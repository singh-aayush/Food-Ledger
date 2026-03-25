import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class FoodItem extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ type: Types.ObjectId, ref: 'Category' })
  categoryId: Types.ObjectId;

  @Prop()
  defaultPrice: number;

  @Prop({ default: false })
  isPreset: boolean;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  createdBy: Types.ObjectId;

  @Prop()
  emoji: string;

  @Prop({ default: 0 })
  usageCount: number;
}

export const FoodItemSchema = SchemaFactory.createForClass(FoodItem);
