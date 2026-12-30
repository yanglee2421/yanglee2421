import path from "node:path";
import url from "node:url";

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const DB_PATH = path.join(__dirname, "../local.db");
export const MIGRATIONS_FOLDER = path.resolve(__dirname, "../drizzle/migrations");
