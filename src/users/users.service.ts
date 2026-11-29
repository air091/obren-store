import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    let { name, email, password, role } = createUserDto;
    // validate email
    email = email.toLowerCase().trim();
    const existingUser = await this.prismaService.user.findUnique({
      where: { email },
    });
    if (existingUser) throw new ConflictException('Email already exists');
    // create user
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await this.prismaService.user.create({
      data: {
        name,
        email,
        hashedPassword,
        role,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return { message: 'User created successfully', user };
  }

  async findAll() {
    const users = await this.prismaService.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    return { message: 'Users fetched successfully', users };
  }

  async findOne(id: string) {
    const user = await this.prismaService.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    if (!user) throw new NotFoundException('User not found');
    return { message: 'User fetched successfully', user };
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    let { name, email, password, role } = updateUserDto;
    await this.findOne(id);
    if (email !== undefined) {
      email = email.toLowerCase().trim();
      const existingUser = await this.prismaService.user.findUnique({
        where: { email },
      });
      if (existingUser && existingUser.id !== id)
        throw new ConflictException('Email already exists');
    }

    let hashedPassword: string | undefined;
    if (password != undefined) {
      hashedPassword = await bcrypt.hash(password, 12);
    }

    const user = await this.prismaService.user.update({
      where: { id },
      data: {
        name,
        email,
        hashedPassword,
        role,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return { message: 'User updated successfully', user };
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prismaService.user.delete({ where: { id } });
  }
}
