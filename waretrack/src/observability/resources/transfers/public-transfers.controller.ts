import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicTransfersService } from './public-transfers.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Transfers')
@Controller('public/transfers')
export class PublicTransfersController {
  constructor(private readonly service: PublicTransfersService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public transfers',
    description:
      'Unauthenticated read-only list for dashboard and observability use in WareTrack.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000004",
            "code": "TRF-2026-001",
            "fromWarehouseId": "00000000-0000-0000-0000-000000000010",
            "toWarehouseId": "00000000-0000-0000-0000-000000000011",
            "status": "PENDING"
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public transfer by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000004",
        "code": "TRF-2026-001",
        "fromWarehouseId": "00000000-0000-0000-0000-000000000010",
        "toWarehouseId": "00000000-0000-0000-0000-000000000011",
        "status": "PENDING"
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
