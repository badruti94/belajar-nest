import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UsePipes,
} from '@nestjs/common';
import { UserService } from './user.service';
import * as createUserDto from './dto/create-user.dto';
import { ZodValidationPipe } from 'src/common/pipes/zod-validation.pipe';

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
}
