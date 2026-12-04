import path from "node:path";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// Unit and component tests (jsdom). End-to-end journeys live in e2e/ and run with Playwright.
// Aliases mirror tsconfig.json "paths".
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^@\/components\/(.*)$/, replacement: path.resolve(import.meta.dirname, "components/$1") },
      { find: /^@\/lib\/(.*)$/, replacement: path.resolve(import.meta.dirname, "lib/$1") },
      { find: /^@\/(.*)$/, replacement: path.resolve(import.meta.dirname, "src/$1") },
    ],
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    exclude: ["node_modules", ".next", "e2e"],
    setupFiles: ["./src/test/setup.ts"],
    css: false,
  },
});
