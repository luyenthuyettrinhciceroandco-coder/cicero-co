import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // HashRouter cho phép triển khai GitHub Pages mà không cần cấu hình rewrite.
  base: "./"
});