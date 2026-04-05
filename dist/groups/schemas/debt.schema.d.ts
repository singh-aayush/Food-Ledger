import { Document, Types } from 'mongoose';
export declare class Debt extends Document {
    groupId: Types.ObjectId;
    payerId: Types.ObjectId;
    debtorId: Types.ObjectId;
    amount: number;
    note: string;
    isSettled: boolean;
    settledAt: Date;
}
export declare const DebtSchema: import("mongoose").Schema<Debt, import("mongoose").Model<Debt, any, any, any, (Document<unknown, any, Debt, any, import("mongoose").DefaultSchemaOptions> & Debt & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, Debt, any, import("mongoose").DefaultSchemaOptions> & Debt & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}), any, Debt>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Debt, Document<unknown, {}, Debt, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Debt & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    _id?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Debt, Document<unknown, {}, Debt, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Debt & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    groupId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Debt, Document<unknown, {}, Debt, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Debt & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    amount?: import("mongoose").SchemaDefinitionProperty<number, Debt, Document<unknown, {}, Debt, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Debt & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    note?: import("mongoose").SchemaDefinitionProperty<string, Debt, Document<unknown, {}, Debt, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Debt & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    payerId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Debt, Document<unknown, {}, Debt, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Debt & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    debtorId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Debt, Document<unknown, {}, Debt, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Debt & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isSettled?: import("mongoose").SchemaDefinitionProperty<boolean, Debt, Document<unknown, {}, Debt, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Debt & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    settledAt?: import("mongoose").SchemaDefinitionProperty<Date, Debt, Document<unknown, {}, Debt, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Debt & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Debt>;
