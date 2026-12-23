import { Test, TestingModule } from '@nestjs/testing';
import { OrganisationMembershipsController } from './organisation-memberships.controller';

describe('OrganisationMembershipsController', () => {
  let controller: OrganisationMembershipsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrganisationMembershipsController],
    }).compile();

    controller = module.get<OrganisationMembershipsController>(OrganisationMembershipsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
