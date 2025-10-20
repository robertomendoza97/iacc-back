import { Test, TestingModule } from '@nestjs/testing';
import { GetUserService } from '../services';

describe('UserService', () => {
  let service: GetUserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GetUserService],
    }).compile();

    service = module.get<GetUserService>(GetUserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
