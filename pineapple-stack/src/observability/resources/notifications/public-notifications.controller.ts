import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicNotificationsService } from './public-notifications.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Notifications')
@Controller('public/notifications')
export class PublicNotificationsController {
  constructor(private readonly service: PublicNotificationsService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public notifications',
    description:
      'Unauthenticated read-only list for dashboard and observability use in Pineapple Stack.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000001",
            "appType": "PINEAPPLE",
            "recipientId": "00000000-0000-0000-0000-000000000010",
            "actorId": "00000000-0000-0000-0000-000000000011",
            "type": "LIKE",
            "entityType": "Record",
            "entityId": "00000000-0000-0000-0000-000000000020",
            "isRead": false,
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
    summary: 'Get public notification by id',
    description:
      'Returns { success: true, data: null } when the id does not exist or belongs to another application.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000001",
        "appType": "PINEAPPLE",
        "recipientId": "00000000-0000-0000-0000-000000000010",
        "actorId": "00000000-0000-0000-0000-000000000011",
        "type": "LIKE",
        "entityType": "Record",
        "entityId": "00000000-0000-0000-0000-000000000020",
        "isRead": false,
        "createdAt": "2026-09-18T00:00:00.000Z"
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
