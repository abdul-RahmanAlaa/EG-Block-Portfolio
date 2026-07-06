import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          const m = id.match(/node_modules[\\/](.*?)([\\/]|$)/);
          if (!m) return undefined;
          const pkgPath = m[1];
          const parts = pkgPath.split(/[\\/]/);
          let pkg = parts[0];
          if (pkg.startsWith('@') && parts.length > 1) pkg = `${pkg}/${parts[1]}`;

          // Only create named vendor chunks for known large libs to avoid many tiny/empty chunks
          const known = new Map([
            ['react', 'vendor-react'],
            ['react-dom', 'vendor-react'],
            ['framer-motion', 'vendor-framer'],
            ['recharts', 'vendor-recharts'],
            ['lucide-react', 'vendor-lucide'],
            ['@radix-ui', 'vendor-radix'],
            ['@tanstack', 'vendor-tanstack'],
            ['i18next', 'vendor-i18next'],
            ['react-i18next', 'vendor-i18next'],
            ['zod', 'vendor-zod'],
            ['tailwind-merge', 'vendor-tailwind-merge'],
          ]);

          for (const [key, name] of known) {
            if (pkg === key || pkg.startsWith(`${key}/`)) return name;
          }

          // Let Rollup handle other packages (no per-package vendor chunk)
          return undefined;
        }
      }
    },
    // Raise the warning threshold slightly; manualChunks should keep main chunks smaller.
    chunkSizeWarningLimit: 800,
  },
});
