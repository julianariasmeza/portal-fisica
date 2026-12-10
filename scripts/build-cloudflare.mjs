/**
 * Builds the public Cloudflare Pages artifact without copying the GitHub tree.
 * Run from the repository with: node scripts/build-cloudflare.mjs
 */
import {
  lstat, mkdir, mkdtemp, readFile, readdir, realpath, rename, rm, writeFile,
} from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const DIST = path.join(ROOT, 'dist');
const notice = '© 2026 Clases de Matemática Paraíso. Todos los derechos reservados.';
// Deliberate allowlist: add new student-facing files here when adding lessons.
// Never allow a whole directory, glob or arbitrary extension.
const html = [
  'index.html',
  'laboratorios/numeros-cuanticos.html',
  'laboratorios/nomenclatura-inorganica.html',
  'laboratorios/reacciones-quimicas.html',
  'presentaciones/configuracion-electronica.html',
  'presentaciones/estructura-atomica.html',
  'presentaciones/masa-atomica-promedio.html',
  'presentaciones/numeros-cuanticos.html',
  'presentaciones/nomenclatura-inorganica.html',
  'presentaciones/reacciones-quimicas.html',
  'presentaciones/tabla-periodica.html',
];
const assets = ['assets/app.js', 'assets/data.js', 'assets/quimica.js', 'assets/styles.css'];
const pdfs = [
  '01_practica_estructura_atomica.pdf',
  '02_practica_masa_atomica_promedio.pdf',
  '03_practica_tabla_periodica.pdf',
  '1-2.pdf',
  '2-2.pdf',
  '3-2.pdf',
  '4.pdf',
  '5.pdf',
  'practica-configuracion-electronica.pdf',
  'practica-gravitacion.pdf',
  'practica-numeros-cuanticos.pdf',
  'solucionario-numeros-cuanticos.pdf',
  'practica-nomenclatura-inorganica.pdf',
  'solucionario-nomenclatura-inorganica.pdf',
  'practica-reacciones-quimicas.pdf',
  'solucionario-reacciones-quimicas.pdf',
  'practica-trabajo-energia.pdf',
  'practicaMRUA.pdf',
  'practicagraficas.pdf',
  'practicamorelativo.pdf',
  'practicanewton3.pdf',
  'practicavectores.pdf',
  'presentacion-gravitacion.pdf',
  'presentacion-trabajo-energia.pdf',
].map(name => 'materiales/' + name);
const allowlist = [...html, ...assets, ...pdfs];
const publicSet = new Set(allowlist);
const generated = ['404.html', '_headers'];
const MAX_SIZE = 25 * 1024 * 1024; // Cloudflare Pages maximum size per asset.

function replaceOne(text, before, after, context) {
  if (!text.includes(before) || text.indexOf(before) !== text.lastIndexOf(before)) {
    throw new Error('No se pudo adaptar ' + context + ': el portal cambió; revisá el build.');
  }
  return text.replace(before, () => after);
}

function publicApp(text) {
  const edits = [
    ['Archivos originales en LaTeX', 'Materiales en PDF'],
    ['Descargá los materiales completos para editar, compilar o utilizar en clase. Los diagramas TikZ se conservan en sus archivos fuente.',
      'Abrí o descargá los materiales completos en PDF para estudiar e imprimir.'],
    [
      '      <div class="panel"><h3>¿Cómo utilizar los archivos?</h3>\n'
      + '        <p>Podés abrirlos con un editor LaTeX o compilarlos en Overleaf. El portal web funciona independientemente de estos archivos.</p>\n'
      + '      </div>',
      '',
    ],
    ["file.replace(/\\.tex$/i, '.pdf')", 'file'],
    ['    const tex = encodeURIComponent(file);\n', ''],
    ["          ${file.toLowerCase().endsWith(\".tex\") ? `<a class=\"btn btn-outline\" href=\"materiales/${tex}\" download>Descargar .tex ↓</a>` : ''}\n", ''],
  ];
  for (const [before, after] of edits) text = replaceOne(text, before, after, 'assets/app.js');
  return text;
}

