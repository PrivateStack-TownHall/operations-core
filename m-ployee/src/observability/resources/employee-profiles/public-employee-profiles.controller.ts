import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicEmployeeProfilesService } from './public-employee-profiles.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Employee Profiles')
@Controller('public/employee-profiles')
export class PublicEmployeeProfilesController {
  constructor(private readonly service: PublicEmployeeProfilesService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public employee profiles',
    description:
      'Unauthenticated read-only list for dashboard and observability use in M-ployee.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000001",
            "userId": "00000000-0000-0000-0000-000000000010",
            "departmentId": "00000000-0000-0000-0000-000000000020",
            "jobId": "00000000-0000-0000-0000-000000000030",
            "phoneNumber": "+628123456789",
            "hireDate": "2025-01-15T00:00:00.000Z",
            "salary": 12000000
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public employee profile by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000001",
        "userId": "00000000-0000-0000-0000-000000000010",
        "departmentId": "00000000-0000-0000-0000-000000000020",
        "jobId": "00000000-0000-0000-0000-000000000030",
        "phoneNumber": "+628123456789",
        "hireDate": "2025-01-15T00:00:00.000Z",
        "salary": 12000000
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
