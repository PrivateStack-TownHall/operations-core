import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicSettingsService } from './public-settings.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Settings')
@Controller('public/settings')
export class PublicSettingsController {
  constructor(private readonly service: PublicSettingsService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public settings',
    description:
      'Unauthenticated read-only list for dashboard and observability use in WareTrack.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000005",
            "warehouseName": "Central Warehouse",
            "warehouseCode": "WH-01",
            "warehouseAddress": "Jakarta Industrial Estate",
            "warehouseCapacity": 10000,
            "lowStockAlert": true
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public setting by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000005",
        "warehouseName": "Central Warehouse",
        "warehouseCode": "WH-01",
        "warehouseAddress": "Jakarta Industrial Estate",
        "warehouseCapacity": 10000,
        "lowStockAlert": true
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
