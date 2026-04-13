import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Group extends Document {
  @Prop({ required: true, unique: true })
  name: string;

  @Prop()
  description: string;

  @Prop()
  avatar: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  adminId: Types.ObjectId;

  @Prop([{
    userId: { type: Types.ObjectId, ref: 'User' },
    role: { type: String, default: 'member' },
    joinedAt: { type: Date, default: Date.now }
  }])
  members: any[];

  @Prop({ required: true, unique: true })
  inviteCode: string;

  @Prop()
  inviteCodeExpiresAt: Date;

  @Prop({ default: 0 })
  totalSpent: number;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ type: Object, default: { currency: 'INR', splitMethod: 'equal', notifyOnEntry: true } })
  settings: Record<string, any>;
}

export const GroupSchema = SchemaFactory.createForClass(Group);

// Indexes
GroupSchema.index({ 'members.userId': 1 });
