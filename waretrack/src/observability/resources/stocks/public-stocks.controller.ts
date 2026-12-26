import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicStocksService } from './public-stocks.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Stocks')
@Controller('public/stocks')
export class PublicStocksController {
  constructor(private readonly service: PublicStocksService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public stocks',
    description:
      'Unauthenticated read-only list for dashboard and observability use in WareTrack.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000001",
            "warehouseId": "00000000-0000-0000-0000-000000000010",
            "productId": "00000000-0000-0000-0000-000000000020",
            "quantity": 120,
            "reserved": 10
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public stock by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000001",
        "warehouseId": "00000000-0000-0000-0000-000000000010",
        "productId": "00000000-0000-0000-0000-000000000020",
        "quantity": 120,
        "reserved": 10
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
