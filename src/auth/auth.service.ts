import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RequestLoginDto } from './dtos/request-login.dto.js';
import bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private readonly prismaService: PrismaService) {}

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
