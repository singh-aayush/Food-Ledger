import { GroupsService } from './groups.service';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { CreateDebtDto } from './dto/create-debt.dto';
export declare class GroupsController {
    private readonly groupsService;
    constructor(groupsService: GroupsService);
    create(req: any, createGroupDto: CreateGroupDto): Promise<import("./schemas/group.schema").Group>;
    join(req: any, inviteCode: string): Promise<import("./schemas/group.schema").Group>;
    findAll(req: any): Promise<import("./schemas/group.schema").Group[]>;
    findOne(req: any, id: string): Promise<any>;
    update(req: any, id: string, updateGroupDto: UpdateGroupDto, file?: Express.Multer.File): Promise<import("./schemas/group.schema").Group | null>;
    refreshInvite(req: any, id: string): Promise<import("./schemas/group.schema").Group | null>;
    addDebt(req: any, id: string, createDebtDto: CreateDebtDto): Promise<import("./schemas/debt.schema").Debt>;
    getMemberDebts(id: string, userId: string): Promise<any[]>;
    settleDebt(req: any, id: string, debtId: string): Promise<import("./schemas/debt.schema").Debt | null>;
    removeMember(req: any, id: string, userId: string): Promise<import("./schemas/group.schema").Group | null>;
    updateMemberRole(req: any, id: string, userId: string, role: string): Promise<import("./schemas/group.schema").Group | null>;
}
