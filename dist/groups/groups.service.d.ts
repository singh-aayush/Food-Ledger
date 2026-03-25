import { Model } from 'mongoose';
import { Group } from './schemas/group.schema';
import { CreateGroupDto } from './dto/create-group.dto';
import { User } from '../users/schemas/user.schema';
export declare class GroupsService {
    private groupModel;
    private userModel;
    constructor(groupModel: Model<Group>, userModel: Model<User>);
    create(userId: string, createGroupDto: CreateGroupDto): Promise<Group>;
    join(userId: string, inviteCode: string): Promise<Group>;
    findAll(userId: string): Promise<Group[]>;
    findOne(id: string, userId: string): Promise<Group>;
}
