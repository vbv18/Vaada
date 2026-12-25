import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as typeof globalThis & { prisma?: PrismaClient };

function createClient() {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error("DATABASE_URL is not configured");
    return new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
}

// One client per process, kept across hot reloads. Created on first use, so a build needs no database.
export function getDb() {
    return (globalForPrisma.prisma ??= createClient());
}
