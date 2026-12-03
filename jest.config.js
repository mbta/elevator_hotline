import { createDefaultPreset } from "ts-jest";

/** @type {import("jest").Config} **/
const config = {
  ...createDefaultPreset(),
  testEnvironment: "node",
  setupFilesAfterEnv: ["<rootDir>/test/setupTests.ts"],
};

export default config;
