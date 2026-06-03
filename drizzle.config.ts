import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: 'postgresql', 
  schema: './models/index.js',
  dbCredentials: {
    url: process.env.DATABASE_URL!
  }
})
