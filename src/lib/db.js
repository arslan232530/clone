import { PrismaClient } from "@/generated/client"; 
import { PrismaPg } from '@prisma/adapter-pg'
// Create an adapter instance with your connection string
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const db =
  globalThis.prisma ||
  new PrismaClient({
    log: ["query", "info", "warn", "error"],
    adapter,
  });

if (process.env.NODE_ENV === "development") {
  globalThis.prisma = db;
}

export default db;
