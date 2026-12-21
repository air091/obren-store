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
    if (existingUser) throw new ConflictException('Email already registered');
    const hashedPasswordBcrypt = await bcrypt.hash(password, 12);
    const user = await this.prismaService.users.create({
      data: {
        name,
        email,
        hashedPassword: hashedPasswordBcrypt,
        role: role as UserRoles,
        createdById: createdBy,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        createdBy: { select: { id: true, name: true } },
        createdAt: true,
        updatedAt: true,
      },
    });

    return user;
  }

  async findAll() {
    return await this.prismaService.users.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        createdBy: { select: { id: true, name: true } },
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async findOne(id: string) {
    const user = await this.prismaService.users.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        createdBy: { select: { id: true, name: true } },
        createdAt: true,
        updatedAt: true,
      },
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async findByEmail(email: string) {
    const user = await this.prismaService.users.findUnique({
      where: { email },
    });
    if (!user) return null;
    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const { name, email, password } = updateUserDto;
    await this.findOne(id);
    const user = await this.prismaService.users.update({
      where: { id },
      data: { name, email, password },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        createdBy: { select: { id: true, name: true } },
        createdAt: true,
        updatedAt: true,
      },
    });
    return user;
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prismaService.users.delete({ where: { id } });
  }
}
