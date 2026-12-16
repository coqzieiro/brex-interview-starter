require("dotenv/config");
const { spawnSync } = require("node:child_process");

const { DATABASE_URL, TEST_DATABASE_URL } = process.env;
if (!DATABASE_URL || !TEST_DATABASE_URL) {
  throw new Error("DATABASE_URL and TEST_DATABASE_URL must be configured");
}

const database = new URL(DATABASE_URL);
const testDatabase = new URL(TEST_DATABASE_URL);
const databaseName = decodeURIComponent(database.pathname.slice(1));
const testDatabaseName = decodeURIComponent(testDatabase.pathname.slice(1));
if (!testDatabaseName.endsWith("_test") || testDatabaseName === databaseName) {
  throw new Error("TEST_DATABASE_URL must use a separate database whose name ends in _test");
}

const result = spawnSync(process.execPath, [
  require.resolve("prisma/build/index.js"),
  "migrate",
  "deploy",
], {
  stdio: "inherit",
  env: { ...process.env, DATABASE_URL: TEST_DATABASE_URL },
});
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
