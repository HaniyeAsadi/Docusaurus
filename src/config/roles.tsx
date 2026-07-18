import { Unit, UNITS } from './units';

export const ROLES = {
  ADMIN:  'admin',
  EDITOR: 'editor',
  VIEWER: 'viewer',
} as const;

export type Role = typeof ROLES[keyof typeof ROLES];

export interface UserConfig {
  id:       number;
  username: string;
  password: string;
  role:     Role;
  units:    Unit[];
  name:     string;
}

export const USERS: UserConfig[] = [
  {
    id:       1,
    username: 'ali',
    password: 'ali123',
    role:     ROLES.ADMIN,
    units: [
      UNITS.UNIT_1,
      UNITS.UNIT_2,
      UNITS.UNIT_3
    ],
    name:     'Ali Ahmadi',
  },
  {
    id:       2,
    username: 'sara',
    password: 'sara123',
    role:     ROLES.EDITOR,
    units:[
      UNITS.UNIT_1,
    ],
    name:     'Sara Rezaei',
  },
  {
    id:       3,
    username: 'zahra',
    password: 'zahra123',
    role:     ROLES.EDITOR,
    units:[
      UNITS.UNIT_2,
    ],
    name:     'Reza Karimi',
  },
  {
    id:       4,
    username: 'reza',
    password: 'reza123',
    role:     ROLES.VIEWER,
    units:[],
    name:     'Reza Karimi',
  },
];

export const PERMISSIONS: { [key in Role]: string[] } = {
  [ROLES.ADMIN]:  ['read', 'write', 'delete', 'manage_users'],
  [ROLES.EDITOR]: ['read', 'write'],
  [ROLES.VIEWER]: ['read'],
};

export const hasPermission = (role: Role, permission: string): boolean => {
  return PERMISSIONS[role]?.includes(permission) ?? false;
};