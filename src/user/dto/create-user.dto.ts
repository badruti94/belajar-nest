import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import z from 'zod/v3';

export const createUserSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['admin', 'user']).default('user'),
});

export class CreateUserDto {
  @ApiProperty({
    description: 'Nama lengkap pengguna',
    example: 'Adelia Putri',
    minLength: 3,
  })
  name: string;

  @ApiProperty({
    description: 'Email aktif pengguna',
    example: 'adelia@gmail.com',
  })
  email: string;

  @ApiProperty({
    description: 'Password pengguna',
    example: 'secretpassword123',
    minLength: 6,
  })
  password: string;

  @ApiPropertyOptional({
    description: 'Role akses pengguna',
    example: 'user',
    enum: ['admin', 'user'],
    default: 'user',
  })
  role?: 'admin' | 'user';
}
