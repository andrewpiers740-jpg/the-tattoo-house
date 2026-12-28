export function checkAdminPasscode(req) {
  const headerPass = req.headers.get('x-admin-passcode');
  const envPass = process.env.ADMIN_PASSCODE || 'tattoohouse123';
  if (!headerPass || headerPass !== envPass) {
    return false;
  }
  return true;
}
