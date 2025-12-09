import { Body, Controller, Post } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import { ERROR_CODE, IsPublic } from 'common';
import { CalculateEU_ETSResponse, CalculateFuelEU_MaritimeResponse, CalculateRequest } from './calculate.dto.js';
import { CalculateService } from './calculate.service.js';

@Controller({ path: 'calculate', version: '1' })
export class CalculateController {
  constructor(readonly calculateService: CalculateService) {}

  @IsPublic()
  @Post('EU_ETS')
  @ApiResponse({ type: CalculateEU_ETSResponse })
  async Eu(@Body() body: CalculateRequest): Promise<CalculateEU_ETSResponse> {
    const result = this.calculateService.calculateEU_ETS(body.fuels);
    return { error: ERROR_CODE.OK, EU_ETS: result };
  }

  @IsPublic()
  @Post('FuelEU_Maritime')
  @ApiResponse({ type: CalculateFuelEU_MaritimeResponse })
  async sendEmail(@Body() body: CalculateRequest): Promise<CalculateFuelEU_MaritimeResponse> {
    const { penalties, actualGHGIE } = this.calculateService.calculateFuelEUMaritime(body.fuels);
    return { error: ERROR_CODE.OK, actual_GHGIE: actualGHGIE, penalties };
  }
}
