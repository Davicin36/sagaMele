// Genera los PDF de las bases (castellano e inglés) a partir de la página de bases de la web.
// Uso:  pnpm pdf
// 1) compila la web, 2) la sirve en local, 3) abre #bases-es y #bases-en en Chrome y las imprime a PDF.
// Los PDF se guardan en public/bases/ (y en dist/bases/ para que el despliegue ya los lleve).
import { build, preview } from 'vite'
import puppeteer from 'puppeteer'
import { mkdirSync, copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const salida = join(raiz, 'public', 'bases')
const pdfs = [
  { idioma: 'es', archivo: 'Bases_GMS_2027_ES.pdf', pie: 'SAGA GRAND MÊLÉE ESPAÑA 2027' },
  { idioma: 'en', archivo: 'Bases_GMS_2027_EN.pdf', pie: 'SAGA GRAND MÊLÉE ESPAÑA 2027' },
]

await build({ root: raiz, logLevel: 'warn' })
const servidor = await preview({ root: raiz, preview: { port: 4179, strictPort: true }, logLevel: 'warn' })
const url = 'http://localhost:4179/'

// Si tienes Chrome instalado y no quieres que puppeteer descargue el suyo: CHROME_PATH=/ruta/a/chrome pnpm pdf
const navegador = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] })
try {
  mkdirSync(salida, { recursive: true })
  for (const p of pdfs) {
    const pagina = await navegador.newPage()
    await pagina.goto(`${url}#bases-${p.idioma}`, { waitUntil: 'networkidle0' })
    await pagina.evaluate(() => document.fonts.ready)
    const destino = join(salida, p.archivo)
    await pagina.pdf({
      path: destino,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;font-size:7pt;font-family:Georgia,serif;letter-spacing:.2em;color:#8a8070;padding:0 17mm;display:flex;justify-content:space-between"><span>${p.pie}</span><span class="pageNumber"></span></div>`,
    })
    mkdirSync(join(raiz, 'dist', 'bases'), { recursive: true })
    copyFileSync(destino, join(raiz, 'dist', 'bases', p.archivo))
    console.log(`✓ ${p.archivo}`)
    await pagina.close()
  }
} finally {
  await navegador.close()
  await new Promise((r) => servidor.httpServer.close(r))
}
