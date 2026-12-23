import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { OrganisationMembershipsService } from './organisation-memberships.service';
import { OrganisationMembership } from './entities/organisation-memberships.entity';
import { OrganisationMembershipsController } from './organisation-memberships.controller';

@Module({
  imports: [TypeOrmModule.forFeature([OrganisationMembership])],
  providers: [OrganisationMembershipsService],
  exports: [OrganisationMembershipsService],
  controllers: [OrganisationMembershipsController],
})
export class OrganisationMembershipsModule {}
