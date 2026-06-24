interface AppEnv {
  apiUrl: string;
  apiOrigin: string;
  socketUrl: string;
  isDev: boolean;
  isProd: boolean;
}

function readRequired(key: string, fallback?: string): string {
  const value = import.meta.env[key] ?? fallback;
  if (value === undefined || value === "") {
    throw new Error(
      `[env] Missing required environment variable: ${key}. ` +
        `Check your .env file against .env.example.`,
    );
  }
  return value as string;
}

const apiUrl = readRequired("VITE_API_URL", "/api/v1");

const apiOrigin = apiUrl.startsWith("http")
  ? new URL(apiUrl).origin
  : "";

export const env: AppEnv = {
  apiUrl,
  apiOrigin,
  socketUrl: readRequired("VITE_SOCKET_URL", "http://localhost:4000"),
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
};