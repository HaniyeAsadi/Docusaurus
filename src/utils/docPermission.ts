import { DOC_PERMISSIONS } from '../config/docsPermissions';

export function canAccessDoc(
  user: any,
  docId: string
): boolean {


  if (!user) {
    return false;
  }


  if (user.role === 'admin') {
    return true;
  }

  const permission =
    DOC_PERMISSIONS[docId];

  if (!permission) {
    return true;
  }

  return permission.units.some(
    (unit: string) =>
      user.units.includes(unit)
  );
}