import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicThreadLikesService } from './public-thread-likes.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Thread Likes')
@Controller('public/thread-likes')
export class PublicThreadLikesController {
  constructor(private readonly service: PublicThreadLikesService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public thread likes',
    description:
      'Unauthenticated read-only list for dashboard and observability use in Pineapple Stack.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000003",
            "threadId": "00000000-0000-0000-0000-000000000001",
            "userId": "00000000-0000-0000-0000-000000000010",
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
    summary: 'Get public thread like by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000003",
        "threadId": "00000000-0000-0000-0000-000000000001",
        "userId": "00000000-0000-0000-0000-000000000010",
        "createdAt": "2026-09-18T00:00:00.000Z"
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
