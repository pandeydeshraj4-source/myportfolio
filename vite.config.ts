import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    base: "/myportfolio/",
  },
  tanstackStart: {
    server: { entry: "server" },
    prerender: {
      enabled: true,
    },
    spa: {
      enabled: true,
    },
  },
});
