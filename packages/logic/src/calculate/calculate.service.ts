import { Injectable } from '@nestjs/common';
import {
  EUA_COST,
  EUR_TO_USD,
  GWP100,
  getFuelCH4CfValue,
  getFuelCO2CfValue,
  getFuelLCVValue,
  getFuelN2OCfValue,
  getFuelWtWValue,
  getSlipValue,
  TARGET_GHGIE,
} from 'common';
import { EU_ETS, FuelConsumption, FuelEUMaritimePanelty } from './calculate.dto.js';

@Injectable()
export class CalculateService {
  calculateFuelEUMaritime(fuels: FuelConsumption[]): { penalties: FuelEUMaritimePanelty[]; actualGHGIE: number } {
    const penaltyEnergy = fuels.reduce(
      (prev, cur) =>
        prev + getFuelLCVValue(cur.fuel_type) * (cur.intra_eu_consumption + cur.extra_eu_consumption * 0.5) * 1_000_000,
      0,
    );
    const actualGHGIE =
      fuels
        .sort((a, b) => getFuelWtWValue(a.fuel_type) - getFuelWtWValue(b.fuel_type))
        .map((v) => ({
          WtW: getFuelWtWValue(v.fuel_type),
          energy: getFuelLCVValue(v.fuel_type) * (v.intra_eu_consumption + v.extra_eu_consumption) * 1_000_000,
        }))
        .reduce(
          ({ penaltyEnergy, gCO2 }, cur) => {
            if (penaltyEnergy - cur.energy > 0) {
              return { penaltyEnergy: penaltyEnergy - cur.energy, gCO2: gCO2 + cur.energy * cur.WtW };
            } else {
              return { penaltyEnergy: 0, gCO2: gCO2 + penaltyEnergy * cur.WtW };
            }
          },
          { penaltyEnergy, gCO2: 0 },
        ).gCO2 / penaltyEnergy;

    const penalties: FuelEUMaritimePanelty[] = TARGET_GHGIE.map(({ year, value }) => {
      const complianceBalance = (parseFloat(actualGHGIE.toFixed(2)) - value) * penaltyEnergy;
      const penaltyEuro = (complianceBalance / (82.68 * 41000)) * 2400; // ??
      return {
        year,
        target_GHGIE: value,
        compliance_balance: complianceBalance,
        penalty_Euro: penaltyEuro,
        penalty_USD: penaltyEuro * EUR_TO_USD,
      };
    });
    return { penalties, actualGHGIE };
  }

  calculateEU_ETS(fuels: FuelConsumption[]): EU_ETS[] {
    const co2 = fuels.reduce(
      (prev, cur) =>
        prev +
        getFuelCO2CfValue(cur.fuel_type) *
          (cur.intra_eu_consumption + cur.extra_eu_consumption * 0.5) *
          (1 - getSlipValue(cur.fuel_type) / 100),
      0,
    );
    const ch4 = fuels.reduce(
      (prev, cur) =>
        prev +
        getFuelCH4CfValue(cur.fuel_type) *
          (cur.intra_eu_consumption + cur.extra_eu_consumption * 0.5) *
          (1 - getSlipValue(cur.fuel_type) / 100) +
        (getSlipValue(cur.fuel_type) * (cur.intra_eu_consumption + cur.extra_eu_consumption * 0.5)) / 100,
      0,
    );
    const n2o = fuels.reduce(
      (prev, cur) =>
        prev +
        getFuelN2OCfValue(cur.fuel_type) *
          (cur.intra_eu_consumption + cur.extra_eu_consumption * 0.5) *
          (1 - getSlipValue(cur.fuel_type) / 100),
      0,
    );
    return [
      this.convert(2024, co2 * 0.4),
      this.convert(2025, co2 * 0.7),
      this.convert(2026, co2 * GWP100.CO2 + ch4 * GWP100.CH4 + n2o * GWP100.N2O),
    ];
  }
  convert(year: number, co2eq: number): EU_ETS {
    return { year, CO2EQ_ton: co2eq, Cost_Euro: co2eq * EUA_COST, Cost_USD: co2eq * EUA_COST * EUR_TO_USD };
  }
}
