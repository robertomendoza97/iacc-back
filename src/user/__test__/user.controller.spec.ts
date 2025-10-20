import { Test, TestingModule } from '@nestjs/testing';
import { CreateUserController } from '../controllers/create-user.controller';
import { GetUserService } from '../services';

describe('UserController', () => {
  let controller: CreateUserController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CreateUserController],
      providers: [GetUserService],
    }).compile();

    controller = module.get<CreateUserController>(CreateUserController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
