import { ConfigService } from '@nestjs/config';
export declare class SharedTasksService {
    private configService;
    private readonly logger;
    constructor(configService: ConfigService);
    handleHealthCheck(): Promise<void>;
}
