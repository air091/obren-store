import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RequestLoginDto } from './dtos/request-login.dto.js';
import { RequestRegisterDto } from './dtos/request-register.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import {
  type AuthenticatedUser,
  CurrentUser,
} from './decorators/current-user.decorator.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() body: RequestLoginDto) {
    return this.authService.login(body);
  }

  @Post('register')
  register(@Body() body: RequestRegisterDto) {
    return this.authService.register(body);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMe(@CurrentUser() user: AuthenticatedUser) {
    return user;
  }
}
