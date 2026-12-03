import { jest } from "@jest/globals";

jest.mock("@sentry/node", () => ({
  init: jest.fn(),
  captureException: jest.fn(),
  flush: jest.fn<() => Promise<boolean>>().mockResolvedValue(true),
}));
