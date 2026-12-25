import tsParser from "@typescript-eslint/parser";
import vue from "eslint-plugin-vue";
import vueParser from "vue-eslint-parser";

export default [
  {
    files: ["src/**/*.vue"],

    plugins: { vue },

    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tsParser,
      },
    },

    rules: {
      "vue/block-order": [
        "error",
        {
          order: [
            // block order in SFC
            "script:not([setup])",
            "script[setup]",
            "template",
            "style",
          ],
        },
      ],

      "vue/component-name-in-template-casing": [
        "error",
        "PascalCase",
        { registeredComponentsOnly: false },
      ],
    },
  },
];
