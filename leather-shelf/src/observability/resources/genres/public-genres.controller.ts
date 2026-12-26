import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicGenresService } from './public-genres.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Genres')
@Controller('public/genres')
export class PublicGenresController {
  constructor(private readonly service: PublicGenresService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public genres',
    description:
      'Unauthenticated read-only list for dashboard and observability use in Leather Shelf.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000030",
            "name": "Software Engineering"
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public genre by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000030",
        "name": "Software Engineering"
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
