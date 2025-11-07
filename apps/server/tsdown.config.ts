import { defineConfig } from "tsdown";

export default defineConfig({
  entry: "./src/index.ts",
  format: "esm",
  outDir: "./dist",
  clean: true,
  minify: true,
  treeshake: true,
  noExternal: [/@my-better-t-app\/.*/],
});
