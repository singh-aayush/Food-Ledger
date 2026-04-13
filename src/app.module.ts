import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ExpensesModule } from './expenses/expenses.module';
import { GroupsModule } from './groups/groups.module';
import { FoodModule } from './food/food.module';
import { CategoriesModule } from './categories/categories.module';
import { LeaderboardModule } from './leaderboard/leaderboard.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { MonitoringModule } from './monitoring/monitoring.module';
import { ScheduleModule } from '@nestjs/schedule';
import { SharedTasksModule } from './tasks/shared-tasks.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI'),
        maxPoolSize: 10,
        minPoolSize: 5,
        socketTimeoutMS: 45000,
        connectTimeoutMS: 30000,
        waitQueueTimeoutMS: 30000,
        family: 4,
      }),
      inject: [ConfigService],
    }),
    UsersModule,
    AuthModule,
    ExpensesModule,
    GroupsModule,
    FoodModule,
    CategoriesModule,
    LeaderboardModule,
    AnalyticsModule,
    MonitoringModule,
    ScheduleModule.forRoot(),
    SharedTasksModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
