import { fileURLToPath } from 'node:url';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));

export default {
  build: { rolldownOptions: { input: [here('index.html'), here('product.html')] } },
  server: { fs: { allow: [here('..')] } },
};
