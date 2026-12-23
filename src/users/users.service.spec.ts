import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { PasswordHasherService } from './password-hasher.service';

describe('UsersService', () => {
  let service: UsersService;

  let repository: {
    findOne: jest.Mock;
    create: jest.Mock;
    save: jest.Mock;
  };

  let passwordHasher: {
    hash: jest.Mock;
  };

  beforeEach(async () => {
    repository = {
      findOne: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
    };

    passwordHasher = {
      hash: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: repository,
        },
        {
          provide: PasswordHasherService,
          useValue: passwordHasher,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should register a user successfully', async () => {
    const savedUser = {
      id: 'user-uuid-123',
      email: 'joe@example.com',
      createdAt: new Date(),
    } as User;

    repository.findOne.mockResolvedValue(null);
    passwordHasher.hash.mockResolvedValue('hashed-password');

    repository.create.mockReturnValue({
      email: 'joe@example.com',
      passwordHash: 'hashed-password',
    });

    repository.save.mockResolvedValue(savedUser);

    const result = await service.create({
      email: 'joe@example.com',
      password: 'secure-password-123',
    });

    expect(repository.findOne).toHaveBeenCalledWith({
      where: { email: 'joe@example.com' },
    });

    expect(passwordHasher.hash).toHaveBeenCalledWith('secure-password-123');

    expect(repository.create).toHaveBeenCalledWith({
      email: 'joe@example.com',
      passwordHash: 'hashed-password',
    });

    expect(repository.save).toHaveBeenCalled();

    expect(result).toEqual({
      id: 'user-uuid-123',
      email: 'joe@example.com',
      createdAt: savedUser.createdAt,
    });

    expect(result).not.toHaveProperty('passwordHash');
  });
});
