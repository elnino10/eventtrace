import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { OrganisationsService } from './organisations.service';
import { CreateOrganisationDto } from './dto/create-organisation.dto';
import { PaginationQueryDto } from './dto/pagination-query.dto';

@Controller('organisations')
export class OrganisationsController {
  constructor(private readonly organisationsService: OrganisationsService) {}

  @Post()
  async create(@Body() body: CreateOrganisationDto) {
    return this.organisationsService.create(body);
  }

  @Get()
  async findAll(@Query() query: PaginationQueryDto) {
    return this.organisationsService.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.organisationsService.findOne(id);
  }
}
