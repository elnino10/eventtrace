import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';

import {
  MembershipRole,
  OrganisationMembership,
} from './entities/organisation-memberships.entity';
import { CreateMembershipDto } from './dto/create-membership.dto';
import { FindOrganisationMembershipsDto } from './dto/find-organisation-memberships.dto';
import { FindUserMembershipsDto } from './dto/find-user-memberships.dto';

@Injectable()
export class OrganisationMembershipsService {
  constructor(
    @InjectRepository(OrganisationMembership)
    private readonly organisationMembershipsRepository: Repository<OrganisationMembership>,
  ) {}

  async create(body: CreateMembershipDto): Promise<OrganisationMembership> {
    const membership = this.organisationMembershipsRepository.create({
      user: { id: body.userId },
      organisation: { id: body.organisationId },
      role: body.role ?? MembershipRole.MEMBER,
    });

    return this.organisationMembershipsRepository.save(membership);
  }

  async findByOrganisation(query: FindOrganisationMembershipsDto) {
    const [memberships, count] =
      await this.organisationMembershipsRepository.findAndCount({
        skip: (query.page - 1) * query.limit,
        take: query.limit,
        where: {
          organisation: { id: query.organisationId, deletedAt: IsNull() },
        },
        relations: { user: true },
        order: { createdAt: 'ASC' },
      });

    return {
      metadata: {
        total: count,
        page: query.page,
        limit: query.limit,
        totalPages: Math.ceil(count / query.limit),
      },
      data: memberships,
    };
  }

  async findByUser(query: FindUserMembershipsDto) {
    const [memberships, count] =
      await this.organisationMembershipsRepository.findAndCount({
        skip: (query.page - 1) * query.limit,
        take: query.limit,
        where: {
          user: { id: query.userId },
          organisation: { deletedAt: IsNull() },
        },
        relations: { organisation: true },
        order: { createdAt: 'ASC' },
      });

    return {
      metadata: {
        total: count,
        page: query.page,
        limit: query.limit,
        totalPages: Math.ceil(count / query.limit),
      },
      data: memberships,
    };
  }
}
