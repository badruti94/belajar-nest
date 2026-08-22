import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { ProductService } from './product.service';
import { ProductResponseDto } from './dto/product-response.dto';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { ZodValidationPipe } from 'src/common/pipes/zod-validation.pipe';
import {
  CreateProductDto,
  createProductSchema,
  UpdateProductDto,
  updateProductSchema,
} from './dto/create-product.dto';

@ApiTags('Products')
@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  @ApiOperation({
    summary: 'Mengambil daftar produk dengan search dan pagination',
  })
  @ApiQuery({
    name: 'search',
    required: false,
    description: 'Cari nama produk',
  })
  @ApiQuery({
    name: 'category',
    required: false,
    description: 'Filter kategori ',
  })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiOkResponse({ description: 'Daftar produk berhasil diambil' })
  findAll(
    @Query('search') search?: string,
    @Query('category') category?: string,
    @Query('page', ParseIntPipe) page = 1,
    @Query('limit', ParseIntPipe) limit = 10,
  ) {
    return this.productService.findAll(search, category, page, limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Mengambil detail produk berdasarkan ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiOkResponse({ type: ProductResponseDto })
  @ApiNotFoundResponse({ description: 'Produk tidak ditemukan' })
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.productService.findById(id);
  }

  @Post()
  @ApiBearerAuth('JWT-auth')
  @Roles(['admin'])
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiOperation({ summary: 'Membuat produk baru (Khusus Admin)' })
  @ApiCreatedResponse({
    description: 'Produk berhasil ditambahkan',
    type: ProductResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Validasi gagal' })
  @UsePipes(new ZodValidationPipe(createProductSchema))
  create(@Body() dto: CreateProductDto) {
    return this.productService.create(dto);
  }

  @Put(':id')
  @ApiBearerAuth('JWT-auth')
  @Roles(['admin'])
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiOperation({ summary: 'Mengubah data produk (Khusus Admin)' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiOkResponse({ type: ProductResponseDto })
  @ApiNotFoundResponse({ description: 'Produk tidak ditemukan' })
  @UsePipes(new ZodValidationPipe(updateProductSchema))
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProductDto) {
    return this.productService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth('JWT-auth')
  @Roles(['admin'])
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiOperation({ summary: 'Mengubah data produk (Khusus Admin)' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiOkResponse({ description: 'Produk berhasil dihapus' })
  @ApiNotFoundResponse({ description: 'Produk tidak ditemukan' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.productService.delete(id);
  }
}