function publicData(text, file, referencedPdfs) {
  const out = text.replace(/((?:["']?(?:presentation|practice|solution)["']?)\s*:\s*)(['"])([\w.-]+)\.(?:tex|pdf)\2/g,
    (match, prop, quote, stem) => {
      const target = stem + '.pdf';
      if (!publicSet.has('materiales/' + target)) {
        throw new Error(file + ' hace referencia a un PDF que no está autorizado: ' + target);
      }
      referencedPdfs.add('materiales/' + target);
      return prop + quote + target + quote;
    });
  for (const [, target] of out.matchAll(/["']((?:presentaciones|laboratorios)\/[^"'#]+\.html)(?:#[^"']*)?["']/g)) {
    if (!publicSet.has(target)) throw new Error(file + ' enlaza un HTML no autorizado: ' + target);
  }
  return out;
}

function assertPublicText(content, file) {
  if (/\.tex\b(?![\w.-])/i.test(content)
    || /-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----|(?:gh[pousr]_[\w]{30,}|github_pat_[\w]{25,}|sk_(?:live|test)_[\w]{16,}|AKIA[A-Z0-9]{16})/.test(content)) {
    throw new Error('Posible fuente privada o credencial en ' + file);
  }
}

function assertHtmlLinks(content, file) {
  const base = 'https://portal.pages.dev/';
  for (const [, link] of content.matchAll(/\b(?:src|href)=["']([^"']+)["']/g)) {
    if (/^(?:https?:|data:|#|mailto:)/i.test(link) || link.includes('${')) continue;
    const url = new URL(link, base + file);
    const name = url.pathname.slice(1) || 'index.html';
    if (url.origin !== new URL(base).origin || !publicSet.has(name)) {
      throw new Error(file + ' contiene un enlace local no autorizado: ' + link);
    }
  }
}

async function listOutput(dir, prefix = '') {
  const names = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = prefix + entry.name;
    if (entry.isDirectory()) names.push(...await listOutput(path.join(dir, entry.name), file + '/'));
    else if (entry.isFile()) names.push(file);
    else throw new Error('Tipo de archivo no autorizado en dist: ' + file);
  }
  return names.sort();
}

async function build() {
  // Only the isolated, generated directory may be replaced; sources are read-only.
  let distExists = false;
  try {
    const stat = await lstat(DIST);
    if (!stat.isDirectory() || stat.isSymbolicLink()) throw new Error('dist no es un directorio ordinario.');
    distExists = true;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  const stage = await mkdtemp(path.join(ROOT, '.cloudflare-build-'));
  const expected = [...allowlist, ...generated].sort();
  const referencedPdfs = new Set();
  try {
    for (const file of allowlist) {
      const input = path.join(ROOT, file);
      const stat = await lstat(input);
      if (!stat.isFile() || await realpath(input) !== input || stat.size > MAX_SIZE) {
        throw new Error('No es un archivo público regular o supera el límite: ' + file);
      }
      let bytes;
      if (file.endsWith('.pdf')) {
        bytes = await readFile(input);
        if (bytes.subarray(0, 5).toString() !== '%PDF-') throw new Error('PDF inválido: ' + file);
      } else {
        bytes = await readFile(input, 'utf8');
        if (file === 'assets/app.js') bytes = publicApp(bytes);
        if (file === 'assets/data.js' || file === 'assets/quimica.js') {
          bytes = publicData(bytes, file, referencedPdfs);
        }
        if (file === 'index.html') {
          bytes = replaceOne(bytes, '</head>',
            '  <meta name="application-name" content="Ciencias Interactivas">\n</head>', file);
          bytes = replaceOne(bytes, 'Contenido educativo editable</footer>',
            notice + '</footer>', file);
        }
        assertPublicText(bytes, file);
        if (file.endsWith('.html')) assertHtmlLinks(bytes, file);
      }
      await mkdir(path.dirname(path.join(stage, file)), { recursive: true });
      await writeFile(path.join(stage, file), bytes);
    }
    if (pdfs.some(file => !referencedPdfs.has(file))) {
      throw new Error('La lista de PDFs públicos contiene al menos un material que el portal no usa.');
    }
    await writeFile(path.join(stage, '_headers'),
      '/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n'
      + '  X-Frame-Options: SAMEORIGIN\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n');
    // A top-level 404 prevents Pages' automatic SPA fallback serving index.html
    // for missing files (including private paths, such as .tex or .git).
    await writeFile(path.join(stage, '404.html'), [
      '<!doctype html><html lang="es"><head><meta charset="UTF-8">',
      '<meta name="viewport" content="width=device-width,initial-scale=1">',
      '<title>Página no encontrada · Ciencias Interactivas</title></head>',
      '<body><main><h1>Página no encontrada</h1><p><a href="/">Volver al portal</a></p></main>',
      '<footer>' + notice + '</footer></body></html>\n',
    ].join(''));
    if (JSON.stringify(await listOutput(stage)) !== JSON.stringify(expected)) {
      throw new Error('El artefacto no coincide con la lista de archivos autorizados.');
    }
    if (distExists) await rm(DIST, { recursive: true });
    await rename(stage, DIST);
    console.log('dist/ listo para Cloudflare Pages: %d documentos HTML, %d activos y %d PDF; sin LaTeX ni archivos internos.',
      html.length, assets.length, pdfs.length);
  } finally {
    await rm(stage, { recursive: true, force: true });
  }
}

await build();
