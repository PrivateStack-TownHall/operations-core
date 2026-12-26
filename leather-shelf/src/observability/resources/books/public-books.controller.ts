import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicBooksService } from './public-books.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Books')
@Controller('public/books')
export class PublicBooksController {
  constructor(private readonly service: PublicBooksService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public books',
    description:
      'Unauthenticated read-only list for dashboard and observability use in Leather Shelf.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000001",
            "publisherId": "00000000-0000-0000-0000-000000000020",
            "title": "Clean Architecture",
            "isbn": "978-0134494166",
            "publishedYear": 2017,
            "totalCopies": 5
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public book by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000001",
        "publisherId": "00000000-0000-0000-0000-000000000020",
        "title": "Clean Architecture",
        "isbn": "978-0134494166",
        "publishedYear": 2017,
        "totalCopies": 5
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
