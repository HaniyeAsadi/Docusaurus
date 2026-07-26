import { ROLES } from '../config/roles';
import type { User } from '../context/AuthContext';

/**
 * گرفتن units کاربر
 */
export const getUserUnits = (user: User | null): string[] | null => {
  if (!user) {
    return [];
  }

  // اگر ADMIN است، بدون فیلتر (تمام نتایج)
  if (user.role === ROLES.ADMIN) {
    return null;
  }

  // ورنه فقط units مربوطه را برگردانید
  return user.units || [];
};

/**
 * تبدیل units به فرمت Typesense
 * @param units آرایه units
 * @returns رشته فیلتر برای Typesense
 */
export const buildFilterQuery = (units: string[] | null): string => {
  // اگر null باشد (Admin) یا خالی باشد، بدون فیلتر
  if (!units || units.length === 0) {
    return '';
  }

  // فرمت: unit:=[`UNIT_1`,`UNIT_2`]
  const formattedUnits = units.map((u) => `\`${u}\``).join(',');
  return `unit:=[${formattedUnits}]`;
};

/**
 * دریافت نام واحد برای نمایش
 */
export const getUnitDisplayName = (units: string[] | null): string => {
  if (!units || units.length === 0) {
    return 'بدون واحد';
  }

  if (units.length === 1) {
    return units[0];
  }

  return `${units.length} واحد`;
};