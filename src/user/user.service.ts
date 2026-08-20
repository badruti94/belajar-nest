import { Injectable, NotFoundException } from '@nestjs/common';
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
    const user = this.users.find((user) => user.id === id);
    if (!user)
      throw new NotFoundException(`User dengan ID ${id} tidak ditemukan.`);

    return user;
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
    if (index === -1)
      throw new NotFoundException(`User dengan ID ${id} tidak ditemukan.`);

    const oldUser = this.users[index];
    const updatedUser = {
      ...oldUser,
      ...dto,
    };
    this.users[index] = updatedUser;
    return updatedUser;
  }
}
