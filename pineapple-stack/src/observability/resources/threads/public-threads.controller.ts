import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicThreadsService } from './public-threads.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Threads')
@Controller('public/threads')
export class PublicThreadsController {
  constructor(private readonly service: PublicThreadsService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public threads',
    description:
      'Unauthenticated read-only list for dashboard and observability use in Pineapple Stack.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000001",
            "userId": "00000000-0000-0000-0000-000000000010",
            "title": "How to deploy NestJS to Render?",
            "slug": "how-to-deploy-nestjs-to-render",
            "body": "Sharing deployment tips...",
            "category": "Backend",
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
    summary: 'Get public thread by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000001",
        "userId": "00000000-0000-0000-0000-000000000010",
        "title": "How to deploy NestJS to Render?",
        "slug": "how-to-deploy-nestjs-to-render",
        "body": "Sharing deployment tips...",
        "category": "Backend",
        "createdAt": "2026-09-18T00:00:00.000Z"
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
