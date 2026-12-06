import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function getResumeVersionHash() {
  const resumePath = path.resolve(__dirname, 'public/resume/Krushil_Modi_Resume.pdf')
  const fileBuffer = fs.readFileSync(resumePath)
  return crypto.createHash('sha256').update(fileBuffer).digest('hex').slice(0, 12)
}

// https://vite.dev/config/
export default defineConfig(() => {
  const resumeVersion = getResumeVersionHash()
  return {
    plugins: [react()],
    define: {
      'import.meta.env.VITE_RESUME_VERSION': JSON.stringify(resumeVersion),
    },
  }
})
