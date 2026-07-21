import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base:"/CRYPTO-PRICE-TRACKING/",
  plugins: [react()],
})
