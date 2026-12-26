import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicPostLikesService } from './public-post-likes.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Post Likes')
@Controller('public/post-likes')
export class PublicPostLikesController {
  constructor(private readonly service: PublicPostLikesService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public post likes',
    description:
      'Unauthenticated read-only list for dashboard and observability use in Codigram.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "postId": "00000000-0000-0000-0000-000000000001",
            "userId": "00000000-0000-0000-0000-000000000010",
            "createdAt": "2026-09-18T00:00:00.000Z"
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }
}
