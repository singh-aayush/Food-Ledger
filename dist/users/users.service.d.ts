import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
import { CloudinaryService } from '../common/cloudinary/cloudinary.service';
export declare class UsersService {
    private userModel;
    private cloudinaryService;
    constructor(userModel: Model<User>, cloudinaryService: CloudinaryService);
    updateProfile(id: string, updateUserDto: any, file?: Express.Multer.File): Promise<User | null>;
    create(createUserDto: any): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    findById(id: string): Promise<User | null>;
}
