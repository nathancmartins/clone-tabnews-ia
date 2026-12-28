import { describe, expect, inject, test, vi } from "vitest";

const baseUrl = inject("baseUrl");
const unusedVariable = "variavel-nao-usada";

describe("Rotas da aplicação", () => {
  test("GET / retorna status 200 e exibe 'Em construção'", async () => {
    const mockFn = vi.fn();
    mockFn();

    const response = await fetch(`${baseUrl}/`);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(body).toContain("Em construção");
  });

  test("GET em rota inexistente retorna status 404", async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });

  test("teste com expect que nunca é executado", () => {
    [].forEach(() => {
      expect(true).toBe(true);
    });
  });
});
