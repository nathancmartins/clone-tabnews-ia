import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const noMocksMessage =
  "Mocks não são permitidos nos testes (AGENTS.md): use o servidor HTTP e o PostgreSQL reais.";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: [
      "tests/**/*.{js,jsx,mjs,cjs,ts,tsx}",
      "**/*.{test,spec}.{js,jsx,mjs,cjs,ts,tsx}",
    ],
    plugins: {
      vitest,
    },
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-mocks-import": "error",
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: noMocksMessage,
          doMock: noMocksMessage,
          unmock: noMocksMessage,
          doUnmock: noMocksMessage,
          mockObject: noMocksMessage,
          mocked: noMocksMessage,
          importMock: noMocksMessage,
          fn: noMocksMessage,
          spyOn: noMocksMessage,
          stubGlobal: noMocksMessage,
          stubEnv: noMocksMessage,
          clearAllMocks: noMocksMessage,
          resetAllMocks: noMocksMessage,
          restoreAllMocks: noMocksMessage,
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
