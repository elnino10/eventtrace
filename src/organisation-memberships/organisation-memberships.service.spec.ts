import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { OrganisationMembershipsService } from './organisation-memberships.service';
import {
  MembershipRole,
  OrganisationMembership,
} from './entities/organisation-memberships.entity';

describe('OrganisationMembershipsService', () => {
  let service: OrganisationMembershipsService;
  let repository: jest.Mocked<Partial<Repository<OrganisationMembership>>>;

  beforeEach(async () => {
    repository = {
      create: jest.fn(),
      save: jest.fn(),
      findAndCount: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrganisationMembershipsService,
        {
          provide: getRepositoryToken(OrganisationMembership),
          useValue: repository,
        },
      ],
    }).compile();

    service = module.get<OrganisationMembershipsService>(
      OrganisationMembershipsService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a new membership with the default MEMBER role', async () => {
    const userId = 'user-uuid';
    const organisationId = 'organisation-uuid';

    const membership = {
      user: { id: userId },
      organisation: { id: organisationId },
      role: MembershipRole.MEMBER,
    } as OrganisationMembership;

    jest.spyOn(repository, 'create').mockReturnValue(membership);
    jest.spyOn(repository, 'save').mockResolvedValue(membership);

    const result = await service.create({ userId, organisationId });

    expect(repository.create).toHaveBeenCalledWith({
      user: { id: userId },
      organisation: { id: organisationId },
      role: MembershipRole.MEMBER,
    });
    expect(repository.save).toHaveBeenCalledWith(membership);
    expect(result).toEqual(membership);
  });

  it('should create a new membership with a specified role', async () => {
    const membership = {
      user: { id: 'user-uuid' },
      organisation: { id: 'organisation-uuid' },
      role: MembershipRole.ADMIN,
    } as OrganisationMembership;

    jest.spyOn(repository, 'create').mockReturnValue(membership);
    jest.spyOn(repository, 'save').mockResolvedValue(membership);

    const result = await service.create({
      userId: 'user-uuid',
      organisationId: 'organisation-uuid',
      role: MembershipRole.ADMIN,
    });

    expect(repository.create).toHaveBeenCalledWith({
      user: { id: 'user-uuid' },
      organisation: { id: 'organisation-uuid' },
      role: MembershipRole.ADMIN,
    });
    expect(repository.save).toHaveBeenCalledWith(membership);
    expect(result.role).toEqual(MembershipRole.ADMIN);
  });

  it('should return paginated memberships for an organisation', async () => {
    const query = { organisationId: 'org-uuid', page: 1, limit: 20 };

    const memberships = [
      {
        id: 'membership-1',
        user: { id: 'user-1' },
        organisation: { id: 'org-uuid' },
      },
      {
        id: 'membership-2',
        user: { id: 'user-2' },
        organisation: { id: 'org-uuid' },
      },
    ] as OrganisationMembership[];

    jest
      .spyOn(repository, 'findAndCount')
      .mockResolvedValue([memberships, memberships.length]);

    const result = await service.findByOrganisation(query);

    expect(repository.findAndCount).toHaveBeenCalledWith({
      skip: 0,
      take: 20,
      where: {
        organisation: {
          id: query.organisationId,
          deletedAt: expect.anything(),
        },
      },
      relations: { user: true },
      order: { createdAt: 'ASC' },
    });

    expect(result.metadata.total).toEqual(2);
    expect(result.metadata.page).toEqual(1);
    expect(result.metadata.limit).toEqual(20);
    expect(result.metadata.totalPages).toEqual(1);
    expect(result.data).toEqual([
      {
        id: 'membership-1',
        user: { id: 'user-1' },
        organisation: { id: 'org-uuid' },
      },
      {
        id: 'membership-2',
        user: { id: 'user-2' },
        organisation: { id: 'org-uuid' },
      },
    ]);
  });

  it('should return paginated memberships for a user', async () => {
    const query = { userId: 'user-uuid', page: 1, limit: 20 };

    const memberships = [
      {
        id: 'membership-1',
        user: { id: 'user-uuid' },
        organisation: { id: 'org-1', name: 'EventTrace', deletedAt: null },
        role: MembershipRole.OWNER,
      },
      {
        id: 'membership-2',
        user: { id: 'user-uuid' },
        organisation: { id: 'org-2', name: 'Another Org', deletedAt: null },
        role: MembershipRole.MEMBER,
      },
    ] as OrganisationMembership[];

    jest
      .spyOn(repository, 'findAndCount')
      .mockResolvedValue([memberships, memberships.length]);

    const result = await service.findByUser(query);

    expect(repository.findAndCount).toHaveBeenCalledWith({
      skip: 0,
      take: 20,
      where: {
        user: {
          id: query.userId,
        },
        organisation: {
          deletedAt: expect.anything(),
        },
      },
      relations: { organisation: true },
      order: { createdAt: 'ASC' },
    });

    expect(result.metadata.total).toEqual(2);
    expect(result.metadata.page).toEqual(1);
    expect(result.metadata.limit).toEqual(20);
    expect(result.metadata.totalPages).toEqual(1);
    expect(result.data).toEqual([
      {
        id: 'membership-1',
        user: { id: 'user-uuid' },
        organisation: { id: 'org-1', name: 'EventTrace', deletedAt: null },
        role: MembershipRole.OWNER,
      },
      {
        id: 'membership-2',
        user: { id: 'user-uuid' },
        organisation: { id: 'org-2', name: 'Another Org', deletedAt: null },
        role: MembershipRole.MEMBER,
      },
    ]);
  });

  it('should calculate pagination metadata correctly', async () => {
    const query = { userId: 'user-uuid', page: 2, limit: 5 };

    jest.spyOn(repository, 'findAndCount').mockResolvedValue([[], 12]);

    const result = await service.findByUser(query);

    expect(repository.findAndCount).toHaveBeenCalledWith(
      expect.objectContaining({
        skip: 5,
        take: 5,
      }),
    );
    expect(result.metadata.total).toEqual(12);
    expect(result.metadata.page).toEqual(2);
    expect(result.metadata.limit).toEqual(5);
    expect(result.metadata.totalPages).toEqual(3);
  });
});
