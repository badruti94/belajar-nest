/* eslint-disable @typescript-eslint/unbound-method */
import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { UserService } from './user.service';

describe('UserController (Integration Test)', () => {
  let controller: UserController;
  let service: UserService;

  const mockUserService = {
    findAll: jest
      .fn()
      .mockResolvedValue([{ id: 1, name: 'Adelia', email: 'adelia@maha5.id' }]),
    findById: jest.fn().mockImplementation((id: number) => {
      return Promise.resolve({ id, name: 'Adelia', email: 'adelia@maha5.id' });
    }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: UserService,
          useValue: mockUserService,
        },
      ],
    }).compile();

    controller = module.get<UserController>(UserController);
    service = module.get<UserService>(UserService);
  });

  describe('GET /users', () => {
    it('should call userService.findAll', async () => {
      const result = await controller.getAllUsers();

      expect(service.findAll).toHaveBeenCalled();
      expect(result).toEqual([
        { id: 1, name: 'Adelia', email: 'adelia@maha5.id' },
      ]);
    });
  });

  describe('GET /users/:id', () => {
    it('should call userService.findById dengan ID number', async () => {
      const result = await controller.getUserById(1);

      expect(service.findById).toHaveBeenCalledWith(1);
      expect(result).toEqual({
        id: 1,
        name: 'Adelia',
        email: 'adelia@maha5.id',
      });
    });
  });
});
