import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';

import { Organisation } from './entities/organisation.entity';
import { CreateOrganisationDto } from './dto/create-organisation.dto';

@Injectable()
export class OrganisationsService {
  constructor(
    @InjectRepository(Organisation)
    private readonly organisationRepository: Repository<Organisation>,
  ) {}

  async create(dto: CreateOrganisationDto): Promise<Organisation> {
    const organisation = this.organisationRepository.create({
      name: dto.name,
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

  async findAll(page = 1, limit = 10) {
    const [organisations, total] =
      await this.organisationRepository.findAndCount({
        skip: (page - 1) * limit,
        take: limit,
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
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
      data: organisations,
    };
  }
}
