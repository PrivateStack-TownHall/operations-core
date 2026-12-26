import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicThreadStarsService } from './public-thread-stars.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Thread Stars')
@Controller('public/thread-stars')
export class PublicThreadStarsController {
  constructor(private readonly service: PublicThreadStarsService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public thread stars',
    description:
      'Unauthenticated read-only list for dashboard and observability use in Pineapple Stack.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000004",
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
    summary: 'Get public thread star by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000004",
        "threadId": "00000000-0000-0000-0000-000000000001",
        "userId": "00000000-0000-0000-0000-000000000010",
        "createdAt": "2026-09-18T00:00:00.000Z"
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
