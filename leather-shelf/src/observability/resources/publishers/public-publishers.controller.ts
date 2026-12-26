import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicPublishersService } from './public-publishers.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Publishers')
@Controller('public/publishers')
export class PublicPublishersController {
  constructor(private readonly service: PublicPublishersService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public publishers',
    description:
      'Unauthenticated read-only list for dashboard and observability use in Leather Shelf.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000020",
            "name": "Prentice Hall",
            "website": "https://www.pearson.com"
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public publisher by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000020",
        "name": "Prentice Hall",
        "website": "https://www.pearson.com"
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
