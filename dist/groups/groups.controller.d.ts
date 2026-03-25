import { GroupsService } from './groups.service';
import { CreateGroupDto } from './dto/create-group.dto';
export declare class GroupsController {
    private readonly groupsService;
    constructor(groupsService: GroupsService);
    create(req: any, createGroupDto: CreateGroupDto): Promise<import("./schemas/group.schema").Group>;
    join(req: any, inviteCode: string): Promise<import("./schemas/group.schema").Group>;
    findAll(req: any): Promise<import("./schemas/group.schema").Group[]>;
    findOne(req: any, id: string): Promise<import("./schemas/group.schema").Group>;
}
