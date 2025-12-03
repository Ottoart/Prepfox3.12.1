import { defineConfig } from "drizzle-kit";
import 'dotenv/config';

export default defineConfig({
  out: "./server/drizzle",
  schema: "./server/schema/tables.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});