export default () => ({
  env: process.env.NODE_ENV ?? 'development',
  port: parseInt(process.env.PORT ?? '3000', 10),
  apiPrefix: process.env.API_PREFIX ?? 'api',
  corsOrigin: process.env.CORS_ORIGIN ?? '*',
  database: {
    url: process.env.DATABASE_URL,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN ?? '1d',
  },
  cv: {
    uploadDir: process.env.CV_UPLOAD_DIR ?? './uploads/cv',
    maxSize: parseInt(process.env.CV_MAX_SIZE ?? `${5 * 1024 * 1024}`, 10),
  },
  ai: {
    baseUrl: process.env.AI_BASE_URL ?? 'https://api.openai.com/v1',
    apiKey: process.env.AI_API_KEY ?? '',
    model: process.env.AI_MODEL ?? 'gpt-4o-mini',
    timeoutMs: parseInt(process.env.AI_TIMEOUT_MS ?? '60000', 10),
  },
});
