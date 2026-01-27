import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env instead of just those starting with `VITE_`.
  const env = loadEnv(mode, process.cwd(), '');

  const backendPort = env.PORT || 4000;
  const frontendPort = parseInt(env.VITE_PORT || "8080");

  return {
    server: {
      host: "::",
      port: frontendPort,
      watch: {
        usePolling: true,
      },
      proxy: {
        '/api': {
          target: process.env.DOCKER_ENV ? `http://backend:${backendPort}` : `http://localhost:${backendPort}`,
          changeOrigin: true,
          secure: false,
        },
      },
    },
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});