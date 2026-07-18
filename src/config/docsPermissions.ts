import { UNITS } from './units';

export interface DocPermission {
  units: string[];
}

export const DOC_PERMISSIONS: Record<string, DocPermission> = {

  "unit-1-page": {
    units: [
      "unit-1"
    ],
  },


  "unit-2-page": {
    units: [
      "unit-2"
    ],
  },


  "unit-3-page": {
    units: [
      "unit-3"
    ],
  },

};