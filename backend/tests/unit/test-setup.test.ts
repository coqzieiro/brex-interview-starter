import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("test database preparation", () => {
  it.each([
    ["app", "app"],
    ["app_test", "app_test"],
  ])("rejects unsafe application database %s and test database %s", (database, testDatabase) => {
    const result = spawnSync(process.execPath, [resolve("scripts/prepare-test-db.cjs")], {
      encoding: "utf8",
      env: {
        ...process.env,
        DATABASE_URL: `postgresql://localhost/${database}`,
        TEST_DATABASE_URL: `postgresql://localhost/${testDatabase}`,
      },
    });
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain("must use a separate database");
  });
});
