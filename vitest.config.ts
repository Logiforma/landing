import { fileURLToPath } from "node:url";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    // Data/store tests run in node; component tests opt into jsdom with a
    // per-file `// @vitest-environment jsdom` pragma.
    environment: "node",
    include: ["tests/**/*.spec.ts"],
  },
});
