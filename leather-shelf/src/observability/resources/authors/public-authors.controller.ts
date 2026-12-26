import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicAuthorsService } from './public-authors.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Authors')
@Controller('public/authors')
export class PublicAuthorsController {
  constructor(private readonly service: PublicAuthorsService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public authors',
    description:
      'Unauthenticated read-only list for dashboard and observability use in Leather Shelf.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000003",
            "name": "Robert C. Martin",
            "bio": "Software engineer and author"
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public author by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000003",
        "name": "Robert C. Martin",
        "bio": "Software engineer and author"
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
