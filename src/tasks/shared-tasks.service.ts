import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SharedTasksService {
  private readonly logger = new Logger(SharedTasksService.name);

  constructor(private configService: ConfigService) {}

  @Cron('*/5 * * * *')
  async handleHealthCheck() {
    this.logger.log('Running shared health check cron job...');
    const port = this.configService.get<number>('PORT') || 7005;
    const url = `http://localhost:${port}/api/v1/health`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      this.logger.log(`Health check successful: ${JSON.stringify(data)}`);
    } catch (error) {
      this.logger.error(`Health check failed: ${error.message}`);
    }
  }
}
