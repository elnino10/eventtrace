import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';

import { Organisation } from './entities/organisation.entity';
import { CreateOrganisationDto } from './dto/create-organisation.dto';
import { PaginationQueryDto } from './dto/pagination-query.dto';

@Injectable()
export class OrganisationsService {
  constructor(
    @InjectRepository(Organisation)
    private readonly organisationRepository: Repository<Organisation>,
  ) {}

  async create(body: CreateOrganisationDto): Promise<Organisation> {
    const organisation = this.organisationRepository.create({
      name: body.name,
    });
    return this.organisationRepository.save(organisation);
  }

  async findOne(id: string): Promise<Organisation> {
    const organisation = await this.organisationRepository.findOne({
      where: {
        id,
        deletedAt: IsNull(),
      },
    });

    if (!organisation) {
      throw new NotFoundException(`Organisation with ID ${id} not found`);
    }

    return organisation;
  }

  async findAll(query: PaginationQueryDto) {
    const [organisations, total] =
      await this.organisationRepository.findAndCount({
        skip: (query.page - 1) * query.limit,
        take: query.limit,
        order: {
          createdAt: 'DESC',
        },
        where: {
          deletedAt: IsNull(),
        },
      });

    return {
      metadata: {
        total,
        page: query.page,
        limit: query.limit,
        totalPages: Math.ceil(total / query.limit),
      },
      data: organisations,
    };
  }
}
