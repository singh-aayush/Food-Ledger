import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
    getByCategory(req: any, startDate?: string, endDate?: string, onlyPersonal?: string): Promise<any[]>;
    getByProduct(req: any, startDate?: string, endDate?: string, onlyPersonal?: string): Promise<any[]>;
    getByGroup(req: any, startDate?: string, endDate?: string): Promise<any[]>;
    getTimeSeries(req: any, startDate?: string, endDate?: string, interval?: 'day' | 'week' | 'month', onlyPersonal?: string): Promise<any[]>;
}
