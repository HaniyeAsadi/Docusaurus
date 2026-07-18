import type { Unit } from '../config/units';


export function canAccessUnit(
  docUnit: Unit | undefined,
  selectedUnit: Unit | null
): boolean {

  if (!docUnit) {
    return true;
  }

  if (!selectedUnit) {
    return true;
  }

  return docUnit === selectedUnit;
}