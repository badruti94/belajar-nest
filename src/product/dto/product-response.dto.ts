import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ProductResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Mechanical Keyboard Wireless' })
  name: string;

  @ApiPropertyOptional({ example: 'Keyboard mechanical 75% RGB' })
  description?: string;

  @ApiProperty({ example: 850000 })
  price: number;

  @ApiProperty({ example: 15 })
  stock: number;

  @ApiProperty({ example: 'Electronics' })
  category: string;
}
