import react from '@vitejs/plugin-react';
import * as path from 'path';
import postcssNesting from 'postcss-nesting';
import tailwindcss from "tailwindcss";
import { defineConfig } from 'vite';

export default defineConfig({
  css: {
    postcss: {
      plugins: [
        postcssNesting(),
      ],
    },
  },
  server: {
    host: 'localhost',
    port: 3003,
  },
  plugins: [
    react(),
    tailwindcss('./tailwind.config.cjs')
  ],
  build: {
    outDir: 'build',
  },
  resolve: {
    alias: [{ find: "@app", replacement: path.resolve(__dirname, "./src") }]
  },
})



// import react from '@vitejs/plugin-react';
// import * as path from 'path';
// import postcssNesting from 'postcss-nesting';
// import tailwindcss from "tailwindcss";
// import { defineConfig } from 'vite';

// export default defineConfig({
//   css: {
//     postcss: {
//       plugins: [
//         postcssNesting(),
//       ],
//     },
//   },
//   plugins: [
//     react(),
//     tailwindcss()
//   ],
//   build: {
//     outDir: 'build',
//   },
//   resolve: {
//     alias: [{ find: "@app", replacement: path.resolve(__dirname, "./src") }]
//   },
// })
