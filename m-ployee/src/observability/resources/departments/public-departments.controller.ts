import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicDepartmentsService } from './public-departments.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Departments')
@Controller('public/departments')
export class PublicDepartmentsController {
  constructor(private readonly service: PublicDepartmentsService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public departments',
    description:
      'Unauthenticated read-only list for dashboard and observability use in M-ployee.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000020",
            "locationId": "00000000-0000-0000-0000-000000000040",
            "name": "Engineering"
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public department by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000020",
        "locationId": "00000000-0000-0000-0000-000000000040",
        "name": "Engineering"
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
