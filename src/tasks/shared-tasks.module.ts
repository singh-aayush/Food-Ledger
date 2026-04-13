import { Module } from '@nestjs/common';
import { SharedTasksService } from './shared-tasks.service';

@Module({
  providers: [SharedTasksService],
})
export class SharedTasksModule {}
