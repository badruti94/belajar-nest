import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import z from 'zod/v3';

export const createProductSchema = z.object({
  name: z.string().min(3),
  description: z.string().optional(),
  price: z.number().positive(),
  stock: z.number().int().nonnegative().default(10),
  category: z.string().min(1),
});

export const updateProductSchema = createProductSchema.partial();

export class CreateProductDto {
  @ApiProperty({
    example: 'Mechanical Keyboard Wireless',
    description: 'Nama Produk',
  })
  name: string;

  @ApiPropertyOptional({
    example: 'Keyboard mechanical 75% RGB',
    description: 'Deskripsi produk',
  })
  description?: string;

  @ApiProperty({ example: 850000, description: 'Harga produk dalam IDR' })
  price: number;

  @ApiProperty({ example: 15, description: 'Jumlah stok barang' })
  stock: number;

  @ApiProperty({ example: 'Electronics', description: 'Kategori produk' })
  category: string;
}

export class UpdateProductDto implements Partial<CreateProductDto> {
  @ApiProperty({ example: 'Mechanical Keyboard Wireless' })
  name?: string | undefined;

  @ApiPropertyOptional({ example: 'Keyboard mechanical 75% RGB' })
  description?: string | undefined;

  @ApiProperty({ example: 850000 })
  price?: number | undefined;

  @ApiProperty({ example: 15 })
  stock?: number | undefined;

  @ApiProperty({ example: 'Electronics' })
  category?: string | undefined;
}
