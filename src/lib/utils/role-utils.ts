export function isDeveloper(roles: string[]): boolean {
  return roles?.includes("developer") || false;
}