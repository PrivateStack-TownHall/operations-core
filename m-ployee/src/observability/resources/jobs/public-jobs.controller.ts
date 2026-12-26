import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicJobsService } from './public-jobs.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Jobs')
@Controller('public/jobs')
export class PublicJobsController {
  constructor(private readonly service: PublicJobsService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public jobs',
    description:
      'Unauthenticated read-only list for dashboard and observability use in M-ployee.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000030",
            "title": "Backend Engineer",
            "minSalary": 10000000,
            "maxSalary": 20000000
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public job by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000030",
        "title": "Backend Engineer",
        "minSalary": 10000000,
        "maxSalary": 20000000
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
