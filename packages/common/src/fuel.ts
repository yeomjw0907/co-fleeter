export const GWP100 = {
  CO2: 1,
  CH4: 25,
  N2O: 298,
} as const;
export const EUA_COST = 70;
export const EUR_TO_USD = 1.1;
export const TARGET_GHGIE = [
  { year: 2024, value: 91.16 },
  { year: 2025, value: 89.3368 },
  { year: 2030, value: 85.6904 },
  { year: 2035, value: 77.9418 },
  { year: 2040, value: 62.9004 },
  { year: 2045, value: 34.6408 },
  { year: 2050, value: 18.232 },
] as const;

type TFuelConstants = {
  name: string;
  Cf_CO2: number;
  Cf_CH4: number;
  Cf_N2O: number;
  WtW: number;
  LCV: number;
  slip: number;
};
export const FUEL_TYPES = {
  // fossil
  LSFO_CRUDE: 1,
  LSFO_BLEND: 2,
  ULSFO: 3,
  VLSFO: 4,
  HFO: 5,
  LFO: 6,
  MDO_MGO: 7,
  LNG_OTTO_MEDIUM: 8,
  LNG_OTTO_SLOW: 9,
  LNG_DIESEL_SLOW: 10,
  LNG_LBSI: 11,
  LNG_STEAM: 12,
  LPG_BUTHANE: 13,
  LPG_PROPANE: 14,
  H2_FUEL_CELLS: 15,
  H2_ICE: 16,
  NH3_FUEL_CELLS: 17,
  NH3_ICE: 18,
  METHANOL: 19,
  // biofuels
  ETHANOL: 20,
  BIO_DIESEL: 21,
  HVO: 22,
  BIO_LNG_OTTO_MEDIUM: 23,
  BIO_LNG_OTTO_SLOW: 24,
  BIO_LNG_DIESEL_SLOW: 25,
  BIO_LNG_LBSI: 26,
  BIO_LNG_STEAM: 27,
  BIO_METHANOL: 28,
  BIO_H2_FUEL_CELLS: 29,
  BIO_H2_ICE: 30,
  // renewable fuels of non-biological origin e-fuels
  E_DIESEL: 31,
  E_METHANOL: 32,
  E_LNG_OTTO_MEDIUM: 33,
  E_LNG_OTTO_SLOW: 34,
  E_LNG_DIESEL_SLOW: 35,
  E_LNG_LBSI: 36,
  E_H2_FUEL_CELLS: 37,
  E_H2_ICE: 38,
  E_NH3_FUEL_CELLS: 39,
  E_NH3_ICE: 40,
  E_LPG: 41,
  E_DME: 42,
} as const;

export type TFuelType = (typeof FUEL_TYPES)[keyof typeof FUEL_TYPES];

