import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import bcrypt from 'bcrypt';
import { UserRoles } from '../generated/prisma/enums.js';

@Injectable()
export class UsersService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    const { name, email, password, role, createdBy } = createUserDto;

    if (!name) throw new BadRequestException('Name is required');
    if (!email) throw new BadRequestException('Email is required');
    if (!password) throw new BadRequestException('Password is required');
    if (!role) throw new BadRequestException('Role is required');

    const existingUser = await this.prismaService.users.findUnique({
      where: { email },
    });
    if (existingUser) throw new ConflictException('Email already registered.');
    const hashedPasswordBcrypt = await bcrypt.hash(password, 12);
    const user = await this.prismaService.users.create({
      data: {
        name,
        email,
        hashedPassword: hashedPasswordBcrypt,
        role: role as UserRoles,
        createdById: createdBy,
      },
    });

    const { hashedPassword, ...safeUser } = user;

    return safeUser;
  }

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
