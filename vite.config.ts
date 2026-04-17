import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { lingui } from "@lingui/vite-plugin";
import babel from "vite-plugin-babel";

export default defineConfig({
  plugins: [
    babel({
      filter: /\.[jt]sx?$/,
      babelConfig: {
        presets: ["@babel/preset-typescript"],
        plugins: ["@lingui/babel-plugin-lingui-macro"],
      },
    }),
    tailwindcss(),
    reactRouter(),
    lingui(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
});
