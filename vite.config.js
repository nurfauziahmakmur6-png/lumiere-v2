import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ⚠️  Change '/lumiere-v2/' to match your GitHub repo name exactly
export default defineConfig({
  plugins: [react()],
  base: '/lumiere-v2/',
})
