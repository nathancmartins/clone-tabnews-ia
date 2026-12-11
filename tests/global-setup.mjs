import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import net from "node:net";
import dotenv from "dotenv";

const require = createRequire(import.meta.url);

function getAvailablePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        server.close(() =>
          reject(
            new Error("Não foi possível determinar uma porta disponível."),
          ),
        );
        return;
      }

      const { port } = address;
      server.close((err) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(port);
      });
    });
  });
}

async function waitForServer(
  baseUrl,
  serverProcess,
  getLogs,
  timeoutMs = 30000,
) {
  const startTime = Date.now();
  let lastError;

  while (Date.now() - startTime < timeoutMs) {
    if (serverProcess.exitCode !== null || serverProcess.signalCode !== null) {
      throw new Error(
        `Servidor Next.js encerrou inesperadamente (código ${serverProcess.exitCode}).\n${getLogs()}`,
      );
    }

    try {
      const response = await fetch(baseUrl);
      if (response.status >= 100) {
        return;
      }
    } catch (error) {
      lastError = error;
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  const errorDetail = lastError ? `\nÚltimo erro: ${lastError.message}` : "";
  throw new Error(
    `Tempo limite atingido ao aguardar o servidor Next.js em ${baseUrl}.${errorDetail}\n${getLogs()}`,
  );
}

async function stopServer(serverProcess) {
  if (
    !serverProcess ||
    serverProcess.exitCode !== null ||
    serverProcess.signalCode !== null
  ) {
    return;
  }

  await new Promise((resolve) => {
    const forceKillTimer = setTimeout(() => {
      if (
        serverProcess.exitCode === null &&
        serverProcess.signalCode === null
      ) {
        serverProcess.kill("SIGKILL");
      }
    }, 5000);

    serverProcess.once("exit", () => {
      clearTimeout(forceKillTimer);
      resolve();
    });

    serverProcess.kill("SIGTERM");
  });
}

export async function setup(project) {
  dotenv.config({ path: ".env.development", quiet: true });

  const port = await getAvailablePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const nextBin = require.resolve("next/dist/bin/next");

  const logs = [];
  const appendLog = (chunk) => {
    logs.push(chunk.toString());
    if (logs.length > 100) {
      logs.shift();
    }
  };
  const getLogs = () => logs.join("").trim();

  const serverProcess = spawn(
    process.execPath,
    [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)],
    {
      cwd: process.cwd(),
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  serverProcess.stdout?.on("data", appendLog);
  serverProcess.stderr?.on("data", appendLog);

  try {
    await waitForServer(baseUrl, serverProcess, getLogs);
  } catch (error) {
    await stopServer(serverProcess);
    throw error;
  }

  project.provide("baseUrl", baseUrl);

  return async () => {
    await stopServer(serverProcess);
  };
}
