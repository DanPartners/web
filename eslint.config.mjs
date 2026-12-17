import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // The StageShow kit is vendored third-party source (MIT, see src/stageshow/LICENSE).
    "src/stageshow/**",
    // The shop-type Reels are a separate Vite app with their own toolchain (video/reels/README.md).
    "video/**",
    // Agent skills installed with `npx skills add` are tooling, not site code.
    ".agents/**",
  ]),
]);

export default eslintConfig;
