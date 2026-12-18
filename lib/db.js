import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const db = new Database(path.join(process.cwd(), "products.db"));

const tableExists = db
  .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='products'")
  .get();

if (!tableExists) {
  const sql = fs.readFileSync(path.join(process.cwd(), "db", "schema.sql"), "utf8");
  db.exec(sql);
}

export default db;
