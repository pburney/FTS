'use strict';

// Adult population estimates (18+) from 2023 Census ACS, rounded.
// Smartphone denominator = adults × 0.91 (Pew Research 2024 US ownership rate).
// National denominator: ~260M adults × 0.91 ≈ 236,600,000

const SMARTPHONE_RATE = 0.91;

const ADULT_POPULATION = {
  AL: 3_840_000,
  AK:   559_000,
  AZ: 5_552_000,
  AR: 2_282_000,
  CA: 30_100_000,
  CO: 4_497_000,
  CT: 2_836_000,
  DE:   779_000,
  DC:   565_000,
  FL: 17_440_000,
  GA: 8_177_000,
  HI: 1_118_000,
  ID: 1_444_000,
  IL: 9_816_000,
  IN: 5_135_000,
  IA: 2_430_000,
  KS: 2_213_000,
  KY: 3_420_000,
  LA: 3_524_000,
  ME: 1_121_000,
  MD: 4_747_000,
  MA: 5_568_000,
  MI: 7_849_000,
  MN: 4_371_000,
  MS: 2_272_000,
  MO: 4_732_000,
  MT:   838_000,
  NE: 1_479_000,
  NV: 2_423_000,
  NH: 1_102_000,
  NJ: 7_076_000,
  NM: 1_606_000,
  NY: 15_750_000,
  NC: 8_200_000,
  ND:   594_000,
  OH: 9_103_000,
  OK: 3_041_000,
  OR: 3_346_000,
  PA: 10_300_000,
  RI:   862_000,
  SC: 4_113_000,
  SD:   669_000,
  TN: 5_461_000,
  TX: 22_100_000,
  UT: 2_433_000,
  VT:   509_000,
  VA: 6_698_000,
  WA: 5_920_000,
  WV: 1_399_000,
  WI: 4_581_000,
  WY:   443_000,
  PR: 2_606_000,
};

const STATE_NAMES = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas',
  CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware',
  DC: 'District of Columbia', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii',
  ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas',
  KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland',
  MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi',
  MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada',
  NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York',
  NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma',
  OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina',
  SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah',
  VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia',
  WI: 'Wisconsin', WY: 'Wyoming', PR: 'Puerto Rico',
};

const NATIONAL_DENOMINATOR = Math.round(
  Object.values(ADULT_POPULATION).reduce((s, n) => s + n, 0) * SMARTPHONE_RATE
);

function getStateDenominator(code) {
  const pop = ADULT_POPULATION[code];
  return pop ? Math.round(pop * SMARTPHONE_RATE) : null;
}

module.exports = { ADULT_POPULATION, STATE_NAMES, NATIONAL_DENOMINATOR, getStateDenominator, SMARTPHONE_RATE };
