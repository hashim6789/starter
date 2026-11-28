import { config } from "dotenv";
import {
  readEnv,
  parsePort,
  readOptionalEnv,
  parseString,
  parseNodeEnv,
  parseMongoUrl,
} from "../utils/env.utils.js";
config();


export const env = Object.freeze({
  PORT: readEnv("PORT", parsePort),
  DOMAIN: readOptionalEnv("DOMAIN", parseString, "localhost"),
  NODE_ENV: readEnv("NODE_ENV", parseNodeEnv),
  DATABASE_URL: readEnv("DATABASE_URL", parseMongoUrl),
});
