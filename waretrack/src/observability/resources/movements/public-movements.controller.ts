import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicMovementsService } from './public-movements.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Movements')
@Controller('public/movements')
export class PublicMovementsController {
  constructor(private readonly service: PublicMovementsService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public stock movements',
    description:
      'Unauthenticated read-only list for dashboard and observability use in WareTrack.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000002",
            "stockId": "00000000-0000-0000-0000-000000000001",
            "type": "PURCHASE",
            "quantity": 50,
            "beforeQty": 70,
            "afterQty": 120,
            "reference": "INV-2026-001"
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public stock movement by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000002",
        "stockId": "00000000-0000-0000-0000-000000000001",
        "type": "PURCHASE",
        "quantity": 50,
        "beforeQty": 70,
        "afterQty": 120,
        "reference": "INV-2026-001"
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
