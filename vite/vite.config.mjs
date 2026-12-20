import { defineConfig } from 'vite';
import { resolve } from 'path';

/* الترحيل المعماري — المرحلة 1: إثبات أن سلسلة البناء تجمع المنصة الحقيقية كاملة.
   المصدر الرسمي للنشر لا يزال جذر المستودع (index.html + js/) — هذا البناء تحقق لا تبديل. */
export default defineConfig({
  root: resolve(__dirname),
  base: '/X/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2015',
    minify: 'esbuild',
    chunkSizeWarningLimit: 4096,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
});
