const environment = process.env as Record<string, string | undefined>;
const publicConfig = { API_BASE_URL: environment.EXPO_PUBLIC_API_BASE_URL } as const;
export function getPublicConfig(name: keyof typeof publicConfig): string {
  const value = publicConfig[name];
  if (!value)
    throw new Error(`Missing required public configuration: EXPO_PUBLIC_${name}. Add it to your local .env file.`);
  return value;
}
