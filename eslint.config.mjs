import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Custom rules here
      "@typescript-eslint/no-unused-vars": "off", // Warn for unused variables
      "@typescript-eslint/no-explicit-any": "off", // Error for `any` type usage
      "prefer-const": "off", // Disable prefer-const rule
      "react-hooks/exhaustive-deps": "warn", // Show warning instead of error for missing deps
      "react/jsx-key": "off", // Disable missing key in lists
      "@typescript-eslint/no-require-imports": "off", // Disable require import check
      "@typescript-eslint/no-wrapper-object-types": "off", // Disable wrapper object types rule
      "react-hooks/exhaustive-deps": "off",
      "react-hooks/rules-of-hooks": "off",
      "@next/next/no-img-element": "off",
      "@typescript-eslint/no-empty-interface": "off",
      "@typescript-eslint/no-unused-expressions": "off",
      "@typescript-eslint/no-empty-object-type": "off",
    },
  },
];

export default eslintConfig;
