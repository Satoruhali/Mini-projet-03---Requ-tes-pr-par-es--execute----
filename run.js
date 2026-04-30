import { getPool } from "./db.js";
import { findUserByEmailSafe } from "./findUserByEmail.js";

const pool = getPool();

const legit = await findUserByEmailSafe(pool, "jean.dupont@example.com");
console.log("Email légitime — nombre de lignes :", legit.length);

const payload = "' OR 1=1 -- ";
const safe = await findUserByEmailSafe(pool, payload);
console.log("Même payload — nombre de lignes après requête préparée :", safe.length);

await pool.end();