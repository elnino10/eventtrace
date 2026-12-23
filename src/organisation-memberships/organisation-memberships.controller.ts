import { Body, Controller, Get, Post, Query } from '@nestjs/common';

import { OrganisationMembershipsService } from './organisation-memberships.service';
import { CreateMembershipDto } from './dto/create-membership.dto';
import { FindOrganisationMembershipsDto } from './dto/find-organisation-memberships.dto';
import { FindUserMembershipsDto } from './dto/find-user-memberships.dto';

@Controller('memberships')
export class OrganisationMembershipsController {
  constructor(
    private readonly organisationMembershipsService: OrganisationMembershipsService,
  ) {}

  @Post()
  async create(
    @Body()
    body: CreateMembershipDto,
  ) {
    return this.organisationMembershipsService.create(body);
  }

  @Get('organisation')
  async findByOrganisation(@Query() query: FindOrganisationMembershipsDto) {
    return this.organisationMembershipsService.findByOrganisation(query);
  }

  @Get('user')
  async findByUser(@Query() query: FindUserMembershipsDto) {
    return this.organisationMembershipsService.findByUser(query);
  }
}
