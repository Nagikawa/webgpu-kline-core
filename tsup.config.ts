import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'], // output both CommonJS and ES Module formats
  dts: true,              // auto-generate TypeScript declaration files
  splitting: false,
  sourcemap: true,
  clean: true,           // clean the output directory before each build
  minify: true,          // compress the code for production
});