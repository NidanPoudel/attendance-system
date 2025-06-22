import "reflect-metadata";
import * as dotenv from "dotenv";
import { DataSource } from "typeorm";
import { InitialSchema1700000000000 } from "../database/migrations/1700000000000-InitialSchema";

dotenv.config();

const dataSource = new DataSource({
  type: "better-sqlite3",
  database: process.env.DB_PATH ?? "./data/attendance.db",
  migrations: [InitialSchema1700000000000],
  logging: true,
});

async function run() {
  console.log("Initializing data source...");
  await dataSource.initialize();
  console.log("Running migrations...");
  await dataSource.runMigrations();
  console.log("Migrations complete.");
  await dataSource.destroy();
}

run().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
