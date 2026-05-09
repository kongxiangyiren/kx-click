import { defineConfig } from 'tsdown';

export default defineConfig({
  dts: false,
  exports: false,
  format: 'umd',
  copy: ['./public/manifest.json', './public/512x.png']
  // ...config options
});
