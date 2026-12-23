import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "node",
    globals: false,
    include: ["src/tests/integration/**/*.test.ts"],
    exclude: ["node_modules/**", ".next/**", "src/tests/e2e/**"],
    testTimeout: 30000,
    hookTimeout: 30000,
    fileParallelism: true,
  },
});
