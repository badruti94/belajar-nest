import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UserService {
  private users = [
    { id: 1, name: 'Alia Adelia', role: 'Manusia' },
    { id: 2, name: 'Lumi Celestia', role: 'Manusia' },
  ];

  findAll() {
    return this.users;
  }

  findById(id: number) {
    return this.users.filter((user) => user.id === id)[0];
  }

  create(dto: CreateUserDto) {
    const newUser = {
      id: this.users.length + 1,
      ...dto,
    };

    this.users.push(newUser);
    return newUser;
  }

  update(id: number, dto: CreateUserDto) {
    const index = this.users.findIndex((user) => user.id === id);
    const oldUser = this.users[index];
    const updatedUser = {
      ...oldUser,
      ...dto,
    };
    this.users[index] = updatedUser;
    return updatedUser;
  }
}
