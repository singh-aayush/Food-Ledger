import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
    getByCategory(req: any): Promise<any[]>;
    getDailySpend(req: any, days: number): Promise<any[]>;
}
