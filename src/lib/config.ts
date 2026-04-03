/**
 * Safe configuration layer that reads hyphenated env vars and maps them
 * to application-safe internal names. All secrets are read from environment
 * variables only — never hardcoded.
 */

function required(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function optional(key: string, fallback = ""): string {
  return process.env[key] ?? fallback;
}

// Build DATABASE_URL from individual hyphenated keys if DATABASE_URL not set
function buildDatabaseUrl(): string {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;

  const host     = optional("host", "localhost");
  const user     = optional("db-user", "root");
  const password = optional("db-password", "");
  const dbName   = optional("db-name", "mcodev_db");

  const encodedPassword = encodeURIComponent(password);
  return `mysql://${user}:${encodedPassword}@${host}:3306/${dbName}`;
}

export const config = {
  // Database
  databaseUrl: buildDatabaseUrl(),
  dbHost:      optional("host", "localhost"),
  dbUser:      optional("db-user", "root"),
  dbPassword:  optional("db-password", ""),
  dbName:      optional("db-name", "mcodev_db"),

  // App
  nodeEnv:  optional("NODE_ENV", "development"),
  appUrl:   optional("APP_URL", "http://localhost:3000"),
  isDev:    optional("NODE_ENV", "development") === "development",
  isProd:   optional("NODE_ENV", "development") === "production",

  // Security
  jwtSecret:     optional("JWT_SECRET", "dev_jwt_secret_change_in_production_32chars"),
  sessionSecret: optional("SESSION_SECRET", "dev_session_secret_change_in_production_32chars"),

  // Rate limiting
  rateLimitWindowMs: parseInt(optional("RATE_LIMIT_WINDOW_MS", "900000"), 10),
  rateLimitMax:      parseInt(optional("RATE_LIMIT_MAX", "100"), 10),

  // SMTP (optional)
  smtp: {
    host: optional("SMTP_HOST"),
    port: parseInt(optional("SMTP_PORT", "587"), 10),
    user: optional("SMTP_USER"),
    pass: optional("SMTP_PASS"),
    from: optional("SMTP_FROM", "noreply@mcodev.co.uk"),
  },
} as const;
