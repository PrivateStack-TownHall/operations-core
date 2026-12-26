import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { AppService } from './app.service';
import { SwaggerSuccess } from './common/swagger/swagger-response';

@ApiTags('App')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({
    summary: 'API Info',
    description: 'Basic info about the Leather Shelf API',
  })
  @SwaggerSuccess({
    success: true,
    message: 'Leather Shelf API',
  })
  getHello(): { message: string } {
    return {
      message: this.appService.getHello(),
    };
  }
}
