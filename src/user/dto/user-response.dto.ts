import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Alia Adelia' })
  name: string;

  @ApiProperty({ example: 'alia@maha5.id' })
  email: string;

  @ApiProperty({ example: 'user', enum: ['admin', 'user'] })
  role?: string;
}

export class ErrorResponseDto {
  @ApiProperty({ example: false })
  success: boolean;

  @ApiProperty({ example: 400 })
  statusCode: number;

  @ApiProperty({ example: '/users/search' })
  path: string;

  @ApiProperty({ example: { message: 'Validasi gagal' } })
  error: any;
}
