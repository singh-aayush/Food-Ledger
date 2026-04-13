import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Expense extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Group' })
  groupId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'FoodItem' })
  foodItemId: Types.ObjectId;

  @Prop()
  customName: string;

  @Prop({ required: true })
  amount: number;

  @Prop({ default: 'INR' })
  currency: string;

  @Prop({ type: Types.ObjectId, ref: 'Category', required: true })
  categoryId: Types.ObjectId;

  @Prop({ default: 1 })
  quantity: number;

  @Prop()
  note: string;

  @Prop([String])
  tags: string[];

  @Prop()
  location: string;

  @Prop({ required: true })
  date: Date;

  @Prop({ default: false })
  isShared: boolean;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'User' }] })
  splitWith: Types.ObjectId[];

  @Prop()
  receipt: string;
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense);

// Indexes for performance optimization
ExpenseSchema.index({ userId: 1, date: -1 }); // Recent history for a user
ExpenseSchema.index({ userId: 1, categoryId: 1 }); // Category analytics
ExpenseSchema.index({ userId: 1, groupId: 1 }); // Group analytics
ExpenseSchema.index({ date: 1 }); // Time-series queries
ExpenseSchema.index({ groupId: 1 }); // Group-specific queries

