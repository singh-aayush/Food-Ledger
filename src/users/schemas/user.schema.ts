import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true, maxlength: 100 })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true })
  email: string;

  @Prop({ required: true, select: false })
  passwordHash: string;

  @Prop()
  avatar: string;

  @Prop({ default: 'INR' })
  currency: string;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Group' }] })
  groups: Types.ObjectId[];

  @Prop({ default: 0 })
  totalSpent: number;

  @Prop()
  monthlyBudget: number;

  @Prop({ type: Object, default: { notifications: true, theme: 'light', language: 'en' } })
  preferences: Record<string, any>;
}

export const UserSchema = SchemaFactory.createForClass(User);
