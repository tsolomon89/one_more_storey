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
    include: ["src/tests/domain/**/*.test.ts", "src/tests/unit/**/*.test.ts"],
    exclude: [
      "node_modules/**",
      ".next/**",
      "src/tests/e2e/**",
      "src/tests/integration/**",
    ],
    testTimeout: 15000,
  },
});
