import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicReviewsService } from './public-reviews.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Reviews')
@Controller('public/reviews')
export class PublicReviewsController {
  constructor(private readonly service: PublicReviewsService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public reviews',
    description:
      'Unauthenticated read-only list for dashboard and observability use in Leather Shelf.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000002",
            "userId": "00000000-0000-0000-0000-000000000010",
            "bookId": "00000000-0000-0000-0000-000000000001",
            "rating": 5,
            "comment": "Essential software engineering read"
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public review by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000002",
        "userId": "00000000-0000-0000-0000-000000000010",
        "bookId": "00000000-0000-0000-0000-000000000001",
        "rating": 5,
        "comment": "Essential software engineering read"
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
