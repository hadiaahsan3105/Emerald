import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      "**/dist/**",
      "**/node_modules/**",
      "**/.astro/**",
      "**/.turbo/**",
      "**/*.d.ts",
    ],
  },
  ...tseslint.configs.recommended,
);
