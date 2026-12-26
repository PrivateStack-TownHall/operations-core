import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { PublicDependentsService } from './public-dependents.service';
import {
  SwaggerInternalServerError,
  SwaggerSuccess,
} from '../../../common/swagger/swagger-response';

@ApiTags('Public Dependents')
@Controller('public/dependents')
export class PublicDependentsController {
  constructor(private readonly service: PublicDependentsService) {}

  @Get()
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get all public dependents',
    description:
      'Unauthenticated read-only list for dashboard and observability use in M-ployee.',
  })
  @SwaggerSuccess({
    success: true,
    data: [
      {
            "id": "00000000-0000-0000-0000-000000000002",
            "employeeId": "00000000-0000-0000-0000-000000000001",
            "firstName": "Jane",
            "lastName": "Doe",
            "relationship": "Spouse"
      },
    ],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @SwaggerInternalServerError()
  @ApiOperation({
    summary: 'Get public dependent by id',
    description:
      'Returns { success: true, data: null } when the id does not exist.',
  })
  @SwaggerSuccess({
    success: true,
    data: {
        "id": "00000000-0000-0000-0000-000000000002",
        "employeeId": "00000000-0000-0000-0000-000000000001",
        "firstName": "Jane",
        "lastName": "Doe",
        "relationship": "Spouse"
    },
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
