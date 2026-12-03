#!/usr/bin/env node
/* audit.mjs — auditoría ESTÁTICA del sitio (Node puro, sin navegador, segundos).
   Atrapa antes del deploy:
     · anon key de Supabase desactualizada/rotada (la que dio 401 en calculadoras/soporte/waitlist)
     · IDs duplicados en una misma página (HTML inválido, rompe getElementById)
     · enlaces internos rotos (slug sin .html y sin regla en _redirects)
     · páginas sin <title>, sin <link rel=canonical> o con != 1 <h1>
   Uso:   node tools/audit.mjs [carpeta]      (por defecto: cwd)
   Exit:  1 si hay hallazgos CRÍTICOS (key drift, IDs duplicados, links rotos), 0 si limpio.
*/
import { readdirSync, readFileSync, statSync, existsSync } from 'fs';
import { join, basename, dirname, resolve as presolve } from 'path';

const ROOT = presolve(process.argv[2] || process.cwd());
const NROOT = ROOT.replace(/\\/g, '/');
const IGNORE_DIRS = new Set(['node_modules', '.git', 'assets', 'patients', 'sql', 'docs', 'tools', '.claude', '.agents', '.playwright', '.playwright-cli']);
let critical = 0;

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    let st; try { st = statSync(p); } catch { continue; }
    if (st.isDirectory()) { if (!IGNORE_DIRS.has(name)) walk(p, out); }
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}
const htmlFiles = walk(ROOT);
const allFiles = [];
(function walkAll(dir){ for (const n of readdirSync(dir)){ const p=join(dir,n); let st; try{st=statSync(p);}catch{continue;} if(st.isDirectory()){ if(!IGNORE_DIRS.has(n)) walkAll(p);} else if(/\.(html|js)$/.test(n)) allFiles.push(p);} })(ROOT);

const rel = p => p.replace(/\\/g, '/').replace(NROOT + '/', '');
const hdr = t => console.log('\n\x1b[1m' + t + '\x1b[0m');

