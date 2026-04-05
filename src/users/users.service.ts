import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
import { CloudinaryService } from '../common/cloudinary/cloudinary.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private cloudinaryService: CloudinaryService,
  ) {}

  async updateProfile(id: string, updateUserDto: any, file?: Express.Multer.File): Promise<User | null> {
    const user = await this.userModel.findById(id).exec();
    if (!user) throw new NotFoundException('User not found');

    const updateData = { ...updateUserDto };

    // Handle image upload if a file is provided
    if (file) {
      // 1. Delete old avatar if it exists on Cloudinary
      if (user.avatar) {
        const publicId = this.cloudinaryService.getPublicId(user.avatar);
        if (publicId) {
          await this.cloudinaryService.deleteImage(publicId);
        }
      }

      // 2. Upload new avatar
      const result = (await this.cloudinaryService.uploadImage(file)) as any;
      updateData.avatar = result.secure_url;
    }

    return this.userModel.findByIdAndUpdate(id, updateData, { returnDocument: 'after' }).exec();
  }

  async create(createUserDto: any): Promise<User> {
    const createdUser = new this.userModel(createUserDto);
    return createdUser.save();
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({ email }).select('+passwordHash').exec();
  }

  async findById(id: string): Promise<User | null> {
    return this.userModel.findById(id).exec();
  }
}
