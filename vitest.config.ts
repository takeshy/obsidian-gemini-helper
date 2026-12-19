import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      // The shared package still imports react and lucide-react; they resolve to Preact.
      "react": "preact/compat",
      "react-dom": "preact/compat",
      "lucide-react": "lucide-preact",
      src: path.resolve(__dirname, "src"),
      obsidian: path.resolve(__dirname, "src/__mocks__/obsidian.ts"),
    },
  },
  test: {
    // Process the shared package so the obsidian alias above reaches its imports too.
    server: { deps: { inline: ["obsidian-llm-hub-common"] } },
    include: ["src/**/*.test.ts"],
    testTimeout: 60000,
  },
});
