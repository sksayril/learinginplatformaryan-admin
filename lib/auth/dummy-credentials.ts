export const DUMMY_SUPERADMIN_CREDENTIALS = {
  email: "superadmin@examprep.com",
  mobile: "9876543210",
  password: "Admin@123",
  name: "Super Admin",
  role: "SUPER_ADMIN",
} as const;

export function validateSuperAdminCredentials(
  identifier: string,
  password: string
): boolean {
  const normalized = identifier.trim().toLowerCase();
  const isIdentifierMatch =
    normalized === DUMMY_SUPERADMIN_CREDENTIALS.email.toLowerCase() ||
    normalized === DUMMY_SUPERADMIN_CREDENTIALS.mobile;

  return isIdentifierMatch && password === DUMMY_SUPERADMIN_CREDENTIALS.password;
}
