export const UNITS = {
  UNIT_1: 'unit-1',
  UNIT_2: 'unit-2',
  UNIT_3: 'unit-3',
} as const;


export type Unit =
  typeof UNITS[keyof typeof UNITS];


export const UNIT_LABELS: Record<Unit, string> = {
  [UNITS.UNIT_1]: 'واحد 1',
  [UNITS.UNIT_2]: 'واحد 2',
  [UNITS.UNIT_3]: 'واحد 3',
};