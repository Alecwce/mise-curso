import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CHROME_PATH =
  process.env.CHROME_BIN || 'chromium';
const SCREENSHOT_DIR = path.join(__dirname, '../docs/screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function run() {
  console.log('--- Iniciando Verificación QA con Playwright ---');
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
  });

  // 1. Verificar Home y Search Modal
  console.log('1. Verificando Home y Modal de Búsqueda...');
  await page.goto('http://localhost:4321/', { waitUntil: 'domcontentloaded' });

  // Click search trigger
  const searchBtn = await page.waitForSelector(
    'button[aria-label="Buscar en las guías"]',
    { timeout: 5000 }
  );
  await searchBtn.click();

  // Esperar modal input y escribir
  const input = await page.waitForSelector(
    'input[placeholder*="Buscar por comando"]',
    { timeout: 5000 }
  );
  await input.fill('rebase');
  await page.waitForTimeout(400); // debouncing

  // Verificar resultados
  const results = await page.$$('div[role="dialog"] li a');
  console.log(
    `✓ Resultados encontrados para búsqueda "rebase": ${results.length}`
  );
  if (results.length === 0) {
    throw new Error('El buscador no arrojó resultados para "rebase"');
  }

  // Guardar screenshot del buscador abierto
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, 'buscador-modal.png'),
  });
  console.log('✓ Screenshot guardado: docs/screenshots/buscador-modal.png');

  // Cerrar modal
  await page.keyboard.press('Escape');

  // 2. Verificar lección 1 de Git
  console.log('2. Verificando Lección Git 01: Modelo Mental...');
  await page.goto(
    'http://localhost:4321/guias/git-lazygit/01-modelo-mental-git',
    { waitUntil: 'domcontentloaded' }
  );
  await page.waitForSelector('h1, h2, h3', { timeout: 5000 });
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, 'git-01-modelo-mental.png'),
    fullPage: true,
  });
  console.log(
    '✓ Screenshot guardado: docs/screenshots/git-01-modelo-mental.png'
  );

  // 3. Verificar lección 2 de Git (Lazygit)
  console.log('3. Verificando Lección Git 02: Lazygit Workflow...');
  await page.goto(
    'http://localhost:4321/guias/git-lazygit/02-flujo-diario-lazygit',
    { waitUntil: 'domcontentloaded' }
  );
  await page.waitForSelector('h1, h2, h3', { timeout: 5000 });
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, 'git-02-lazygit-workflow.png'),
    fullPage: true,
  });
  console.log(
    '✓ Screenshot guardado: docs/screenshots/git-02-lazygit-workflow.png'
  );

  await browser.close();
  console.log(
    '\n✓ ¡Todas las pruebas de navegación, búsqueda y renderizado en localhost pasaron al 100%!'
  );
}

run().catch((err) => {
  console.error('Error durante la verificación:', err);
  process.exit(1);
});
