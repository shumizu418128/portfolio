import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://tari3.cc",
  output: "static",
  trailingSlash: "always",
  devToolbar: { enabled: false },
});
