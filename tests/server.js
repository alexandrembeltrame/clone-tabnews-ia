import { spawn } from "node:child_process";
import { once } from "node:events";

// Sobe um único servidor de produção para todos os testes.
export default async function setup(project) {
  // O modo de produção não carrega o .env.development, que aponta para o
  // banco local.
  process.loadEnvFile(".env.development");

  // Executa o Next.js direto com o Node (sem npx) para que o kill chegue ao
  // servidor. A porta 0 faz o sistema escolher uma porta livre.
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "0"],
    {
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "pipe", "inherit"],
    },
  );

  const baseUrl = await new Promise((resolve, reject) => {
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

  project.provide("baseUrl", baseUrl);

  return async () => {
    if (server.exitCode !== null || server.signalCode !== null) return;
    server.kill();
    await once(server, "exit");
  };
}
