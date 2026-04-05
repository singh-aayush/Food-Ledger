import { Document, Types } from 'mongoose';
export declare class Group extends Document {
    name: string;
    description: string;
    avatar: string;
    adminId: Types.ObjectId;
    members: any[];
    inviteCode: string;
    inviteCodeExpiresAt: Date;
    totalSpent: number;
    isActive: boolean;
    settings: Record<string, any>;
}
export declare const GroupSchema: import("mongoose").Schema<Group, import("mongoose").Model<Group, any, any, any, (Document<unknown, any, Group, any, import("mongoose").DefaultSchemaOptions> & Group & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, Group, any, import("mongoose").DefaultSchemaOptions> & Group & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}), any, Group>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Group, Document<unknown, {}, Group, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Group & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Group, Document<unknown, {}, Group, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Group & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    _id?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Group, Document<unknown, {}, Group, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Group & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    avatar?: import("mongoose").SchemaDefinitionProperty<string, Group, Document<unknown, {}, Group, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Group & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalSpent?: import("mongoose").SchemaDefinitionProperty<number, Group, Document<unknown, {}, Group, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Group & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Group, Document<unknown, {}, Group, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Group & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    adminId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Group, Document<unknown, {}, Group, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Group & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    members?: import("mongoose").SchemaDefinitionProperty<any[], Group, Document<unknown, {}, Group, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Group & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    inviteCode?: import("mongoose").SchemaDefinitionProperty<string, Group, Document<unknown, {}, Group, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Group & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    inviteCodeExpiresAt?: import("mongoose").SchemaDefinitionProperty<Date, Group, Document<unknown, {}, Group, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Group & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, Group, Document<unknown, {}, Group, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Group & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    settings?: import("mongoose").SchemaDefinitionProperty<Record<string, any>, Group, Document<unknown, {}, Group, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Group & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Group>;
