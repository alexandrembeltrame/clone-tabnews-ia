import { spawn } from "node:child_process";
import { once } from "node:events";
import { afterAll, beforeAll, expect, test } from "vitest";

let server;
let baseUrl;

beforeAll(async () => {
  // Executa o Next.js direto com o Node (sem npx) para que o kill chegue ao
  // servidor. A porta 0 faz o sistema escolher uma porta livre.
  server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "0"],
    {
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "pipe", "inherit"],
    },
  );

  baseUrl = await new Promise((resolve, reject) => {
    let output = "";
    server.stdout.on("data", (chunk) => {
      output += chunk;
      const url = output.match(/http:\/\/127\.0\.0\.1:\d+/);
      if (url && output.includes("Ready")) resolve(url[0]);
    });
    server.once("error", reject);
    server.once("exit", () =>
      reject(new Error(`O servidor encerrou antes de iniciar:\n${output}`)),
    );
  });
}, 30_000);

afterAll(async () => {
  if (server.exitCode !== null || server.signalCode !== null) return;
  server.kill();
  await once(server, "exit");
});

test("a home retorna 200 e mostra o aviso de construção", async () => {
  const response = await fetch(baseUrl);

  expect(response.status).toBe(200);
  expect(await response.text()).toContain("<h1>Em construção</h1>");
});

test("um endereço que não existe retorna 404", async () => {
  const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

  expect(response.status).toBe(404);
});
