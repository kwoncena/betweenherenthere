import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` makes the built site work from any folder,
// including GitHub Pages (https://<user>.github.io/betweenherenthere/).
export default defineConfig({
  plugins: [react()],
  base: './',
});