/* ── 1. ANON KEY DRIFT ─────────────────────────────────────── */
hdr('1) Anon key de Supabase (drift)');
const JWT = /eyJhbGci[A-Za-z0-9_\-]+\.[A-Za-z0-9_\-]+\.[A-Za-z0-9_\-]+/g;
const keyCount = {};                       // token -> nº archivos
const keyFiles = {};                        // token -> [archivos]
for (const f of allFiles) {
  const found = new Set((readFileSync(f, 'utf8').match(JWT) || []));
  for (const k of found) { keyCount[k] = (keyCount[k] || 0) + 1; (keyFiles[k] ||= []).push(f); }
}
const keys = Object.keys(keyCount);
if (!keys.length) console.log('   (sin JWTs — ok)');
else {
  const canonical = keys.sort((a, b) => keyCount[b] - keyCount[a])[0]; // el más usado = vigente
  const iat = k => { try { return JSON.parse(Buffer.from(k.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'), 'base64').toString()).iat; } catch { return '?'; } };
  console.log(`   Vigente (${keyCount[canonical]} archivos, iat ${iat(canonical)}): …${canonical.slice(-12)}`);
  const drift = keys.filter(k => k !== canonical);
  if (!drift.length) console.log('   \x1b[32m✓ todas las keys coinciden\x1b[0m');
  else for (const k of drift) {
    critical++;
    console.log(`   \x1b[31m✗ key distinta (iat ${iat(k)}) en ${keyCount[k]} archivo(s):\x1b[0m ${keyFiles[k].map(rel).join(', ')}`);
  }
}

/* ── 2. IDs DUPLICADOS por página ──────────────────────────── */
hdr('2) IDs duplicados por página');
let dupPages = 0;
for (const f of htmlFiles) {
  // quitar <script>, <style> y comentarios → contar solo id= del HTML renderizado
  const html = readFileSync(f, 'utf8')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '');
  const ids = {};
  // atributo id="…" real: precedido de espacio (excluye data-id, aria-…, [id=…])
  const re = /\sid\s*=\s*"([^"]+)"/g; let m;
  while ((m = re.exec(html))) ids[m[1]] = (ids[m[1]] || 0) + 1;
  const dups = Object.keys(ids).filter(k => ids[k] > 1);
  if (dups.length) { critical++; dupPages++; console.log(`   \x1b[31m✗ ${rel(f)}:\x1b[0m ${dups.map(d => d + '×' + ids[d]).join(', ')}`); }
}
if (!dupPages) console.log('   \x1b[32m✓ sin IDs duplicados\x1b[0m');

/* ── 3. ENLACES INTERNOS ROTOS ─────────────────────────────── */
hdr('3) Enlaces internos rotos');
// mapa de redirects (source → existe)
const redirects = new Set();
const rf = join(ROOT, '_redirects');
if (existsSync(rf)) for (const line of readFileSync(rf, 'utf8').split('\n')) {
  const s = line.trim(); if (!s || s.startsWith('#')) continue;
  const src = s.split(/\s+/)[0]; if (src) redirects.add(src.replace(/^\//, '').replace(/\.html$/, ''));
}
const ASSET = /\.(css|js|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|pdf|json|xml|txt|mp4|webm|map)$/i;
// dinámico = generado por JS (template literal / concatenación / token i18n) → no chequeable estáticamente
const isDynamic = h => /[$`{}<>+]|['"]|\s/.test(h) || (!h.includes('/') && /^[a-z][\w]*(\.[a-z][\w]*)+$/i.test(h));
function slugRoot(abs) { return abs.replace(/\\/g, '/').replace(NROOT + '/', '').replace(/\.html$/, '').replace(/\/$/, ''); }
function resolves(href, fromFile) {
  let h = href.split('#')[0].split('?')[0].trim();
  if (!h) return true;
  if (isDynamic(h)) return true;
  const abs = h.startsWith('/') ? join(ROOT, h.slice(1)) : presolve(dirname(fromFile), h);
  if (ASSET.test(h)) return existsSync(abs);                    // css/js/img → existencia directa
  if (/\.html$/i.test(h)) return existsSync(abs);               // link explícito a .html
  if (existsSync(abs + '.html') || existsSync(join(abs, 'index.html'))) return true;  // slug limpio → .html
  const s = slugRoot(abs);
  if (s === '' || s === 'index') return true;
  if (redirects.has(s)) return true;
  for (const r of redirects) if (r.endsWith('/*') && s.startsWith(r.slice(0, -2))) return true;
  return false;
}
const broken = {};   // slug -> [páginas que lo enlazan]
for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8');
  const re = /href\s*=\s*"([^"]+)"/g; let m;
  while ((m = re.exec(html))) {
    let h = m[1].trim();
    if (!h || /^(https?:|mailto:|tel:|javascript:|data:|#)/.test(h)) continue;
    if (!resolves(h, f)) (broken[h] ||= []).push(rel(f));
  }
}
const bk = Object.keys(broken);
if (!bk.length) console.log('   \x1b[32m✓ sin enlaces internos rotos\x1b[0m');
else for (const h of bk) { critical++; console.log(`   \x1b[31m✗ ${h}\x1b[0m  (en ${[...new Set(broken[h])].slice(0,4).join(', ')})`); }

/* ── 4. SEO básico (aviso, no crítico) ─────────────────────── */
hdr('4) SEO básico (aviso)');
let seoIssues = 0;
for (const f of htmlFiles) {
  if (/mantenimiento|404|_plantilla|preview/.test(basename(f))) continue;
  const html = readFileSync(f, 'utf8');
  const noindex = /name=["']robots["'][^>]*noindex/i.test(html);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  const problems = [];
  if (!/<title[\s>]/i.test(html)) problems.push('sin <title>');
  if (!noindex && !/rel=["']canonical["']/i.test(html)) problems.push('sin canonical');
  if (!noindex && h1 !== 1) problems.push('h1=' + h1);
  if (problems.length) { seoIssues++; console.log(`   \x1b[33m• ${rel(f)}:\x1b[0m ${problems.join(', ')}`); }
}
if (!seoIssues) console.log('   \x1b[32m✓ ok\x1b[0m');

/* ── 5. CORS laxo y dominios *.pages.dev ajenos (crítico) ──── */
// Cualquiera crea un sitio *.pages.dev gratis: un `.includes('.pages.dev')` en el CORS lo acepta, y un enlace a
// un *.pages.dev que no es nuestro manda al cliente a un sitio ajeno (pasó con prodigy.pages.dev en WhatsApp).
hdr('5) CORS laxo y dominios *.pages.dev ajenos');
const PAGES_PROPIOS = new Set(['dental-portfolio-em6', 'alejandrocadcam']);
let corsIssues = 0;
for (const f of allFiles) {
  const s = readFileSync(f, 'utf8');
  if (/\.(includes|endsWith)\(\s*['"](\.pages\.dev|localhost)['"]\s*\)/.test(s)) {
    corsIssues++; console.log(`   \x1b[31m✗ ${rel(f)}:\x1b[0m origen aceptado por substring — usar regex anclada al proyecto (docs/GUIA-SEGURIDAD.md)`);
  }
  for (const m of s.matchAll(/https?:\/\/([a-z0-9-]+)\.pages\.dev/gi)) {
    if (!PAGES_PROPIOS.has(m[1].toLowerCase())) { corsIssues++; console.log(`   \x1b[31m✗ ${rel(f)}:\x1b[0m enlace a dominio ajeno ${m[0]}`); }
  }
}
critical += corsIssues;
if (!corsIssues) console.log('   \x1b[32m✓ sin CORS por substring ni dominios *.pages.dev ajenos\x1b[0m');

/* ── 6. _headers: líneas de más de 2.000 caracteres (crítico) ──── */
// Cloudflare Pages ignora EN SILENCIO cualquier línea de _headers de más de 2.000 caracteres: la CSP de PRODIGY
// pasó de 1.939 a 2.206 (6-oct-2026, dominios de Google Translate) y estuvo días sin servirse.
hdr('6) _headers: líneas dentro del límite de Cloudflare (2.000 caracteres)');
let hdrIssues = 0;
const hf = join(ROOT, '_headers');
if (existsSync(hf)) readFileSync(hf, 'utf8').split(/\r?\n/).forEach((l, i) => {
  if (l.length > 2000) { hdrIssues++; console.log(`   \x1b[31m✗ _headers:${i + 1}\x1b[0m ${l.length} caracteres — Cloudflare la descarta (${l.trim().split(':')[0]})`); }
  else if (l.length > 1900) console.log(`   \x1b[33m⚠ _headers:${i + 1}\x1b[0m ${l.length}/2000 caracteres — casi al límite`);
});
critical += hdrIssues;
if (!hdrIssues) console.log('   \x1b[32m✓ todas las líneas caben (≤ 2.000)\x1b[0m');

/* ── 6b. _redirects: límite de 100 reglas dinámicas (crítico) ──── */
// Cloudflare cuenta como «dinámica» TODA regla que vaya después de la primera con * o :placeholder, y solo aplica
// 100: el resto se ignora en silencio (dic-2026: 15 redirecciones 301 de PRODIGY daban 404 en Search Console).
hdr('6b) _redirects: reglas estáticas antes de las dinámicas (límite de 100 dinámicas)');
if (existsSync(rf)) {
  const reglas = readFileSync(rf, 'utf8').split(/\r?\n/).map((l, i) => [l.trim(), i + 1]).filter(([l]) => l && !l.startsWith('#'));
  const primera = reglas.findIndex(([l]) => /\*|\/:/.test(l.split(/\s+/)[0]));
  const dinamicas = primera < 0 ? 0 : reglas.length - primera;
  const tarde = primera < 0 ? [] : reglas.slice(primera).filter(([l]) => !/\*|\/:/.test(l.split(/\s+/)[0]));
  if (dinamicas > 100) { critical++; console.log(`   \x1b[31m✗ ${dinamicas} reglas cuentan como dinámicas (máx. 100): desde _redirects:${reglas[primera + 100][1]} Cloudflare las ignora. Sube las estáticas antes de la primera dinámica (línea ${reglas[primera][1]})\x1b[0m`); }
  else if (tarde.length) console.log(`   \x1b[33m⚠ ${tarde.length} reglas estáticas después de la primera dinámica (línea ${reglas[primera][1]}): cuentan como dinámicas (${dinamicas}/100)\x1b[0m`);
  else console.log(`   \x1b[32m✓ estáticas primero; ${dinamicas} dinámicas (≤ 100)\x1b[0m`);
}

/* ── 7. Política comercial: nada gratis · revisión adicional = 20 % (crítico) ──── */
// Decisión de Alejandro (22-nov-2026): ningún caso, consulta ni evaluación es gratis (la valoración del caso es opcional
// y con costo) y, tras las 2 revisiones incluidas, cada revisión cuesta el 20 %. Las páginas llegaron a prometer
// «Primera consulta gratis», «si no te gusta, no pagas» o «Sin riesgo», y otras decían 50 %.
hdr('7) Política comercial: nada gratis · 2 revisiones · revisión adicional = 20 %');
const GRATIS = /primera consulta gratis|consulta gratis|evaluaci[oó]n gratis|valoraci[oó]n gratis|primer caso gratis|caso de prueba gratis|(caso|dise[nñ]o|consulta)\s*[—–-]?\s*es gratis|first (consultation|case|quote|design)[^.<]{0,20}\bfree\b|free (consultation|test case|trial case|first case|evaluation|assessment|case review)|you don.t pay|no te (gusta|satisface)[^.<]{0,20}no pagas|paga solo si|primer ajuste gratis|free shipping|env[ií]o gratis|\b(sin riesgo|no risk)\s*[.!<—]/gi;
// Las 2 revisiones incluidas (22-nov-2026): nada de «una ronda de ajustes», «1 revisión incluida» ni «revisiones sin costo».
const REV_N = /una ronda de (ajustes|revisi[oó]n)|\b1 revisi[oó]n incluida|revisiones sin costo|one re-?design round|one round of (revisions|adjustments)|\b(ajustes|ajustamos|revisi[oó]n|revisiones|cambios|rondas?)\b[^.<'"]{0,50}sin costo|\b(revisions?|changes|adjust)\b[^.<'"]{0,40}at no (extra |additional )?cost/gi;
// Lo que va en el precio se dice «incluido» (22-nov-2026): el refinamiento de alineadores, el retiro en sede, etc.
const INCL = /refinamiento(?:<[^>]*>|s)*gratis|refinamientos? (sin costo|gratis)|uno sin costo si se solicita|entrega personal[^.]{0,80}sin costo|retiro en sede \(gratis\)|free refinement/gi;
const JS_POL = existsSync(join(ROOT, 'js')) ? readdirSync(join(ROOT, 'js')).filter(n => n.endsWith('.js')).map(n => join(ROOT, 'js', n)) : [];
// Política de pago (21-nov-2026): diseño, fresado e impresión 100 % anticipado; el 50/50 solo existe en Laboratorio Full.
const PAGO50 = /abona el 50 ?%|paga el 50 ?%|pagas el 50 ?% restante|50 ?% (inicio|para iniciar|al iniciar|de anticipo)/gi;
const REV_PCT = /(revisi[oó]n|revisiones|revisions?)[^.<'"{}]{0,140}?(\d{1,3})\s?%/gi;
let polIssues = 0;
for (const f of htmlFiles) {
  if (rel(f).startsWith('temporal/')) continue;
  const t = readFileSync(f, 'utf8');
  for (const m of t.matchAll(GRATIS)) {
    const pre = t.slice(Math.max(0, m.index - 300), m.index), post = t.slice(m.index, m.index + 160);
    if (/data-q="[^"]*$/.test(pre)) continue;   // palabras clave del buscador de preguntas
    if (/^[^.<!]*\?/.test(post)) continue;      // es la pregunta («¿Hacen un caso de prueba gratis?»), no una oferta
    polIssues++; console.log('   \x1b[31m✗ ' + rel(f) + ':\x1b[0m promete algo gratis: «' + t.slice(m.index, m.index + 70).replace(/\s+/g, ' ') + '»');
  }
  // 50/50: Laboratorio Full (flujo-lab) y el escaneo a domicilio (50 % al agendar, 50 % al terminar la visita; decisión del 1-dic-2026)
  if (!['flujo-lab.html', 'escaner-domicilio.html'].includes(rel(f))) for (const m of t.matchAll(PAGO50)) { polIssues++; console.log('   \x1b[31m✗ ' + rel(f) + ':\x1b[0m el 50/50 es solo de Laboratorio Full: «' + m[0] + '»'); }
  for (const m of t.matchAll(INCL)) { polIssues++; console.log('   \x1b[31m✗ ' + rel(f) + ':\x1b[0m lo incluido en el precio se dice «incluido»: «' + m[0] + '»'); }
  // Alineadores: la planificación incluye 1 revisión (decisión de Alejandro, 3-dic-2026) → excepción a las 2 revisiones
  if (!/alinead|aligner/i.test(rel(f))) for (const m of t.matchAll(REV_N)) { polIssues++; console.log('   \x1b[31m✗ ' + rel(f) + ':\x1b[0m contradice las 2 revisiones incluidas: «' + m[0] + '»'); }
  for (const m of t.replace(/<\/?(strong|b|em|i|a|span|small)\b[^>]*>/gi, '').replace(/<[^>]+>/g, '. ').matchAll(REV_PCT)) if (m[2] !== '20') {
    polIssues++; console.log('   \x1b[31m✗ ' + rel(f) + ':\x1b[0m revisión adicional al ' + m[2] + ' % (la política es 20 %): «' + m[0].slice(-90).replace(/\s+/g, ' ') + '»');
  }
}
for (const f of JS_POL) {
  const t = readFileSync(f, 'utf8');
  for (const m of t.matchAll(INCL)) { polIssues++; console.log('   \x1b[31m✗ ' + rel(f) + ':\x1b[0m lo incluido en el precio se dice «incluido»: «' + m[0] + '»'); }
  for (const m of t.matchAll(REV_N)) { polIssues++; console.log('   \x1b[31m✗ ' + rel(f) + ':\x1b[0m contradice las 2 revisiones incluidas: «' + m[0] + '»'); }
}
critical += polIssues;
if (!polIssues) console.log('   \x1b[32m✓ sin ofertas gratis ni revisiones a un porcentaje distinto del 20 %\x1b[0m');

/* ── RESUMEN ───────────────────────────────────────────────── */
console.log('\n' + '─'.repeat(50));
console.log(`Páginas: ${htmlFiles.length} · Hallazgos críticos: ${critical} · Avisos SEO: ${seoIssues}`);
if (critical) { console.log('\x1b[31m✗ AUDITORÍA FALLÓ — revisa lo crítico antes de desplegar\x1b[0m'); process.exit(1); }
console.log('\x1b[32m✓ Auditoría estática OK\x1b[0m');
