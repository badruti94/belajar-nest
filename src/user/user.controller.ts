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
  Request,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import { UserService } from './user.service';
import * as createUserDto from './dto/create-user.dto';
import { ZodValidationPipe } from 'src/common/pipes/zod-validation.pipe';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { RolesGuard } from 'src/common/guards/roles.guard';
import * as auth from 'src/common/interface/auth';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ErrorResponseDto, UserResponseDto } from './dto/user-response.dto';

@ApiTags('Users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  @ApiBearerAuth('JWT-auth')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Mengambil profil user yang sedang login' })
  @ApiResponse({ status: 200, description: 'Profil user berhasil diambil.' })
  @ApiResponse({ status: 401, description: 'Unauthorized / Token tidak valid' })
  getProfile(@Request() req: auth.RequestWithUser) {
    return {
      message: 'Ini data profilmu',
      user: req.user,
    };
  }

  @Get()
  @ApiOperation({ summary: 'Mengambil seluruh daftar pengguna' })
  @ApiResponse({ status: 200, description: 'Daftar user berhasil diambil.' })
  getAllUsers() {
    return this.userService.findAll();
  }

  @Get('search')
  @ApiQuery({
    name: 'name',
    required: false,
    type: String,
    description: 'Kata kunci nama user yang dicari',
    example: 'Alia Adelia',
  })
  @ApiQuery({
    name: 'page',
    type: Number,
    description: 'Nomor halaman',
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    type: Number,
    description: 'Jumlah data per halaman',
    example: 10,
  })
  searchUser(@Query('name') name: string, @Query('limit') limit: string) {
    return `Mencari user bernama ${name} dengan batas ${limit} data`;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Mengambil data detail pengguna berdasarkan ID' })
  @ApiParam({ name: 'id', description: 'ID Pengguna', example: 1 })
  @ApiOkResponse({
    description: 'Data user berhasil ditemukan',
    type: UserResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'User tidak ditemukan',
    type: ErrorResponseDto,
  })
  @ApiInternalServerErrorResponse({
    description: 'Terjadi kesalahan pada server/database',
    type: ErrorResponseDto,
  })
  getUserById(@Param('id', ParseIntPipe) id: number) {
    return this.userService.findById(id);
  }

  @Post()
  @ApiOperation({ summary: 'Membuat user baru' })
  @ApiCreatedResponse({
    description: 'User berhasil dibuat',
    type: UserResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Payload tidak valid / Validasi Zod gagal',
    type: ErrorResponseDto,
  })
  @UsePipes(new ZodValidationPipe(createUserDto.createUserSchema))
  createUser(@Body() dto: createUserDto.CreateUserDto) {
    return this.userService.create(dto);
  }

  @Put(':id')
  updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(createUserDto.createUserSchema))
    dto: createUserDto.CreateUserDto,
  ) {
    return this.userService.update(id, dto);
  }

  @Delete(':id')
  @Roles(['admin'])
  @UseGuards(JwtAuthGuard, RolesGuard)
  deleteUser(@Param('id') id: string) {
    return { message: `User ID ${id} berhasil dihapus` };
  }
}
