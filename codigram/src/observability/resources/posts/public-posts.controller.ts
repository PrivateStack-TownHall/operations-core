import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicPostsService } from './public-posts.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Posts')
@Controller('public/posts')
export class PublicPostsController {
  constructor(private readonly service: PublicPostsService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public posts',
    description:
      'Unauthenticated read-only list for dashboard and observability use in Codigram.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000001",
            "userId": "00000000-0000-0000-0000-000000000010",
            "categoryId": "00000000-0000-0000-0000-000000000020",
            "caption": "Morning coffee and clean code",
            "imageUrl": "https://example.com/post.jpg",
            "createdAt": "2026-09-18T00:00:00.000Z"
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public post by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000001",
        "userId": "00000000-0000-0000-0000-000000000010",
        "categoryId": "00000000-0000-0000-0000-000000000020",
        "caption": "Morning coffee and clean code",
        "imageUrl": "https://example.com/post.jpg",
        "createdAt": "2026-09-18T00:00:00.000Z"
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
