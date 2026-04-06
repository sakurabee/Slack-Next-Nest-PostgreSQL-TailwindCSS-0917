import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { UserAuthService } from './services/user-auth.service';
import { UserCrudService } from './services/user-crud.service';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: UserAuthService,
          useValue: {},
        },
        {
          provide: UserCrudService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});