import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Category extends Document {
  @Prop({ required: true })
  name: string;

  @Prop()
  icon: string;

  @Prop()
  color: string;

  @Prop({ default: false })
  isSystem: boolean;
}

export const CategorySchema = SchemaFactory.createForClass(Category);
