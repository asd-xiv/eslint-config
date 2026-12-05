import prettierConfig from "eslint-plugin-prettier/recommended"
import globals from "globals"

import baseConfig from "../rules/base.js"
import devConfig from "../rules/dev.js"
import commonIgnores from "../rules/ignores.js"
import importConfig from "../rules/import.js"
import jsdocConfig from "../rules/jsdoc.js"
import reactHooksConfig from "../rules/react.js"
import tsConfig from "../rules/typescript.js"
import unicornConfig from "../rules/unicorn.js"
import { getIgnorePatterns } from "../utils/get-ignore-patterns.js"

/** @type {import("eslint").Linter.RulesRecord} */
const reactSpecificRules = {
  "no-console": "off",
  "unicorn/prevent-abbreviations": [
    "error",
    {
      // ignore identifiers and filenames (basename only)
      ignore: ["utils", "props", "JSDoc"],
      replacements: {
        // allow
        acc: false,
        dir: false,
        fn: false,
        i: false,
        lib: false,
        params: false,
        props: false,
        ref: false,

        // rewrite
        args: {
          params: true,
        },
        folder: {
          dir: true,
        },
        opts: {
          props: true,
        },
        options: {
          props: true,
        },
      },
    },
  ],
}

/** @satisfies {import("eslint").Linter.Config} */
const reactConfig = /** @type {const} */ ({
  name: "ASD14 config for Typescript + React source files",
  languageOptions: {
    ...tsConfig.languageOptions,
    ecmaVersion: "latest",
    sourceType: "module",
    parserOptions: {
      projectService: true,
      ecmaVersion: "latest",
      ecmaFeatures: {
        jsx: true,
      },
    },
    globals: {
      ...globals.serviceworker,
      ...globals.browser,
    },
  },
  plugins: {
    ...importConfig.plugins,
    ...jsdocConfig.plugins,
    ...reactHooksConfig.plugins,
    ...tsConfig.plugins,
    ...unicornConfig.plugins,
    ...prettierConfig.plugins,
  },
  rules: {
    ...baseConfig.rules,
    ...importConfig.rules,
    ...jsdocConfig.rules,
    ...tsConfig.rules,
    ...reactHooksConfig.rules,
    ...reactSpecificRules,
    ...unicornConfig.rules,
    ...prettierConfig.rules,
  },
  settings: {
    ...importConfig.settings,
    ...reactHooksConfig.settings,

    /*
     * A list of regex strings that, if matched by a path, will not report
     * the matching module if no exports are found.
     */
    "import/ignore": [".(sass|scss|less|css)$"],
  },
})

export { commonIgnores, devConfig, getIgnorePatterns, reactConfig }
