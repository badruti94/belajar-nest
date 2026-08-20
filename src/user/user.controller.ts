import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getAllUsers() {
    return this.userService.findAll();
  }

  @Get('search')
  searchUser(@Query('name') name: string, @Query('limit') limit: string) {
    return `Mencari user bernama ${name} dengan batas ${limit} data`;
  }

  @Get(':id')
  getUserById(@Param('id') id: string) {
    return this.userService.findById(Number(id));
  }

  @Post()
  createUser(@Body() dto: CreateUserDto) {
    return this.userService.create(dto);
  }

  @Put(':id')
  updateUser(@Param('id') id: string, @Body() dto: CreateUserDto) {
    return this.userService.update(Number(id), dto);
  }
}
