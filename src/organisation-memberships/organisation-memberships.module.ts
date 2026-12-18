import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { OrganisationMembershipsService } from './organisation-memberships.service';
import { OrganisationMembership } from './entities/organisation-memberships.entity';

@Module({
  imports: [TypeOrmModule.forFeature([OrganisationMembership])],
  providers: [OrganisationMembershipsService],
})
export class OrganisationMembershipsModule {}
