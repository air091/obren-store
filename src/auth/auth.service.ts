import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RequestLoginDto } from './dtos/request-login.dto.js';
import bcrypt from 'bcrypt';
import { RequestRegisterDto } from './dtos/request-register.dto.js';

@Injectable()
export class AuthService {
  constructor(private readonly prismaService: PrismaService) {}

  async register(requestRegisterDto: RequestRegisterDto) {
    const { name, email, password } = requestRegisterDto;
    // check email
    const existingUser = await this.prismaService.user.findUnique({
      where: { email },
    });
    if (existingUser) throw new ConflictException('Email already exists');

    // hash password
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await this.prismaService.user.create({
      data: {
        name,
        email,
        hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    return { message: 'Register successfully', user };
  }

  async login(requestLoginDto: RequestLoginDto) {
    let { email, password } = requestLoginDto;
    // check user by email
    const user = await this.prismaService.user.findUnique({ where: { email } });

    if (!user)
      throw new UnauthorizedException('Email or password is incorrect');

    // check user password
    const isMatch = await bcrypt.compare(password, user.hashedPassword);
    if (!isMatch)
      throw new UnauthorizedException('Email or password is incorrect');

    const { hashedPassword, ...safeUser } = { ...user };

    return { message: 'User log in successfully', user: safeUser };
  }
}
