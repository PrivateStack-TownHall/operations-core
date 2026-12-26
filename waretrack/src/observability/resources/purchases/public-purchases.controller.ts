import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicPurchasesService } from './public-purchases.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Purchases')
@Controller('public/purchases')
export class PublicPurchasesController {
  constructor(private readonly service: PublicPurchasesService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public purchases',
    description:
      'Unauthenticated read-only list for dashboard and observability use in WareTrack.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000003",
            "supplierId": "00000000-0000-0000-0000-000000000030",
            "invoice": "INV-2026-001",
            "status": "PENDING",
            "total": 2500000
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public purchase by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000003",
        "supplierId": "00000000-0000-0000-0000-000000000030",
        "invoice": "INV-2026-001",
        "status": "PENDING",
        "total": 2500000
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
