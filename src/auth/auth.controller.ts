import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RequestLoginDto } from './dtos/request-login.dto.js';
import { RequestRegisterDto } from './dtos/request-register.dto.js';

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
}
