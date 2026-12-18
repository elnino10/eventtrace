import { Test, TestingModule } from '@nestjs/testing';
import { OrganisationMembershipsService } from './organisation-memberships.service';

describe('OrganisationMembershipsService', () => {
  let service: OrganisationMembershipsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OrganisationMembershipsService],
    }).compile();

    service = module.get<OrganisationMembershipsService>(OrganisationMembershipsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
