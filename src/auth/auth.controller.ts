import { Body, Controller, Post, UsePipes } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ZodValidationPipe } from 'src/common/pipes/zod-validation.pipe';
import * as registerDto from './dto/register.dto';
import * as loginDto from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @UsePipes(new ZodValidationPipe(registerDto.registerSchema))
  register(@Body() dto: registerDto.RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @UsePipes(new ZodValidationPipe(loginDto.loginSchema))
  login(@Body() dto: loginDto.LoginDto) {
    return this.authService.login(dto);
  }
}