export const FUEL_CONSTANTS: { [fuel in TFuelType]: TFuelConstants } = {
  // Fossil fuels
  [FUEL_TYPES.LSFO_CRUDE]: {
    name: 'LSFO (crude)',
    Cf_CO2: 3.151,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 92.3577777777778,
    LCV: 0.0405,
    slip: 0,
  },
  [FUEL_TYPES.LSFO_BLEND]: {
    name: 'LSFO (blend)',
    Cf_CO2: 3.151,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 92.8577777777778,
    LCV: 0.0405,
    slip: 0,
  },
  [FUEL_TYPES.ULSFO]: {
    name: 'ULSFO',
    Cf_CO2: 3.114,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 91.4441975308642,
    LCV: 0.0405,
    slip: 0,
  },
  [FUEL_TYPES.VLSFO]: {
    name: 'VLSFO',
    Cf_CO2: 3.206,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 92.7339024390244,
    LCV: 0.041,
    slip: 0,
  },
  [FUEL_TYPES.HFO]: {
    name: 'HFO',
    Cf_CO2: 3.114,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 91.7441975308642,
    LCV: 0.0405,
    slip: 0,
  },
  [FUEL_TYPES.LFO]: {
    name: 'LFO',
    Cf_CO2: 3.151,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 91.3924390243902,
    LCV: 0.041,
    slip: 0,
  },
  [FUEL_TYPES.MDO_MGO]: {
    name: 'MDO/MGO',
    Cf_CO2: 3.206,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 90.7674473067916,
    LCV: 0.0427,
    slip: 0,
  },
  [FUEL_TYPES.LNG_OTTO_MEDIUM]: {
    name: 'LNG Otto (medium speed)',
    Cf_CO2: 2.75,
    Cf_CH4: 0.0,
    Cf_N2O: 0.00011,
    WtW: 89.2029291242362,
    LCV: 0.0491,
    slip: 3.1,
  },
  [FUEL_TYPES.LNG_OTTO_SLOW]: {
    name: 'LNG Otto (slow speed)',
    Cf_CO2: 2.75,
    Cf_CH4: 0.0,
    Cf_N2O: 0.00011,
    WtW: 82.8680802443992,
    LCV: 0.0491,
    slip: 1.7,
  },
  [FUEL_TYPES.LNG_DIESEL_SLOW]: {
    name: 'LNG Diesel (slow speed)',
    Cf_CO2: 2.75,
    Cf_CH4: 0.0,
    Cf_N2O: 0.00011,
    WtW: 76.0807421588595,
    LCV: 0.0491,
    slip: 0.2,
  },
  [FUEL_TYPES.LNG_LBSI]: {
    name: 'LNG (LBSI)',
    Cf_CO2: 2.75,
    Cf_CH4: 0.0,
    Cf_N2O: 0.00011,
    WtW: 86.940483095723,
    LCV: 0.0491,
    slip: 2.6,
  },
  [FUEL_TYPES.LNG_STEAM]: {
    name: 'LNG (Steam Turbines and boilers)',
    Cf_CO2: 2.75,
    Cf_CH4: 0.0,
    Cf_N2O: 0.00011,
    WtW: 75.1757637474542,
    LCV: 0.0491,
    slip: 0,
  },
  [FUEL_TYPES.LPG_BUTHANE]: {
    name: 'LPG (Butane)',
    Cf_CO2: 3.03,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 74.8628260869565,
    LCV: 0.046,
    slip: 0,
  },
  [FUEL_TYPES.LPG_PROPANE]: {
    name: 'LPG (Propane)',
    Cf_CO2: 3.0,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 74.210652173913,
    LCV: 0.046,
    slip: 0,
  },
  [FUEL_TYPES.H2_FUEL_CELLS]: {
    name: 'H2 (Fuel cells)',
    Cf_CO2: 0,
    Cf_CH4: 0,
    Cf_N2O: 0,
    WtW: 132.0,
    LCV: 0.12,
    slip: 0,
  },
  [FUEL_TYPES.H2_ICE]: {
    name: 'H2 (ICE)',
    Cf_CO2: 0,
    Cf_CH4: 0,
    Cf_N2O: 0.00018,
    WtW: 132.447,
    LCV: 0.12,
    slip: 0,
  },
  [FUEL_TYPES.NH3_FUEL_CELLS]: {
    name: 'NH3 (Fuel Cells)',
    Cf_CO2: 0,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 123.951075268817,
    LCV: 0.0186,
    slip: 0,
  },
  [FUEL_TYPES.NH3_ICE]: {
    name: 'NH3 (ICE)',
    Cf_CO2: 0,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 123.951075268817,
    LCV: 0.0186,
    slip: 0,
  },
  [FUEL_TYPES.METHANOL]: {
    name: 'Methanol',
    Cf_CO2: 1.375,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 103.153768844221,
    LCV: 0.0199,
    slip: 0,
  },

  // Biofuels
  [FUEL_TYPES.ETHANOL]: {
    name: 'Ethanol',
    Cf_CO2: 1.913,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 40.2287313432836,
    LCV: 0.0268,
    slip: 0,
  },
  [FUEL_TYPES.BIO_DIESEL]: {
    name: 'Bio-diesel',
    Cf_CO2: 2.834,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 51.5583333333333,
    LCV: 0.0372,
    slip: 0,
  },
  [FUEL_TYPES.HVO]: {
    name: 'HVO',
    Cf_CO2: 3.115,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 51.3429545454546,
    LCV: 0.044,
    slip: 0,
  },
  [FUEL_TYPES.BIO_LNG_OTTO_MEDIUM]: {
    name: 'Bio-LNG Otto (medium speed)',
    Cf_CO2: 2.75,
    Cf_CH4: 3.1,
    Cf_N2O: 0.00011,
    WtW: 1532.4802764,
    LCV: 0.05,
    slip: 3.1,
  },
  [FUEL_TYPES.BIO_LNG_OTTO_SLOW]: {
    name: 'Bio-LNG Otto (slow speed)',
    Cf_CO2: 2.75,
    Cf_CH4: 1.7,
    Cf_N2O: 0.00011,
    WtW: 859.8594548,
    LCV: 0.05,
    slip: 1.7,
  },
  [FUEL_TYPES.BIO_LNG_DIESEL_SLOW]: {
    name: 'Bio-LNG Diesel (slow speed)',
    Cf_CO2: 2.75,
    Cf_CH4: 0.2,
    Cf_N2O: 0.00011,
    WtW: 117.4442888,
    LCV: 0.05,
    slip: 0.2,
  },
  [FUEL_TYPES.BIO_LNG_LBSI]: {
    name: 'Bio-LNG (LBSI)',
    Cf_CO2: 2.75,
    Cf_CH4: 2.6,
    Cf_N2O: 0.00011,
    WtW: 1294.5085544,
    LCV: 0.05,
    slip: 2.6,
  },
  [FUEL_TYPES.BIO_LNG_STEAM]: {
    name: 'Bio-LNG (Steam Turbines and boilers)',
    Cf_CO2: 2.75,
    Cf_CH4: 2.6,
    Cf_N2O: 0.00011,
    WtW: 1294.5085544,
    LCV: 0.05,
    slip: 2.6,
  },
  [FUEL_TYPES.BIO_METHANOL]: {
    name: 'Bio-methanol',
    Cf_CO2: 1.375,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 13.7909547738693,
    LCV: 0.0199,
    slip: 0,
  },
  // [FUEL_TYPES.OTHER]: {
  //   name: 'Other Production Pathways',
  //   Cf_CO2: 3.115,
  //   Cf_CH4: 0.00005,
  //   Cf_N2O: 0.00018,
  //   WtW: 0,
  //   LCV: 0,
  //   slip: 0,
  // },
  [FUEL_TYPES.BIO_H2_FUEL_CELLS]: {
    name: 'Bio-H2 (Fuel cells)',
    Cf_CO2: 0,
    Cf_CH4: 0,
    Cf_N2O: 0,
    WtW: 0,
    LCV: 0.12,
    slip: 0,
  },
  [FUEL_TYPES.BIO_H2_ICE]: {
    name: 'Bio-H2 (ICE)',
    Cf_CO2: 0,
    Cf_CH4: 0,
    Cf_N2O: 0.00018,
    WtW: 0.447,
    LCV: 0.12,
    slip: 0,
  },
  // e-Fuels (RFNBO)
  [FUEL_TYPES.E_DIESEL]: {
    name: 'e-diesel',
    Cf_CO2: 3.206,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 28.7674473067916,
    LCV: 0.0427,
    slip: 0,
  },
  [FUEL_TYPES.E_METHANOL]: {
    name: 'e-methanol',
    Cf_CO2: 1.375,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 4.7537688442211,
    LCV: 0.0199,
    slip: 0,
  },
  [FUEL_TYPES.E_LNG_OTTO_MEDIUM]: {
    name: 'e-LNG Otto (medium speed)',
    Cf_CO2: 2.75,
    Cf_CH4: 0.0,
    Cf_N2O: 0.00011,
    WtW: 44.1029291242362,
    LCV: 0.0491,
    slip: 3.1,
  },
  [FUEL_TYPES.E_LNG_OTTO_SLOW]: {
    name: 'e-LNG Otto (slow speed)',
    Cf_CO2: 2.75,
    Cf_CH4: 0.0,
    Cf_N2O: 0.00011,
    WtW: 37.7680802443992,
    LCV: 0.0491,
    slip: 1.7,
  },
  [FUEL_TYPES.E_LNG_DIESEL_SLOW]: {
    name: 'e-LNG Diesel (slow speed)',
    Cf_CO2: 2.75,
    Cf_CH4: 0.0,
    Cf_N2O: 0.00011,
    WtW: 30.9807421588595,
    LCV: 0.0491,
    slip: 0.2,
  },
  [FUEL_TYPES.E_LNG_LBSI]: {
    name: 'e-LNG (LBSI)',
    Cf_CO2: 2.75,
    Cf_CH4: 0.0,
    Cf_N2O: 0.00011,
    WtW: 41.840483095723,
    LCV: 0.0491,
    slip: 2.6,
  },
  [FUEL_TYPES.E_H2_FUEL_CELLS]: {
    name: 'e-H2 (Fuel cells)',
    Cf_CO2: 0,
    Cf_CH4: 0,
    Cf_N2O: 0,
    WtW: 3.6,
    LCV: 0.12,
    slip: 0,
  },
  [FUEL_TYPES.E_H2_ICE]: {
    name: 'e-H2 (ICE)',
    Cf_CO2: 0,
    Cf_CH4: 0,
    Cf_N2O: 0.00018,
    WtW: 4.047,
    LCV: 0.12,
    slip: 0,
  },
  [FUEL_TYPES.E_NH3_FUEL_CELLS]: {
    name: 'e-NH3 (Fuel Cells)',
    Cf_CO2: 0,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 2.9510752688172,
    LCV: 0.0186,
    slip: 0,
  },
  [FUEL_TYPES.E_NH3_ICE]: {
    name: 'e-NH3 (ICE)',
    Cf_CO2: 0,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 2.9510752688172,
    LCV: 0.0186,
    slip: 0,
  },
  [FUEL_TYPES.E_LPG]: {
    name: 'e-LPG',
    Cf_CO2: 3.206,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 74.4889130434783,
    LCV: 0.046,
    slip: 0,
  },
  [FUEL_TYPES.E_DME]: {
    name: 'e-DME',
    Cf_CO2: 3.206,
    Cf_CH4: 0.00005,
    Cf_N2O: 0.00018,
    WtW: 120.060357142857,
    LCV: 0.028,
    slip: 0,
  },

  // Others
  // [FUEL_TYPES.ELECTRICITY]: {
  //   name: 'Electricity',
  //   Cf_CO2: 0,
  //   Cf_CH4: 0,
  //   Cf_N2O: 0,
  //   WtW: 0,
  //   LCV: 0,
  //   slip: 0,
  // },
};

export function getFuelType(type: TFuelType): string {
  return FUEL_CONSTANTS[type].name;
}

export function getFuelCO2CfValue(type: TFuelType): number {
  return FUEL_CONSTANTS[type].Cf_CO2;
}

export function getFuelCH4CfValue(type: TFuelType): number {
  return FUEL_CONSTANTS[type].Cf_CH4;
}

export function getFuelN2OCfValue(type: TFuelType): number {
  return FUEL_CONSTANTS[type].Cf_N2O;
}

export function getSlipValue(type: TFuelType): number {
  return FUEL_CONSTANTS[type].slip;
}

export function getFuelWtWValue(type: TFuelType): number {
  return FUEL_CONSTANTS[type].WtW;
}

export function getFuelLCVValue(type: TFuelType): number {
  return FUEL_CONSTANTS[type].LCV;
}
