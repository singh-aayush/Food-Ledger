export declare class CreateExpenseDto {
    amount: number;
    date: string;
    foodItemId?: string;
    customName?: string;
    categoryId: string;
    groupId?: string;
    quantity?: number;
    note?: string;
    tags?: string[];
    location?: string;
    isShared?: boolean;
}
