import {fileURLToPath} from "node:url";
import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import jsonc from "eslint-plugin-jsonc";
import {
  defineConfig,
  globalIgnores,
  includeIgnoreFile,
} from "eslint/config";
import globals from "globals";
import ts from "typescript-eslint";

const gitignorePath = fileURLToPath(new URL(
  "./.gitignore",
  import.meta.url,
));

export default defineConfig(
  includeIgnoreFile(gitignorePath),
  globalIgnores([
    "./project.inlang/cache/**",
    "./project.inlang/.*.json",
  ]),

  js.configs.recommended,
  ...ts.configs.recommended,
  stylistic.configs.recommended,
  ...jsonc.configs["flat/recommended-with-json"],
  ...jsonc.configs["flat/recommended-with-jsonc"],
  ...jsonc.configs["flat/recommended-with-json5"],

  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },

    rules: {
      // typescript-eslint strongly recommend that you do not use the no-undef lint rule on TypeScript projects.
      // see: https://typescript-eslint.io/troubleshooting/faqs/eslint/#i-get-errors-from-the-no-undef-rule-about-global-variables-not-being-defined-even-though-there-are-no-typescript-errors
      "no-undef": "off",
    },
  },

  {
    files: [
      "**/*.ts",
      "**/*.js",
      "**/*.mjs",
      "**/*.cjs",
      "**/*.vue",
      "**/*.svelte",
      "**/*.svelte.ts",
      "**/*.svelte.js",
    ],
    rules: {
      "@stylistic/arrow-parens": [
        "error",
        "always",
      ],
      "@stylistic/brace-style": [
        "error",
        "1tbs",
      ],
      "@stylistic/indent": ["error", 2, {
        flatTernaryExpressions: true,
      }],
      "@stylistic/list-style": ["error", {
        singleLine: {
          spacing: "always",
          maxItems: 1,
        },
      }],
      "@stylistic/member-delimiter-style": ["error", {
        multiline: {
          delimiter: "semi",
          requireLast: true,
        },
        singleline: {
          delimiter: "semi",
          requireLast: true,
        },
      }],
      "@stylistic/quote-props": [
        "error",
        "as-needed",
      ],
      "@stylistic/quotes": [
        "error",
        "double",
      ],
      "@stylistic/semi": [
        "error",
        "always",
      ],
      "@stylistic/template-curly-spacing": [
        "error",
        "always",
      ],

      //
      // Off
      //
      "@stylistic/multiline-ternary": "off",
    },
    plugins: {
      "@stylistic": stylistic,
    },
  },
  {
    files: [
      "**/*.ts",
    ],
    rules: {
      "@typescript-eslint/no-unused-vars": ["error", {
        varsIgnorePattern: "^_",
      }],
    },
  },
  {
    files: [
      "**/*.json",
      "**/*.jsonc",
      "**/*.json5",
    ],
    rules: {
      "jsonc/indent": [
        "error",
        2,
      ],
    },
  },
  {
    files: [
      "**/*.jsonc",
      "**/*.json5",
      "**/tsconfig.json",
      "./.vscode/*.json",
    ],
    rules: {
      "jsonc/no-comments": "off",
    },
  },
);
