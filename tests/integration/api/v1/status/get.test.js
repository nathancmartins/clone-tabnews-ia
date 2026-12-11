import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna status 200 com data/hora atual e informações reais do banco de dados", async () => {
    const beforeRequest = Date.now();
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const afterRequest = Date.now();

    expect(response.status).toBe(200);

    const responseBody = await response.json();

    const parsedUpdatedAt = new Date(responseBody.updated_at).toISOString();
    expect(responseBody.updated_at).toEqual(parsedUpdatedAt);

    const updatedAtMs = Date.parse(responseBody.updated_at);
    expect(updatedAtMs).toBeGreaterThanOrEqual(beforeRequest - 1000);
    expect(updatedAtMs).toBeLessThanOrEqual(afterRequest + 1000);

    expect(responseBody.dependencies.database.version).toEqual("19.0");
    expect(responseBody.dependencies.database.max_connections).toEqual(100);
    expect(responseBody.dependencies.database.opened_connections).toEqual(1);
  });

  test("teste proposital sem expect para validar plugin Vitest no ESLint", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
