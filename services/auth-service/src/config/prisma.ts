
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

const adapter = new PrismaPg({
  connectionString: process.env.AUTH_DATABASE_URL
});

const prisma = new PrismaClient({
  adapter
});

export default prisma;
