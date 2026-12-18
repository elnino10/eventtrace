import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { OrganisationsService } from './organisations.service';
import { CreateOrganisationDto } from './dto/create-organisation.dto';
import { PaginationQueryDto } from './dto/pagination-query.dto';

@Controller('organisations')
export class OrganisationsController {
  constructor(private readonly organisationsService: OrganisationsService) {}

  @Post()
  async create(@Body() dto: CreateOrganisationDto) {
    return this.organisationsService.create(dto);
  }

  @Get()
  async findAll(@Query() query: PaginationQueryDto) {
    return this.organisationsService.findAll(query.page, query.limit);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.organisationsService.findOne(id);
  }
}
