import "server-only";
import { Pool, neonConfig } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import ws from "ws";
import * as authSchema from "./auth-schema";
import * as schema from "./schema";

// The WebSocket driver (not neon-http) because the ledger and order state machine need real transactions.
neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL! });
export const db = drizzle(pool, { schema: { ...authSchema, ...schema } });
export type DB = typeof db;
