import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GroupsService } from './groups.service';
import { GroupsController } from './groups.controller';
import { Group, GroupSchema } from './schemas/group.schema';
import { Debt, DebtSchema } from './schemas/debt.schema';
import { UsersModule } from '../users/users.module';
import { Expense, ExpenseSchema } from '../expenses/schemas/expense.schema';
import { CloudinaryModule } from '../common/cloudinary/cloudinary.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Group.name, schema: GroupSchema },
      { name: Expense.name, schema: ExpenseSchema },
      { name: Debt.name, schema: DebtSchema }
    ]),
    UsersModule,
    CloudinaryModule,
  ],
  providers: [GroupsService],
  controllers: [GroupsController],
  exports: [GroupsService, MongooseModule],
})
export class GroupsModule {}
