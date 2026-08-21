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

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getProfile(@Request() req: auth.RequestWithUser) {
    return {
      message: 'Ini data profilmu',
      user: req.user,
    };
  }

  @Get()
  getAllUsers() {
    return this.userService.findAll();
  }

  @Get('search')
  searchUser(@Query('name') name: string, @Query('limit') limit: string) {
    return `Mencari user bernama ${name} dengan batas ${limit} data`;
  }

  @Get(':id')
  getUserById(@Param('id', ParseIntPipe) id: number) {
    return this.userService.findById(id);
  }

  @Post()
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
