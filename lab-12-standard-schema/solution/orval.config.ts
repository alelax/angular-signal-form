import { defineConfig } from "orval";

export default defineConfig({
  conferenceApi: {
    input: "http://localhost:3000/openapi.json",
    output: {
      target: "src/app/features/conference/generated/conference.openapi.ts",
      schemas: "src/app/features/conference/generated",
      client: "zod",
    },
  },
});
