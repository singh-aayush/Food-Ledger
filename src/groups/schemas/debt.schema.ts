import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Debt extends Document {
  @Prop({ type: Types.ObjectId, ref: 'Group', required: true })
  groupId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  payerId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  debtorId: Types.ObjectId;

  @Prop({ required: true })
  amount: number;

  @Prop()
  note: string;

  @Prop({ default: false })
  isSettled: boolean;

  @Prop()
  settledAt: Date;
}

export const DebtSchema = SchemaFactory.createForClass(Debt);
