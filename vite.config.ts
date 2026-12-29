import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

function readRequestBody(req: {
  on: (event: string, listener: (...args: unknown[]) => void) => void;
}): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: string[] = [];
    req.on("data", (chunk) => {
      if (typeof chunk === "string") {
        chunks.push(chunk);
      } else if (chunk && typeof chunk === "object" && "toString" in chunk) {
        chunks.push((chunk as { toString: (encoding?: string) => string }).toString("utf8"));
      } else {
        chunks.push(String(chunk));
      }
    });
    req.on("end", () => resolve(chunks.join("")));
    req.on("error", (error) => reject(error));
  });
}

function chatApiPlugin(): Plugin {
  const attach = (middlewares: {
    use: (
      path: string,
      handler: (
        req: {
          method?: string;
          headers?: Record<string, string | string[] | undefined>;
          socket?: { remoteAddress?: string };
          on: (event: string, listener: (...args: unknown[]) => void) => void;
        },
        res: {
          statusCode: number;
          setHeader: (name: string, value: string) => void;
          end: (body?: string) => void;
        }
      ) => void
    ) => void;
  }) => {
    middlewares.use("/api/chat", async (req, res) => {
      try {
        const rawBody = req.method === "POST" ? await readRequestBody(req) : "";
        const body = rawBody ? JSON.parse(rawBody) : {};
        // @ts-expect-error The existing Vercel handler is authored as plain JavaScript.
        const chatModule = (await import("./api/chat.js")) as {
          default: (
            request: {
              method?: string;
              body: unknown;
              headers?: Record<string, string | string[] | undefined>;
              socket?: { remoteAddress?: string };
            },
            response: {
              status: (code: number) => unknown;
              json: (payload: unknown) => unknown;
            }
          ) => Promise<unknown>;
        };

        const vercelRes = {
          status(code: number) {
            res.statusCode = code;
            return this;
          },
          json(payload: unknown) {
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify(payload));
            return this;
          },
        };

        await chatModule.default(
          {
            method: req.method,
            body,
            headers: req.headers || {},
            socket: req.socket,
          },
          vercelRes
        );
      } catch (error) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json");
        res.end(
          JSON.stringify({
            error:
              error instanceof Error ? error.message : "Internal Server Error",
          })
        );
      }
    });
  };

  return {
    name: "local-chat-api",
    configureServer(server) {
      attach(server.middlewares as never);
    },
    configurePreviewServer(server) {
      attach(server.middlewares as never);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  if (env.GROQ_API_KEY) {
    const runtime = globalThis as {
      process?: { env: Record<string, string | undefined> };
    };
    runtime.process = runtime.process || { env: {} };
    runtime.process.env.GROQ_API_KEY = env.GROQ_API_KEY;
  }

  return {
    plugins: [react(), chatApiPlugin()],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            three: ["three", "three-stdlib"],
            "react-three": ["@react-three/fiber", "@react-three/drei"],
            gsap: ["gsap"],
            vendor: ["react", "react-dom", "react-router-dom"],
          },
        },
      },
      chunkSizeWarningLimit: 1000,
      minify: "terser",
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
        },
      },
    },
    optimizeDeps: {
      include: ["three", "gsap", "lenis"],
    },
  };
});
