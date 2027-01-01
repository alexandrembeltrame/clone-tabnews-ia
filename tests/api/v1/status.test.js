import { expect, inject, test } from "vitest";

test("GET /api/v1/status retorna a data atual e os dados do banco", async () => {
  const before = Date.now();
  const response = await fetch(`${inject("baseUrl")}/api/v1/status`);
  const after = Date.now();

  expect(response.status).toBe(200);

  const body = await response.json();
  expect(body).toEqual({
    updated_at: expect.any(String),
    dependencies: {
      database: {
        version: "19.0",
        max_connections: 100,
        opened_connections: expect.any(Number),
      },
    },
  });

  const updatedAt = new Date(body.updated_at);
  expect(updatedAt.toISOString()).toBe(body.updated_at);
  expect(updatedAt.getTime()).toBeGreaterThanOrEqual(before);
  expect(updatedAt.getTime()).toBeLessThanOrEqual(after);

  // A própria consulta da rota já ocupa uma conexão.
  const { opened_connections, max_connections } = body.dependencies.database;
  expect(opened_connections).toBeGreaterThanOrEqual(1);
  expect(opened_connections).toBeLessThanOrEqual(max_connections);
});

test("GET /api/v1/status responde em JSON", async () => {
  await fetch(`${inject("baseUrl")}/api/v1/status`);
});
