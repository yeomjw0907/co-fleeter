import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsNumber, IsString, ValidateNested } from 'class-validator';
import { BaseResponse, FUEL_TYPES, type TFuelType } from 'common';

export class FuelConsumption {
  @IsString()
  @ApiProperty()
  readonly machinery: string;
  @IsIn(Object.values(FUEL_TYPES))
  @ApiProperty({ enum: Object.values(FUEL_TYPES) })
  readonly fuel_type: TFuelType;
  @IsNumber()
  @ApiProperty()
  readonly intra_eu_consumption: number;
  @IsNumber()
  @ApiProperty()
  readonly extra_eu_consumption: number;
}

export class CalculateRequest {
  @ApiProperty({ type: [FuelConsumption] })
  @ValidateNested()
  @Type(() => FuelConsumption)
  readonly fuels: FuelConsumption[];
}

export class EU_ETS {
  @ApiProperty()
  readonly year: number;
  @ApiProperty()
  readonly CO2EQ_ton: number;
  @ApiProperty()
  readonly Cost_Euro: number;
  @ApiProperty()
  readonly Cost_USD: number;
}

export class CalculateEU_ETSResponse extends BaseResponse {
  @ApiProperty({ type: [EU_ETS] })
  readonly EU_ETS: EU_ETS[];
}

export class FuelEUMaritimePanelty {
  @ApiProperty()
  readonly year: number;
  @ApiProperty()
  readonly target_GHGIE: number;
  @ApiProperty()
  readonly compliance_balance: number;
  @ApiProperty()
  readonly penalty_Euro: number;
  @ApiProperty()
  readonly penalty_USD: number;
}

export class CalculateFuelEU_MaritimeResponse extends BaseResponse {
  @ApiProperty()
  readonly actual_GHGIE: number;
  @ApiProperty({ type: [FuelEUMaritimePanelty] })
  readonly penalties: FuelEUMaritimePanelty[];
}
