import { z } from 'zod';

const envSchema = z.object({
  PORT: z.string().optional().default("3000"),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  AUTH_USER: z.string().default("garuda69"),
  AUTH_PASS: z.string().default("589916b2"),
});

export const validateEnv = () => {
  const result = envSchema.safeParse(process.env);
  
  if (!result.success) {
    console.error("âŒ Invalid environment variables:", result.error.format());
    process.exit(1);
  }
  
  return result.data;
};

export const env = validateEnv();
