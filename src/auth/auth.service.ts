import {
  BadRequestException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class AuthService {
  private users = [
    {
      id: 1,
      name: 'Andi Adinata',
      email: 'andi@maha5.id',
      password: 'hash_password',
      role: 'admin',
    },
  ];

  constructor(
    @Inject('NOTIFICATION_SERVICE') private readonly client: ClientProxy,
    private readonly jwtService: JwtService,
  ) {}

  register(dto: RegisterDto) {
    const existingUser = this.users.find((u) => u.email === dto.email);
    if (existingUser) throw new BadRequestException('Email sudah digunakan');

    const hashedPassword = bcrypt.hashSync(dto.password, 10);

    const newUser = {
      id: this.users.length + 1,
      name: dto.name,
      email: dto.email,
      password: hashedPassword,
      role: dto.role || 'user',
    };
    this.users.push(newUser);

    this.client.emit('send_welcome_email', {
      to: newUser.email,
      name: newUser.name,
      subject: 'Selamat Datang di Aplikasi kami!',
    });

    return { message: 'Registrasi berhasil', userId: newUser.id };
  }

  login(dto: LoginDto) {
    const user = this.users.find((u) => u.email === dto.email);
    if (!user) throw new UnauthorizedException('Email atau password salah');

    const isPasswordValid = bcrypt.compareSync(dto.password, user.password);
    if (!isPasswordValid)
      throw new UnauthorizedException('Email atau password salah');

    const payload = { sub: user.id, email: user.email, role: user.role };
    const accessToken = this.jwtService.sign(payload);

    return {
      message: 'Login berhasil',
      access_token: accessToken,
    };
  }
}
