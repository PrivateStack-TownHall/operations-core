import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicPostCommentsService } from './public-post-comments.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Post Comments')
@Controller('public/post-comments')
export class PublicPostCommentsController {
  constructor(private readonly service: PublicPostCommentsService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public post comments',
    description:
      'Unauthenticated read-only list for dashboard and observability use in Codigram.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000002",
            "postId": "00000000-0000-0000-0000-000000000001",
            "userId": "00000000-0000-0000-0000-000000000010",
            "message": "Nice shot!",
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
    summary: 'Get public post comment by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000002",
        "postId": "00000000-0000-0000-0000-000000000001",
        "userId": "00000000-0000-0000-0000-000000000010",
        "message": "Nice shot!",
        "createdAt": "2026-09-18T00:00:00.000Z"
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
