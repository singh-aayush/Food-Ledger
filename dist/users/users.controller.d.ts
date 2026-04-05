import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getProfile(req: any): Promise<import("./schemas/user.schema").User | null>;
    updateProfile(req: any, updateUserDto: UpdateUserDto, file?: Express.Multer.File): Promise<import("./schemas/user.schema").User | null>;
}
