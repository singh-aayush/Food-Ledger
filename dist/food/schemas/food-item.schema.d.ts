import { Document, Types } from 'mongoose';
export declare class FoodItem extends Document {
    name: string;
    categoryId: Types.ObjectId;
    defaultPrice: number;
    isPreset: boolean;
    createdBy: Types.ObjectId;
    emoji: string;
    usageCount: number;
}
export declare const FoodItemSchema: import("mongoose").Schema<FoodItem, import("mongoose").Model<FoodItem, any, any, any, (Document<unknown, any, FoodItem, any, import("mongoose").DefaultSchemaOptions> & FoodItem & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, FoodItem, any, import("mongoose").DefaultSchemaOptions> & FoodItem & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}), any, FoodItem>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, FoodItem, Document<unknown, {}, FoodItem, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<FoodItem & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, FoodItem, Document<unknown, {}, FoodItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FoodItem & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    _id?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, FoodItem, Document<unknown, {}, FoodItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FoodItem & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    categoryId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, FoodItem, Document<unknown, {}, FoodItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FoodItem & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    defaultPrice?: import("mongoose").SchemaDefinitionProperty<number, FoodItem, Document<unknown, {}, FoodItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FoodItem & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isPreset?: import("mongoose").SchemaDefinitionProperty<boolean, FoodItem, Document<unknown, {}, FoodItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FoodItem & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    createdBy?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, FoodItem, Document<unknown, {}, FoodItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FoodItem & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    emoji?: import("mongoose").SchemaDefinitionProperty<string, FoodItem, Document<unknown, {}, FoodItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FoodItem & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    usageCount?: import("mongoose").SchemaDefinitionProperty<number, FoodItem, Document<unknown, {}, FoodItem, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<FoodItem & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, FoodItem>;
