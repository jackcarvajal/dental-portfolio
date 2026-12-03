# 📓 BITÁCORA DE CAMBIOS — Ecosistema Dental (PRODIGY · Alejandro · BSS)

> **Uso:** registro de qué se cambió, qué funciona y qué está pendiente/roto, por fecha.
> **NO se lee en cada sesión** (para no gastar tokens) — se consulta cuando hay que
> retomar algo o saber "en qué punto funcionaba". Se **actualiza** tras cambios
> importantes. Lo más reciente arriba.
>
> Leyenda: ✅ hecho y verificado · 🟡 hecho, falta verificar en vivo · 🔴 abierto/roto · 💡 decisión

---

## 2026-12-03 (d) — Alineadores: 1 revisión incluida
- ✅ Decisión de Alejandro: en alineadores la planificación incluye **1 revisión**; los cambios adicionales tienen costo. alineadores-cad, envia-alineadores, en/dental-aligners y app/facturacion-alineadores (texto y aviso «ya usaste la revisión incluida» desde la 1.ª). SW prodigy-v85.
- 🟡 El límite gratis de las RPC de revisión (prodigy_rd_*) sigue contando 2; cobrar desde la 2.ª exige cambio en la base.

## 2026-12-03 (c) — Diseño de implantes más alto y parcial según dientes
- ✅ Alejandro: «estos costos están un poco bajos» (diseño de implantes) y «la parcial depende de unidades». Pesos: full arch/híbrida $35.000 por diente · encía $15.000 por diente (US$5) · barra $300.000 · corona atornillada $70.000 · pilar personalizado $70.000 (ajuste de Alejandro el mismo día) · parcial flexible o acrílica de 1 a 4 dientes $150.000 (US$40) · parcial de 5 dientes o más $300.000 (como dentadura, US$80) · esqueleto $150.000 (US$60). Los dólares de implantes no cambian.
- ✅ Respaldo de calculadora y flujo de diseño actualizado. docs/PROTOCOLO-WHATSAPP.md al día. SW prodigy-v84.
- ✅ SQL corrido por Alejandro el 3-dic (19 filas verificadas en la base) y calculadoras de las dos webs mostrando los precios nuevos en pesos (férula $90.000, corona atornillada y pilar $70.000, full arch $35.000, barra $300.000, parcial $150.000, NTI $60.000).

## 2026-12-03 (b) — Férulas y removibles a precio de mercado (igual en Alejandro)
- ✅ Decisión de Alejandro tras compararlo con Sindekar, Ares, Rubén Galvis y un volante de diseñador (férula $90–100 mil; total y parcial $120 mil): férulas de descarga, reposicionamiento, plano de mordida, guía de desgaste y protector deportivo $90.000 / US$36 · NTI $60.000 / US$24 · blanqueamiento $25.000 / US$10 por arcada · retenedor $38.000 / US$15 · parcial flexible y esqueleto $120.000 / US$48 · base de sobredentadura $130.000 / US$52 · dentadura completa $300.000 / US$80 y monobloque $150.000 / US$40 por arcada (ajuste del mismo día, consejo de Nicolás: Nicolás Sandoval, de Ingelab, cobra US$75 ≈ $300.000 por arcada solo diseño; Ingelab vende la total impresa en $800.000).
- ✅ calculadora-diseno (precios, etiquetas y respaldo; ahora leen del catálogo) · flujo-diseno (respaldo de férula, reposicionamiento, esqueleto y sobredentadura) · docs/PROTOCOLO-WHATSAPP.md · listas de precios (artefactos). SW prodigy-v82.
- ✅ sql/catalogo-removibles-ferulas-2026.sql corrido (ver 3-dic (c)).

## 2026-12-03 (a) — Revisión de las listas de precios de diseño · calculadora de PRODIGY en US$12
- ✅ Lista de diseño en pesos de Alejandro (artefacto QCEYDF…) = calculadoras de las dos webs = catálogo del 24-nov (pieza $30.000, sobre implante $50.000, pilar $25.000, guía 1 implante $180.000, barra $250.000, alineadores $250.000, express +$20.000). El «$90.000» del cotizador es el puente de 3 piezas.
- ✅ calculadora-diseno.html (PRODIGY): el «desde / corona» y los valores iniciales decían **$14 USD**; el precio real es US$12 (igual que Alejandro y que PRECIOS_USD). SW prodigy-v81.
- 💡 Los artefactos de las listas son privados (solo el dueño): para mandarlos a un cliente hay que compartirlos con enlace o descargar el PDF.

## 2026-12-02 (h) — Implantes a precio de mercado · /wa/visita para las visitas a clínicas

- ✅ Lista de precios PRODIGY (presentación, versión 25, lámina «Otros servicios»): personalización de pilar 22→40 mil · opacado 15→30 mil · núcleo metal base 50→60 mil, según disponibilidad (tercerizado) · cerámica rosada 75→90 mil por unidad. Pilar de zirconio se queda en 150 mil. 💡 Colado de UCLA: no se ofrece. Esos 4 ítems solo están en la presentación (no en flujo-lab ni en la BD).
- 🟡 functions/wa/[[fuente]].js: frase «me visitó su asesora» para /wa/visita y /wa/visita-<n> (una tarjeta por clínica; alias /wa/asesora, /wa/visitadora). Probado local.
- ✅ (3-dic) Lista de precios PRODIGY v27: lámina nueva «Paquetes por caso» (14) — implante completo (guía impresa + corona Ti-Base) $650.000 y $380.000 por implante adicional; carillas inyectadas con cutback 6/8/10 = $1,38 M / $1,8 M / $2,2 M, más de 10 a $220.000 c/u, 1 prueba en resina incluida y la segunda a $10.000 por unidad; zirconio prepagado 10 HT $2 M / 10 multicapa $2,6 M (12 meses). En el índice. Solo en la lista.
- 💡 Las visitas a clínicas y el escáner a domicilio los hace la misma persona del equipo. La hoja de prospección (Claude Sheets, privada) ganó la columna «Zona» y el estado «Visitada».

## 2026-12-02 (g) — Precio de apertura para clínicas nuevas · /wa/apertura · fotos JPG alteradas en el disco

- 💡 Informe «Precios de laboratorio por ciudad» (Claude Docs, privado): Barranquilla (Kevin Díaz, Fábrica de Sonrisas) es el piso del mercado. Precio de apertura propuesto para clínicas nuevas (hasta 31-mar-2027 o 3 casos): zirconio 190/230/260 mil, disilicato inyectado 200 y fresado 250 mil, carilla estratificada 230 mil, corona Ti-Base 290 mil. NO está en flujo-lab ni en la lista: va por WhatsApp (pieza y mensajes en `Descargas\apertura-prodigy\`).
- 🟡 functions/wa/[[fuente]].js: frase «vi su precio de apertura» para /wa/apertura (y en inglés). Los clics salen en app/editar-links.html con fuente «apertura».
- 🔴 Las 91 fotos JPG del repo (assets/catalogo, og-*.jpg, alejandro-carvajal.jpg…) estaban ALTERADAS en el disco con el texto «I am Sorry !!!!» en la esquina inferior izquierda; también `hoja-videos.jpg` (sin versionar). La web y el repo estaban bien (nunca se subieron). Se devolvieron las originales con `git restore`; las alteradas quedaron en `temporal/fotos-alteradas-2026-12-02/`. Causa sin confirmar (posible relación con el malware del 1-dic). PNG y WebP intactos; repos de Alejandro y BSS sin cambios. Nunca hacer `git add` de imágenes sin mirarlas.

## 2026-12-02 (f) — Precios de laboratorio ajustados con la comparativa de 8 laboratorios

- 💡 Alejandro autorizó fijar los pendientes «con valores bajos sin perder dinero» y recordó «nada es gratis» (anillas, Ti-Base y componentes los envía el odontólogo o se cobran). Base: comparativa con Diamond, Star Dental, Ares, Fábrica de Sonrisas, CDR, Christian Castro, Kelly Vargas y Sindekar (Excel en `temporal/competencia/`, gitignored).
- 🟡 flujo-lab.html: provisional PMMA 90 → 60 mil · modelo de estudio 57 → 35 mil · placa de blanqueamiento 115 → 45 mil · prótesis total y parcial acrílica → «Cotizar» (se tercerizan; 369/287 mil quedaban por debajo de Diamond) · prótesis impresa 3D: nota «caracterizada $560.000». app/client-panel.html (PD_PRECIOS): PMMA 60 mil, modelo impreso 35 mil.
- 🟡 flujo-impresion.html: el bloque de guías decía «Diseño + Guía Impresa» con precios de solo diseño (guía 1 implante $180.000 frente a $380.000 impresa) → ahora «Diseño de la guía (impresión, anillas y pines aparte)». docs/PROTOCOLO-WHATSAPP.md: provisional PMMA $60.000.
- ✅ Lista de precios PRODIGY (presentación, versión 23): lo anterior + pilar de zirconio para Ti-Base $150.000 · full arch en zirconio desde $4.800.000 · fila «Barra CAD/CAM» quitada (está en Estructuras) · híbrida completa Co-Cr desde $2.400.000 / Ti desde $2.900.000 · guía 6+ implantes desde $830.000 · opacado de pilar $15.000 · nuevos: prueba en resina $10.000, modelo con encía removible $40.000, guía de preparación $60.000, guía de posición $55.000, guía gingival (hasta 6 dientes) $150.000, placa blanda $45.000. Lista en inglés: coronas US$95 / 120 / 95 / 120 / provisional US$40.
- 🔴 Pendiente: la web /guias-quirurgicas dice «Anillas Neodent incluidas» (meta, hero, cifra) → contradice «nada es gratis»; otras tablas viejas (PROTOCOLO-WHATSAPP «Fresado CAD/CAM», client-panel carilla/puente) no siguen la lista.

## 2026-12-02 (e) — Galerías simétricas (ambas webs) · planes en la lista en español

- 🟡 css/galeria-real.css (PRODIGY y Alejandro, `?v=20261202a` en 15 + 17 páginas): Alejandro vio fotos y videos «asimétricos y descuadrados» (filas justificadas por proporción + videos verticales más altos mezclados con fotos). Ahora: fotos del mismo tamaño, 3 por fila (2 en tablet, 1 en celular), cada una entera en un recuadro 4:3; la última fila se centra; los videos van aparte, debajo, todos de 300 px (horizontales en su propia fila). Revisado inyectando el CSS en /en/global-design (escritorio y celular, sin scroll horizontal).
- 🟡 Listas de precios: planes de créditos (en USD) también en la lista en español de PRODIGY; galerías de las 5 presentaciones con fondo parejo detrás de cada foto.

## 2026-12-02 (d) — Planes de créditos de PRODIGY iguales a los de Alejandro · listas en inglés (USD)

- 🟡 en/global-design, en/zirconia-crowns, en/surgical-guides, en/dental-aligners: planes Bronze 50 créditos US$600 · Silver 100 US$1,100 · Gold 200 US$2,000 · Platinum 500 US$4,500 (antes 50 $500 / 100 $950 / 250 $2,250), corona sobre implante o pilar = 1,5 créditos, planes de modelos 50/100/200 por US$175/300/500 (decisión de Alejandro: «los planes de diseño serían iguales»). Fuente: tabla `creditos_planes` (solo tiene filas de alejandrocadcam).
- 🟡 Listas en inglés y USD: Alejandro https://claude.ai/artifact/6B6Guh9kCqSrLLGc8YjN42 · PRODIGY https://claude.ai/artifact/82Qm35AZU7wJ7SdaoPMQ5u.
- 🔴 Pendiente decisión: precios USD de coronas terminadas (zirconio/e.max) y pago 50/50 de en/faq e índice /en frente a la política del 21-nov (primer pedido 100 %).

## 2026-12-02 (c) — Listas de precios: modelos impresos y escaneo Aidite · video de la híbrida sería de Horus 3D

- 🟡 Lista PRODIGY: la lámina 14 pasó de «Modelos y fresado» a «Modelos impresos» (3 fotos libres acreditadas, Pexels/Unsplash). «Escaneo digital» ahora con fotos del folleto del Aidite Rapid 5 (escaneo en clínica con paciente, revisión en pantalla, escáner en su base), sacadas del PDF sin la marca de agua. Registro en docs/REGISTRO-MEDIOS.md.
- 🔴 Hallazgo: `assets/videos/hibrida-impresa-encia.mp4` (/impresion-3d) es la misma escena que el video «… @horus3d_.mp4», acelerada. Se quitó de las 3 listas de precios (PRODIGY y Alejandro COP/USD). Pendiente que Alejandro confirme si hay permiso; si no, retirarlo de /impresion-3d.

## 2026-12-02 (b) — Precios Lab Full nuevos · etiquetas de fresado · aviso de Google (IP en Ads)

- 🟡 flujo-lab (tabla PRECIOS, la que se usa: la BD no tiene filas «lab»): zirconia HT y Full Contour $220.000, Multilayer $280.000; disilicato separado en inyectado (Press) $220.000 y fresado (CAD) $280.000 (id nuevo `dis-cad`); férula oclusal $150.000 y placa de blanqueamiento aparte en $115.000 (id nuevo `bleach`). app/client-panel PD_PRECIOS igualado (corona zr 220/280, disilicato 220, férula PMMA 150).
- 🟡 calculadora-fresado: los botones decían «Desde $180K/$220K…» (cifras de pieza terminada) aunque fresado está suspendido (FRESADO_COTIZAR) → ahora «Cotizar». Base sin tocar.
- 🟡 terminos-y-legal (PRODIGY y Alejandro): en la política de cookies, aviso de que Google puede usar la IP de GA para medir y personalizar anuncios + enlace a policies.google.com/technologies/partner-sites (correo de Google Analytics, vigente 1-feb-2027). Consent Mode v2 ya estaba denegado por defecto en las dos webs.
- 🔴 Pendiente: tiempo de zirconio en flujo-fresado/flujo-lab/index (estimador dentro de calcularTotal(), intocable sin OK) y llevar precios Lab Full a la BD.

## 2026-12-02 — Garantía Lab Full (cláusulas de Tecno Ceramic) · fresado ≠ Lab Full · contraste heros de escaneo

- 🟡 terminos-y-legal: fresado = pieza fresada y sinterizada SIN terminar (más rápida); reclamo 12 h Bogotá / 24 h nacional (antes decía 15 días en la misma sección: contradicción). Lab Full: tiempos (zirconio terminado 3 días hábiles, desde 2 según disponibilidad), garantía 1 año coronas/puentes, 6 meses carillas/PMMA/resinas, placas solo a la entrega, reclamo 15 días (24 h golpes de envío) y exclusiones copiadas de Tecno Ceramic (color tras cementar, sin prueba de estructura en 4+ u/barras/full arch, análogo/scan body/transfer, golpes, espesores, controles).
- 🟡 preguntas (FAQ y JSON-LD) y chatbot (js/header.js, ?v=20261202a en 104 refs) con la misma regla.
- 🟡 escaneo-fotogrametria (.phero opacidad .32 + sombra) y escaner-domicilio (.hero-fx-capa opacidad .5 + sombra): contraste del texto sobre el fondo animado. Sin captura (navegador bloqueado en la sesión).
- 💡 Hallazgo de precios: en la BD `catalogo` solo hay filas de flujo «fresado» (zirconio 55–115 mil sin terminar); flujo-lab usa la tabla fija del código (zirconia 185–225 mil, disilicato 265 mil); calculadora-fresado muestra precios de pieza terminada (180/220 mil) bajo el nombre «fresado» y app/client-panel tiene otra tabla. 🔴 Pendiente unificar con Alejandro (propuesta: zirconio monolítico 220, multicapa 250–280, disilicato 280, férula 150 — solo Lab Full).
- 🔴 Pendiente decisión: tiempo de zirconio en flujo-fresado/flujo-lab/index/calculadora (el estimador de flujo-fresado está dentro de calcularTotal(), intocable sin OK).

## 2026-12-01 (d) — Escaneo a domicilio: condiciones únicas en todo el sitio

- ✅ Decisión de Alejandro: toda Bogotá (municipios aledaños según disponibilidad y viabilidad, viáticos a cargo de la clínica), lunes a viernes, pago 50 % para agendar + 50 % al terminar la visita, STL casi inmediato y máximo 2 h (hasta 8 h si el operario tiene otra urgencia). /escaner-domicilio: zonas (5 tarjetas), pasos, tarifas (50/50: 60/140/90 mil), formulario (zonas nuevas, sábado bloqueado), políticas, FAQ y JSON-LD (offer ya no en «price 0»). Se quitó el «$60.000» que contradecía las tarjetas y «planes sin costo de domicilio» (→ tarifa preferencial). Alineados: portada (STL 24 h → 2 h), menú y bot (header.js ?v=20261201a en 104 páginas), preguntas, soporte (+ i18n), nosotros, diseno-remoto, fotogrametría, blog de carillas y el artículo del escáner (Trios 5 → Rapid 5, sin sábados). Solo PRODIGY (Alejandro no tiene escaneo). SW prodigy-v79.
- ✅ Sábados también (aclaración de Alejandro): de 8 a. m. a 12 m., la cita debe terminar a más tardar al mediodía. Formulario: domingo bloqueado; el sábado solo deja la franja de la mañana (y lo valida al enviar). Textos en la página, preguntas, soporte (+ i18n), nosotros, bot (header ?v=20261201b), fotogrametría y artículo. SW prodigy-v80.
- ✅ Enlaces rastreados del escaneo: /wa/escaneo-<canal> (volante, ig, google…) y /wa/nfc-<n> (mini escáner NFC que se regala a cada clínica) abren WhatsApp con «…quiero agendar un escaneo intraoral a domicilio» y la frase del canal; la fuente completa se anota (nfc-03 ≠ nfc-04) → cifras en app/editar-links.

## 2026-12-01 (c) — Guías: capturas sin recorte (paridad)

- ✅ /guias-quirurgicas «Del plan digital a la guía impresa»: las 3 capturas pasan de object-fit:cover (recortaba 13–18 %) a contain con fondo oscuro, en ambos sitios. audit-media: 0 botones grises en la página (antes 7, arreglado con el reset del FAQ). SW prodigy-v78.

## 2026-12-01 (b) — TrueFit Pro5 en /escaneo-fotogrametria

- 🟡 Sección #truefit: kit de scanbodies para arcada edéntula de Aidite (Topimplant · Warantec), en «Próximamente · certificación INVIMA». Video oficial Qb-20MNAjBs sin botones de YouTube, 4 tarjetas (área pequeña, coincidencia < 0,005 mm, RMS ≈ 0,02 mm, largos S/M/L/X + conector), foto del kit (assets/aidite-truefit-pro5-kit.webp, recorte de la imagen del fabricante), compatibilidad por rosca de tornillo y los 5 pasos del registro. Cifras del folleto del fabricante.
- ✅ Reproductor «limpio» de YouTube ahora es componente: js/yt-limpio.js + css/yt-limpio.css (?v=20261201a), por data-yt / data-yt-subs / data-yt-final. escaner-domicilio.html sigue con su copia en línea (migrarlo cuando se toque). escaner-domicilio: el aviso de implantes enlaza a #truefit. SW prodigy-v76 (ícono de la 4.ª tarjeta corregido en v77).

## 2026-12-01 (a) — Search Console: redirecciones que daban 404, artículos nuevos con noindex

- ✅ _redirects: Cloudflare cuenta como «dinámica» toda regla que va después de la primera con * y solo aplica 100 → las 15 últimas (carillas-porcelana, full-arch-digital, modelo-estudio, rehabilitacion-oral, ferula-*, encerado-diagnostico, blanqueamiento-dental…) daban 404. Las 14 dinámicas pasan al final del archivo; quitada /ferulas-oclusales → /impresion-3d (habría tapado la página real); full-arch-digital → /rehabilitacion-sobre-implantes. tools/audit.mjs §6b lo vigila (crítico si >100).
- ✅ Artículos nuevos «Excluida por noindex»: article.html no encontraba el artículo en la copia vieja de articles.js (Googlebot guarda los JS semanas) y ponía noindex. Ahora pide articles.js?t=… una vez antes de rendirse; ARTICLES pasa a var (auto-journal.js igual).
- ✅ Home: quitado el SearchAction (apuntaba a seguimiento-caso?id={search_term_string}; Google retiró ese cuadro en 2024). Enlaces a index.html → / en flujo-fresado/impresion/lab y patient.
- 💡 Esperado en Search Console (no se toca): /app, /api y patient bloqueados por robots; http/www/.html con redirección; ?lang=en «alternativa con canónica»; plantillas ${r.id} ya hacen 301 al blog. SW prodigy-v75.

## 2026-11-27 (a) — Planes de créditos de Alejandro: escalera nueva

- 🟡 SQL sql/creditos-planes-escalera-2026.sql (pendiente de correr): Bronce 50 u USD 600 · Plata 100 u USD 1.100 · Oro 200 u USD 2.000 · Platino 500 u USD 4.500 (12 → 11 → 10 → 9 por unidad); urgencias simples sin recargo solo en Oro y Platino; Bronce ya no dice «máximo 24 h». Definición canónica de creditos_cotizar_pedido corregida igual en sql/creditos-diseno-2026.sql.
- ✅ SQL de la escalera corrido y verificado (27-nov): 50/100/200/500 a USD 600/1.100/2.000/4.500.
- 🟡 SQL sql/creditos-planes-modelos-2026.sql (pendiente de correr): planes SOLO de modelos con saldo aparte (Modelos 50 USD 175 · 100 USD 300 · 200 USD 500; suelto USD 4; con implantes = 2 modelos; troquel 0,5; sin saldo de modelos → 1 crédito de diseño = 3 modelos). El cobro con créditos ahora sí cobra los modelos del odontograma (antes solo contaba dientes). Portal de Alejandro listo y tolerante (creditos.js ?v=20261127a).
- 💡 Alejandro trabaja de lunes a viernes; el sábado solo entrega urgentes pedidos el viernes en la mañana con todo completo. Propuesta de diseño en 24 h desde que recibe el caso completo y pagado. Falta llevarlo a términos, /preguntas, /en/faq y al chatbot de su web.

## 2026-11-26 (a) — Accesibilidad en todo el sitio público, tema claro y aviso interno de fresado

- ✅ axe (WCAG AA) sobre todas las URLs del sitemap, en celular: de 24/46 páginas con fallas (113 casos) a 3/46 (4 textos magenta al límite, 3,8–4,4:1: contador del Journal, «Advertencias» de alineadores y 2 en el flujo de impresión). Grises de texto #475569 / #64748b / #334155 → #8a96aa (5,9:1 o más sobre fondo oscuro); botones de WhatsApp verde plano con letra oscura; magenta como texto sobre tarjetas → #E672BD; barra de cuenta regresiva y BRE-B con fondo más profundo; enlaces dentro de un texto subrayados; roles ARIA sin hijos (feed/list/tab) corregidos; tablas con scroll lateral enfocables; nombres accesibles (WhatsApp de /fresado-cam, «material propio»). CSS del flujo de impresión ?v=20261126a.
- ✅ Tema claro revisado en celular (/, /alineadores-cad, /nosotros, /flujo-diseno): se ve bien. El odontograma (iframe) queda oscuro a propósito.
- ✅ Fresado: el aviso interno (logs_incidencias) decía «Total: $55.000» con el pedido «a cotizar» → ahora dice «a cotizar».
- ✅ Home: preconnect a Supabase sin crossorigin, para la foto del portafolio (es la LCP en celular).
- 💡 Cloudflare inyecta en PRODIGY su script de detección de bots (/cdn-cgi/challenge-platform/…/jsd/main.js): ~180 ms de CPU por carga en celular. Se puede apagar en Security → Bots (decisión de seguridad de Alejandro). Alejandro no lo tiene.
- 💡 La barra «Pide en Xh y recibe hoy mismo» (/diseno-remoto y 4 páginas /en/) promete entrega el mismo día sin condiciones: revisar con Alejandro (regla del 25-nov: «desde 15 min, sujeto a carga»).

## 2026-11-25 (e) — Auditoría audiovisual y de experiencia: celular, pedidos de prueba, medios y accesibilidad

- ✅ Botones flotantes en el celular, revisados en vivo en 20 páginas de las dos webs (390 px): sin choques. Solo quedan el menú, «Haz tu pedido» y, en los formularios, «Reportar un problema».
- ✅ Pedidos de prueba simulados (sin escribir nada: las escrituras se interceptan): diseño en las dos webs, lab, impresión, fresado (a cotizar, precio 0) y escáner en las dos webs (SC-…, solicitudes_scanner + aviso al equipo + cuenta implícita). Todos completan.
- ✅ Medios: 5 videos recomprimidos (barra-zircona 3,8→1,1 MB a 540 px; lentes-ceramicos 1,45→0,9; hibrida 2,0→1,35; maquillaje 1,7→1,35; exocad-portatil 1,0→0,58), con ?v nuevo. Retrato de /nosotros y catálogo de /servicios en WebP (−50 a −70 %). width/height en las capturas Aidite, el QR de Nequi y el catálogo.
- ✅ Accesibilidad (axe, WCAG AA) en / · /alineadores-cad · /escaner-domicilio · /envia-tu-scanner · /flujo-diseno · /nosotros · /coronas-zirconio: de 22 fallas a 0. Botón magenta con texto blanco #B8338C (5,4:1); botones de WhatsApp con texto verde oscuro (8,6:1); grises #64748b → #94a3b8; enlace a términos subrayado; turnos de entrega sin aria-pressed (son radio con aria-checked); nombre accesible en el cargador 3D (stl-multi-viewer ?v=20261125a); rejillas con scroll lateral de la home enfocables; contador del recorrido (tour ?v=20261125b).
- 💡 Registro de medios en docs/REGISTRO-MEDIOS.md. ⚠ Por confirmar: el origen del fondo de /alineadores-cad (era la foto «de banco» retirada), las capturas Aidite y la música de 2 videos de /links.
- 📊 Rendimiento (celular, CPU ×4, 4G lenta): las páginas internas tienen LCP de 1,8 a 3,1 s y CLS < 0,05. La home tiene LCP 3,4 s (portada del portafolio que llega por JS) y TBT ~1 s (el primer cálculo de diseño de un HTML de 192 KB): es lo próximo a aligerar.
- 🔴 Fresado: el aviso interno (logs_incidencias) dice «Total: $55.000» aunque el pedido va «a cotizar» con precio 0, y el WhatsApp pone «Mediodía 12 PM» con la fecha a las 10:00 AM (calcularFechaEntrega, intocable: solo se anota).

## 2026-11-25 (d) — El visor de fotos se abre centrado

- Reporte de Alejandro: al tocar una foto de la galería, el visor salía en la esquina de arriba a la izquierda. Causa: el reinicio de estilos de las páginas (`*{margin:0}`) le quita al <dialog> el margen automático que lo centra. css/galeria-real.css: `.gal-visor` con position fixed, inset 0, margin auto y ancho/alto al contenido (ya no deja franjas negras a los lados). Mismo arreglo en el diálogo de numeración dental de /soporte. ?v=20261125h en las 9 páginas con galería (la g quedó en la caché de Cloudflare con el CSS viejo porque se pidió antes de terminar el despliegue). Comprobado en vivo: centrado en escritorio y celular en alineadores, coronas de zirconio y carillas.

## 2026-11-25 (c) — /alineadores-cad publicada, con fotos de licencia libre

- Portada: Alejandro eligió de fondo la foto del alineador de antes (la de banco, sin derechos claros; avisado) mezclada con el efecto animado «sonar» (js/hero-animado.js), con un velo oscuro para que el texto se lea. Es una <img> (assets/alineadores/alineador-fondo-*.webp), no un fondo CSS, para que el modo claro la re-invierta.
- 💡 Alejandro (25-nov): fotos de alineadores sin copyright. La foto anterior (Aligners-*.webp y dental-aligner2.jpg) parecía de banco con derechos: retirada del repo (en el historial de git). Nuevas fotos de Pexels (licencia libre, uso comercial, sin atribución obligatoria; se acredita igual en el pie): Arvind Philomin (alineador-colocacion), Laura Villela (alineadores-en-las-manos), Helia Ghaharian (alineador-pulido), Roberto Junior (alineador-transparente). WebP 800/1600 en assets/alineadores/.
- ✅ Alejandro aprobó publicar /alineadores-cad (antes mostraba contenido de impresión 3D): planificación en 3Shape + alineadores terminados, galería con 6 casos reales del portafolio, foto de portada «alineadores en las manos» y «recorte y pulido» en la tarjeta de fabricación (Pexels, con crédito). /envia-alineadores enlaza a la página nueva.

## 2026-11-25 (b) — Vuelve «desde 15 min», con condiciones

- 💡 Alejandro (25-nov): «desde 15 minutos está bien, pero sujeto a condiciones de trabajo y volumen interno, y a tipos de trabajo como una corona o modelos». Regla: normal 24 a 48 h hábiles (incluido); express (con costo) desde 15 min en trabajos simples (una corona o un modelo) y desde 2 h en los demás, sujeto a la carga de trabajo y al volumen interno. Revierte el «sin 15 min» del 24-nov.
- 97 cambios en las dos webs: flujos de diseño (tarjeta express «⚡ Desde 15 minutos», resumen, confirmación y WhatsApp), cifras de portada/diseño remoto/calculadora/soporte/reseñas («15 min* · desde, en trabajos simples»), /links, preguntas, términos, seguimiento, sobre mí, envía tu escáner, páginas /en/, buscador, chatbots (header.js y tabla en pesos de gemini.js), correo (emailnotif) y protocolo de WhatsApp. ?v= header PRODIGY 20261125b · Alejandro 20261125a · emailnotif 20261125a.

## 2026-11-25 (a) — Alineadores: se planifican en 3Shape (no exocad Ortho)

- 💡 Alejandro (25-nov): «es con 3Shape la planificación y otras herramientas, no exocad Ortho». Corregido: portada (tarjeta «Setup en 3Shape»), chatbot (header.js, ?v=20261125a en las 104 páginas; ahora dice también que los fabricamos, solo Colombia), /en/dental-aligners («Human-verified planning in 3Shape»), buscador (entrada de /alineadores-cad) e imagen para compartir de alineadores (tools/og-generar.mjs → «Alineadores invisibles · Planificación en 3Shape…», regenerada). Alejandro: alineadores.html (8 menciones).
- /alineadores-cad reescrita (alineadores: planificación + alineadores terminados, galería con 6 casos reales del portafolio, foto del alineador transparente) está en la vista previa esperando aprobación; NO publicada.

## 2026-11-24 (n) — Alineadores impresos: $55.000 por alineador terminado

- ✅ sql/catalogo-alineadores-impresos-2026.sql corrido (3 filas). Celular: en flujo-impresion y flujo-fresado los datos del caso (cliente, paciente, «¿Cómo nos conociste?», cantidad) pasan a una columna cuando no caben (repeat(auto-fit, minmax(190–200px, 1fr))); antes el selector se cortaba. Hallazgo: /alineadores-cad tiene el título de alineadores pero el contenido es de impresión 3D (copia de /impresion-3d).
- 💡 Alejandro (24-nov) aprobó: alineador terminado $55.000 por arcada y por etapa (modelo impreso $35.000 + lámina, termoformado, recorte y pulido $20.000; ≈US$17, en la mitad de EE. UU.: US$15–20), plantilla de attachments $35.000 por arcada, retenedor final tipo Essix $55.000 por arcada. Solo Colombia (afuera, solo diseño).
- flujo-impresion: categoría «Férulas, guías y alineadores» con las 3 tarjetas (js/flujo-impresion.js ?v=20261124a). Probado local: alineador ×24 (12 etapas, ambas arcadas) = $1.320.000, sin errores.
- flujo-lab (Laboratorio Full): «Por Arco (modelo)» $115.000 → alineador terminado $55.000; + plantilla $35.000 y retenedor Essix $55.000; planificación $265.000 (1 o 2 arcadas) → $250.000 caso completo (viabilidad $50.000 incluida). Protocolo WhatsApp con la línea de alineadores impresos.
- ✅ sql/catalogo-alineadores-cop-2026.sql corrido (setup_orto $250.000 / US$90). 🟡 sql/catalogo-alineadores-impresos-2026.sql pendiente (filas de catálogo para el aviso de precio sospechoso y el panel de precios; el flujo ya funciona sin ellas).
- Visto de paso: en el celular, «Paciente» y «¿Cómo nos conociste?» de flujo-impresion quedan en dos columnas muy angostas (el selector se corta).

## 2026-11-24 (n) — Fotos reales del laboratorio en 7 páginas de servicio

- 💡 Alejandro mandó fotos a `Pictures\PRODIGY` (+3 de coronas con una sobre implante, mismo caso). Las páginas de servicio no tenían ni una foto real.
- ✅ 25 fotos → `assets/trabajos/<nombre>-800.webp` (galería) y `-1600.webp` (visor), 1,5 MB en total, con `width/height` y `loading="lazy"`.
- Componente compartido: `css/galeria-real.css` (mosaico por columnas, sin recortar) + `js/galeria-real.js` (visor `<dialog>` con flechas y Esc, sin salir de la página), `?v=20261124a`.
- Páginas: coronas-sobre-implantes (3), coronas-zirconio (3), carillas (3), rehabilitacion-sobre-implantes (6), guias-quirurgicas (5, dentro de «Casos realizados»), impresion-3d (prototipos + certificado Bambu Lab), diseno-cad (3 estructuras metal-cerámica). Sección nueva sin eyebrow, título centrado.
- 🚫 No se usó el logo «PRODIGY CADCAM ACADEMY» (la academia es de Alejandro CAD/CAM y lleva corona).
- SW `prodigy-v52` (diseno-cad y guias están precacheadas).
- ✅ (2.ª vuelta) El mosaico por columnas dejaba una columna vacía con 3 fotos → filas centradas (flex) de miniaturas 4:3 (`object-fit:cover`; las verticales con `object-position` propio; la foto completa en el visor). +3 carillas/coronas inferiores (carillas) y +1 coronas posteriores caracterizadas (coronas-zirconio). CSS `?v=20261124b`, SW `prodigy-v53`.
- ✅ (3.ª vuelta, 25-nov) **Videos propios** de `Videos\marca prodigy` (Alejandro: «los trabajos son míos, ellos solo publicaron en cooperación» → @horus3d_/@laboshop eran colaboraciones; sin marcas de agua ni cierres de otra marca, revisado cuadro a cuadro). 11 clips a `assets/videos/<nombre>.mp4` (H.264 sin audio, 540 px vertical / 960 px horizontal, 17 MB en total, `preload="none"`) + póster `.webp`. En la galería: en silencio y en bucle, arrancan al verse y se pausan al salir; con «reducir movimiento» o ahorro de datos, solo con clic. Fresado CAM: sección nueva «La fresadora trabajando» (3 videos + piezas recién fresadas). Diseño CAD +2 (exocad), Full Arch +2 (iBar, arcada con encía), Impresión 3D +1 (híbrida impresa), Carillas +2 videos + foto del calibrador, Coronas de zirconio +1 (maquillaje presinterizado). CSS/JS `?v=20261125a`, SW `prodigy-v54`.
- ✅ (4.ª vuelta, 25-nov) Alejandro: «las imágenes están recortadas» → **sin recortes**: filas justificadas (cada `<figure>` lleva `--r` = ancho/alto y crece en proporción; misma altura por fila, foto y video completos). **Foto real en el hero** solo de Coronas de zirconio («solo el de coronas»): clase `.hero-foto` en `css/galeria-real.css` (a la derecha en computador, debajo de los botones en el celular, sin recorte). Los otros heros siguen en la vista previa. Sin el recuadro de garantía (no aprobado). CSS `?v=20261125b`.
- ✅ (5.ª vuelta, 25-nov) **Auditoría de fotos, videos y pantalla** con la herramienta nueva `tools/audit-media.mjs` (102 páginas × computador y celular, en la web real). Sin scroll horizontal en ninguna. Arreglado:
  - 🔴→✅ **Artículos en el celular cortados a la derecha**: `.page-wrap` usaba `1fr` y una foto/tabla ancha estiraba la columna a 643 px en una pantalla de 390 (título y texto fuera de la vista; el `overflow-x:clip` del body lo escondía). Ahora `minmax(0,1fr)` + imágenes/tablas/pre del artículo a `max-width:100%`.
  - Portadas rotas del Journal y de artículos (22 imágenes de Wikimedia con `ERR_BLOCKED_BY_ORB`: desde 2025 Wikimedia solo sirve miniaturas en anchos estándar y varios archivos ya no existen). `js/articulos-util.js` lleva el ancho al estándar más cercano y, si igual falla, la tarjeta/portada usa la portada de su categoría (antes: ícono roto en el Journal y portada eliminada con salto en el artículo). `?v=20261125a`.
  - /diseno-remoto bajaba la portada PNG original (1.558 px) para tarjetas de 350 px → miniatura redimensionada por Supabase (`render/image`, 760 px).
  - Video del «tren» de /fresado-cam sin póster → `assets/videos/barra-zircona-poster.webp`.
  - Celular: el aviso «Mueve el cursor sobre la forma» tapaba el pie de la foto del hero → oculto cuando hay foto. CSS `?v=20261125d`.
  - Se devolvió el BOM a article, journal, fresado-cam, guias-quirurgicas y diseno-cad (lo habían quitado reescrituras con PowerShell).
  - articles.js: 5 URLs de Wikimedia con carpeta inventada/ancho no estándar → ruta real a 960 px (zirconio, consultorio) o fuera (2 archivos que no existen en Commons). Fotos dentro del artículo: si no cargan se quita la figura. Portada del Journal con «%2C» se codificaba dos veces. Portadas de respaldo de las categorías impresion3d y flujos (Unsplash retiradas) → fotos propias de `assets/trabajos/`. Captura del Aidite en 900 px para el celular (srcset). SW hasta `prodigy-v61`.
  - Resultado final: 0 errores graves en las 102 páginas × 2 vistas.
  - Paridad Alejandro CAD/CAM (auditada con la misma herramienta, 74 páginas): mismo arreglo del artículo en el celular, miniaturas de diseño remoto redimensionadas, foto de alineadores 2.560 → 720/1.280 px, SW `alejandro-v20`. 🟡 Su /carillas pide 6 fotos antes/después (`assets/carillas/case-1..6.jpg`) que aún no existen → 6 errores 404 por visita (la página muestra recuadros «próximamente»).
  - Sin tocar (a propósito): recortes de las tarjetas del portafolio (hay otra propuesta en la vista previa: «Actual / Sonrisa / Diseño») y de las miniaturas del Journal (formato de tarjeta).
- ✅ (6.ª vuelta, 25-nov) Alejandro, viendo la vista previa: «me gustó mucho, con las demás hacer lo mismo» + «en la mitad del scroll otra foto para romper tanto texto». En 8 páginas de servicio:
  - **Foto detrás del texto del hero** en computador, como el robot de la portada (`.hero-fondo-foto`): `.lado` (a la derecha, fundida hacia el texto) en coronas-zirconio, carillas, coronas-sobre-implantes y Full Arch; `.centro` (tenue, detrás del texto centrado) en guías, impresión 3D, diseño CAD y fresado. Horizontal, sin marco, sin recorte.
  - **En el celular** la misma foto va debajo del hero (`.franja-foto`), porque detrás el texto no se leía.
  - **Foto «respiro» a mitad de página** (`.foto-respiro`, bordes fundidos con el fondo) en 7 páginas (no en impresión 3D, que es corta y ya tiene galería).
  - Se quitó la foto en recuadro de coronas-zirconio. Sin el recuadro de garantía (sigue sin aprobar). CSS `?v=20261125e`, SW `prodigy-v62`.
- ✅ (7.ª vuelta, 25-nov) «Los videos se ven lentos y se pausan» (preguntó si mejor GIF: no, un GIF pesaría 5–10 veces más y con 256 colores). Videos re-codificados más cortos, más ágiles y livianos: ×1,25–1,6 de velocidad, 432 px (vertical) / 864 px (horizontal), tope 750 kbps → 17 MB → 8,3 MB en total (0,1–2 MB cada uno). `js/galeria-real.js`: precarga completa cuando el video está a ~1 pantalla (antes `preload="none"` y bajaba recién al verse, con 3 a la vez se trababa) y solo se pausa al salir de pantalla. Celular: videos verticales de a dos por fila. `?v=2` en los mp4/póster (los /assets son inmutables en el navegador), CSS/JS `?v=20261125f`.
- ✅ (8.ª vuelta, 25-nov) «Hay páginas sin animación en el hero, colócalas»: `js/hero-animado.js` (nuevo) + `data-hero-fx="sonar|particulas|cintas"` en el hero de 18 páginas (escáner a domicilio, guías, impresión 3D, diseño remoto, calidad, catálogo, nosotros, preguntas, soporte, soporte exocad, referidos, journal, guía técnica, calculadora, envía alineadores, /en/dental-aligners, /en/faq, /en/global-design). Reutiliza sonar-grid, particle-hero y aether-ribbon (variados, colores de marca por página); se cargan en tiempo libre, el texto queda encima y respetan «reducir movimiento». Sin errores ni scroll horizontal en computador y celular. Fuera a propósito: alineadores-cad (otra sesión la está rehaciendo) y los flujos de pedido. SW `prodigy-v64`.
- 💡 Carillas: portada = carillas estratificadas; foto de mitad de página = carillas inferiores (la que antes estaba en la portada).
- ✅ (9.ª vuelta, 25-nov) Guías: fuera las 4 tarjetas de ícono con datos de ejemplo; +3 imágenes de guías traídas de la web de Alejandro (CoDiagnostiX, exoplan full-arch, guía y modelo impresos). Paridad: todo lo de estas vueltas (fotos detrás del hero, galerías, videos, respiro, animaciones) copiado a Alejandro CAD/CAM en 18 páginas (ver su BITACORA 2026-11-25 d). `.trabajo-real` nuevo en css/galeria-real.css (sección «Casos reales» autónoma; la usa Alejandro).
- ✅ (10.ª vuelta, 26-nov) **SEO de imágenes y videos** (puntos 1–3 que pidió Alejandro): `tools/medios-seo.mjs` (nuevo, gemelo en Alejandro) agrega al sitemap 42 `<image:image>` y 11 `<video:video>` (PRODIGY; Alejandro 63 y 8) y un JSON-LD `#ld-medios` por página (ImageObject con pie, autor «PRODIGY Lab Dental» / «Alejandro Carvajal», crédito y © 2026; VideoObject con miniatura, duración y fecha). Imagen para compartir de 8 páginas (carillas, coronas, coronas sobre implantes, Full Arch, guías, fresado, impresión 3D, diseño CAD) regenerada con `tools/og-generar.mjs` usando las fotos nuevas de `assets/trabajos/`, con `?v=20261126` en og:image/twitter:image para que WhatsApp la refresque. Corregido: «prototipos impresos» era un render de exocad → «diseñados en exocad para imprimir» (PRODIGY y Alejandro).
- 🚫 No se usó `IMG_5733.mov` (2 s). Los antes/después de esa carpeta ya estaban en la web.

## 2026-11-24 (m) — Alineadores en Colombia: $250.000 el caso ($50.000 + $200.000)

- 💡 Alejandro (24-nov): alineadores en COLOMBIA = $250.000 el caso completo (ambas arcadas), $50.000 de viabilidad primero (si no sigue, es lo único) + $200.000 al aprobar («comencemos con ese a ver qué podemos captar»). Antes $80.000 por arco.
- Flujo de PRODIGY (chip), calculadoras (respaldo), chatbot en pesos (functions/api/gemini.js), protocolo WhatsApp y protocolo de alineadores (sección A2).
- 🟡 sql/catalogo-alineadores-cop-2026.sql (setup_orto precio 250000 + nombre) pendiente de correr. El SQL en dólares (setup_orto US$90) ya está corrido.
- ⚠️ El cobro automático del flujo de alineadores (trigger aln_casos_auto_cargos / aln_completar_caso) sigue en USD 30/90 para todos: antes del primer cliente colombiano hay que agregar la moneda por cliente.

## 2026-11-24 (l) — Alineadores afuera: US$90 el caso (US$30 + US$60)

- 💡 Alejandro (24-nov): alineadores AFUERA = US$90 el caso completo (ambas arcadas), US$30 de viabilidad primero (si no se ejecuta, es lo único) y US$60 al aprobar — «queremos captar clientes; si no nos conocen, no competimos». Es lo que ya paga Panorámica: la propuesta de alza 120/40 queda DESCARTADA (docs/PROTOCOLO-ALINEADORES.md).
- PRODIGY /en/ (dental-aligners, global-design, surgical-guides, zirconia-crowns): $120 → $90 y «$150 total» → «$90 per case» (tarjeta, JSON-LD y meta). Alejandro /en/clear-aligners: «$100 per arch» → «$90 per case, both arches» (meta, JSON-LD, FAQ, tarjetas). Flujo de Alejandro y las dos calculadoras: US$90 caso completo. Protocolo WhatsApp: 30 + 60. SW prodigy-v49.
- 🟡 sql/catalogo-alineadores-usd-2026.sql (setup_orto precio_usd 90) pendiente de correr; hasta entonces la calculadora y el flujo de Alejandro siguen mostrando US$100. Pesos de Colombia sin cambio (pendiente de decidir).
- Referencia de mercado (solo diseño): OrthoAlign desde US$35, AlignerBase US$59, clear-aligners.guru ≈US$175, LabPronto US$89 por arcada; los laboratorios completos (con alineadores fabricados) cobran US$1.000–3.000 el caso.

## 2026-11-24 (k) — Encía por diente, dólares en un solo criterio, bot en pesos para Colombia y CSP de YouTube

- ✅ SQL de Full Arch/encía/modelos CORRIDO (7 filas bien) y publicado solo por el vigilante (03:12 UTC). Maryland: por unidad US$12 / $30.000 c/u como unidad cementada (Alejandro: «depende de las unidades»), en calculadoras y protocolo.
- 💡 Encía SOLO por diente (Alejandro: «es mejor cobrar por diente»): $10.000 / US$3 cada diente, sin «encía total» ni tope (quitada del flujo, del SQL pendiente y del protocolo). Full Arch 12 u + barra + encía en los 12 = $730.000.
- Dólares en un solo criterio: guía de 1 implante US$60 (decisión de Alejandro 24-nov: catálogo guia_1, flujo de Alejandro, calculadoras y bot), DSD US$80, supraestructura US$45, Maryland US$40, guía compleja US$90 (los del protocolo; las calculadoras de las dos webs decían cosas distintas entre sí) y pilar US$18 = 1,5 créditos (el protocolo decía 35). Alineadores no se tocó (su propio flujo).
- Chatbot: desde Colombia (request.cf.country = CO) functions/api/gemini.js agrega la tabla de diseño EN PESOS leída del catálogo (caché 5 min) y le pide responder en pesos; afuera sigue en dólares. Bot de Alejandro: texto en dólares al día (express US$10 desde 2 h, guía US$60, férula US$25, Full Arch US$12/unidad); header.js ?v=20261124c.
- CSP (publicado aparte, ya en vivo): www.youtube.com permitido en script-src de la segunda CSP de las dos webs; la medición de video de GA4 carga iframe_api y quedaba bloqueada (reporte R-21 en /escaner-domicilio). Verificado en vivo: sin bloqueos, el video y sus botones funcionan.
- ODO_CFG.v 20261124c · odontograma-flujo ?v=20261124e. Se publica con el SQL (vigilante).

## 2026-11-24 (j) — Calculadora de diseño con los pesos del catálogo y modelos por arcada de trabajo

- calculadora-diseno: los pesos salen del catálogo, los mismos del flujo (antes dólar × 3.400: una corona salía $40.800 y en el flujo $30.000). Lo que se cobra por unidad en pesos se cobra por unidad (encerado/mockup, Full Arch, modelo por arcada); lo que no está en el catálogo usa US$ × 2.500 (la proporción de la corona). El dólar de lo que el catálogo tiene en dólares también sale de ahí (unidad cementada US$12 pareja: puente 3 pzas US$36, onlay, endocrown y provisional US$12; Full Arch US$12 por unidad; modelo US$4 por arcada). Express $20.000 / US$10 como el flujo. Desde Colombia arranca en pesos (ProdigyGeo/ACGeo). La cotización guardada lleva la moneda real (antes siempre «USD»). Probado local: corona ×2 $60.000 · Full Arch ×12 $360.000 / US$144 · mockup ×6 $90.000 · express +$20.000 · sin errores.
- Odontograma: «Arcadas: superior e inferior / solo la arcada de trabajo» en modelos (solo la de trabajo: 1 corona sup. + modelo + troquel = $57.500); la encía total dice cuántos dientes cubre. ODO_CFG.v 20261124b, odontograma-flujo ?v=20261124d.
- docs/PROTOCOLO-WHATSAPP.md (PRODIGY): tabla de diseño en pesos para responder por WhatsApp; tabla en USD con 24–48 h y Full Arch por unidad; tiempos nuevos.
- Se publica junto con el SQL de Full Arch/encía/modelos (vigilante: publica al detectar el catálogo nuevo).

## 2026-11-24 (j) — Video oficial del Aidite Rapid 5 en /escaner-domicilio

- ✅ Alejandro pidió usar el video promocional del escáner (YouTube b8YoKAph-tU, canal oficial @Aidite). Se **incrusta** (no se descarga ni se re-sube: eso necesitaría permiso de Aidite) debajo de las cifras del equipo, como fachada ligera: miniatura `maxresdefault` con `loading="lazy"` y el iframe de youtube.com solo se crea al dar play (sin JS abre YouTube en otra pestaña). Rótulo «Video del fabricante (Aidite)».
- `_headers`: `img-src` + `https://i.ytimg.com` (la miniatura); `frame-src` ya tenía youtube.com. SW `prodigy-v49` (la página está precacheada) + MAP.md.
- 💡 El escáner llega ~25-nov: con video propio de una visita real se puede reemplazar o sumar a este.
- ✅ (2.ª vuelta, pedido de Alejandro: «quitar botones de YouTube para que no salgan de la página») — reproductor con `controls=0`, controles propios (pausa/play con clic, sonido, pantalla completa, barra de avance) por la API de YouTube vía postMessage (sin cargar `iframe_api`, que el 2.º CSP bloquearía) y una capa encima que tapa título, logo y sugeridos. Si el navegador no deja sonar, arranca en silencio con botón «Activar sonido». Al terminar vuelve la portada (sin pantalla final de YouTube). Sin enlace a youtube.com. SW `prodigy-v50`.
- ✅ (3.ª vuelta) **Subtítulos en español** propios (el video no trae pistas de subtítulos; solo textos en inglés en pantalla): 9 textos traducidos y sincronizados con el `currentTime` que manda el reproductor (tiempos medidos cuadro a cuadro), botón «CC» para ocultarlos. **Tarjeta final** «¿Quieres este escáner en tu consultorio?» con «Agenda tu escaneo» (→ `#agenda`) y «Ver de nuevo». SW `prodigy-v51`.

## 2026-11-24 (i) — Full Arch por unidad, encía y modelos con precio

- 💡 Alejandro (24-nov): Full Arch por unidad; precio para diseñar encía (por unidad o total) y para modelos con y sin implantes/análogos. Valores elegidos (cambiables en el catálogo): Full Arch $30.000/u (US$12 = 1 crédito; 15 u = los US$180 de antes) · encía $10.000/u (US$3) con tope «encía total» $100.000 por arcada (US$25) · modelo sin implantes $20.000/arcada (US$4, como el «desde $4» de /en/ de Alejandro) · con implantes (análogos o encía removible) $30.000/arcada (US$8) · troquel $7.500/pieza (US$2, ref. Sindekar $7.500).
- odontograma.html (ambos): bloque «Encía · Sin encía / Con encía» por diente (coronas, pónticos, provisionales y encerados, igual que «Barra interna»); la orden lleva encia:true; PRECIO_DIS de la vista sola = tabla aprobada; texto del modelo «el diseño del modelo se suma al total… la impresión va aparte». ODO_CFG.v 20261124a.
- js/odontograma-flujo.js (?v=20261124c): diente con barra interna o «Subestructura (barra)» = Full Arch por unidad; barra interna una vez por arcada (y pilar/segmento de barra comparten esa barra: antes podían cobrarse dos veces); encía por diente con tope por arcada; modelos superior + inferior (con implantes en la arcada que los tenga y si se pidieron análogos o encía removible) + troqueles por pieza preparada. Antes el modelo salía «a cotizar».
- flujo-diseno (ambos): tarjeta nueva «Modelos» (4 tarjetas, llena la fila) y chips de encía en Implantología; archivos requeridos para encía y modelos.
- Probado local (catálogo nuevo simulado): Full Arch 12 u + barra interna + encía = $710.000 (US$319) · puente 3 u con encía en el póntico $100.000 · corona s/implante + corona + modelos + 1 troquel $137.500 (US$56) · solo modelos $40.000 (US$8) · segmento + pilar de barra + 1 u Full Arch misma arcada $280.000. Sin errores.
- 🟡 sql/catalogo-fullarch-encia-modelos-2026.sql (repo PRODIGY): se publica cuando esté corrido (con el catálogo viejo, all_on_4 por unidad saldría a $150.000/US$180 cada una).

## 2026-11-24 (h) — Precios de diseño para Colombia (tabla aprobada), escaneo de modelos y fuera «15 min»

- 💡 Tabla aprobada por Alejandro (solo diseño, pesos; referencia Sindekar): pieza cementada (corona, cofia, carilla, incrustación, póntico, endocrown) $30.000 · pieza con conexión a implante (corona sobre pilar personalizado, atornillada o pilar de aditamiento) $50.000 · pilar personalizado solo $25.000 · provisional $20.000 · encerado/mockup por diente $15.000 · barra $250.000 · sonrisa 3D $150.000 y férula $35.000 sin cambio. Vale igual para Alejandro en Colombia.
- 🟡 sql/catalogo-precios-colombia-2026.sql (solo catalogo.precio, flujo diseno; precio_usd intacto) — PENDIENTE de correr. flujo-diseno.html: MATERIAL_DATA con los mismos valores (respaldo si el catálogo no carga).
- js/odontograma-flujo.js: la corona sobre implante se cobra como corona_ator (antes corona + pilar); calcula también el total en pesos para Alejandro (STATE.subtipoPrecioCOP, reglas copId/copPorDiente/copGuias en su ODO_CFG). ?v=20261124b. Probado local con los precios nuevos: pilar $50.000 · 2 carillas $60.000 · 4 encerados $60.000 · atornillada $50.000 · cáscara de huevo $20.000 (+3 % Wompi aparte).
- flujo-lab.html: «Escaneo de modelo» $15.000 (sup./inf./mordida) y «Escaneo con implantes» $20.000 en Impresión 3D.
- Fuera «desde 15 min» / «15 min a 2 h» (paridad con Alejandro): diseno-remoto, preguntas, términos, buscar-indice, en/faq, en/global-design, en/dental-aligners, en/surgical-guides, en/zirconia-crowns y el chatbot de header.js → normal 24 a 48 h hábiles, express desde 2 h con costo adicional, Full Arch y guías se acuerdan por caso. ?v= header.js 20261124d · SW prodigy-v48.

## 2026-11-24 — Precios en USD unificados: unidad cementada USD 12, guías desde USD 60

- 💡 Alejandro (24-nov): toda unidad cementada (corona, inlay/onlay, carilla, endocrown, provisional, unidad de puente) = **USD 12**; guías quirúrgicas desde **USD 60**; casos simples en menos de 24 h; hasta 2 revisiones del diseño incluidas.
- /en/ (global-design, zirconia-crowns, surgical-guides, dental-aligners): la web decía a la vez $4, $10, $14 y $16 para coronas/carillas, y guías $59 → todo a $12 / $60 (meta, JSON-LD `lowPrice`, hero «from $12», tabla). `buscar-indice.json` igual. SW prodigy-v46 (`/en/global-design` está precacheada).
- docs/PROTOCOLO-WHATSAPP.md: tabla USD actualizada + bloque de revisión del diseño + **planes prepagados** (Bronce/Plata/Oro; Platino solo con volumen confirmado).
- ✅ (b) /en/ alineado con el protocolo: alineadores $30 viabilidad (primero; si no se ejecuta, es lo único) + $120 al aprobar = $150 (antes $10 + $100 y «from $25»); «Bar over Implants» $45 → $150; HowTo «Full Arch from $45» → $80; `highPrice` 150. Tarjeta nueva «Prepaid plans» (Bronze/Silver/Gold) junto a «Payment terms» en las 4 páginas. SW prodigy-v47. Copia del protocolo en Claude Docs: sección «Diseño CAD remoto (USD)» con planes y tiempos.

## 2026-11-24 (g) — Flujo de diseño: tiempos normal/express y formatos (paridad)

- Tiempo de entrega (pedido de Alejandro): fuera «desde 15 min». Dos tarjetas: NORMAL · incluido · 24 a 48 h hábiles (según el caso y la cola) y EXPRESS · con precio adicional · desde 2 h hábiles. Elegir express marca la casilla express-cad que ya cobra calcularTotal() (la casilla vieja de la sección 1 queda oculta); arranca en normal. Resumen, confirmación y WhatsApp con los textos nuevos.
- «¿STL, PLY u OBJ? Cuál enviar» junto a la zona de subida: PLY el mejor (forma + color), STL el universal, OBJ con sus texturas en ZIP; arcadas y mordida alineadas en oclusión.

## 2026-11-24 (f) — Odontograma: pilar personalizado se cobra y nombre corto (paridad con Alejandro)

- Odontograma (js/odontograma-flujo.js, igual en ambas webs): una corona (u otra pieza) marcada sobre «Pilar personalizado» cobraba solo la corona; ahora suma el pilar (catálogo pilar_pers: US$18 / $25.000). «Post y core» pasa a «a cotizar: perno-muñón». El nombre del servicio queda corto («Corona anatómica en zirconio + Pilar personalizado · a cotizar: modelo impreso»); el detalle por diente (material, proceso, implante) va a las notas del pedido con window._odoDetalle().
- Tiempos alineados con el estimador y la promesa; «Express 24h» → «Express 2 a 4 horas hábiles» (lo que ya calculaba).
- Tarjetas de entrega: Estándar 24 h hábiles · Complejo 36 a 48 h hábiles (el estimador ya decía 24 h) + nota del corte de las 5 PM.

## 2026-11-24 (e) — Traducciones solo cuando hacen falta

- header.js ya no carga js/i18n.js (15 KB) en todas las páginas: solo si la página se muestra en inglés (/en/… o EN elegido en una de las páginas de _IDIOMA_CFG.paginasEn). PT lo traduce Google y nunca lo usó.
- Bug que se va con esto: en español i18n.js reemplazaba 13 textos del HTML por versiones viejas de su diccionario (diseno-cad: «unidades de diseño al año» → «casos/año», «Precios» → «Servicios», testimonios; index: «Servicios de Laboratorio Digital» → «Servicios de Diseño CAD/CAM»). git confirma que el HTML es lo más nuevo en todos los casos revisados.
- diseno-cad.html cargaba i18n.js por su cuenta: quitado. mantenimiento.html lo sigue cargando (usa i18n.set en sus botones).
- Probado: /, /diseno-cad, /fresado-cam y /flujo-diseno en PT no lo bajan; /en/, /en/veneers y /flujo-diseno en EN sí y quedan en inglés. Sin errores. ?v=20261124c header.js.

## 2026-11-24 (d) — Sin GSAP en las páginas y sin Cloudflare Web Analytics

- js/animations.js v3: las mismas entradas al bajar (subir + aparecer, cascada en tarjetas y pasos, cifras con rebote) con IntersectionObserver + Web Animations del navegador. footer.js ya no descarga GSAP + ScrollTrigger (~40 KB y 2 pedidos a jsDelivr por página). Lo que ya está a la vista al cargar no se anima (antes parpadeaba) y nada queda oculto si el archivo falla. /links conserva su GSAP (carrusel de tarjetas). Probado: portada 17 animaciones, fresado-cam 6, diseño remoto 5; 0 elementos ocultos; sin errores.
- Cloudflare Web Analytics desactivado en las dos zonas (cf rum site-info update --enabled=false; auto_install sigue en true, se reactiva con --enabled=true): ~10 KB de beacon por visita que nadie consultaba; las visitas se miden con GA4 y analytics_events.
- ?v=20261124b footer.js.

## 2026-11-24 (c) — Google Ads solo con permiso de cookies (−440 KB de JS)

- Lighthouse Treemap de la portada: 1,1 MiB de JS, de los que el gtag de GA4 es el 50 % y un segundo gtag de Google Ads (AW-18130335500) el 38 %. El de Ads se cargaba para todos, aunque sin permiso de cookies no sirve (no hay públicos ni cookies de anuncios) y las conversiones principales se importan desde GA4.
- Ahora header.js lo configura solo si la persona ya aceptó (window._pgCargarAds) y footer.js lo llama al aceptar el aviso. Probado en navegador: sin decidir o rechazado → solo G-3N0ZZE5V10; aceptó antes o acepta en el aviso → G + AW.
- ?v=20261124b header.js, ?v=20261124a footer.js. Alejandro no carga etiqueta de Ads (nada que portar).

## 2026-11-24 (b) — Letra legible en el celular y menos efectos (mejora 6, aprobada)

- Capa compartida al final de js/header.js (id legible-css), solo ≤ 700 px: texto de lectura ≥ 15 px y datos secundarios ≥ 13 px. Cubre los style="font-size:.6–.86rem / 9–13px" en línea y las clases chicas que se repiten (faq-body, step-desc, product-desc, section-subtitle, pie, etc.). En todas las anchuras: sin text-shadow en textos de secciones, sin sombras en tarjetas/botones de secciones (salvo al pasar el mouse) y sin rótulos encima de un título (.label con raya, .sec-tag, .eyebrow, .section-label solo si el título va justo debajo). El hero no se toca.
- Medido en 24 páginas (texto < 14 px en el celular, antes → después): portada PRODIGY 66 → 22 %, impresión 3D 80 → 21 %, flujo de diseño 80 → 19 %, corona-cad de Alejandro 82 → 18 %, calculadora de Alejandro 91 → 61 % (sus tarjetas quedan en 13 px a propósito). Sin desborde horizontal en ninguna.
- Portada: la barra «Envía tu caso» se oculta en el celular (quedaba tapada detrás de «Haz tu pedido»).
- ?v=20261124a en header.js.

## 2026-11-24 — Mejoras aprobadas del informe visual (4 parcial y 5)

- app/login: las pestañas Operador/Admin ya no las ve el público; el equipo entra con «Acceso del equipo», con ?equipo=1 o cuando el guard manda a una página interna (redirect a /app/ que no es del cliente). Las cifras 200+ / 24 h / 98 % se quedan (Alejandro confirma que son reales). Mismo cambio en Alejandro.
- Tolerancia de fresado única ±20 µm (la de la garantía en Términos): fresado-cam decía ±10 µm «garantizada» y el portafolio ±50 µm. Los ±10 µm de nosotros/seguimiento describen la fresadora y se dejan; los ±50 µm de impresión 3D son de otro proceso.
- portafolio: la Ñ de «DISEÑOS» se cortaba (texto con degradado recortado a la caja) → padding-top.
- ✅ **sql/portafolio-textos-2026.sql** (corrido el 24-nov: errores_restantes 0, corregidos 13; verificado en la base): corrige 13 títulos/descripciones del portafolio («Cronas», «All for X», «protipo par aluego», «Rehailitaion», «zironia», «Carilla inferiores», dobles espacios) y el tipo vacío de un plan de alineadores. Verificación: errores_restantes 0, corregidos 13.

## 2026-11-23 (f) — PageSpeed móvil: accesibilidad (contraste y orden de títulos) + aviso «English»

- Pie: títulos de columna h4 → h2 (Lighthouse: salto de nivel) con los estilos globales de h2 anulados; línea «International · English» y texto del aviso de cookies #64748b → #94a3b8 (4,3:1 → 7,9:1).
- Portada: etiqueta «Estética» de las tarjetas del portafolio #D946A6 → #e46abb (3,99:1 → 5,3:1 sobre la tarjeta).
- geo-detect: el aviso «This site is also available in English» se encogía a media pantalla (left:50% sin ancho) y el texto quedaba en columna angosta → width:max-content; la ✕ más grande y legible.
- ?v=20261123e en footer.js (58 páginas) y geo-detect.js. Verificado con axe sobre las páginas en vivo + archivos locales: 0 fallos de orden de títulos y de contraste en el pie.

## 2026-11-23 (e) — «No llega nada»: diagnóstico y avisos del portal que nunca salían

- 🔴 Los avisos del portal del doctor (comprobante subido, diseño aprobado, cambios pedidos, pedido nuevo) usaban js/callmebot.js con apikey «PENDIENTE» → nunca salieron. Ahora van por /api/notify-staff (números en Cloudflare, respaldo por correo). Mismo arreglo en Alejandro.
- notify-staff: sin WhatsApp del cliente ya no manda «WhatsApp: s/n» ni un wa.me/ vacío; panel de destino por lista fija (solicitudes / operaciones). Simulado en local (red falsa), sin avisos reales.
- Diagnóstico (30 días): ≈113 visitas humanas (≈4/día, incluidas las propias), 12 desde Google, 0 de anuncios (sin gclid/fbclid), 1 wa_click por /wa/ (prueba del sistema); 0 pedidos, 0 leads, última cotización 25-jul. Variables STAFF_1..3 y RESEND presentes en Cloudflare.

## 2026-11-23 (d) — Barrido de precios: cada opción de cada flujo y de cada calculadora contra el catálogo

Método: navegador automático que selecciona TODAS las opciones (nada se envía) y compara lo que la página cobra con
las tablas catalogo / config_precios de la base.

- ✅ sql/pedidos-avisos-y-permisos-cliente-2026.sql corrido por Alejandro y verificado en vivo (comprobante del cliente, abuso bloqueado, equipo, webhook: OK).
- ✓ Diseño: 29/29 opciones = catálogo; ×2, express (+20.000) y Wompi (+3 %) bien. ✓ Impresión: 18/18 = catálogo. ✓ Fresado: 21/21 = catálogo.
- 🟡 Guías por nº de implantes: la página usaba una fórmula y no las filas del catálogo → «diseño + impresa» de 2–5 implantes salía $10.000–$40.000 más barata (460k vs 470k… 700k vs 740k) y «solo diseño» de 7+ implantes más cara que «6+» (540k/600k vs 480k). Ahora usa guia_2…guia_5, guia_6mas y sus «_impresa» del catálogo.
- 🟡 Fresado: elegir CrCo o PEEK marca «material externo» a la fuerza; al cambiar luego a titanio quedaba marcado → −30 % y «material del cliente» sin que el doctor lo pidiera. Ahora se desmarca.
- 🟡 calculadora-fresado mostraba $180.000 por corona (y un JSON-LD con oferta de $238.000) aunque los precios de fresado están suspendidos desde el 19-nov → modo «Cotizar» (FRESADO_COTIZAR), WhatsApp pide cotización con lo elegido.
- 🟡 calculadora (general): su sync leía corona/carilla del catálogo de DISEÑO (corona $15.000) → solo filas flujo='calculadora'.
- ⏳ Decisión de Alejandro: calculadora-impresion no coincide con el flujo (férula 100k vs 75k, guía 130k vs 85k, provisional 80k vs 45k, cubeta 70k vs 45k); el configurador de modelos 3D usa precios fijos en el código (base 24k–35k, Geller +8k) que no son los del catálogo (mod_*); calculadora-diseno en USD de PRODIGY ≠ catálogo (precio_usd en 0 en 20 ítems) ≠ la de Alejandro; «diseño + impresa» de guías cobra anticipo del 50 %.

## 2026-11-23 (c) — Auditoría del ciclo del pedido: pagos, etapas y permisos (pruebas revertidas)

Método: en la base, dentro de transacciones que se revierten, con usuarios temporales (cliente, operador, servidor):
cada cambio que hace un portal, el equipo o un webhook. Verificado que no quedó nada (0 pedidos/usuarios/funciones de prueba).

- 🔴 **Ningún cambio de etapa ni de pago funcionaba**: prodigy_notif_pedido comparaba pedidos.estado (enum Pendiente/Pagado…) con estados de operación ('CAMBIOS_SOLICITADOS'…) → «invalid input value for enum». Fallaban: el cliente subiendo el comprobante, el equipo confirmando pagos o cambiando de etapa, los webhooks. Los avisos por etapa nunca salían.
- 🔴 **Los pagos en línea nunca quedaban confirmados**: el trigger de seguridad trataba la llave service_role (webhooks de Wompi y PayPal) como cliente → «Clientes no pueden confirmar pago».
- 🔴 **El cliente podía cambiar 25+ campos internos de su pedido** desde el navegador: revisiones_usadas (revisiones gratis), servicios_pagados (marcar fresado/impresión como pagados), cantidad, precio_base, fecha_pago, timestamp_pago_confirmado, factura_*, es_prueba, negocio, departamento_actual, operador_id, link_diseno… (lista negra) → ahora lista blanca para updates directos.
- ✅ **sql/pedidos-avisos-y-permisos-cliente-2026.sql** (corrido el 23-nov): arregla los tres. Probado entero en transacción revertida: 10/10 acciones legítimas del cliente pasan, 18/18 abusos bloqueados, el equipo cambia etapa y confirma pago (7 avisos generados), webhook con service_role confirma, las RPC de revisión siguen igual.
- 🟡 PayPal (captura y webhook): escribía 'paypal' en pago_confirmado_por (uuid) → el PATCH fallaba siempre; ahora va en nota_confirmacion_pago. Mismo arreglo en Alejandro.
- Comprobado y bien: un cliente no ve ni modifica pedidos ajenos; anónimo no ve pedidos, archivos ni solicitudes; prodigy-files solo deja subir comprobantes a pedidos propios.
- Anotado: modalidad_cobro tiene default 'contra_entrega' aunque la política es 100 % anticipado (no se usa para cobrar; revisar si algún panel lo muestra).

## 2026-11-23 (b) — Auditoría de punta a punta de los flujos de pedido (diseño, impresión, fresado, Laboratorio Full)

- ⚠️ Caché: las URL ?v=20261123a se pidieron antes del despliegue (prueba local) y el CDN guardó la versión vieja → subidas a ?v=20261123c (stl-multi-viewer de PRODIGY a b). Verificado en vivo descomprimiendo la variante br. Recorrido final en vivo de todos los flujos: todos ✓, 0 errores.

Método: cada flujo se recorrió en la página real con un navegador automático que deja pasar las lecturas y atrapa
TODA escritura (pedido, archivos, avisos, WhatsApp, analítica): nada llegó a la base ni al equipo. Luego cada pedido
capturado se insertó en la base como anon / cliente dentro de una transacción que se revierte (RLS, triggers y
restricciones de verdad) y se verificó que no quedó nada (0 pedidos, 0 avisos, 0 archivos).

- 🔴 **Ninguna subida de archivos funciona desde el 18-nov** (escáner, alineadores, flujos, comprobantes, equipo): sql/seguridad-rpc-publicas-2026.sql le quitó a anon/authenticated pedido_existe(), que usa la política de Storage da_revision_sube → «permission denied for function pedido_existe». ✅ **sql/storage-pedido-existe-2026.sql** corrido el 23-nov y verificado (6 de 6 subidas pasan en la prueba que se revierte). seguridad-rpc-publicas ya no lo quita.
- 🔴 Diseño (las dos webs): los «Archivos requeridos» iban con fetch + anon key a dental-cases (no admite anon) / disenos-cad (no existe) → fallaban siempre y, al ser obligatorios, el pedido NO se podía enviar. Ahora van con FlujoUploader.subirUno() a pedidos-archivos, quedan en stl_url y en pedido_archivos. El link ya no es obligatorio si subió archivos (PRODIGY lo exigía; Alejandro no contaba esos archivos para habilitar «Enviar»). El link que pega el doctor ya no se pierde al subir desde el visor. ZIP del caso (Alejandro) igual.
- 🔴 Impresión: elegir una resina lanzaba TypeError (#proceso-content ya no existe) y «3. RESOLUCIÓN» llamaba al configurador de modelos → un pedido de Rodin ($50.000) quedaba guardado como «Modelo solido_full» a $35.000. Ahora la resolución va en STATE.proceso para las resinas (25 µm cobra el recargo) y el configurador solo con modelos.
- 🟡 Fresado («a cotizar»): el pedido se guardaba con el precio interno y el portal le pedía pagarlo → precio 0 + «Precio a cotizar por PRODIGY»; app/client-panel muestra «A cotizar».
- 🟡 Impresión y fresado: el comprobante que exige el formulario no se guardaba → se sube y queda en pedido_archivos (tipo comprobante).
- 🟡 Laboratorio Full: con sesión no guardaba user_id/email (no aparecía en el portal) ni paciente, color, antagonista, oclusión, vía ni observaciones → ahora sí.
- 🟡 /api/cuenta-implicita: creaba la cuenta pero no le asignaba el pedido anónimo (el correo dice «tu portal está listo» y salía vacío) → vincula email (y user_id si la cuenta es nueva).
- 🟡 Diseño: «Transferencia directa» venía desmarcada → quien indicaba Nequi quedaba con +3 % Wompi; ahora se marca al elegir Nequi/Daviplata/Nu/Bre-B. Alineadores: «Refinamiento Gratis <6 meses» → «Incluido en el plan» (audit.mjs ya lo detecta dentro de etiquetas).
- 🟡 Visores 3D (multi-visor de los flujos, visor-universal del portal y ficha, ar-viewer de caso/revisión): los loaders de three importaban 'three' sin import map y fallaban siempre → jsDelivr /+esm (una sola instancia de Three, verificado).
- 🟡 Envía tu escáner: aceptaba OBJ/DICOM que el bucket rechaza → solo STL/PLY/ZIP (OBJ/DICOM en .zip).
- ?v=: flujo-uploader, stl-multi-viewer, visor-universal, ar-viewer y flujo-impresion 20261123a.
- Sin cambio y anotado: fresado escribe «Fecha … 10:00 AM» con turno «Mediodía 12 PM» (calcularFechaEntrega es intocable); diseño guarda pais 'CO' también para el exterior.

## 2026-11-23 — Todas las páginas públicas con su imagen para compartir nueva

- 🟡 tools/og-generar.mjs: +21 imágenes (cotizador de diseño, alineadores CAD, calidad, carillas, coronas sobre implantes, coronas de zirconio, férulas, escáner a domicilio, fotogrametría, guía técnica, app, Journal, nosotros, referidos, Full Arch, seguimiento, servicios y 4 en inglés). Fuera «Más de 8.000 casos» (nosotros), «$30.000 COP» (referidos) y «20 micras» (calidad) de las imágenes. Solo flujo-diseno conserva la suya (al día desde el 22-nov).
- 🟡 7 páginas sin twitter:card/twitter:image u og:image:width/height: --aplicar los agrega si faltan (--solo-metas aplica sin regenerar). JSON-LD de index y escaner-domicilio apuntaba a imágenes viejas → corregido.
- tools/og-generar.mjs: --aplicar ahora encuentra la meta aunque tenga otros atributos antes (article.html usa id="og-image"); soporte de object-position por foto.

## 2026-11-22 (i) — Imágenes para compartir con fotos reales, sin precios

- 🟡 Las og:image en español mostraban precios y promesas que ya no aplican: guías «desde $180.000», fresado «desde $60.000 COP por unidad» (precios suspendidos), calculadora «$60K COP», «Entrega 24h/48h», «98 % aprobación», «Respuesta en menos de 2h», «unirse gratis», y las páginas /en/ usaban imágenes en español. Estilo «hecho con IA» (brillos, etiquetas, pills).
- 🟡 Nuevo tools/og-generar.mjs: 21 imágenes 1200×630 con foto real (híbrida y barra del video del lab, casos de assets/catalogo, portafolio de Supabase), acento magenta y gema del logo; `--aplicar` cambia og:image y twitter:image en 29 páginas. Fotos fuente en assets/og-fuentes/.
- Paridad: lo mismo en Alejandro (26 imágenes, acento dorado).
- Sin tocar: og-referidos (el crédito del programa es la oferta), og-escaner-domicilio (datos del equipo), og-flujo-diseno (ya al día).

## 2026-11-22 (h) — Sin 50/50 fuera de Laboratorio Full; auditoría de política ampliada

- 🟡 Diseño, fresado e impresión son 100 % anticipado: fuera «abona el 50 % / 50 % contra entrega» de los HowTo (index, nosotros, envia-tu-scanner, alineadores-cad, impresion-3d), las FAQ de ferulas-oclusales y rehabilitacion-sobre-implantes y las plantillas de WhatsApp de app/clientes y app/bandeja-solicitudes. Sin repetir la regla (se quita la coletilla; vive en términos, /preguntas, panel y correo).
- 🟡 tools/audit.mjs sección 7: bloquea el 50/50 fuera de flujo-lab, «refinamiento/entrega sin costo», «Retiro en sede (Gratis)», y revisa también js/*.js.
- ✅ Auditoría en vivo (audit-live): 116 páginas, 0 problemas.
- Nota: en/veneer-terms y el asistente (carillas para EE. UU.) siguen con «50 % para iniciar y 50 % antes del envío»: es producto terminado (Laboratorio Full); pendiente que Alejandro decida si el primer pedido va al 100 %.

## 2026-11-22 (g) — SQL de créditos corrido; envíos y refinamiento sin «gratis»

- ✅ `sql/creditos-revision-20-2026.sql` corrido por Alejandro; verificado en la base: revision_extra = 0.20, revisiones_incluidas = 2.00 (negocio alejandrocadcam).
- 🟡 terminos-y-legal: «Entrega personal en Bogotá: sin costo» no existe en los flujos → retiro en el laboratorio + mensajería por app que paga el cliente (como el selector de envío de flujo-fresado / flujo-impresion). Esos selectores: «Retiro en sede (Gratis)» → «(sin envío)».
- 🟡 Alineadores: «Refinamiento sin costo» → «Refinamiento incluido» (va en el precio del plan; la política no cambia: 1 refinamiento dentro de 6 meses del fin, después con costo) en js/aln-comun.js, app/alineadores, app/facturacion-alineadores, envia-alineadores y el Centro de ayuda (ayuda-articulos.json).
- ?v= aln-comun 20261122b (alineadores, facturacion-alineadores, nueva-orden-alineadores; la b incluye las políticas del pedido), ayuda-articulos 20261122a.

## 2026-11-22 (f) — Sin «ajustes sin costo» ni envío gratis; auditoría más estricta

- 🟡 Textos que prometían ajustes ilimitados o «sin costo» → «2 revisiones incluidas en el precio» (y el 20 % después de la segunda donde aplica): diseno-cad (+ diccionario EN), diseno-remoto (FAQ, tarjeta, flujo), envia-tu-scanner (garantía: error nuestro = se corrige sin cargo), guias-quirurgicas (paso 3, FAQ, HowTo), js/i18n.js, js/caso-etapas.js, js/emailnotif.js (correo de revisión: «última revisión incluida; después, 20 %»), i18n/en.json, app/panel-interno-operaciones y app/papeleria (WhatsApp «2 revisiones incluidas»), revision-express.
- 🟡 /en/ full-arch, implant-crowns, index y veneers decían «One re-design round included» → «2 design revisions included». en/veneer-terms: sin «free shipping on 12+ units» (el envío se cotiza con el caso).
- 🟡 tools/audit.mjs sección 7: además bloquea «free shipping / envío gratis», «una ronda de ajustes», «1 revisión incluida», «revisiones/ajustes … sin costo» y «at no extra cost» en revisiones.
- ?v= emailnotif 20261122a (client-panel), i18n.js 20261122a (diseno-cad, mantenimiento), caso-etapas 20261122a (seguimiento-caso).

## 2026-11-22 (e) — La revisión adicional solo se cobra si la piden + cifras reales

- 🟡 Aclaración de Alejandro: el 20 % aplica solo si, DESPUÉS de recibir la segunda revisión, el cliente pide más cambios. Nada se cobra por adelantado; se le avisa al pedir la 1.ª y la 2.ª. Términos (2 secciones), /preguntas, /en/faq, asistente y articles.js reescritos así.
- 🟡 calculadora-diseno: fuera el interruptor «Revisión adicional» (sumaba 20 % al cotizar) → fila informativa «2 revisiones · Incluidas».
- 🟡 Avisos al pedir cambios: revision-diseno («Esta será tu revisión N de 2…»; con las 2 usadas decía «costo equivalente a un nuevo diseño» → 20 %), revision-express (subtítulo y mensaje tras enviar) y app/client-panel (texto dinámico; decía «sin costo»).
- 🟡 Cifras reales (Alejandro, 22-nov: ≈150 unidades de diseño y ≈150 terminadas al mes; ≈10 casos completos al mes): calculadora-diseno, diseno-cad, diseno-remoto y nosotros → 1.800 unidades de diseño al año; fresado-cam y nosotros → 1.800 unidades terminadas al año; nosotros + 120 casos completos al año; 4 /en/ → «1,800 design units a year». Cifras fijas (sin contador).
- 🟡 ferulas-oclusales: «una ronda de ajustes sin costo» → 2 revisiones en el precio.
- 💡 Tiempos de PRODIGY se quedan «desde 15 minutos*» (decisión de Alejandro).
- ?v= header 20261122f, articles 20261122c.

## 2026-11-22 (d) — Revisión adicional = 20 % y valoración según el caso

- 🟡 Decisión de Alejandro (22-nov): tras las 2 revisiones incluidas, cada revisión cuesta el **20 %** del valor del diseño (antes los términos decían 20 % en un lado y 50 % en otro). Unificado en terminos-y-legal (2 secciones), /preguntas, /en/faq, asistente, articles.js y calculadora-diseno (la opción «Revisión adicional» ahora suma 20 % del diseño, no $5 fijos).
- 🟡 Valoración del caso: su valor depende del caso y del tipo de servicio (se confirma por WhatsApp antes de empezar) en /preguntas, /en/faq, guias-quirurgicas y asistente. Guías quirúrgicas: «Pedir valoración previa (opcional)» abre WhatsApp con el mensaje listo.
- 🟡 Barra «Order in … receive today» de 4 /en/: tampoco sale en festivos colombianos (js/fechas-habiles.js, solo lectura; calcularFechaEntrega() intacta).
- 🟡 tools/audit.mjs (y el de Alejandro), sección 7 CRÍTICA: bloquea el push si una página promete algo gratis («Primera consulta gratis», «you don't pay», «Sin riesgo», «Evaluación gratis»…) o pone la revisión adicional a un % distinto de 20. Excluye las preguntas («¿Hacen un caso de prueba gratis?») y las palabras clave del buscador.
- ✅ **SQL corrido (22-nov, verificado: revision_extra 0.20, revisiones_incluidas 2.00):** `sql/creditos-revision-20-2026.sql` — regla revision_extra de Alejandro 0,5 → 0,2 crédito. Hasta correrlo, una 3.ª revisión pagada con créditos descuenta 0,5. `sql/creditos-diseno-2026.sql` ya trae 0,2 en la semilla y los respaldos.
- ?v= header 20261122e, articles 20261122b.

## 2026-11-22 (c) — Nada gratis + horario del sábado

- ✅ Decisión de Alejandro (22-nov): ningún servicio es gratis, tampoco el primer caso (horas del equipo, software, materiales). Valoración del caso = opcional y con costo (se confirma por WhatsApp); el trabajo empieza con el pago. Nueva pregunta «¿Hacen un caso de prueba gratis?» en /preguntas y /en/faq; fuera «First consultation free / you don't pay / No risk», «es gratis», «Evaluación gratis» (guías), «First quote free»; «revisiones gratuitas/free/sin costo» → «incluidas (en el precio)»; asistente: nunca ofrecer gratis.
- ✅ Horario: L-V 8 a.m.-5 p.m.; sábado sin atención al público, a puerta cerrada (~9-12, recepción y despacho según el flujo); lo del sábado/domingo/festivo queda con fecha del lunes (martes si el lunes es festivo). Alineados nosotros, envia-alineadores, envia-tu-scanner, escaneo-fotogrametria, escaner-domicilio (sin sábados), flujo-lab, /preguntas, /en/faq y el asistente.
- ✅ Barra «Order in … receive today» de 4 /en/: usaba la hora del visitante y se mostraba en sábado → hora de Colombia (UTC-5) y sin sábados.
- 💡 Se dejan gratis (no usan tiempo del equipo): crear cuenta, cotizador, instalar la app, guías descargables del Journal, evaluador de implantes con IA. Refinamiento de alineadores <6 meses = política del tratamiento.
- ✅ Decidido en (d): revisión adicional = 20 %.

## 2026-11-22 (b) — Sin repetir «100 % anticipado»

- ✅ Decisión de Alejandro (22-nov): el cliente se entera al registrarse y pedir; no hace falta recordarlo en todas partes. Quitado: cartel «💵 PAGO 100% ANTICIPADO» de flujo-diseno/fresado/impresión, «(pago 100% al confirmar)» de los WhatsApp, fila duplicada del odontograma y del cotizador de impresión, etiqueta de og-flujo-diseno.jpg, tarjeta de las /en/ de diseño, «Do I pay upfront?» de /en/faq (fusionada en la de pago). Queda en: términos, respuesta de pagos en /preguntas, panel y correo del cliente, centro de ayuda y asistente (solo si preguntan). ?v= header 20261122c, flujo-impresion.js 20261122a, ODO_CFG 20261122a.
- ✅ /para-laboratorios: sin Stripe ni «Lanzamiento Q3 2026» (fecha vencida).

## 2026-11-22 — Preguntas en inglés (/en/faq) y restos del 50/50

- 🟡 Nueva página https://prodigylabdental.com/en/faq: 16 preguntas para clínicas y labs del exterior (servicios, archivos, tiempos, USD/PayPal/Wise +7 %, 100 % anticipado, 2 revisiones, seguimiento, envíos y garantía de /en/veneer-terms). Lista blanca publicPages + header.js?v=20261122a solo en esa página; hreflang con /preguntas; botón «FAQ» en el hub /en/; sitemap, _headers y og-en-faq.jpg.
- ✅ La tarjeta «Payment terms» de /en/global-design, dental-aligners, surgical-guides y zirconia-crowns aún decía «Returning clients 50/50» → 100 % para todos; horario en inglés L-V 8-5 (sin sábado).
- ✅ calculadora-diseno (JSON-LD «1 revisión» → 2 en 48 h; horario), diseno-remoto (horario), factura del panel del cliente → gerencia@, og-flujo-diseno.jpg regenerada sin «50 % abono» (?v=20261122 en og:image).
- 💡 Sin tocar (lab físico, no diseño): /en/veneers, implant-crowns, full-arch, el hub /en/ y veneer-terms siguen 50 % al iniciar · 50 % antes del envío.
- 🔴 Por decidir: horarios dispares en páginas de servicio (nosotros, envia-alineadores, envia-tu-scanner, escaneo-fotogrametria, escaner-domicilio, flujo-lab dicen sábado y/o 6 p.m.); «Subir mi primer caso — es gratis» (diseno-remoto) y «si el primer diseño no te convence, no pagas» (páginas /en/) con pago 100 % anticipado.

## 2026-11-21 (b) — Política de pago: 100 % anticipado en diseño, fresado y modelos

- ✅ Decisión de Alejandro (21-nov): diseño, fresado e impresión (modelos incluidos) 100 % anticipado para TODOS; solo Laboratorio Full conserva primer pedido 100 % / recurrentes 50-50. Se paga en la página (Wompi) o por transferencia con comprobante por WhatsApp, donde se coordina el caso. CLAUDE.md §3b actualizado (antes «Ley 50/50»).
- ✅ Alineados: términos (general, diseño, fresado/impresión + JSON-LD), preguntas, flujo-diseno (JSON-LD sin Stripe/50-50/«1 revisión», botón internacional = PayPal o tarjeta), flujo-impresion + js/flujo-impresion.js (aviso y WhatsApp 100 %, sin consulta de cliente recurrente; ?v=20261121a), calculadora-impresion (fila única «100 % anticipado»), odontograma (ODO_CFG.v=20261121a), HowTo de flujo-fresado/fresado-cam/catalogo, diseno-remoto, calculadora(s), recibo-caso, lista-precios, 4 páginas /en/ (sin Stripe, +7 %).
- ✅ Asistente IA (header.js _pgBuildPrompt): pagos y política nuevos, 2 revisiones en 48 h, garantía, seguro de repetición, horario L-V 8-5 + recepción 24/7, 31 preguntas, formato de código. ?v= header.js → 20261121a en todas las páginas.
- ✅ Código de pedido real en /seguimiento-caso y preguntas: CAD-/PROD-/LAB- + hexadecimal (antes mostraba «PROD-2026-XXXX», que ningún flujo genera).
- ✅ Internos: centro de ayuda (politica-pago, ?v=20261121a), client-panel, clientes (WhatsApp de estado de cuenta), emailnotif.js (?v=20261121a).
- ✅ Decidido en (d): revisión adicional = 20 %.

## 2026-11-21 (a) — Preguntas frecuentes al día con lo nuevo

- 🟡 preguntas.html: cobro por flujo (diseño 100 % · impresión y lab: primer pedido 100 %, recurrentes 50/50 · fresado a cotizar), internacional PayPal/Wise +7 % (fuera Stripe, que ninguna página usa), revisiones = 2 (como los términos), horario L–V 8–5 + recepción 24/7, fresado «se cotiza por caso» (ya no remite a precios), nuevas: seguimiento del caso, garantía con exclusiones, seguro de repetición, referidos/cupones, clientes de otros países. JSON-LD FAQPage con los mismos textos y nombres idénticos a las preguntas visibles (28). sitemap lastmod.
- terminos-y-legal: enlace directo a pestaña (#pol-fresado), gemelo del de Alejandro.
- 🔴 Por decidir: los términos (Política de Pagos — Diseño Remoto) aún dicen «cliente existente 50/50» en diseño; la decisión del 19-nov y el flujo dicen 100 % anticipado.

## 2026-11-20 (f) — Analítica de verdad diferida, home más liviana, revisión mensual

- ✅ 🔴→✅ header.js + conversions.js (las 2 webs): el oyente de «scroll» iba en captura y también recibía el scroll de carruseles internos (la rejilla de producción al armarse en el celular) → GA4, Ads, Clarity y Meta cargaban a los ~2,3 s sin que nadie tocara la página. Ahora scroll sin captura (solo el de la página): cargan con el primer toque/tecla/rueda/scroll real o 6 s después del load. Verificado en local: 0 scripts de analítica a los 4,5 s; tras deslizar, cargan.
- ✅ ?v= subido: header.js y footer.js → 20261120b en todas las páginas (PRODIGY 59 archivos, Alejandro 55); conversions.js → 20261120b (footer.js + 6 páginas que lo cargan directo).
- ✅ index.html: content-visibility:auto en las 8 secciones bajo el primer pantallazo (Alejandro ya lo tenía). Local, móvil CPU 4x, sin terceros: bloqueo 1,94 → 1,61 s, LCP 1,20 → 0,96 s. Recorrido completo móvil/PC: CLS 0, nada atascado; anclas #blog/#academy/#envia-caso correctas. Probado también que simetria.js salte lo oculto: sin ganancia → no se cambió.
- ✅ tools/revision-sitio.mjs (nuevo, sirve para las 2 webs): revisión en vivo de todo el sitemap; exit 1 solo con hallazgos graves.
- ✅ .github/workflows/revision-mensual.yml: día 1 de cada mes 8 AM Bogotá corre la revisión de las 2 webs → issue con el informe (cierra el anterior), en rojo si hay graves. Primera corrida manual: issue #1, sin hallazgos graves (173 URLs). Se probó antes una rutina en la nube de Claude: sin salida a internet hacia los dominios (proxy 403) → desactivada.
- Verificado en vivo tras el deploy: 0 scripts de analítica sin interacción en las 2 webs (antes 6 a los 2,3 s); LCP home PRODIGY 1,41 → 1,01 s; recorrido completo CLS 0.

## 2026-11-20 (e) — Títulos cortos para Google, velocidad de la home

- ✅ articles.js: campo opcional "titulo_seo" (≤ 60 car., término clave al inicio) en los 46 artículos cuyo titular pasaba de 60. functions/article.js + article.html lo usan solo para <title> (con « | PRODIGY Lab Dental» si cabe en 65); h1, og y JSON-LD siguen con el titular. extraerMeta lo busca solo en la cabecera del artículo (antes de "contenido") para no tomar el del siguiente; probado contra los 52 artículos: 0 discrepancias. scripts/auto-journal.js: el prompt pide titulo_seo y se guarda solo si mide 15–60 y es distinto del titular (= Alejandro).
- Home móvil (CPU 4x, mediana de 5): bloqueo total ~1,75 s. Sin ningún tercero: ~1,07 s. Facebook ≈ 200 ms, etiqueta de Google Ads (AW) ≈ 200 ms; Clarity y la detección de bots de Cloudflare, dentro del ruido. El resto es el cálculo de diseño propio de una home de 190 KB. 🟡 Decisión de Alejandro: cargar Facebook/Ads tras la primera interacción (ahorra ~400 ms; se pierden PageView de quien entra y sale sin tocar nada).
- ✅ index.html: la barra fija revisa el scroll en requestAnimationFrame (leer pageYOffset en pleno parseo forzaba un cálculo de diseño). Probado también simetria.js con rAF: 2082 → 2038 ms (ruido) → revertido (no justifica subir ?v= en ~200 páginas).
- flujo-fresado (284 KB, 65 KB comprimido): 118 KB son la lógica del pedido (calcularTotal/STATE, intocables) y 64 KB CSS → no se toca.

## 2026-11-20 (d) — Títulos de artículos para Google + revisión completa en vivo

- ✅ article.html + functions/article.js (= Alejandro): <title> con « | PRODIGY Lab Dental» solo si cabe en 65 caracteres (antes 52 artículos pasaban de 70: Google los cortaba) y meta description ≤ 160 cortada en palabra completa (23 pasaban). og/twitter y la página siguen con el texto completo.
- Revisión en vivo (sitemap completo, 100 URLs): todas 200, sin noindex, canonical correcto, sin títulos/descripciones duplicados, JSON-LD válido, og:image cargan, cabeceras de seguridad completas, 404 real, http→https. 0 img sin alt y 0 _blank sin noopener en 119 páginas. /servicios sigue pausada a propósito (302 en _redirects).
- CWV móvil (CPU 4x): home LCP 2,3 s · CLS 0,001 pero ~2 s de tareas largas en el hilo principal (riesgo de INP) · 979 KB; /links LCP 0,8 s. 🟡 flujo-fresado pesa 286 KB de HTML.

## 2026-11-20 (c) — SQL de alerta corrido, precios USD del catálogo

- 🟡 sql/academia-cursos-2026.sql: + RPC pública academia_calificaciones_publicas(p_negocio) → solo slug, cantidad y promedio (1 decimal) de cursos publicados, contando alumnos con inscripción activa; anon puede ejecutarla, NO leer academia_resenas (nuevo check anon_ve_resenas). La usa el repo de Alejandro (estrellas en /curso + AggregateRating). Consulta validada con EXPLAIN (sin escribir). ✅ Corrido por Alejandro el 20-nov: tablas 5 · RLS 5 · políticas 7 · funciones 15 · anon ejecuta solo verificar_certificado + calificaciones_publicas · anon_ve_resenas false · registra_primer_acceso true.
- ✅ Cloudflare (cf CLI, a pedido de Alejandro): regla 301 www.prodigylabdental.com → prodigylabdental.com conservando ruta y parámetros (Redirect Rules de la zona; no había reglas antes). Antes el www servía una copia del sitio (contenido duplicado para Google). Misma regla en alejandrocadcam.com. Verificado en vivo: http y https con www → 301 → 200.

- ✅ sql/patch-deteccion-precio-manipulado-2026-07.sql corrido por Alejandro (verificado en la base: true · true · false).
- ✅ sql/catalogo-precio-usd-alejandro-2026.sql (nuevo): llena catalogo.precio_usd con la lista que ya cobra flujo-diseno de Alejandro (14 servicios, sin cambiar precios) para que la alerta vigile también los pedidos en USD. Plan validado con EXPLAIN (sin escribir). Corrido por Alejandro el 20-nov: 14 servicios con precio_usd.
- PENDIENTES: pasos de PayPal al día (paso 8 ya resuelto en código).
- ✅ Correos: send-email responde a casos@ (antes a noreply@, que no es buzón: la respuesta del cliente se perdía) y bienvenida-referido también (= Alejandro). JSON-LD de index, escaner-domicilio y soporte: contacto@/soporte@ (no enrutados) → gerencia@.
- 🟡 sql/academia-cursos-2026.sql (canónico): columna academia_inscripciones.primer_acceso_at + academia_admin_alumnos la devuelve (retracto de la Academia de Alejandro). PENDIENTE: que Alejandro lo corra.
- PENDIENTES: bloque «EN TU CANCHA (20-nov)» con todo lo que depende de Alejandro (SQL, PayPal, www, Redirect URLs, prueba real).

## 2026-11-20 (b) — health-check privado, ?v= de header/footer unificado, centro de ayuda

- ✅ functions/api/health-check.js: el público (soporte.html) solo recibe {timestamp,status,summary} y la copia de los últimos 2 min (antes cada visita disparaba 17 llamadas externas y la respuesta listaba los proveedores). El detalle por servicio exige Bearer CRON_SECRET o sesión admin; vigía, configuración y pruebas de carga lo envían. Verificado en vivo.
- ✅ 🔴→✅ header.js/footer.js: 81 páginas pedían ?v=20261118h, que el CDN tenía guardado con la simetría VIEJA (el arreglo de formularios móviles del 19-nov no estaba en flujo-diseno, home, etc.). Todas a ?v=20261120a (también en Alejandro). Verificado: la home ya carga simetria ?v=20261119.
- ✅ app/ayuda-articulos.json (?v=20261120a): artículos politica-pago, fresado-cotizar, recepcion-24-7, pagos-paypal, alerta-precio.
- ✅ ARCHITECTURE.md: PayPal — el monto sale solo de functions/api/paypal-pedidos.js en los dos repos.
- 💡 Analítica (gtag/Pixel/Clarity) ya carga con la primera interacción o a los 6 s (header.js); con la versión unificada eso por fin aplica en todas las páginas.

## 2026-11-20 (a) — PayPal con la misma seguridad que Alejandro, alerta de precio por moneda, lab y /links

- ✅ functions/api/paypal-pedidos.js (nuevo, módulo compartido): monto COP × 1,07 → USD en un solo lugar; solo pedidos negocio=prodigy (o vacío). create-order: 409 si ya está pagado, GET ?tipo=pedido entrega el client-id. capture: lee la orden ANTES de capturar (pedido, USD, monto), PayPal-Request-Id, PENDING → 202, tarjeta rechazada → reintentar, aviso a contabilidad si no cuadra; tolerancia 1 centavo (antes 0,50 USD). webhook: misma regla, solo COMPLETED. Capture y webhook marcan Pagado solo si sigue sin confirmar (no duplican pagos en la carrera). Simulado en local con fetch falso: 10/10 escenarios.
- ✅ js/pagos.js (?v=20261120a en diseño, fresado, impresión, pagar): client-id desde el servidor; sin PayPal configurado no pinta un botón que falle.
- ✅ sql/patch-deteccion-precio-manipulado-2026-07.sql (definición canónica de detectar_precio_sospechoso): pedidos en USD contra catalogo.precio_usd (hoy vacío → no se juzgan), COP contra el menor entre precio y precio_oferta; aviso con moneda y panel del negocio. Lógica probada en una tabla temporal (sin tocar la base). Corrido por Alejandro el 20-nov: trigger_activo true · revisa_moneda true · anon_puede_ejecutar false.
- ✅ flujo-lab: la fila «para iniciar» del carrito y el modal de éxito siguen la política: recurrente 50 %, primer pedido 100 %, sin sesión 100 % + nota del abono; nombres del carrito escapados (escH).
- ✅ links + js/card-fan-carousel.js (?v=20261120a, ambos repos): la config de la galería se pide en el <head> (antes esperaba a GSAP), las 7 cartas visibles cargan ya y la del centro con fetchpriority=high; leyendas escapadas. Alejandro /links en 4G lenta: LCP 4,8 s → 2,7–3,2 s (local).

## 2026-11-19 (l) — Auditoría del panel interno (34 páginas de app/)

- Corregido: mensajero escribía estado=ENTREGADO (no existe en el enum → la entrega fallaba en silencio: no guardaba ENTREGADO, comprobante ni saldo 0); showToast inexistente en panel-interno (10 llamadas) y mensajero; operario «forzar producción» usaba _userEmail sin declarar; client-panel «cancelar pedido» usaba _userId sin declarar; inventario CSV pedía columnas inexistentes; cotizaciones al editar borraba los ítems.
- tools/audit-schema-live: fuera de ALLOW inventario_items.costo_unitario/proveedor (tapaban el bug del CSV).
- Pendiente de decisión: dejar de escribir pedidos.estado en todo el código (enum vivo: Pendiente/Pendiente_LS/Pagado/Pagado_LS/Pagado_PayPal); rol secretaria en mover/rastreo; código real en cotizaciones (SQL).

## 2026-11-19 (k) — «Mi academia» de Alejandro (SQL compartido)

- ✅ SQL corrido 19-nov (verificación OK): sql/academia-cursos-2026.sql (5 tablas academia_*, 14 RPC, RLS, permisos por columna: video_key/recursos/comunidad ocultos). Esperado: tablas=5 · rls=5 · politicas=7 · funciones=14 · anon_puede_ejecutar=1 · los «ve_» en false · cursos=0. El front (repo Alejandro) se publica después de correrlo (el pre-push lo bloquea por drift).

## 2026-11-19 (j) — Diseño al día con Wompi/cupones, seguro de repetición y comprobante en celular

- flujo-diseno (PRODIGY): Wompi solo con el pedido guardado (sin PRD-DIS inventado); casilla de transferencia sigue desmarcada por defecto → es Wompi si además es +57 y «¿Por dónde pagaste?» vacío o PSE/Tarjeta. Cupón: validar sin gastar, se gasta tras el INSERT, precio_total con descuento.
- Alejandro flujo-diseno: cupón diferido igual (ya no se gasta al validar); el WhatsApp ya no resta COP del total en USD («TOTAL: $0»): se informa y se descuenta al cobrar. Wompi no aplica (pagarConWompi() huérfana, sin botón; precios en USD).
- Seguro de repetición (+$5.000) en impresión y fresado: se marca en el modal después de fijar el total → ahora se relee de calcularTotal() al enviar (BD, WhatsApp y Wompi) y el resumen del modal se repinta. Diseño no tiene seguro.
- Celular (≤900/≤768 px) impresión y fresado: js/simetria.js convertía .container en 4 columnas (el RESUMEN sticky quedaba a la altura del encabezado) → formulario de 150 px y comprobante de 47 px. CSS: flex en columna + RESUMEN después del formulario en ≤768. 🟡 verificar en vivo.

## 2026-11-19 (i) — Wompi con el pedido real + cupones sin pérdida (impresión y fresado)

- Wompi: se paga DESPUÉS de guardar el pedido y con su código real (la firma v2.0 lo exige); 3 % dentro de precio_total solo si elige PSE/tarjeta; sin comprobante en ese caso. Fresado en «cotizar» no ofrece Wompi.
- Cupones: «Validar» solo consulta; se gasta después del INSERT; precio_total guarda el descuento y notas el cupón. Arreglado de paso: aviso de cuenta nueva/referidos en fresado usaba emailCliente (el input) y mandaba «{}».
- ✅ SQL corrido 19-nov (2 funciones, security definer, anon/auth OK, prueba_validar ok:false): sql/cupones-consumo-diferido-2026.sql (prodigy_validar_cupon_credito + prodigy_consumir_cupon_pedido). Sin correrlo, el front usa el camino anterior.

## 2026-11-19 (h) — Recepción 24/7, datos del pedido y cliente recurrente

- js/recepcion-24h.js (ambos repos): aviso «Recibimos casos 24/7… arranca en horario hábil y los tiempos corren desde ahí» en diseño, fresado, impresión, laboratorio, escáner y alineadores; banner en cian sin parpadeo. Sábado: se recibe y trabaja a puerta cerrada.
- Pedidos guardan paciente, proceso, express y notas (ciudad, turno, pago, cupón, obs.).
- Impresión y laboratorio: con sesión detectan cliente recurrente (pedido pagado previo) → WhatsApp 50/50 o 100 %. Política de pago del lab actualizada.

## 2026-11-19 (g) — Decisiones de Alejandro aplicadas (ronda de preguntas)

- Pago internacional = 7 % (PayPal + cambio): paypal-create-order/capture/webhook, js/pagos.js (v=20261119a en 4 páginas) y calculadora.html (decía 3,5 % y cobraba 6,5 %). Alineadores siguen con su 12 % acordado.
- No se trabaja sábado: fuera el horario de sábado del schema (index, nosotros, soporte) y envia-tu-scanner «L–V 8am–6pm».
- Lab en Bogotá: config_precios.envio_nacional → «Envío Nacional (fuera de Bogotá)».
- Datos de cobro: se quitó el número de C.E. (flujo-diseno ambos, flujo-fresado, js/flujo-impresion.js v=20261119b).
- Guía quirúrgica impresa: «Cotizar por caso» en calculadora-impresion. Número personal fuera de app/ayuda y de js/callmebot.js (Alejandro).
- Agente: fecha_entrega de fresado ahora se guarda (ISO del turno) y sale en WhatsApp/confirmación; legibilidad (≈37 tamaños de letra subidos a .8–.9rem en flujo-diseno y flujo-fresado).

## 2026-11-19 (f) — Express de diseño = 20.000 COP

- ✅ config_precios.express_diseno 50.000 → 20.000 (Alejandro lo aprobó): ahora el cliente paga lo que ve en flujo-diseno.

## 2026-11-19 (e) — Cobro por flujo (decisión de Alejandro)

- 💡 Diseño 100 % anticipado · Impresión y Laboratorio: primer pedido 100 %, recurrentes 50 % abono / 50 % contra entrega · Fresado en «Cotizar».
- flujo-impresion (banner, términos y WhatsApp con Total/Abono/Saldo + nota), flujo-lab (nota en WhatsApp), calculadora-impresion (texto). js/flujo-impresion.js?v=20261119a.

## 2026-11-19 (d) — Fresado en modo «Cotizar» (precios suspendidos)

- 💡 Alejandro: los precios de fresado quedan suspendidos hasta terminar de comprar material. flujo-fresado.html con FRESADO_COTIZAR = true: no muestra precios ni pide pago/comprobante; el WhatsApp dice «PRECIO: a cotizar». Para volver: FRESADO_COTIZAR = false.

## 2026-11-19 (c) — Auditoría de flujos (3 agentes) + arreglos sin decisión de negocio

- 🔴→🟡 flujo-diseno (PRODIGY y Alejandro): enviarWhatsApp() usaba esLocal/waFull/indSel de submitOrden() → ReferenceError: el pedido de diseño nunca se enviaba ni guardaba (desde abr-2026).
- 🔴→🟡 flujo-fresado: metal, barras y cera ocultan la línea de tiempo pero se exigía turno → no se podían pedir. Ahora la entrega queda «A coordinar por WhatsApp».
- calculadora-fresado: tomaba de catalogo los precios de DISEÑO (corona 15.000 en vez de 180.000) → filtra flujo=fresado; «Guardar cotización» usaba SERVICES (no existe).
- flujo-lab: decía USD en precios COP; validador biomecánico leía i.nombre (el carrito usa name).
- envia-alineadores / envia-tu-scanner: el insert no revisaba error; ahora se registra y el aviso al equipo dice «NO guardada en la base».
- Pendientes de decisión (preguntas a Alejandro): 50/50 vs 100 %, Express diseño 20k vs 50k, precios calculadoras vs flujos, sinterizado rápido, guía quirúrgica, fee internacional, sábados, ciudad base (BGA), datos de cobro personales en el front.

## 2026-11-19 (b) — Seguridad de Functions (agente, revisado)

- 🟡 send-email (Alejandro): sin sesión solo confirma al correo guardado en el pedido (el flujo ahora lo guarda), tope global 30/h y 5/h por destinatario. cotizacion-auto y lead-magnet ya no mandan WhatsApp al número del body. cuenta-implicita: una cuenta por código y correo exacto. Topes globales por hora en notify-staff (y ya no devuelve los teléfonos del equipo) y waitlist-notify. Errores genéricos al cliente (detalle solo en logs). leer-comprobante: solo URLs del storage del proyecto, sin redirecciones. *.pages.dev con X-Robots-Tag noindex (_headers + _middleware para /article y /wa).

## 2026-11-19 (a) — Créditos: SQL corrido + ajustes para pagar desde el cliente

- ✅ Alejandro corrió `sql/creditos-diseno-2026.sql`: planes 4 · reglas 11 · funciones 13 · RLS 4 · anon 0.
- 🟡 **Volver a correr el MISMO archivo** (idempotente): el trigger `prodigy_restrict_client_pedido_updates` bloqueaba el cobro con créditos hecho por el propio cliente («Clientes no pueden confirmar pago directamente»). Ahora `creditos_consumir_pedido` marca la transacción (`prodigy.pago_por_creditos`) y el trigger la deja pasar; además `OLD.pago_estado != …` con nulo ya no deja hueco. Nuevo trigger `trg_creditos_revision`: la 3.ª revisión en adelante de un caso pagado con créditos se cobra en la base (0,5 crédito). Verificación esperada: funciones 14 · cliente_puede_pagar_con_creditos true · cobro_marca_el_pago true · revisiones_en_la_base 1.
- Front en el repo de Alejandro (ver su bitácora).

## 2026-11-18 (l) — Rastreo de enlaces estilo Beacons (PRODIGY y Alejandro)

- 🟡 `functions/wa/[[fuente]].js` (+ `wa/index.js`, `wa-en.js`, rutas en `_routes.json`): `/wa`, `/wa/<origen>` y `/wa/en/<origen>` anotan el clic en `analytics_events` (`wa_click`, `metadata.fuente`, país, hash diario anónimo) y redirigen a wa.me con un mensaje que dice el origen («los encontré en Google…»). Destino fijo (sin open redirect), sin robots ni vistas previas, tope 10/min por IP, nunca bloquea al cliente. Las líneas `/wa` de `_redirects` quedan de respaldo.
- 🟡 `js/rastreo-enlaces.js` en /links: visita (`page_view` con fuente de `?src=` o del sitio de origen, una por pestaña) y `links_click` por botón.
- 🟡 app/editar-links.html → sección «Rastreo de enlaces»: generador de enlaces por lugar (Google, Instagram, tarjeta… o uno por cliente) y cifras 7/30/90 días (WhatsApp por origen, visitas a /links por origen, botones más tocados, países).
- 💡 Motivo: el primer lead de EE. UU. escribió al WhatsApp personal de Alejandro (sale en su ficha de Google). Lo que llega a un número personal no se puede contar; el arreglo es el teléfono de la ficha + `/wa/google`.

## 2026-11-18 (k) — Créditos de diseño prepagados (base) + políticas de Alejandro

- 🟡 **SQL pendiente de correr:** `sql/creditos-diseno-2026.sql` — planes (Bronce/Plata/Oro/Platino de Alejandro), reglas editables, lotes, libro de movimientos y 13 funciones `creditos_*` (cotizar por complejidad, cobrar pedido FIFO con bloqueo, revisión extra 0,5, congelamiento a 90 días calculado al vuelo, activar/cargar plan, devolver, ajustar, resumen admin). RLS: cada cliente ve lo suyo; nadie escribe directo. El cobro fija `sla_horas_objetivo` y `fecha_ingreso` (lo usa alerta-sla) sin tocar `fecha_entrega` ni `calcularFechaEntrega()`.
- Front (panel del cliente, panel admin, «pagar con créditos» en flujo-diseno, cuentas regresivas) va DESPUÉS de correr el SQL.
- Alejandro terminos-y-legal: tiempos (simple máximo 24 h, urgente 4-6 h, medio 24-48 h, complejo por caso), inicio del plazo = caso completo y pagado, revisiones (2 incluidas, adicional 50 % = 0,5 crédito; se quitó el 20 % contradictorio y el «desde 15 minutos»), sección de planes de créditos, nada gratis.

## 2026-11-18 (j) — Portada PRODIGY estable y más rápida en celular

- ✅ index.html: las reglas móviles del hero (título, subtítulo, descripción, flujo) también arriba (el bloque del final llegaba tarde y el hero se encogía 76 px); respaldo métrico de Inter; descripción del hero sin entrada animada en celular; foto del portafolio recortada al formato de la tarjeta (render 700x400, webp ~21 KB vs 38 KB); preconnect a Supabase; últimos casos en localStorage para visitas repetidas. Local móvil (CPU x4, red lenta): CLS 0,07-0,09 → 0,00-0,01 · LCP 4,1 s → 3,4 s.

## 2026-11-18 (i) — Cookies con anuncios, analítica diferida, CLS y letra mínima

- ✅ Cookies (PRODIGY): aceptar concede analytics + ad_storage + ad_user_data + ad_personalization (Consent Mode v2 completo); el aviso ya no dice «Sin anuncios»; política de cookies de ambos sitios nombra Google Ads y Meta. Verificado en vivo: G100 antes → G111 después + fbevents.
- ✅ gtag/Clarity (header.js) y Meta Pixel (conversions.js) de ambos sitios se cargan con la primera interacción o a los 6 s del load (antes: al load → TBT 0,6-1,4 s en celular). La cola de gtag guarda los eventos. Verificado local (sin interacción carga a los 6,3 s; con scroll, al instante).
- ✅ Home PRODIGY: CLS 0,32 → 0,07 (regla móvil del hero y padding del header subidos al inicio, alto reservado del portafolio, img con width/height y fetchpriority). LCP sigue ~4,3-5 s (pendiente).
- ✅ Letra mínima 12 px en etiquetas/chips de ~60 páginas de ambos repos (agente Sonnet) + CTA flotante y chat en header.js.
- ✅ Alejandro /links: imágenes del portafolio por /render (600 px) con tamaño reservado; academia con fuente de respaldo métrica.

## 2026-11-18 (h) — Medición verificada + bitácora puesta al día

- ✅ Medición (agente Sonnet, en vivo): PRODIGY GA4 + whatsapp_click + Clarity ✓ tras aceptar; Alejandro GA4 con todo concedido ✓ y fbevents ✓. 🔴→✅ el Pixel de PRODIGY no cargaba en la visita en que se aceptan cookies (footer.js no disparaba `prodigy_consent_granted`) → arreglado, footer.js ?v=20261118b.
- 💡 Decisiones abiertas: mismo Pixel de Meta (1254573606759925) en los dos sitios; PRODIGY concede analytics pero `ad_storage` denegado (coherente con «Sin anuncios» del aviso, pero sin remarketing); Alejandro sin ID de Google Ads (`AW-XXXXXXXXX`) y PRODIGY con `WA_CLICK_LABEL` de ejemplo (Ads mide por importación de GA4).
- ✅ Bitácora al día (verificado en la BD 18-nov): ya están corridos casos-atrasados, rastreo-tiempos, envios-transportadora-acabado, avisos-whatsapp-fase2, storage-permisos, seguimiento-estado-operativo, alineadores-endurecer, ia-conocimiento y la tabla alineadores_entregas; todas las funciones SECURITY DEFINER tienen search_path. OG propias de coronas/rehabilitación sobre implantes ya existen. RESEND_API_KEY y FROM_EMAIL ya existen en Cloudflare (ambos). Las marcas 🟡/🔴 viejas de esos puntos quedan obsoletas.

## 2026-11-18 (g) — Auditoría con agentes: pagos, funciones y robots

- Auditoría de seguridad de functions/ (agente Opus), páginas públicas (Sonnet) y chequeos mecánicos (Haiku), revisada y aplicada aquí.
- ✅ PayPal (ambos): `paypal-capture` y `paypal-webhook` ahora exigen `currency_code === 'USD'` (antes solo comparaban el número: una orden en JPY con el mismo valor pagaba el pedido).
- ✅ Stripe (ambos, aún sin llaves en Cloudflare): sin variables de Supabase ya no se salta la sesión; pedido obligatorio y verificación del precio en BD que falla cerrada; cobra 100 % (antes `es_nuevo_cliente` venía del navegador y el webhook marcaba Pagado con el 50 %). Alejandro: URLs de retorno validaban `pages.dev` en vez del dominio.
- ✅ `referido-reward` (PRODIGY): exige `X-Cron-Key` y ya no devuelve el cupón (cualquiera con su pedido podía reclamar el cupón del referidor).
- ✅ `expire-cotizaciones` mandaba a `wa-cotizacion` sin `X-Cron-Key` → 401 siempre; los recordatorios nunca salían. Arreglado.
- ✅ `_middleware.js` (PRODIGY): `/docs/*` respondía 200 en público → bloqueado.
- ✅ Alejandro `track-event`: limpia y recorta evento/página/negocio/metadata como PRODIGY.
- ✅ robots.txt (ambos): los grupos propios de GPTBot, PerplexityBot, Google-Extended, ClaudeBot, OAI-SearchBot y YandexBot reemplazan al de `*` → no heredaban los Disallow de /app/, /api/, /sql/… Repetidos en cada grupo.
- ✅ `flujo-diseno`: botón «Pagar con tarjeta» internacional sin función (initStripe borrado en abr-2026) → abre WhatsApp. Sitemap de Alejandro con `reseñas` sin codificar → 404.
- 🔴→✅ **Admins sin cuenta:** registro abierto con `mailer_autoconfirm: true` y `gerencia@`/`casos@prodigylabdental.com` en las listas de admin (código + 33 políticas RLS + 12 funciones) sin cuenta creada → cualquiera podía registrarse con ese correo y quedar admin. Con el OK de Alejandro se crearon las 2 cuentas (clave aleatoria desconocida, `app_metadata.role=admin`); el registro con esos correos ya responde «User already registered». Para entrar: «¿Olvidaste tu contraseña?». 🟡 Falta que Alejandro active «Confirm email» en Supabase.
- ✅ SEO/accesibilidad: 47 títulos (≤60) y 32 descripciones (≤155) reescritos en las páginas en español de ambos sitios (og/twitter actualizados donde repetían el texto), 20 campos con aria-label (incluye el evaluador de implantes). Redactado por un agente Sonnet, revisado aquí.
- ✅ gemini.js (ambos): lista blanca del cuerpo (texto, instrucción, temperatura/tokens); fuera tools/cachedContent/thinkingConfig. Probado con fetch simulado.
- ✅ article.js (ambos): si la portada es miniatura de Wikimedia (400/429 a rastreadores), og:image y schema usan la imagen propia por defecto.
- 🟡 www → dominio raíz: reglas listas (Cloudflare Single Redirect 301) pero el permiso automático bloqueó crearlas; falta aprobación de Alejandro.
- Pendiente menor: gemini.js acepta el cuerpo completo del cliente (tools/config) → armarlo en el servidor; tope global para notify-staff/waitlist-notify; send-email de Alejandro detrás del de PRODIGY; www no redirige al dominio raíz (regla en Cloudflare); og:image de Wikimedia rotas en 5 artículos.

## 2026-11-18 (f) — Aviso de cookies reparado, íconos propios y livianos, 11 íconos en blanco

- 🔴→✅ **Aviso de cookies (footer.js) roto desde mayo:** `_pgAccept/_pgReject` vivían dentro del bloque en modo estricto y los botones las llaman con `onclick` en línea → «Can't find variable: _pgReject» (reporte R-20), el aviso no se cerraba y nadie podía aceptar Analytics. Ahora en `window`. Probado en vivo (antes) y local (después). Commit `12a23bc2`.
- ✅ 11 íconos que salían en blanco (nombres que no existen en FA Free o estilo equivocado): WhatsApp con `fas`→`fab` (escáner a domicilio, flujo lab), alarm-clock→stopwatch (términos, ambos), file-certificate→file-circle-check (recibo), radar→satellite-dish, shield-check→shield-halved, sparkles→wand-magic-sparkles, user-stethoscope→user-doctor, party-horn→champagne-glasses, box-check→box-open (Alejandro mis-casos).
- ✅ Font Awesome propio: `assets/font-awesome/fa.css` + `webfonts/` con solo los íconos usados (PRODIGY 339, Alejandro 248). CSS 102→29 KB, sólidos 153→29 KB, marcas 115→2 KB. Páginas públicas enlazan el local (ruta relativa); `header.js` inyecta el local fuera de /app; /app sigue con el CDN completo. Revisadas todas las públicas: 0 íconos sin glifo. **Si se usa un ícono nuevo en la web pública hay que regenerar el subconjunto** (scripts en el scratchpad de la sesión: `fa-meta/inventario.cjs` + `construir.cjs`).
- `mapa-sitio.html` no cargaba Font Awesome (ícono en blanco) → enlazado.
- CSP: Meta Pixel (`www.facebook.com` en img/connect) y `fonts.gstatic.com` estaban bloqueados → permitidos. La línea CSP de PRODIGY quedó en 1.950 de 2.000 caracteres: lo próximo que se agregue va en la 2ª política.
- 💡 `unsafe-eval` se queda: el visor 3D de Spline (portada de PRODIGY y robot de Alejandro) lo usa. Probado quitándolo en 172 páginas: solo la portada de PRODIGY lo necesitó.
- Reportes de la web revisados: R-1..13 y R-16 eran pruebas; R-14/15 ya no ocurren; R-17..19 (Alejandro, 4-nov) fueron una caída momentánea del CDN de Supabase (hoy carga y la firma SRI coincide).

## 2026-11-18 (e) — Respaldo por correo de los leads + CSP de scripts (PRODIGY y Alejandro)

- `functions/api/notify-staff.js` (ambos repos): si algún aviso de CallMeBot no queda en cola, el mismo aviso sale por correo con Resend (PRODIGY: alertas@ → gerencia@; Alejandro: FROM_EMAIL → contacto@; `LEADS_EMAIL` lo cambia). Probado en local con fetch simulado.
- `_headers` (ambos): segunda `Content-Security-Policy` que limita scripts a una lista de dominios (antes `https:` = cualquiera) + `form-action` y `frame-ancestors`. Dos políticas se cumplen a la vez, así no se pasa el límite de 2.000 caracteres por línea. Probada inyectándola en 14 páginas reales: 0 violaciones de scripts.
- Arreglos a la CSP actual encontrados en la prueba: PRODIGY bloqueaba el CSS de banderas (jsdelivr), un ícono de Spline y `google.com.co`; Alejandro bloqueaba GA4 (`analytics.google.com`, `www.google.com/g/collect`) y audiencias de Ads; ninguno dejaba enviar a Cloudflare Web Analytics.
- Artefactos humanizados (catálogo, folletos, papelería, brochures, kit digital): fondos planos, un acento, sin rótulos en mayúsculas espaciadas, sin píldoras/rombos, sin rayas largas y titulares concretos. Kit digital: descargas por la capacidad `downloads`.

## 2026-11-18 (d) — Panel interno: fuera Equipo/Staff, módulos vacíos agrupados

- ✅ Quitadas las pestañas ocultas `tab-equipo` y `tab-staff` con sus modales (`modal-agente`, `modal-nuevo-staff`) y 16 funciones (−374 líneas). Eran código muerto (sin entrada en el menú) y `crearAgente()` usaba `sb.auth.signUp` con el rol en `user_metadata` (no da acceso real). El equipo se gestiona en `app/gestionar-usuarios.html` (menú "Equipo y roles", `/api/gestion-usuarios`: crear, roles en `app_metadata`, borrar).
- ✅ `agruparModulosVacios()`: si `pedidos` (negocio prodigy) y `pedidos_doctor` están en 0, Pedidos, Fabricación, Despachos, Rutador, Pedidos del portal, Métricas del portal y Finanzas pasan a un grupo plegado "Pedidos web · aún sin pedidos" y el panel abre en Torre de control (`logs_incidencias` = 181). Con el primer pedido todo vuelve solo a su sitio. Nada borrado.
- Paridad: Alejandro no tiene este panel.
- ✅ Tour del panel: ya no dice «6 pasos» (eran 7) y el paso del día a día resalta Pedidos o, si está plegado, la Torre de control. `panel-tips.js` sin los textos de Equipo/Staff. `?v=20261118a` de tour.js (13 páginas) y panel-tips.js (22).
- ✅ SQL corrido por Alejandro: `sql/portafolio-ocultar-sin-anonimizar-2026.sql` ocultó (visible=false, sin borrar) los 3 casos con la cara del paciente sin gafas (Boca Completa, Carillas, Rehabilitación Estética; negocio 'ambos'). Verificado por la API pública: 18 visibles en cada web, ninguno de los 3.
- 💡 Mismo día, Alejandro decidió publicarlos así («así se vea la foto no pasa nada») → visible=true otra vez (21 visibles en cada web). No volver a ocultarlos.
- 💡 Rendimiento revisado: Font Awesome ya carga sin bloquear (preload) en todas las páginas públicas de los dos sitios y gtag ya baja después del load. Lo que queda es el peso de las fuentes de íconos (~250 KB la primera visita); reducirlo exige instalar fonttools para hacer un subconjunto propio.

## 2026-11-18 (c) — Visitas sin doble conteo + tope de pedidos

- js/prodigy-analytics.js mandaba la visita como 'pageview' además del 'page_view' en línea de cada página → 7 páginas contaban doble (344 eventos 'pageview' desde ago-2026). Ahora usa solo 'page_view' y no lo repite si la página ya lo registra. Histórico sin tocar (metricas.html ya contaba solo page_view).
- Panel interno: la lista de pedidos carga los 500 más recientes (antes todos).
- ?v=20261118b de prodigy-analytics.js en 9 páginas.

## 2026-11-18 (c) — Auditoría del panel interno (app/panel-interno-operaciones.html)

- 🔴→✅ **Radar de ventas roto entero:** consultaba `analytics_events` con columnas que no existen (`event`/`props`/`ts`; las reales son `evento`/`metadata`/`created_at`) → 400 silencioso, KPIs siempre en 0. Corregido (4 consultas + lectura de `metadata`); "Eventos locales" ahora lee `evento`/`pagina`.
- 🔴→✅ **Carritos abandonados nunca se guardaban:** `js/prodigy-analytics.js` mandaba el beacon con `{event, props, ts}` → `/api/track-event` respondía 400 ("Falta campo evento"). Ahora usa `{evento, pagina, negocio, metadata}`. `?v=20261118` en las 9 páginas · SW `prodigy-v45`. Commit `28a00d8b`.
- ✅ Redirección de no-admin: el panel tenía su propia copia del mapa de roles (sin alineadores/guias/exocad/blender/secretaria → los mandaba al panel de cliente). Ahora `ProdigyAuth.require('admin')` (mapa único de `auth-guard.js`).
- ✅ Botón "Reset" del equipo: email dentro de `onclick` sin `escJ` → escapado.
- 💡 Sin tocar (decide Alejandro): pestañas huérfanas `tab-equipo` (escribe en `perfiles`, 0 filas, y NO controla el acceso real: rol/activo viven en `app_metadata`, que maneja `gestionar-usuarios.html`) y `tab-staff`; `pedidos` = 0 filas (Pedidos/Torre/Fabricación/Despachos/Finanzas vacíos); `select('*')` de `pedidos` sin límite; eventos duplicados `page_view` vs `pageview`.
- Paridad: el panel de Alejandro no tiene estos fallos (`lead_sources` sí tiene `ts`).

## 2026-11-18 (b) — QR → página de enlaces

- /qr → /links?utm_source=qr&utm_medium=impreso (302). QR impresos y de artefactos apuntan a /qr. Nuevo qr-prodigy.svg/png + tarjeta-prodigy.png.

## 2026-11-18 — Seguridad RPC + QR + WhatsApp con origen

- ✅ SQL CORRIDO (18-nov, verificación 0/0): sql/seguridad-rpc-publicas-2026.sql — cierra 25 funciones SECURITY DEFINER que anon podía ejecutar (la grave: generar_url_firmada firmaba cualquier archivo del bucket «casos») + search_path en 34 funciones. Base compartida: sirve para PRODIGY y Alejandro.
- /wa y /wa-en → WhatsApp 573212816716 con mensaje (para QR impresos y bio de redes).
- QR oficiales en assets/qr/ (WhatsApp /wa, /links, web, tarjetas 1080×1350) verificados con jsQR. El generador de los artefactos tenía mal el Reed-Solomon (no escaneaban): reparado.
- header.js: todo enlace a WhatsApp sale con «— desde prodigylabdental.com/<página>»; si no tenía texto, se arma con el título de la página. Bump ?v=20261118a en 56 páginas.
- _auditoria.ps1 y .eslintrc.json bloqueados (middleware + _routes).

## 2026-11-17 · noche  (Portafolio con enlace directo por tipo + protocolo alineadores)

- 🟡 **`/portafolio?tipo=alineadores`** abre el portafolio ya filtrado (cualquier `data-type` del filtro sirve: estetica, implantes…). Para mandar por WhatsApp. SW `prodigy-v44`.
- ✅ **Protocolo WhatsApp:** alineadores USD 150 por caso de ambas arcadas, pagado **30 viabilidad + 120 al aprobar la planeación** (excepción al 100% anticipado); pago SPEI en México; regla nueva 5.11b: **nunca mandar clientes a la página de CallMeBot** (número + texto directo). Igual en el Claude Doc.
- 🔴→✅ Caso del portafolio con nombre de paciente en el título (`casos_portafolio` id `caso-1784826632765`) → renombrado a **"Plan de tratamiento 11 Alineadores Superiores e Inferiores"** (UPDATE por id, pedido por Alejandro). Revisados los 21 casos públicos (título + descripción): ningún otro nombre de persona.
- 💡 `caso-1784823513121` (13 sup + 12 inf) es de alineadores pero tiene `type` vacío → no sale en `?tipo=alineadores` (muestra 6, serían 7).

## 2026-11-17 · tarde  (Auditoría SEO /en: breadcrumbs corregidos + og/twitter únicos)

- 🔴→✅ **BreadcrumbList con bugs de copy-paste** en las /en:
  - **Home mal apuntado** en 6 páginas → ahora todas a `/en/` (antes: 4 a `/` español; implant-crowns y full-arch a `/en/global-design`).
  - **Nombre pos-2 "Global Design Services"** pegado por error en zirconia/dental-aligners/surgical-guides → ahora el nombre real de cada página.
- ✅ **veneers** no tenía **BreadcrumbList** (solo Service) → agregado (Home → Dental Veneers).
- 🔴→✅ **og:description y twitter:description DUPLICADAS** (idénticas) en las 4 páginas CAD → reescritas **únicas por página** (el precio del producto diseño queda en name=description y on-page).
- ✅ veneers twitter:description: "Worldwide shipping" → "Most cases ready in under a week".
- Verificado: **27/27 JSON-LD válidos** · `audit.mjs` 0 críticos · sitemap incluye todas las /en · hreflang recíproco (carillas↔en/veneers).
- ✅ **sitemap.xml: `lastmod` actualizado a 2026-11-17** en las 8 /en editadas + home `/` + `escaner-domicilio` (estaban en may–oct) para forzar re-rastreo del contenido nuevo (FAQ, quote-only, breadcrumbs, og). **No hay páginas nuevas** (el visor de alineadores quedó local, fuera del repo). Sitemap es hand-maintained (sin generador).
- ✅ **FAQ + FAQPage en veneers** (7 preguntas de dentistas US: cómo enviar, tiempos <1 semana, pago 50/50, color por guía VITA/Ivoclar, mock-up motivacional, materiales/tipos, revisión). Sección visible (`<details>` con estilo de la página) + schema FAQPage. *(El rich result de FAQ hoy se limita a sitios gov/health, pero suma comprensión + conversión + contenido para keywords US.)*
- ✅ **FAQ + FAQPage en implant-crowns** (7 Q: envío, sistemas 100+, screw/cement, materiales, tiempos, pago 50/50, design-only). **full-arch YA tenía FAQ** (FAQPage 4Q) → se revirtió la duplicada que agregué por error (detectada por validador: 2 FAQPage/12 details → vuelto a 1/5).
- ⏳ Mejoras SEO no bloqueantes: títulos implant/zirconia >60c (truncan); H1 de veneers/hub poco keyword-rich; hub sin separar visualmente los 2 productos; (opcional) expandir la FAQ existente de full-arch de 4→7 Q.

## 2026-11-17  (DHL fuera del marketing → "confirmed shipping")

- ✅ Quitado "DHL Express" del marketing en `veneers`, `implant-crowns`, `full-arch` (badge del hero, guarantee, paso de entrega) →
  **"Confirmed shipping · tracked"** / "confirmed, tracked shipping with a delivery date". El courier específico y quién paga quedan
  fuera (decisión de Alejandro: "DHL es lo de menos, solo di envíos confirmados"). La página legal `veneer-terms` mantiene
  DAP/DDU con couriers genéricos (DHL/FedEx/UPS) porque es lenguaje legal, no promesa de marketing.
- 💡 Confirmados **dos productos** en /en: **Diseño (STL) para labs/drs** (páginas CAD, con sus precios por diseño) · **Casos
  terminados para drs** (veneers/implant/full-arch, quote-only). Pendiente: lista de precios USD de los terminados (cuando Alejandro
  la defina) para añadir Offers.

## 2026-11-14  (Rollout voz /en: quote-only en gemelas + fugas al español cerradas)

- ✅ **`implant-crowns` y `full-arch`** (gemelas de veneers): precios USD → **"Request a quote"** (se mantiene el ancla "US labs
  charge $X–$Y"), `guarantee` → **DHL Express · exact ETA** (antes "Worldwide shipping"), nota de pago → **50/50 con fotos antes de
  enviar** (antes "50% on delivery"). Cross-links también a "Request a quote".
- ✅ **Hub `en/index`**: las 5 tarjetas de servicio pasan de "from $X" a **"Request a quote"**.
- ✅ **Fugas al español cerradas**: las 4 páginas CAD (`zirconia-crowns`, `surgical-guides`, `global-design`, `dental-aligners`) ya
  **no linkean al formulario español** `/envia-tu-scanner` → ahora "Send files via WhatsApp, WeTransfer, Dropbox or Google Drive".
- ⏳ DECISIÓN PENDIENTE: las 4 páginas CAD siguen con pitch de **outsourcing de diseño barato** ($10–16/diseño, "15 min", "Not AI")
  → audiencia = otros labs, NO dentistas US de trabajo terminado. Falta decidir si se **reposicionan** al modelo veneers o se dejan.
  Su CTA "Submit my case" (bloque EXISTING CLIENT) apunta a `/flujo-diseno` (flujo español autenticado). Precios USD nuevos + quién
  paga DHL siguen pendientes.

## 2026-11-13  (Veneers /en en inglés nativo + "solo cotizar" para mercado US)

- ✅ **`en/veneers.html` reescrita en inglés nativo/técnico** (no traducción del español), para captar dentistas de EE.UU.:
  hero + "por qué" con diseño digital + **mock-up motivacional**; **tipos de carilla** (Natural / Hollywood / no-prep); **materiales**
  = disilicato de **todas las marcas líderes** (e.max y equivalentes), feldespático, zirconio translúcido; **flujo 5 pasos** con el
  mock-up impreso en clínica (llave de transferencia) + validación tras tallar; **color 100% por guía VITA/Ivoclar** (se quitó el
  try-in); **tiempos récord: la mayoría de casos en menos de una semana** (hero + meta + paso de entrega); CTA "Send my case" a
  WhatsApp EN (antes fugaba al intake español).
- 💡 **Precios "solo cotizar"**: se quitaron los USD viejos ($95/$120/$25 + cross-sell $175/$1.200/$60/$14) → "Request a quote"
  (Alejandro actualizará la lista). Se mantiene el ancla de valor "US labs charge $155–325". 50/50 + fotos antes de enviar + DHL
  con fecha exacta intactos.
- ⏳ PENDIENTE: lista de precios USD nueva · quién paga DHL · rodar esta voz inglés-nativo a las otras 8 páginas `/en/`.

## 2026-11-12  (Fuerza SEO escaneo a domicilio + H1 home + schema cursos)

- ✅ **Escáner a domicilio — schema enriquecido** (`escaner-domicilio.html`): `Service` ahora con `provider` LocalBusiness real
  (teléfono, email, geo, address, priceRange), `areaServed` multi-ciudad (Bogotá + Chía/Cajicá/Zipaquirá/Sopó/La Calera, sacadas del
  propio FAQ), `offers` con precio ($60.000 COP) y `availableChannel`. + **BreadcrumbList** nuevo. + **interlink de cluster** al
  artículo `/article?id=escaner-intraoral-domicilio-bogota` desde el FAQ de zonas. **Limpieza:** quitado un **strip de referidos
  duplicado** al fondo (basura). Ya en sitemap + publicPages. 6 bloques JSON-LD validados.
- ✅ **Home SEO — H1 con keyword**: el H1 era solo "PRODIGY" (marca sola, desperdiciaba la señal on-page más fuerte). Ahora lleva un
  descriptor `sr-only` (invisible, sin cambiar el hero) "Laboratorio dental digital CAD/CAM en Bogotá: zirconio, carillas, guías
  quirúrgicas e impresión 3D". El `hero-desc` NO se tocó: lo pisa `i18n.js` (`es` reescribe textContent) y cambiarlo obligaría a
  bumpear i18n.js en todo el sitio por una línea → no vale el ripple.
- ✅ **Cursos (Alejandro `academia.html`) — schema `Course` enriquecido**: +`about`, +`teaches` (coronas/carillas/full-arch/flujo),
  +`educationalLevel`, +`coursePrerequisites`, +`educationalCredentialAwarded` (certificado, ya estaba en el FAQ), +`audience`,
  +`instructor` en la courseInstance. Sin `offers`/precio (regla: cursos sin precio público, modelo lista de espera).
- 💡 **Aclaración de arquitectura**: los envíos de **alineadores** (y "Envía tu escáner") caen en `solicitudes_scanner` (bandeja/intake),
  **NO** en `pedidos`. `pedidos` (lo que alimenta Pulso/taller/métricas) solo se crea desde los `flujo-*` (cotizador) + `app/clientes.html`.
  Por eso `pedidos` sigue en 0 aunque haya casos de alineadores — son carril aparte (corte mensual).

## 2026-11-12  (Heros diversificados + higiene SEO Search Console)

- ✅ **Heros variados** (feedback: el liquid saturaba 10 páginas iguales). Asignado por tema, manteniendo `#hero-fx`:
  coronas-zirconio=**sonar-grid oro**, carillas=**sonar magenta**, coronas-sobre-implantes + en/implant-crowns=**particle-hero**
  (red de partículas, canvas `#phero`), ferulas + en/full-arch=**liquid imagen dark**, en/veneers=**sonar magenta**;
  rehabilitacion + liquid-hero-demo se quedan en liquid prodigy. Commit `5651fd2b`. ✅ Verificado en vivo. Ver [[feedback_variar_heros]].
- ✅ **Search Console — "Página alternativa con etiqueta canónica adecuada"**: es **benigno** (Google elige el canonical, no es error;
  la "validación" siempre saldrá error porque no hay nada que arreglar — no re-validar). Las `?lang=en` de Alejandro son fantasmas
  previos a limpiar el hreflang (se caen solas). Fixes de raíz: **robots bloquea `/i18n/`** (ambos repos; los JSON de traducción no se
  indexan) + **quitado el `?lang=en` muerto del sitemap de PRODIGY** (evaluador). Commits PRODIGY `82a86684` · Alejandro `62cc8b5`.

## 2026-11-11  (Home · carrusel + unificar "enviar caso" + limpieza WhatsApp + pág. coronas-zirconio)

- ✅ **"¿Tienes escáner?" + "¿No tienes escáner?" unificadas** en una sola sección `#envia-caso`
  (dos vías lado a lado: con escáner → `envia-tu-scanner` · sin escáner → `escaner-domicilio`). Antes eran
  dos secciones full-width casi idénticas (menos repetición, misma zona). Observer de scroll-reveal actualizado
  (`#envia-scanner`+`#escaner` → `#envia-caso`). `unete-prodigy` se mantiene (pitch de plataforma, otro propósito).
  Commit `6060bca5`. ✅ Preview verificado (desktop 2 columnas · móvil apilado, botones full-width).
- ✅ **Sección grande "CONTACTO DIRECTO WHATSAPP" eliminada** (redundante: FAB + sticky + nav "SIGUE TU CASO"
  ya cubren casos nuevos / seguimiento / soporte) + franja morada. Fusionada como **strip compacto
  Seguimiento + Soporte** dentro de `#envia-caso`. Limpié ~3KB de CSS muerto disperso (whatsapp-btn-card,
  whatsapp-buttons-grid y 2 animaciones **infinitas** rippleWA/goldBreath). Commit `c6bfd3cb`. ✅ Preview OK.
- ✅ **Página nueva `coronas-zirconio.html`** (coronas de zirconio / disilicato e.max / metal-cerámica): servicio
  completo estilo casa (hero liquid, por qué, problema→solución, materiales, proceso, internacional, CTA), sin
  precios en ES, Schema Service/HowTo/Breadcrumb, OG propia (`assets/og-coronas-zirconio.png`). **hreflang
  recíproco con `/en/zirconia-crowns`** (antes ese EN no tenía par ES). Añadida a `publicPages` (header.js?v=20261111a
  en la página), `sitemap.xml`, `_headers`. La **1ª card del carrusel** ya no va a `flujo-fresado`:
  "Coronas & Puentes" → **"Coronas de Zirconio"** → `/coronas-zirconio`. Commit `cfb0ef71`.
  ✅ Verificado en vivo: pasa el candado (header completo, no redirige a /mantenimiento), liquid-hero OK, preview desktop + móvil.
- ✅ **Academy de cursos → vive en ALEJANDRO, no en PRODIGY** (decisión de marca, confirmada por el usuario +
  memoria: *"CURSOS DE EXOCAD = competencia directa de Alejandro"* y Alejandro tiene `educacion@`). Modelo: **Alejandro
  enseña · PRODIGY produce**, embudo cruzado (no canibaliza). Tras estudiar marjoriedentalcad.com "Zero to Hero"
  (membresía exocad, waitlist+cohorte, 3 niveles, KOL, solo inglés):
  - **Alejandro** `alejandro-carvajal-site/academia.html`: ruta por niveles (Fundamentos→Intermedio→Máster), para-quién,
    qué incluye, instructor (Alejandro, 1ª persona), FAQ+schema, **sin precios** (lista de espera por WhatsApp
    `573219581949`). **Hero sonar-grid gold** (NO liquid, para variar). Schema Course/Breadcrumb/FAQPage, OG propia, sitemap.
    Commit `bb81868`. ✅ En vivo (sin candado en Alejandro).
  - **PRODIGY**: se **borró** `academia.html`+OG, se revirtió publicPages/sitemap/_headers, y la sección "PRODIGY Academy"
    del home (3 cursos con $299/$599/$999 + modalidades) se convirtió en **cross-promo sin precios** → Academia de Alejandro
    + CTA "enviar caso a producir". Commits `ccc35e72` (creación, revertida) → `1a7599b9` (limpieza). Ventaja vs. competencia:
    español/LATAM, certificado, portafolio real, y el combo enseñar+producir.
  - ⏳ **Pendiente (feedback usuario)**: el `liquid-hero` está en **10 páginas** de PRODIGY = satura. Diversificar heros
    usando los efectos que ya tenemos (`sonar-grid`, `constellation-grid`, `particle-bg`, `particle-hero`, liquid con otra
    imagen). Empezado en Alejandro/academia (sonar-grid). Falta la pasada en las páginas PRODIGY ya creadas.

- ✅ **Carrusel abre centrado en Carillas, no en Guías Quirúrgicas** (`coverflow-svc.js` `center()` +
  `data-cf-start="carillas-porcelana"` en el stage). Con 12 cards el centro matemático (índice 5) caía por
  azar en Guías (servicio de nicho) y el CTA apuntaba al mismo → se veía "doble" en la misma zona. Ahora
  Guías queda como una card más. Fallback `href` del CTA también a carillas. Commit `c91be82`.
  ✅ Verificado en vivo: `cf-active` abre en `carillas-porcelana` (headless corriendo el JS).
- 💡 **Paridad**: `data-cf-start` portado a Alejandro (`7f38042`) — **inerte** ahí (16 cards → centra en
  "Corona sobre Implante", flagship válido; su stage no lleva el atributo). Sin bump de `?v` (cambio no-op).
- ✅ **Auditoría**: `audit.mjs` + `audit-schema-live.mjs` verdes. Sin IDs duplicados, sin links rotos, sin
  console.log ni keyframes duplicados en index.html. Nota: primera card "Coronas & Puentes" → `flujo-fresado`
  (no hay página de coronas genérica; es deliberado, no roto).

## 2026-11-11  (Home · conversión + "informa pero vende" + banner por idioma)

- ✅ **Carrusel de servicios con CTA** (`coverflow-svc.js` + index.html): botón **"Ver este servicio →"**
  sincronizado a la card activa + **"Enviar mi caso"**. Antes la card central no tenía llamado → no convertía.
  (Genérico para no repetir el nombre que ya muestra la card.) Commits `bf53c7d`/`f22ea91`.
- ✅ **Reorden**: Portafolio (casos reales) **subido antes de Servicios** — prueba antes que discurso. `093ca76`.
- ✅ **Barra sticky "Envía tu caso"** (aparece al scroll, +WhatsApp +cerrar/recuerda, z-index 40 bajo los FAB). `a634f33`.
- ✅ **Banda "Por qué PRODIGY"** tras Servicios — 4 diferenciadores (apruebas antes de fresar · 24-48h ·
  materiales premium · directo del lab), acentos variados (no cards neón idénticas). `937a0b2`.
- ✅ **Banner "View in English" por IDIOMA del navegador** (no país) + fix: `geo-detect` corre aunque el DOM
  ya esté listo (footer lo inyecta async → DOMContentLoaded ya disparó → banner/precios/gates no corrían).
  Verificado en vivo en ambos sitios. Ver [[feedback_cache_js_immutable]] (trampa de envenenar `?v` al sondear pronto).
- ⏳ **Pendiente home**: cómo-funciona 3 pasos · unificar las 3 secciones de "enviar caso" · **fotos reales**
  (lo que más baja el "look IA", esperando que el usuario las mande).

## 2026-11-10  (FX · SonarGrid vanilla + estreno en hubs /en/ — ambos repos)

- ✅ **`js/sonar-grid.js`** (ambos repos): componente React (shadcn) **portado a vanilla** — mismo patrón que
  `liquid-hero.js`. Campo de puntos con anillos (ping) en canvas, theme-aware (`color:'var(--mg|gold|cyan)'`),
  se apaga en idle, se pausa fuera de pantalla/pestaña oculta, respeta `prefers-reduced-motion`. API:
  `SonarGrid.mount({container,color,...})`. **El repo NO es React/shadcn/TS → se porta a vanilla, no se instala el framework.**
- ✅ **Estrenado** en el hero del hub `/en/` de PRODIGY (cian) y de Alejandro (oro) → da variedad: no todas
  las páginas usan el mismo hero (liquid-hero). PRODIGY `35c2ab4`, Alejandro `1e75e02`.
- ✅ **Paridad hub**: creado también el hub `/en/` de Alejandro (sus 7 servicios de DISEÑO, acento dorado,
  sin gate). **Decisión:** catálogos NO se fusionan (Alejandro = diseño/STL; PRODIGY = lab con fabricación);
  solo se porta el tech.
- ✅ **Logo→/en/ en páginas inglesas** (header.js, ambos repos): antes el logo iba a `/` (home ES, en
  mantenimiento) también en /en/ → el usuario inglés caía al mantenimiento. Ahora en /en/ el logo va al hub.
  Des-huérfana los hubs. PRODIGY `1d81e78`, Alejandro `ea51d40`.
- ✅ **SonarGrid en /en/ de diseño con hero plano**: PRODIGY `/en/zirconia-crowns` (oro) y `/en/surgical-guides`
  (cian); **Alejandro las 6** (remote/smile oro, implant-esthetics/all-on-x magenta, aligners/surgical cian,
  commit `040f071`). Las ES de servicio ya usan liquid-hero (no se tocaron).
- ✅ **Fix caché js immutable**: cambiar header.js/footer.js NO propaga sin subir `?v=` (ver
  `feedback_cache_js_immutable` en memoria). Se subió `header.js?v=20261110h` y `footer.js?v=20261110h` en
  todas las /en/ de ambos repos. Verificar SIEMPRE con clave `?v=` nueva (la URL sin `?v=` engaña).
- ✅ **Tira "International · English" en el footer** (ambos repos): full-width antes del copyright, con el hub
  `/en/` + servicios `/en/` → links del clúster inglés desde el footer. PRODIGY `7b2d489`, Alejandro `10fb1e9`.
  (En ES aparece al re-bumpear su footer.js; en /en/ ya está.)

## 2026-11-10  (SEO · hub internacional /en/ + limpieza de ?lang=en muertos)

- ✅ **Hub `/en/`** (`en/index.html`): índice de servicios internacionales — hero "Your lab, without
  borders" + grid de 7 servicios con precio USD + banda "why" + CTA. Plantilla /en/ (dark, Instrument Serif).
  Candado: `'/en'` en `publicPages` (cubre `/en` y `/en/`) + `header.js?v=20261110g`. `_IDIOMA_CFG`: `hubEn`
  y el twin de la home ES ahora → `/en/`; `esDe["/en/"]="/"`. Schema WebSite+ItemList, sitemap (0.9), `_headers`.
  **Verificado en vivo: HTTP 200, no cae en /mantenimiento, header.js live trae `/en`.** Commit `94d4ff9`.
- ✅ **#5 `?lang=en` muerto**: quitado el param inerte (no lo lee ningún JS; ya servía la página ES) de las
  4 /en/ de diseño (zirconia-crowns, global-design, dental-aligners, surgical-guides) → URLs limpias.
- ⏳ **Paridad pendiente**: Alejandro no tiene hub `/en/` — evaluar portarlo.

## 2026-11-10  (SEO · cross-link entre páginas /en/ internacionales)

- ✅ **Clúster interno /en/**: bloque "More from our digital lab" al cierre de las 5 páginas /en/
  (veneers · implant-crowns · full-arch = fabricación con iconos FA + precio gradiente; zirconia-crowns ·
  surgical-guides = diseño con `grid-2`/`price-tag` dorado). Antes **0 cross-links** entre ellas; ahora cada
  una enlaza a las otras 3-4 → Google ve un clúster y hay cross-sell del catálogo. `audit.mjs` verde.
  Commit `f4ace46`. Paridad portada a Alejandro (commit `58b5f7c`, "The full CAD menu" en 6 páginas /en/).

## 2026-11-10  (SEO · páginas de servicio sobre implantes + CLAUDE.md mandamientos)

- ✅ **Nueva página `/coronas-sobre-implantes`** (adaptada de Alejandro `estetica-implantes`): atornillada/cementada,
  zirconia/disilicato/Ti-base, +100 sistemas. En vivo, render verificado (liquid-hero OK).
- ✅ **Nueva página `/rehabilitacion-sobre-implantes` (Full Arch)** — adaptada de Alejandro `diseno-full-arch` al rol de
  **laboratorio que fabrica** (no solo diseña): All-on-4/6, barra híbrida de titanio, zirconia monolítica full arch,
  provisional de carga inmediata (PMMA), provisional+híbrida. Schema Service + **FAQPage**. En vivo, desktop+móvil OK.
  Integrada: `publicPages` (header.js?v=20261110c), sitemap 0.9, `_headers` no-cache, footer link,
  `_redirects` (`/full-arch` `/all-on-4` `/all-on-6` `/rehabilitacion-oral` `/protesis-hibrida` → 301).
- 💡 **Candado = lista blanca, NO sitio caído.** Verificado: sitemap↔publicPages coinciden (0 fugas), ninguna nav/footer
  enlaza a páginas gateadas. Lo que sigue tapado a propósito: tools internas, `/lista-precios`, `/pagar`, previews,
  landings aparcadas (`/servicios`, `/dr`). **No quitar el candado**; publicar = agregar a `publicPages`.
- ✅ **Nueva página `/ferulas-oclusales`** — adaptada de Alejandro `splint-oclusal-cad` al rol de laboratorio que fabrica:
  Michigan, NTI, reposicionamiento anterior y sobre implantes; PMMA fresado o resina 3D; ajuste en articulador virtual.
  Schema completo (Service+FAQPage+HowTo+Breadcrumb). En vivo, desktop+móvil OK. publicPages (header.js?v=20261110d),
  sitemap, _headers, footer, `_redirects` (`/ferulas` `/ferula-oclusal` `/ferula-bruxismo` `/placa-relajacion`
  `/placa-miorrelajante` `/splint-oclusal` `/ferula-michigan` → 301). **112 páginas.**
- ✅ **Paridad schema (Ley de Oro, PRODIGY←Alejandro):** las páginas de implantes de Alejandro ya traían HowTo+BreadcrumbList;
  se portó a las nuevas de PRODIGY (`coronas-sobre-implantes` + Service/HowTo/Breadcrumb; `rehabilitacion-sobre-implantes`
  ya con FAQPage). Todos los JSON-LD validados.
- ✅ **Inglés internacional (venta de servicios de lab):** 2 páginas `/en/` nuevas — `/en/implant-crowns`
  (gemela de coronas-sobre-implantes) y `/en/full-arch` (gemela de rehabilitacion). hreflang recíproco es↔en,
  `_IDIOMA_CFG` conectado (toggle salta al gemelo), schema EN completo. **FIX** bug pre-existente: clave duplicada
  en `_IDIOMA_CFG.esDe` mandaba `/en/veneers`→home; corregido a `/carillas`. **114 páginas.**
- ✅ **Favicon de Google arreglado:** no existía `/favicon.ico` y el `rel=icon` era data-URI 💎 (Google lo ignora),
  así que Google/GSC tomaba `icon-512.png` (gema con anillo fino → borrón a 16px). Nuevo diamante limpio y legible
  (SVG→PNG 512/192/96/48 + `favicon.ico` 16/32/48) en raíz; home declara `/favicon.ico` + `favicon-96.png`. Se mantiene
  el 💎 SVG para la pestaña. **Google lo refresca al recrawl de la home (días/semanas), no es instantáneo.**
- ✅ **`docs/GUIA-PAGINAS-NUEVAS.md`**: documentado el paso OBLIGATORIO publicPages (origen del bug del candado).
- ✅ **`CLAUDE.md`**: subidos mandamientos de oro que solo vivían en memoria → firma 💎 (§1), mantenimiento=lista blanca (§3),
  preview visual obligatorio (§5), datos de pacientes→temporal/ y SQL nunca en chat (§7), cerrar con "Mejoras e ideas" (§6).
- 🔴 **Pendiente:** OG propias `og-coronas-sobre-implantes.jpg` y `og-rehabilitacion-sobre-implantes.jpg` (hoy usan fallback
  `og-index.jpg`). **Paridad:** evaluar portar estas 2 páginas a Alejandro con su rol (él ya tiene las fuentes).

---

## 2026-11-08  (SEO · auditoría de reciprocidad hreflang en todo el sitio)

- ✅ **hreflang verificado sano (ambos repos):** script de auditoría de reciprocidad (origen↔destino,
  existencia de destino, noindex) sobre todo el sitio — PRODIGY 64 HTML/42 con hreflang, Alejandro 49/40 →
  **0 asimetrías y 0 destinos rotos entre páginas indexables.** El grafo de alternancia ES/EN está íntegro.
- ✅ **Backlog «SEO inglés» corregido con hechos:** `en/veneer-terms` (ambos) es **noindex a propósito**
  (Terms of Service; el ES ya existe en `terminos-y-legal.html`) → no necesita gemelo ES ni hreflang; la
  tarea previa de «crear versión ES» estaba de más. `en/zirconia-crowns` (PRODIGY) está correcta
  (indexable, en sitemap, hreflang `en`+`x-default` auto-referenciado). `_plantilla-publica.html` ya está
  bloqueado en `_redirects` (302→404), no se sirve en vivo.
- 🟡 **Cruft cosmético (no urgente):** ~5 páginas noindex (caso, seguimiento-caso, terminos-y-legal,
  instalar-app; en Alejandro también `article` base) cargan tags hreflang que Google ignora → limpieza
  opcional, cero impacto de ranking.
- 🟡 **Hueco de contenido (decisión del usuario):** no hay landing de servicio ES de coronas de zirconia
  (solo artículos de blog); evaluar si se crea o se mantiene consolidado en diseno-cad/fresado-cam.
- ✅ **Integridad on-page verificada (ambos repos):** 0 títulos duplicados, 0 títulos vacíos, 0 og:image
  rotas, `<h1>` único en todas. Solo avisos cosméticos (títulos/descripciones largos que se truncan en SERP).
- ✅ **Enlazado interno — huérfanas al footer (paridad con Alejandro):** análisis de huérfanas detectó
  `carillas` (0 enlaces internos), `mapa-sitio` (0) y `calidad` (solo desde términos) — indexables y en el
  sitemap pero sin enlace interno (el home consolida servicios en diseno-cad/diseno-remoto y está en
  mantenimiento). Fix quirúrgico en `footer.js`: `/carillas` → col Servicios, `/calidad` → col Empresa,
  `/mapa-sitio` → barra inferior. Cache-buster `?v=20261108a` en 47 páginas. Preview verificado. (Las 4
  páginas EN quedan enlazadas vía hreflang de sus gemelas ES; no se añade nav EN — es otro proyecto.)
- ✅ **Cumplimiento CLAUDE.md §5 (a11y/flash):** auditados los 111 HTML contra las reglas maestras. Único
  gap: `evaluador-implantes/index.html` tenía spinner `animation infinite` sin el bloque
  `prefers-reduced-motion` → añadido. Resto del repo ya cumplía (0 dark sin color-scheme, 0 infinite sin PRM).
- ✅ **Home `/` agregado al sitemap:** la home es pública+index desde el 22-oct pero nunca se agregó al
  sitemap (83→84 URLs, priority 1.0) → Google no la tenía listada como página principal. Detectado con el
  export de Coverage de GSC (8-nov): PRODIGY solo tiene **8 páginas indexadas** (bajando de 12 en sep) de ~40
  indexables. Buckets: 30 noindex (intencional) + 23 canónica-alternativa (dedup benigno) + 9 robots
  (intencional) + 8 redirect + **9 rastreadas-sin-indexar (a diagnosticar)** + 1 404 + 1 soft404. El home
  estaba fuera del sitemap = parte del problema de descubrimiento.
- 🔴 **CAUSA RAÍZ encontrada (GSC Sitemaps):** `sitemap.xml` **última lectura de Google = 23-may-2026**
  (¡6 meses!) + un sitemap basura `/portafolio` enviado que da error. Por eso todo el diagnóstico de GSC
  es viejo: Google no relee el sitemap ni rastrea seguido. **Acción del usuario:** borrar el sitemap
  `/portafolio` + reenviar `sitemap.xml`. El 404 (`cdn-cgi/l/email-protection`) es artefacto de Cloudflare
  (benigno, ya en robots).
- ✅ **Soft 404 + URLs basura de template literal (fix en `functions/article.js`):** GSC tenía como Soft 404
  `/article` (sin id) y como noindex varias `/article?id=${r.id}`, `/article?id=${encodeURIComponent(next.id)}`
  — Google extrae esas cadenas de JS del `<script>` inline de article.html (recientes/relacionados) y las
  rastrea como URLs basura (gasta crawl budget). Fix: el Function hace **301 a `/journal`** cuando no hay id
  o el id trae `${}()` (ningún slug real los tiene). Gemelo en Alejandro (→ `/blog`).
- ✅ **Artículos retirados → 301 server-side (mata soft-404):** una versión vieja (ej.
  `exocad-vs-3shape-2026-06-23-70ed`, reemplazada por `...-08-13-293c`) servía HTTP 200 **vacío** a Googlebot
  (el redirect al vigente era solo client-side JS → Google lo veía como soft-404/«alternativo»). Ahora el
  Function detecta id-retirado (tema sí existe, id no) y hace **301 a la versión vigente** del mismo tema →
  consolida link equity y deja de gastar rastreo. Verificado en vivo. Gemelo en Alejandro.
- ✅ **A11y — controles de solo-icono:** auditados img-sin-alt y `<a>/<button>` de solo icono sin nombre
  accesible. Único gap público: `flujo-impresion.html` (3 botones de cerrar modal `fa-xmark` sin aria-label)
  → añadido `aria-label="Cerrar"`. 🟡 Pendiente (menor, interno): 13 controles solo-icono + 1 img sin alt en
  páginas `app/*` (staff autenticado, noindex) → pase de a11y dedicado a herramientas internas.
- ✅ **`/evaluador-implantes/` — faltaba preview social + hreflang fantasma:** no tenía NI og:image NI
  twitter → al compartirlo salía sin imagen. Añadido og:image (og-index.jpg 1200×630) + twitter card.
  Además quitado el `hreflang="en" → ?lang=en` (la página es bilingüe por JS pero su canonical es sin
  parámetro → el EN colapsa al ES, el hreflang era inefectivo); único straggler que saltó la limpieza
  del 7-nov (subcarpeta). Alejandro ya estaba limpio.

---

## 2026-11-07  (SEO · hreflang de artículos + páginas ES/EN)

- ✅ **Core Web Vitals (medición en vivo, Edge headless + emulación móvil, throttling CPU 4x/Slow-4G):**
  home público (`/mantenimiento`) y páginas internas (carillas, diseño-remoto) 🟢. La plantilla `/article`
  fallaba **CLS ~0.32 🔴** (y LCP 4.2s) porque el hero (`#article-title` h1, `#article-sub`, `#hero-chip`)
  nacía vacío y crecía al llegar el JS. **Fix en `functions/article.js`**: inyección server-side del
  título/subtítulo/chip + `min-height` reservado en `#article-meta` → el hero pinta a tamaño final en la 1ª
  pasada (CLS→~0, LCP adelantado). El `index.html` pesado (TBT 1s 🔴) queda como deuda, pero está tras
  modo-mantenimiento → no afecta a usuarios/SEO hoy (al relanzar: diferir audio-manager/orbiting-ecosystem).
- ✅ **CLS del artículo — fix decisivo (la portada):** el server-render del hero bajó el LCP (4.2→1.2s 🟢)
  pero el CLS seguía ~0.29 🔴. Causa real: la **imagen de portada** se insertaba por JS con
  `.before(#article-body)` **sin espacio reservado** → empujaba el cuerpo en el fold. Fix: slot
  `#article-cover` con `aspect-ratio:16/9` **reservado en el 1er pintado** (CSS), el cliente lo rellena
  (img en el hueco, sin salto) y `functions/article.js` **quita el slot** en artículos sin portada
  (sin og_img y categoría fuera de `{ia,materiales,impresion3d,equipo,flujos}`) para no dejar hueco.
  Verificado con preview (og_img + fallback categoría). Porta a Alejandro.
- ✅ **TBT del artículo (idle):** la tarea de render era una sola síncrona (~260ms = casi todo el TBT).
  Los widgets below-the-fold **recientes + relacionados** (navegación, sin SEO) pasan a
  `requestIdleCallback` → sacan ese trabajo de la tarea crítica. Cuerpo/FAQ/refs siguen síncronos.
  Verificado: se pintan tras idle, 0 errores JS. Gemelo en Alejandro.
- ✅ **Validación de schema (270 bloques JSON-LD, ambos repos): 0 inválidos.** Cobertura sólida
  (Service, FAQPage, HowTo, BreadcrumbList, LocalBusiness/MedicalOrganization). Fix: añadidos `logo`
  (icon-512) + `image` (og-index) al `LocalBusiness+MedicalOrganization` del home de PRODIGY —antes sin
  imagen, requisito de Google para rich result/Knowledge Panel. `aggregateRating` se omite a propósito
  (sin reseñas reales aún). Home de Alejandro es `Person` (marca personal) + completo → sin cambio.

- ✅ **hreflang de páginas (34 archivos)**: auditoría descubrió que `?lang=en` era un alternate **fantasma**
  en ~27 páginas ES (el parámetro no lo lee ningún JS — i18n solo usa `localStorage`; y las páginas de
  contenido no tienen `data-i18n`). Inglés indexable real = solo 6 páginas `/en/`. Fix: **quitado** el
  `hreflang en → ?lang=en` de las 27 ES; enlazados los 4 pares reales recíprocos
  (`carillas↔/en/veneers`, `diseno-remoto↔/en/global-design`, `guias-quirurgicas↔/en/surgical-guides`,
  `alineadores-cad↔/en/dental-aligners`); corregidos los back-links `es`/`x-default` mal puestos en las EN
  (3 apuntaban a `/diseno-remoto`). `en/zirconia-crowns` y `en/veneer-terms` quedan EN-only → ES pendiente
  en `PENDIENTES.md`. 💡 «inglés en todo vía `?lang=en`» = proyecto de traducción aparte (no viable hoy).
- ✅ **`tools/audit-live.mjs`**: ya no marca los `404 /api/*` locales como fallo (el server de python no corre
  Functions) → la auditoría runtime da limpio de verdad (0 problemas en 104 págs). Commit `cd7f810`.
- ✅ **JSON-LD de artículos server-side** (`functions/article.js`): el `<script id="jsonld-schema">` iba **vacío**
  en el HTML crudo (solo lo llenaba el JS). Ahora la Function inyecta `Article`+`BreadcrumbList` (réplica de
  `buildSchema`) leyendo titulo/subtitulo/fecha/chip/og_img de `/articles.js`; se escapa `<`→`<` y se usa
  `setInnerContent(..,{html:true})`. El JS del cliente igual lo sobre-escribe al renderizar (y añade FAQPage).
  Validado 46/46 contra datos reales.

- ✅ **`functions/article.js`**: además del canonical, ahora corrige el **hreflang** de cada artículo.
  El `article.html` estático declaraba `hreflang="es"`/`x-default` → `/article` (genérico, sin `?id=`) y un
  `hreflang="en"` → `/article?lang=en` **fantasma** (no existen artículos en inglés) en los 46 artículos.
  HTMLRewriter pone `es`/`x-default` al **self-URL** y **elimina** el `en`. ✅ verificado en vivo
  (`curl` de `/article?id=titanio-vs-zirconia-…` muestra ambos al self y sin `en`). Commit `7d6a7d8`.
  Paridad aplicada en Alejandro (`038bf9d`).

---

## 2026-11-06  (SEO · indexación de los 46 artículos — canonical server-side)

- ✅ **`functions/article.js`** (nueva Pages Function): intercepta `/article?id=X`, sirve el `article.html`
  estático (`next()`) y con **HTMLRewriter inyecta del lado del SERVIDOR** el `canonical`/`og:url` correctos
  (self-URL, sin depender de datos) y —best-effort leyendo `/articles.js`— el título/descripción/og reales.
  Arregla el hallazgo de Search Console **"Página alternativa con etiqueta canónica adecuada" (23 págs)**: el
  canonical estático de `article.html` apunta a `/journal` y solo lo corregía el JS en el cliente; ahora
  Googlebot ve el canonical correcto en su primera pasada. El JS del cliente queda igual (idempotente).
  Extracción validada contra el `articles.js` real (46 ids). 🟡 **verificar en vivo tras deploy** (curl del
  HTML crudo de un `/article?id=…` y confirmar `<link rel=canonical>` self).
- 💡 Paridad: Alejandro también usa `article.html` client-side — portar el mismo patrón (su fuente de datos
  difiere, se adapta aparte).

---

## 2026-10-22  (desambiguación de marca · entidad PRODIGY Lab Dental)

- ✅ **HOME PÚBLICA** (fin del mantenimiento): se comentó el redirect inline a `/mantenimiento` en `index.html`
  (home verificada completa y presentable por captura headless). Google ya puede indexarla y los anuncios ya
  pueden apuntar a la home. Para re-activar: descomentar esa línea. (header.js ya tenía `/` en publicPages.)

- ✅ **Nombre de entidad unificado a "PRODIGY Lab Dental"** en páginas públicas (schema, `<title>`, og/twitter,
  footer): index, nosotros, journal, calculadora, envia-tu-scanner, escaner-domicilio, catalogo, fresado-cam,
  portafolio, seguimiento-caso, 404, mantenimiento, calidad + meta de terminos. El schema principal (nosotros)
  ahora `"name":"PRODIGY Lab Dental","alternateName":"PRODIGY Digital Dentistry"`. Motivo: desambiguar del
  "Prodigy Dental Studio" (EE.UU.) para búsquedas/IA. Todos los JSON-LD válidos.
- ✅ **recibo-caso: "Medellín, Colombia" → "Bogotá, Colombia"** (3 sitios) — error de ubicación en los recibos
  del cliente. (Los demás "Medellín" del sitio son legítimos: testimonios y ciudades de envío.)
- 💡 **Decisión del usuario:** "PRODIGY Digital Dentistry" se DEJA en facturas/legal/docs internos/firmas WA
  (combinar ambos nombres, sin problema). Solo lo público quedó como "PRODIGY Lab Dental".

## 2026-10-21  (correos · cursos → Alejandro)

- ✅ **Email Routing PRODIGY**: enrutados `contacto@` y `soporte@` → jackalejandroc@gmail.com (ya estaban
  `gerencia@`/`casos@`). Los `noreply@/alertas@/sistema@/...` son remitentes de salida (Resend), no buzones.
- ✅ **`_redirects`: /cursos (+ /curso, /cursos-exocad, /curso-exocad, /formacion) → https://alejandrocadcam.com/cursos (301)**.
  Decisión 💡: los cursos de exocad se concentran en la marca Alejandro para NO canibalizar keywords entre
  las dos webs propias. PRODIGY conserva su exocad distinto: `soporte-exocad` (soporte por hora).

---

## 2026-10-17

- ✅ **Top-3 ideas B2B adaptadas de Dento Align Studio** (17-oct): (1) **badge SLA** en el hero de `escaner-domicilio` (Diseño 24h · Fab 24–48h · apruebas antes); (2) **disclaimer clínico** (propuesta técnica, aprobación final del profesional) en `alineadores`/`guías`/`alineadores-cad` — y portado a Alejandro (`alineadores`, `guias-quirurgicas`, `guias-quirurgicas-cad`); (3) sección **"datos seguros + capacidad de desborde + seguimos tu protocolo"** en `/para-laboratorios` (diferenciador vs offshore). Además **fix**: template literal de JS crudo que se mostraba como texto en el stack técnico de `/para-laboratorios`.
- 💡 **Portafolio de servicios+precios para doctores** (ya existía, confirmado 17-oct): `lista-precios.html` (brochure privada personalizada, token en el `#`) ← tabla `catalogo`; el enlace se genera en `app/clientes.html` (RPC `crear_enlace_cliente`, vence 60 días) con mensaje de WhatsApp armado. Pendiente: alinear precios del catálogo al brochure del usuario + limpiar duplicados.

## 2026-10-16

- ✅ **Tema SIEMPRE oscuro por defecto** (16-oct, ambas): el patrón legacy `.light-mode` persistía el claro en `localStorage` (`theme` y `prodigy_theme`), así que una vez puesto claro la página abría clara para siempre. Pasado a `sessionStorage` en **26 páginas PRODIGY** + **3 de Alejandro** (paridad) → abre oscuro, el claro dura solo la visita. header.js (sistema canónico `pg_theme`) ya estaba bien. Verificado en contexto fresco: `body` = `rgb(5,5,5)`, sin `light-mode`.
- ✅ **/dr (mini-landing NFC del escáner) afinada** (16-oct): foto del escáner como fondo visible detrás de todo (se quitó `#pbgdim`, un radial negro 90% que tapaba el centro); contraste resuelto oscureciendo la foto + halo de texto (wordmark con gradiente intacto). Sin marca («tecnología de última generación»), sin «gratis». Checks reenfocados a valor digital (sin impresiones físicas · precisión · sin comprar escáner) + panel «Por qué pasar a escaneo digital». Enlaces reestructurados: escaneo arriba (foco) y grupo «También en el laboratorio» (portafolio, alineadores, guías, hacer pedido→/app/login?mode=register) — se quitaron «Nuestra web» (iba a la home en mantenimiento) y «Ver todo» por redundantes.
- ✅ **envía-tu-scanner · plantilla opcional** (13-oct, ambas): bloque plegable bajo «Enviar» que arma el texto del caso con lo ya tecleado (doctor, clínica, trabajo, piezas, escáner) y deja Material/Color/pilar para completar — como la «receta» de un lab tradicional (idea tomada de la auditoría de Laboratorio Dies). Botones Copiar · WhatsApp · Correo (casos@ / hola@). Subir el STL directo sigue siendo lo recomendado.
## 2026-10-15

- ✅ **Versión EN de carillas: /en/veneers** (15-oct): página inglesa dedicada (patrón de la casa, como guías→/en/surgical-guides) con el mismo liquid hero + copy traducido. El toggle ES/EN del header ya NO saca a otra página: se cableó _IDIOMA_CFG (mapaEn /carillas→/en/veneers, esDe inverso) + /en/veneers en publicPages. carillas y veneers cargan header.js?v=20261015a. hreflang es↔en correctos, sitemap + _headers. Rutas absolutas (/js /images) por estar en subcarpeta. OG reusa og-carillas.jpg (pendiente: OG en inglés).

## 2026-10-14  (evaluador de implantes: reconstrucción NATIVA)

- ✅ **Evaluador: medición del embudo + sitemap EN** (14-oct): el evaluador NO cargaba `conversions.js` → sus clics a WhatsApp no se medían. Se agregó `conversions.js?v=20261013c` a `evaluador-implantes/index.html` (header.js ya provee gtag/GA4) → el clic en «Diseñar mi guía» cuenta como `whatsapp_click` (conversión de Ads), segmentable por page_path. Y `sitemap.xml` ahora declara los alternates `xhtml:link` es/en/x-default del evaluador (además del hreflang en el `<head>`). Pendiente opcional: cablear el toggle ES/EN del header al evaluador (requiere bump global de header.js).

- ✅ **Landing nueva /carillas con Liquid Hero** (14-oct): página pública nueva `carillas.html` (B2B, para clínicas; carillas disilicato/feldespáticas/zirconia) con el **Liquid Hero** de hero (escultura PRODIGY magenta/cian, apagado en móvil). Sin precios públicos (valor + «Cotizar»). Checklist completo: head/meta/hreflang/OG/twitter/geo/schema Service (sin precio), secciones alternas, reduced-motion, color-scheme dark, header.js+footer.js+SW. `/carillas` agregado a `publicPages` de header.js (se sirve como `header.js?v=20261014d` SOLO en esta página → no se re-busteó el resto). Agregada a `sitemap.xml` (prio 0.9 + hreflang es/en) y `_headers`. OG generada en `assets/og-carillas.jpg` (1200×630). EN: por ahora hreflang + toggle del header (no objeto LANG propio).

- ✅ **Liquid Hero portado a vanilla** (14-oct): se portó el componente React/shadcn/TS «liquid-sculpture-hero» (efecto de ~100k partículas GPU, WebGL2, de guglielmogiannattasio.it) a **JS vanilla** respetando el stack (NO se instaló React/Tailwind/TS — prohibido por ARCHITECTURE.md). Nuevo módulo reutilizable `js/liquid-hero.js` (`LiquidHero.mount({container,src,...})`) + demo en `liquid-hero-demo.html` (noindex, standalone, sin header → no gateada). **En móvil NO anima por defecto** (solo imagen estática, por batería/rendimiento); `mobile:'reduced'` = versión aligerada; `prefers-reduced-motion` → estática; sin WebGL2 → imagen estática. Crédito visible al autor original. Pendiente: elegir en qué página real va (el home cuando reabra, una landing) y con qué imagen propia CORS.

- ✅ **Evaluador: WhatsApp prellenado + menú + versión EN** (14-oct): (#2) el botón «Diseñar mi guía» se prellena tras evaluar con el resumen del caso (zona/implante/hueso/distancias/mucosa/prótesis) → lead más caliente. (#3) ítem «EVALUADOR DE IMPLANTES» en el dropdown Servicios de `header.js`; bump global `header.js?v=20261014c` (44 HTML). (#4) evaluador **bilingüe en el mismo archivo** vía `?lang=en` (diccionario + walker de nodos de texto, una sola fuente de verdad), hreflang es/en/x-default, og:locale, WhatsApp en inglés, y `functions/api/gemini/evaluate.js` devuelve la crítica en inglés (prompt ITI EN) cuando `lang='en'`. Pendiente que NO se tocó a propósito: quitar el gate del home (`index.html` línea 13) — el home sigue sin terminar. Google Ads al evaluador = copia lista, la crea Alejandro en la cuenta (no hay API).

- ✅ **Embudo del evaluador conectado** (14-oct): el evaluador dejó de ser una isla. Entradas nuevas → (1) CTA «Evalúa tu caso gratis» en el hero de `guias-quirurgicas.html` (página pública real, la que ven los anuncios), (2) tarjeta clickeable «Evalúa tu planificación de implante en 3D» en **`mantenimiento.html`** — que es lo que ve quien entra al dominio raíz (el home `index.html` tiene gate inline línea 13 y redirige a /mantenimiento sin la cookie `prodigy_admin`), (3) franja equivalente en `index.html` tras CONTACTO WHATSAPP (lista para cuando el home reabra; hoy no se ve por el gate), (4) `sitemap.xml` (prioridad 0.8). Ruta del embudo: evaluador → «siguiente paso: guía» → WhatsApp (whatsapp_click = conversión Ads). Pendiente opcional: ítem en el menú Servicios (header.js, bump de versión global).

- ✅ **Evaluador reconstruido nativo** (/evaluador-implantes/): se descartó el app React compilado de AI Studio (sin fuente, no se podía reestructurar) y se rehízo como UNA página vanilla de PRODIGY: asistente PASO A PASO (4 pasos), 3D interactivo (Three.js: implante dentro de hueso/mucosa semi-transparentes, nervio/seno, reacciona a diámetro/angulación/profundidad), crítica IA vía /api/gemini/evaluate renderizada con mini-markdown, puntuación por reglas, imprimir/PDF, diseño de marca + responsive. Crédito visible al autor original (LupitaBelenvj_). Público. Verificado en vivo (paso 1 + paso 4 con 3D + IA). Para mejorar: prompts, modelo 3D, puntuación.

## 2026-10-13  (evaluador de implantes propio + serverless + Ads)

- ✅ **Evaluador de planificación de implantes** en /evaluador-implantes/ (nuevo). Se integró la app de AI Studio (de Cloud Run) al dominio de PRODIGY, haciéndola propia: front estático React/Vite rebrandeado (antes "CAD DESIGN MX" + autor "LupitaBelenvj_"), y BACKEND propio en Cloudflare Functions con la clave Gemini del lab: functions/api/gemini/evaluate.js ({planning}→{critique}) y functions/api/gemini/chat.js ({messages,currentPlanning}→{text}), persona "Mentor de implantología PRODIGY", prompts ITI, rate-limit (10 eval/15 chat por min/IP), cap de salida. Ya NO depende de Cloud Run. Aviso clínico + CTA a guías. Verificado en vivo: página 200, evaluate/chat devuelven análisis. ⚠️ consume Gemini (misma key del chatbot) — si preocupa el costo, dejar tras login o bajar el cap. Para mejorarlo: afinar los prompts en esos 2 archivos.

## 2026-10-13  (serverless: _routes.json — se corta la invocación del Worker en cada visita)

- ✅ **_routes.json** (ambas webs): antes NO existía y, al haber functions/_middleware.js en la raíz, Cloudflare Pages enrutaba CADA request (cada página, /js, /css, imagen) por el Worker solo para correr el middleware → cada visita = 1 invocación serverless. Ahora solo /api/* y los archivos internos que el middleware 404-ea (sql, supabase, scripts, docs, tools, tests, .claude, package*.json, *.md de raíz incl. casos legales) pasan por Functions; el resto lo sirve el CDN estático. Verificado en producción: páginas 200, URLs limpias OK, /api/geo 200, /CLAUDE.md y /sql/ → 404. Seguridad idéntica. ⚠️ Al agregar una Function nueva fuera de /api/ o un path nuevo al BLOCKED del middleware, hay que añadirlo a include de _routes.json o no se bloqueará / no se invocará.


## 2026-10-09  (auditoría Laboratorio Dies · «Diseña con nosotros» a futuro · reseñas falsas fuera del schema · geo propio)

- 💡 **«Diseña con nosotros» NO es público todavía** (Alejandro: aún no hay clientes ni casos en la web, es a futuro). Todo el
  programa (página, panel app/disenadores.html, /api/postulacion-disenador, SQL diseno-postulaciones-2026.sql, enlace del pie,
  sitemap, destellos.js) vive en la rama **local** `futuro/disenadores` (no subida: el repo es público y el pre-push la bloquea
  hasta correr el SQL). Para retomarlo: `git checkout futuro/disenadores`, correr el SQL, rebase sobre main.
- ✅ **Para laboratorios**: ondas de luz WebGL de fondo en el hero (js/ondas-shader.js) + botón de vidrio en WhatsApp.
- ✅ **Schema de reseñas inventado eliminado** (ambas): AggregateRating 4.9★/127 en 34 páginas y reseñas propias (Review) en
  index. Venía del commit 226fbca (jun-2026) «mejora CTR»; Google no muestra reseñas propias desde 2019 y datos
  estructurados no verificables = riesgo de acción manual. Estrellas reales = solo Google Business Profile.
- ✅ **/api/geo propio** (functions/api/geo.js, ambas): país desde Cloudflare (request.cf). Reemplaza ipapi.co en 8 sitios
  (calculadora, flujos, index, geo-detect.js, pagos.js): la IP del visitante ya no sale a un tercero, sin tope de 1.000/día
  ni 429. Quitado ipapi.co del connect-src del CSP; health-check vigila /api/geo.
- ✅ **GA4 contaba doble** cada evento de conversions.js (whatsapp_click, generate_lead…): `_gtag` empujaba a dataLayer dos
  veces. Corregido (ambas) + try/catch al leer localStorage. conversions.js ahora con ?v=.
- 🔴 **Google Ads sin medir**: GADS_ID existe pero ninguna página hace `gtag('config','AW-…')` y los labels siguen en
  placeholder → cero conversiones a Ads. Dies tiene 6 conversiones activas (clic WhatsApp, formulario, correo).
- 🔴 **Pixel de Meta**: en PRODIGY solo carga en 5 páginas y desde la visita siguiente a «Aceptar»; en Alejandro NUNCA carga
  (clave 'Alejandro Carvajal_cookies_ok' mal reemplazada). No se tocó: activarlo contradice «Sin anuncios» del banner
  (decisión ad_storage pendiente).

## 2026-10-08  (menú simétrico · idioma con sesión · sin precios en páginas públicas · conversor de nomenclatura)

- ✅ **Selector ES/EN/PT con sesión abierta** (ambas): la barra de «Admin · Mi Panel · Salir» reemplazaba la barra de
  arriba y se llevaba el selector de idioma → ya no se podía volver a español. Ahora se conserva (y «Mi Panel/Salir»
  se traducen).
- ✅ **Menú simétrico** (ambas): logo en el eje central exacto (grid 1fr · logo · 1fr). Izquierda: tema · IA ·
  SERVICIOS · PORTAFOLIO · ENVÍA · BLOG; derecha: SIGUE TU CASO · SOPORTE · NOSOTROS/SOBRE MÍ · lupa · HAZ TU PEDIDO.
  1261–1340 px: compacto (sin tema/IA, que están en los flotantes). ≤1260 px: menú ☰ (entre 1025 y 1260 se salía de
  la pantalla).
- ✅ **Sin precios en páginas públicas de PRODIGY** (decisión de Alejandro 8-oct: precios en validación → «cotizador
  sí, precios no; poner ofertas de valor»). Cambiados por valor + botón de cotizar: diseno-remoto (3 tarjetas →
  «Incluye», rejilla → tiempos, fuera la «calculadora de ahorro vs mercado»), envia-tu-scanner (caja de precios →
  6 ofertas de valor; botones del formulario sin precio), guias-quirurgicas (tarjetas → «Cotizar este caso», fuera la
  comparativa de precios), impresion-3d, alineadores-cad, diseno-cad, soporte-exocad, preguntas (respuestas + JSON-LD),
  /en/* (4 landings), menú SERVICIOS, links, título de un artículo, meta descriptions y `offers` de JSON-LD.
  **Se dejaron**: cotizadores (calculadora*), flujos de pedido, escaner-domicilio (reserva con anticipo),
  en/veneers (formulario de cotización), créditos de referidos ($30.000 = beneficio), términos legales.
  En Alejandro solo envia-tu-scanner (caja copiada de PRODIGY); sus landings en USD quedan a decisión.
- ✅ **Soporte: 6.ª tarjeta «Conversor de nomenclatura dental»** (FDI · Universal · Palmer, `js/dientes.js`) → rejilla
  3×2 simétrica con colores en damero.

- ✅ **Flujo de diseño en inglés técnico** (ambas): `/flujo-diseno` entra a la traducción técnica (`i18n/en.json`, +450
  textos: catálogo, archivos requeridos, protocolos, pagos, errores). Nuevo en `en.json`: **«patrones»** (regex → texto)
  para lo que cambia (precio, fecha, «Paso 2 de 5»). Las `<option>` sin `value` ahora llevan valor en español: la base y
  el WhatsApp no cambian aunque la página se vea en inglés.
- ✅ **Nomenclatura dental FDI · Universal · Palmer** (`js/dientes.js`): odontograma en el flujo de diseño (ambas). El
  doctor marca en SU sistema (EN → Universal por defecto); `pedidos.piezas` (text[]) y el laboratorio reciben **FDI**;
  el WhatsApp trae ambas («#8, #9 (Universal) = FDI 11, 21»). En servicios por pieza sugiere «Usar N como unidades»
  (solo dispara el change del campo: no toca `calcularTotal`). Se ve en ficha-caso y orden-produccion (FDI) y en
  seguimiento/recibo/panel del cliente en su nomenclatura. Panel del cliente: odontograma opcional para «Pieza(s)».
- ✅ **Aviso «This page is only available in Spanish · English version →»** cuando se eligió EN y la página no tiene
  traducción técnica (se cierra y no vuelve en la sesión).
- ✅ **IA que crece**: SQL corrido (8-oct, verificado 2/2/false/false/4) → `TABLAS_PENDIENTES` vacío. Panel IA: filtro
  **«Más repetidas»** (agrupa preguntas parecidas de 30 días → crear respuesta oficial / marcar revisadas). **Resumen
  semanal** los lunes dentro de `alerta-sla.js` (campana del admin + WhatsApp STAFF_1), sin cron ni secretos nuevos.
- ✅ Centro de ayuda: artículos «Piezas del caso: FDI, Universal y Palmer» e «IA de la web».
- ✅ **Error en flujo-diseno** (`requestIdleCallback … IdleRequestOptions`): el borde de Cloudflare seguía sirviendo el
  `stl-multi-viewer.js?v=20261002` viejo (el arreglo se publicó sin subir `?v=`). Subido a v=20261008 en ambas.
  Herramienta: `stale-js.mjs` (scratchpad) compara cada /js?v= de producción con el repo.
- ✅ **Simetría en todas las páginas** (`js/simetria.js`, lo cargan header.js y footer.js en páginas públicas): rejillas de
  tarjetas iguales sin huérfanas (6 → una fila o 3+3, 4 → 2+2, 8 → 4+4, 9 → 3×3) y, si no hay reparto exacto, última
  fila centrada; bloques corridos se centran. Recalcula al cambiar el ancho y cuando se agregan tarjetas. Excluir:
  `data-no-simetria`. Auditoría (scratchpad `audit-simetria.mjs`, 1440/1024/768): Alejandro 85 → 0, PRODIGY → 0.
- ✅ «¿Qué necesitas?» de diseno-remoto (ambas): cada opción con su color de marca, ícono en cuadro y texto alineado.
- ✅ **Decisión de precios (8-oct, Alejandro): USD en inglés, nada en español.** PRODIGY: las 4 páginas /en/ vuelven a mostrar
  sus precios en USD (restauradas de aee2c71). Español sigue sin precios (solo cotizador).
- ✅ **Botón 🌐 (Google Translate viejo) eliminado** de index y flujo-fresado, y su función muerta en flujo-diseno(-preview):
  competía con el selector ES/EN/PT del menú y dejaba un recuadro vacío.
- ✅ **Orden por diente estilo exocad DentalDB en el flujo de diseño real** (retomado del preview de jul/ago y del artefacto
  «PRODIGY DentalDB — Creador de órdenes»). `odontograma.html` (iframe del mismo origen, noindex; CSP `frame-src 'self'`)
  + `js/odontograma-flujo.js` (precio por diente con el catálogo del flujo vía `ODO_CFG`; férula/dentadura/barra una vez
  por arcada; guías exoPlan a nivel de caso; no toca `calcularTotal`). «Otros servicios» (alineadores, sonrisa 3D,
  cubeta…) queda en un desplegable debajo; gana la última elección. Pedido: detalle en `tipo_trabajo`, piezas FDI en
  `pedidos.piezas`; el doctor ve su nomenclatura. Inglés técnico dentro del odontograma (`?lang=en` + `en.json`).
  Embebido a 2 columnas (≥760 px) → alto ~1.950 px; la sección 2 ya no se recorta (`max-height:none`).
  `flujo-diseno-preview.html` borrado (301 → /flujo-diseno). Tour y centro de ayuda actualizados.
- 🟡 Pendiente de decisión: el flujo en inglés de PRODIGY sigue en COP (su catálogo es COP; USD exige la lista USD de /en/).
- ✅ **Odontograma en la nomenclatura del doctor** (pedido de Alejandro: «para mercado USA no es correcta»): selector FDI · Universal ·
  Palmer arriba del diagrama; en Universal/Palmer cada diente lleva su número encima (la imagen trae FDI dibujado). En inglés
  arranca en Universal. El título, el resumen y el WhatsApp usan esa nomenclatura con el FDI al lado; el laboratorio, FDI.
- ✅ **Aviso de marcas**: «exocad® y DentalDB® son marcas registradas de exocad GmbH… no está afiliado, patrocinado ni
  respaldado por exocad» en el flujo y debajo del odontograma, y sección «Marcas de terceros» en Términos.
- ✅ **Ideas implementadas (odontograma)**: (1) orden estructurada `pedidos.odontograma` (jsonb) — SQL
  `sql/pedidos-odontograma-2026.sql` **pendiente de correr**; el flujo prueba la columna y solo la envía si existe; la Ficha del
  caso muestra la tabla por diente (FDI · indicación · material · tono · implante · guía) y «Descargar orden (JSON)».
  audit-schema-live: `pedidos.odontograma` en ALLOW hasta correr el SQL. (2) Celular: grupos de indicaciones plegables (solo
  queda abierto el del diente), materiales en 5 columnas y el marco se ajusta al alto real del contenido (antes solo crecía:
  3.300 → ~2.400 px en celular, 1.950 en escritorio). (3) Numeración Universal/Palmer sobre el diagrama (hecho antes).
  (4) Archivo de exocad: **no se puede generar** un .dentalProject válido — exocad guarda los parámetros comprimidos (LZMA) y
  firmados (WorkParamsSHA); en su lugar, la ficha da la orden en el mismo orden que DentalDB + JSON.
- ✅ **SQL `pedidos-odontograma-2026.sql` corrido** (8-oct; la columna responde 200) → fuera del ALLOW de audit-schema-live
  (ambas). **Dibujo de la orden** (`js/odonto-dibujo.js`): arco dental SVG con cada diente en el color de su indicación +
  leyenda + tabla. Se ve en la Ficha del caso y en el panel de diseño (botón «Orden» en la tarjeta → modal), que ahora
  también lee `odontograma`.
- ✅ **Robot del asistente IA en Soporte** (ambas; `js/robot-ia.js`): port a three.js simple del componente React
  «RobotHero». Cabeza y cuerpo siguen el cursor, parpadea; al tocarlo pone ojos de corazón y abre el chat IA. 3D solo en
  computador, cargado cuando se ve y el navegador está libre (mismo three@0.165.0 de los visores); celular y «reducir
  movimiento» → figura fija SVG. Colores: pantalla cian, antena magenta (PRODIGY) / oro (Alejandro).
- ✅ **CSP de PRODIGY no se estaba sirviendo** (hallado al comparar con Soluciones FE): Cloudflare Pages descarta en silencio
  las líneas de `_headers` de más de 2.000 caracteres; la CSP pasó de 1.939 a 2.206 el 6-oct (dominios de Google Translate)
  y desde entonces el sitio iba sin CSP. Acortada a 1.781 sin cambiar lo que permite (en `script-src` ya estaba `https:`,
  la lista de dominios sobraba; `*.supabase.co`/`*.wikimedia.org`/`*.paypal.com` cubrían a los específicos). Alejandro
  (1.794) igual de acortada (1.499) para tener margen. `tools/audit.mjs` (ambas) ahora falla si una línea pasa de 2.000.
- ✅ **Tema: siempre abre en oscuro** (pedido de Alejandro: «se cargan en modo claro y deben cargarse en oscuro a menos que
  decidan cambiarle»). El claro se guardaba para siempre (localStorage) y quien lo probó una vez lo veía en todas las visitas;
  ahora dura solo la visita (sessionStorage) y la preferencia vieja se borra. header.js v=20261009 (ambas).
- ✅ **Sin precios en los artículos del blog** (articles.js): 44 cambios — tablas de precios de materiales, guías, resinas,
  escáneres y pilares sin su columna/fila de precio; FAQ «¿Cuánto cuesta…?» → «¿Qué incluye…?» + cotizar; guiones de video
  sin «desde $X». Quedan 0 montos en COP/USD. Tablas verificadas (33, ninguna descuadrada).
- ✅ **Intro de lanzamiento en /mantenimiento** (`js/intro-video.js`, port del componente React «MetroHero»): el video de la
  barra de zirconio avanza y retrocede al deslizar con la página bloqueada; «PRODIGY» se desenfoca y al final aparece
  «Escaneas. Diseñamos. Fresamos. Muy pronto, en línea». Al terminar y seguir bajando, baja al contenido. Botón «Saltar
  intro», teclado, ES/EN/PT, sin bloqueo con «reducir movimiento» ni en la segunda vez de la visita; si el video no carga en
  6 s se suelta sola. Video vertical: panel central en computador, pantalla completa en celular.
- ✅ Menú: el botón «Solución IA» del desplegable SOPORTE se veía pegado («Solución IAGemini…»); ahora igual que los enlaces.
- ✅ **La intro con video sale de /mantenimiento** (a Alejandro no le gustó ahí y el video, buscado cuadro a cuadro, mostraba
  imágenes rotas: tiene un cuadro clave cada ~4 s). En su lugar, **puertas de tren** en `fresado-cam` (`js/puertas-video.js`):
  la sección se queda fija, las puertas se abren con el scroll (luz roja → ámbar → verde, letrero LED) y el video de la
  barra de zirconio se **reproduce** al abrirse (fluido). Textos a los lados en computador; encima del video en celular.
  Sin bloquear la página; con «reducir movimiento», puertas abiertas y video con controles. `js/intro-video.js` borrado.
- ✅ **Ideas de Soluciones FE implementadas** (clientes.html): **Estado de cuenta** por doctor (Total · Abonado · Saldo,
  resumen listo para WhatsApp, Ley 50/50), **Lista de precios privada** (`/lista-precios#e=TOKEN`, noindex, con su nombre,
  «Guardar PDF») y **Enlace de pedido** (`/envia-tu-scanner#e=TOKEN` llega identificado y marcado en las notas).
  SQL `sql/enlaces-cliente-2026.sql` **pendiente de correr** (tabla `enlaces_cliente` + RPC crear/abrir/anular; anon solo
  abre y solo recibe nombre, clínica y código). Sin el SQL, los botones avisan qué falta. Artículo nuevo en el Centro de ayuda.
  ✅ SQL corrido (verificado: `abrir_enlace_cliente` responde null a tokens falsos; crear/anular y la tabla dan 42501 a anon).
- ✅ **Odontograma sin capturas** (ambas webs, `odontograma.html` 441 → 260 KB):
  · El **diagrama dental** ya no es la captura PNG de exocad: cada diente se dibuja en SVG (vista oclusal, girado según la
    curva del arco, con surcos) y el número sale nativo en FDI · Universal · Palmer (antes se tapaba el FDI pintado).
    Rótulos Derecha/Izquierda del paciente. Se colorea el diente con el color de su indicación.
  · **Tipo de implante**: la captura con zonas para tocar pasa a 5 botones con íconos vectoriales convertidos de los XAML de
    exocad 3.3 con el motor WPF (scratchpad `xaml-a-svg.ps1`: resuelve transformaciones, Canvas.Left/Top y Stretch).
  · **Nombres oficiales de exocad**: inglés corregido en `i18n/en.json` (Coping, Offset coping, Pressed crown, Offset inlay,
    Partial denture, Omit in bridge, grupos, implantes: Screw-retained, Post and core, Stock abutment…). **Portugués nuevo**
    (`i18n/pt-odontograma.json`, 136 textos, nombres de exocad PT); el flujo pasa `lang=pt` si la web está en PT.
  · Los nombres en español (lo que se guarda en el pedido y fija precios) no cambian.

- ✅ **Odontograma = interfaz de exocad DentalDB 3.3** (pedido de Alejandro: «el mismo de exocad pero no en imagen, igual al de DentalDB… con todos los materiales y procesos actualizados»):
  · Diagrama: el de DentalDB, vectorial (contornos y surcos trazados de la vista oclusal; `trazar-arco.mjs` en scratchpad).
  · Indicaciones en el orden y grupos de exocad (+ «Póntico cáscara de huevo (prov.)», precio = corona provisional).
  · **Materiales por indicación** tal como los permite exocad 3.3 con la config PRODIGY (`WorkParamsDB-ProDigy.xml`): 54
    materiales, incluido el material PRODIGY, resinas de impresión, dentaduras y esqueléticos; imágenes REALES de exocad
    (venían en base64 dentro del XML) → `assets/exocad-materiales/*.webp` (37, 168 KB).
  · **Proceso de fabricación**: fresadora 5 ejes / 3 ejes (variantes _3ax), sinterizado láser, impresión 3D. La orden guarda
    `codigo_exocad` y `proceso` por diente (se ven en la ficha del caso). Nombres EN/PT oficiales de exocad.
  · **Datos de exocad** bajo el material elegido: grosor mínimo (y oclusal), espacio para cemento, conector mínimo en
    pónticos y diámetro de fresa, tal como los guarda tu exocad 3.3 para esa indicación y material.
- ✅ **Lector de comprobantes con IA** (`/api/leer-comprobante`): en el abono (compara con 50% y total) y ahora también en
  **Saldos contra entrega** (botón «IA» → compara con el saldo pendiente). La IA lee; contabilidad confirma.
- ✅ **Modelo con articulador** (pedido de Alejandro): «¿Desea que diseñemos el modelo?» → Sí → tipo de modelo + articulación con
  los articuladores del Model Creator de exocad 3.3: impresos con el modelo (xSNAP GEN2/Basic/Lite/TDM, Vsevolod Snapculator,
  Artex print-click, Dentag rotoclick, Dematec, Die Modellmacher, RYS D2A, iTero, Twister Ball, 4 pines) o montaje (Artex CR,
  Bio-Art A7 Plus, SAM, KaVo PROTARevo, Stratos 300, Denar, Panadent, Gamma, Gerber, Zirkonzahn…) con su versión. Va en la
  orden (`modelo`), en el resumen y en «A cotizar: diseño del modelo»; la ficha del caso lo muestra.
- ✅ **Corrección de Alejandro:** la pregunta es **«¿Desea modelos impresos?»** → Sí → sólido/hueco · con/sin zócalo · troqueles
  (removibles, análogos de implante, encía removible) · articulador (impreso o montaje) + versión. Mismos términos que el flujo de
  impresión 3D. Se quitó **«Escaneado de la oclusión»** (un modelo / dos en oclusión / intraoral): en exocad solo dice qué
  archivos cargar y aquí todos envían escaneo intraoral. El resumen sale completo en el idioma del doctor (EN/PT); la orden al
  laboratorio sigue en español. En celular/tablet (≤1080 px) el odontograma ya no tiene scroll interno por columna.
- ✅ **Modelos impresos v3** (Alejandro): **hueco por defecto**; casillas independientes en dos grupos — **para dientes**
  (troqueles zanahoria / adicionales) y **para implantes** (análogos / encía removible) → cualquier combinación (p. ej. sólido +
  adicionales sin zanahoria, encía sin troqueles). Con implantes en la orden, análogos y encía se marcan solos hasta que el
  doctor los toque. Referencia del articulador opcional: por defecto «la más adecuada para el caso» (la elige el lab). La
  última elección del doctor queda por defecto (localStorage). La orden lleva `modelo.resumen` (español, para el lab).
  Arreglado: la lista de versión seguía visible en articuladores sin versiones (`.ff[hidden]`).
- ✅ **Guías unificadas con el odontograma (exoplan, DentalDB 3.3)** (pedido de Alejandro, 8-oct): grupo «Planificación
  (exoplan)» (RestoPlanning.Group) con los íconos reales de exocad: Planificación de implantes · Plan de restauración ·
  Diente ausente - plan de sustitución · Diente de soporte para guía quirúrgica (nota de exocad). La banda de guías solo
  aparece si hay dientes con «Planificación de implantes» y pregunta lo de exocad: **guía quirúrgica o solo planificación**;
  tipo sugerido por nº de implantes (1 → guía 1 impl., 2–3 → sobredentadura, 4+ → híbrida / full arch), impresión solo en
  PRODIGY. Flujo: la planificación se cobra con la guía (`cad_quirurgica`), el plan de restauración = sonrisa 3D una vez por
  caso (`porCaso` con nombre), archivos requeridos = los de guía. «Planificación Quirúrgica» oculta en «Otros servicios»
  (queda para cotizaciones viejas). Orden: `guia.pide`, `guia.dientes`, `guia.nota`. Arreglado: en EN/PT los valores de la
  guía llegaban traducidos al lab (opciones sin `value`); ícono roto de «Diente adyacente».
- ✅ **«Acciones» como DentalDB 3.3** (Alejandro: «abajo y aparte no se ve consecuente»): la banda de guías de abajo se
  eliminó. Junto al odontograma (antes de «¿Desea modelos impresos?», mismo estilo) está **Acciones → Planificación de
  Implantes · Guía Quirúrgica** con los íconos de DentalDB (ExoplanIcon / SurgicalGuide.xaml). La acción marca los dientes
  seleccionados; quitarla limpia los sitios. **Soporte de la guía obligatorio** con botones (dento / muco / óseo-soportada +
  pines de anclaje); dientes de apoyo marcados → dento. Sin soporte, la orden lleva «SOPORTE POR DEFINIR» (`guia.pines`).
  exoplan 3.3 Chemnitz aún no es público (diapositiva «Confidential – Prototype»); lo público es exoplan 3.1 Rijeka.
- ✅ **Pedido de guía alineado al protocolo** (Alejandro: «el soporte se evalúa en el diseño; importa el implante, el lugar,
  la profundidad y lo sugerido; todo se evalúa en la planificación y él aprueba»): fuera del pedido el apoyo, pines, guiado y
  manga. Se pide: sitios, sistema de implante, **Ø × largo por sitio (opcional, si no lo sugerimos)**, **¿arcada con dientes
  o edéntula?** (cambia archivos: 1 CBCT + escaneo / doble CBCT — `ODO_CFG.archivosGuia`, nueva lista `guia_edentulo`) y
  abordaje opcional; se muestra el flujo viabilidad → planificación → aprobación → diseño/fabricación. Orden: `guia.implantes`,
  `guia.arcada`, `guia.abordaje`. El traductor ahora traduce `placeholder`.
- ✅ **Protocolos en el Centro de ayuda** (categoría nueva «Protocolos»): planificación de implantes y guías (ITI/EAO/AAOMR,
  margen 2 mm, apoyo por precisión, guiado completo, anillas, registro CBCT–escaneo, aprobación), fabricación de guías y
  modelos (DLP, poscurado, esterilización, grosor de pared) y diseño CAD (parámetros, cemento, revisión). 15 referencias
  verificadas en Crossref (DOI). Artículo para doctores «Cómo pedir una guía…» visible para el asistente de soporte
  (`ARTICULOS_CLIENTE`). La IA de la web (header.js, `?v=20261010` en todas las páginas) explica el mismo protocolo.
- ✅ **Acordeón bajo la indicación** (Alejandro: «aparece abajo sin verse; que sea acordeón debajo de su opción principal» y
  «¿no es lo mismo?»): el bloque de exoplan vive dentro del grupo «Planificación (exoplan)», justo debajo de sus botones, y
  solo se abre cuando hay sitios con «Planificación de implantes» (se quitó el botón repetido). **Varios implantes** (parcial):
  opción nueva en planificación y guía, se cotiza; sugerencia por número y arcada (1 → unitario; edéntulo → full arch /
  sobredentadura / híbrida; con dientes y 2 o más → varios). header.js `?v=20261010b`.
- ✅ Fuera del grupo «Planificación (exoplan)» las indicaciones «Diente ausente - plan de sustitución» y «Diente de soporte para
  guía quirúrgica» (Alejandro: «sobran»). Quedan Planificación de implantes y Plan de restauración. La ficha del caso conserva
  sus colores para pedidos viejos.
- ✅ **Barra interna** (Alejandro: «faltan opciones para hacer barra como la iBar de Blender», validado con exocad 3.3): en
  WorkParamsDB 3.3 la pregunta «¿Barra de diseño?» + «¿Material para barra?» (TI, TI_L, NP, NP_L, ZI, PEEK) está en Corona
  anatómica, Cofia anatómica, Póntico anatómico/reducido y Encerados. Ahí, bajo el material, «Barra interna» con esos materiales
  (sin copiar la opción asistente/experto de exocad). Va en la orden (`barra_interna` por diente) y en la ficha. Flujo split
  denture de 3.3: la barra se diseña dentro de la prótesis final.
- ✅ «Plan de restauración» (Smile Creator de DentalDB) confundía en Planificación: pasa a «Pónticos y mockup» como **«Diseño de
  sonrisa 3D»** (mismo precio sonrisa 3D, una vez por caso). En Planificación (exoplan) queda solo «Planificación de implantes».
- ✅ **Odontograma reorganizado** (Alejandro): un solo grupo **«Prótesis sobre implantes»** (tipo de implante de exocad para la
  corona o el póntico + barras y pilares que se diseñan solos; fuera la indicación falsa «Pilar de aditamiento», que usaba el
  tipo de trabajo de planificación); **«Guías y planificación (exoplan)»** después de toda la prótesis; fuera la caja «Diseño
  CAD · proceso de la orden»; «Copiar / Pegar / Limpiar» como opciones dentro del diagrama; guía sin «Ctrl/⌘» (texto claro);
  opciones en una sola línea con columnas automáticas según el ancho (menos scroll; en celular 2 columnas).
- ✅ **Datos del doctor al día + código de cliente** (`js/datos-doctor.js`, flujos de diseño, fresado e impresión): con sesión,
  el doctor ve su **código DR-####** arriba de sus datos y el código va en el WhatsApp del pedido. Si cambia WhatsApp, ciudad o
  especialidad, se le pregunta si quiere guardarlos como predeterminados («Sí» actualiza su propio `doctores_perfil`, RLS
  doctor_own_profile; «No» los usa solo en ese pedido y no vuelve a preguntar por ese valor). El equipo sin perfil no ve nada.
- ✅ Fuera **Corona prensada** y **Póntico prensado** (técnica de sobreinyección que no se trabaja; Alejandro: «quítala»). Guía del
  odontograma con el paso **Copiar, Pegar y Limpiar** (copiar un diente configurado y pegarlo en otro, o en varios con Ctrl).
  Desde aquí ya no se actualiza el artefacto del creador de órdenes: se valida en la web real.
- ✅ **Espacio aprovechado:** con dos columnas, «Material» va debajo del diagrama (antes quedaba un hueco grande y el material
  abajo de todo); en celular vuelve después de las indicaciones. «Diseño de sonrisa 3D» con el ícono de dentadura completa.
- 💡 **Decisión (7-oct):** primero perfeccionar el sistema propio; el SaaS para otros labs es después, pero se diseña
  pensando en eso (`docs/SAAS-MULTILAB-ETAPA1.md` queda como propuesta, sin SQL).

## 2026-10-07 (tarde)  (ES · EN técnico · PT Google · IA que crece · blog con fuentes de PubMed)

- ✅ **Selector de idioma ES · EN · PT (ambas webs; Alejandro no tenía)** — controlador en header.js (`_IDIOMA_CFG`):
  · **EN = traducción técnica hecha a mano** (odontología digital/CAD-CAM) de Envía tu escáner, Preguntas, Soporte y
    Portafolio (`/i18n/en.json`, ~450 textos PRODIGY / ~320 Alejandro). En las demás páginas EN lleva a su versión /en/
    (o a la portada en inglés): nunca más páginas mitad y mitad. ES en una página /en/ vuelve a su par en español.
  · **PT = traducción automática de Google** de la página completa (elemento de Google Translate + cookie googtrans;
    CSP ampliada: gstatic, translate.googleapis). Las marcas (PRODIGY, ALEJANDRO, Exocad…) se protegen (`translate="no"`):
    antes Google traducía ALEJANDRO → ALEXANDRE. El proxy translate.goog NO sirve: Cloudflare desafía al bot en PRODIGY.
  · Idioma del menú y pie = idioma de la página (`_phdrIdiomaPagina`). i18n.js lo respeta.
- ✅ Soporte: botón «Hablar con el asistente» centrado y con letra oscura (blanco sobre cian 1.9:1).
- 🟡 **IA que crece con lo que preguntan** — SQL pendiente: `sql/ia-conocimiento-2026.sql` (tablas ia_preguntas e
  ia_conocimiento, RLS solo admin, escribe solo el servidor). gemini.js (ambas, YA publicado y tolerante a que no
  existan): agrega las «respuestas oficiales» relevantes a las instrucciones y guarda la pregunta ANÓNIMA (borra correos,
  teléfonos, documentos, enlaces y «paciente Nombre»). Aviso «no escribas datos de pacientes» en chat y orbe + párrafo
  en la política de privacidad. Página `app/ia-conocimiento.html` (convertir preguntas en respuestas oficiales)
  YA publicada: si las tablas no existen muestra «falta correr sql/ia-conocimiento-2026.sql». El pre-push
  (audit-schema-live) tiene `TABLAS_PENDIENTES` = ia_conocimiento, ia_preguntas → solo avisa; **quitarlas de ahí
  cuando el SQL esté corrido**. El canal (chat/orbe/buscador) viaja en la cabecera `X-Canal`.
- ✅ **Blog: el cron del 6-oct «falló»** porque la IA inventó 6 de 6 referencias (bien descartado) y Gemini dio 503 en
  el otro tema. Ahora las fuentes salen de **PubMed** antes de escribir (artículos reales con resumen, de revistas de
  odontología/biomateriales, consulta por tema `PUBMED_Q`); la IA escribe SOLO con esas fuentes y las cita. Si un día no
  sale artículo, ya no es error (no llega correo de fallo).
- Versiones: header.js `v=20261007`, footer.js `v=20261007`, i18n.js `v=20261007`, orbe-ia.js / buscador-web.js `v=20261007`.

## 2026-10-07  (Soporte · idiomas · etiquetas rotas · un solo aviso de cookies)

- ✅ **Soporte: preguntas frecuentes rotas** — los botones se cerraban con `</div>`, así que cada pregunta quedaba
  dentro de la anterior y se salían del ancho; además tenían el fondo gris de botón. Arreglado + estilo.
  **Tarjetas de recursos compactas**: 3 por fila, ícono a la izquierda, texto en 2 líneas.
- ✅ **Etiquetas mal cerradas en toda la web** (detector nuevo, en ambas webs): calculadora (4 `</div>` de más que
  rompían la columna derecha), patient y revision-diseno (botones cerrados con `</div>`), index, seguimiento-caso.
  Alejandro flujo-diseño: 4 tarjetas de categoría mal cerradas + acordeón sin cerrar → el resumen de precios caía
  DEBAJO del formulario y solo 1 de 4 categorías quedaba en su grilla (página 3.275 px → 2.136 px). Ahora: 0 errores.
- ✅ **Alejandro flujo-diseño, pagos**: `TASA_COP_USD` declarada dos veces hacía fallar `pagos.js` entero (mismo
  error ya arreglado en PRODIGY, no portado); y las tasas de plataforma usaban `SUPABASE_ANON` inexistente.
- ✅ `stl-multi-viewer.js` (ambas): `requestIdleCallback(fn, 3000)` lanzaba error (precarga 3D nunca ocurría).
- ✅ **Idiomas** (auditoría por idioma de 43+40 páginas): en español solo quedaban frases en inglés de marca
  («YOU SCAN · WE DESIGN…», «Made in Colombia for the world», «PRECISION BY DESIGN · WORLDWIDE») → en español
  (con su versión EN/PT en i18n). Idioma por defecto: español (antes inglés si el navegador no era es/pt → páginas
  mezcladas). Páginas /en/: menú, pie y aviso en inglés (Alejandro) y PRODIGY fuerza EN en /en/.
  🔴 **Pendiente decisión**: en EN/PT, ~1.500 textos por idioma siguen en español en 41 páginas (las páginas solo
  tienen traducidos encabezados sueltos). Opciones en el chat.
- ✅ **Un solo aviso de cookies** por web (salían dos; el de header de Alejandro estaba en inglés). Queda el de
  footer.js; se respeta la decisión tomada en el viejo.
- Versiones: header.js `v=20261006d`, footer.js PRODIGY `v=20261006b` / Alejandro `v=20261006`, i18n.js `v=20261006`.

## 2026-10-06 (noche)  (SQL corrido · artículos sin fuentes borrados · buscador de la web + IA · Clarity con permiso)

- ✅ **SQL corrido por Alejandro** (funciones-definer-permisos + fabricacion-pago-verificado). Verificado desde fuera:
  las 7 vistas (pedidos_reales, doctors_inactivos…) dan «permission denied» al anónimo; las funciones de solo-servidor
  las usan Functions con SUPABASE_SERVICE_KEY (sin impacto).
- 💡 **Regla de Alejandro: solo artículos con referencias científicas reales** de revistas de odontología o fuentes de
  investigación serias. Borrados los que no tenían ninguna: PRODIGY 64→30, Alejandro 25→10 (fuera del sitemap; su
  enlace muestra «no encontrado» + noindex). Quitadas además referencias de revistas dudosas (Biosci Biotech Res
  Comm, J Healthcare Eng, Applied Sciences). Generadores: filtro de revista (`_revistaValida`), piden 6 referencias de
  estudios clásicos/revisiones con título exacto, y descartan el artículo con menos de 2 reales.
- ✅ **Buscador de la web + IA en el menú** (lupa, también en celular; Ctrl+K o «/»; en /app sigue el de casos):
  `js/buscador-web.js` muestra páginas y artículos mientras escribes (`buscar-indice.json`, generado por
  `tools/indice-busqueda.mjs` y por el cron del blog) y con Enter pregunta a la IA con el orbe. También dentro de
  /soporte. `orbe-ia.js` ahora es montable (`window.OrbeIA.montar`). Ojo: `js/buscador.js` es el buscador de CASOS
  del panel (otro archivo).
- ✅ **Portafolio**: filtro por material y orden (Destacados · Más recientes · Más fotos).
- ✅ **Clarity se queda, pero solo con permiso**: carga únicamente con las cookies analíticas aceptadas (o al pulsar
  «Aceptar»); antes grababa a todos aunque el aviso dice que se puede rechazar.
- Versiones: header.js `v=20261006c`, footer.js `v=20261006`, orbe-ia.js `v=20261006b`, buscador-web.js `v=20261006`.

## 2026-10-06 (tarde)  (Referencias reales · orbe IA en el Centro de Ayuda · flujo en Envía tu escáner · portafolio v2)

- 🔴→✅ **Referencias científicas inventadas por la IA.** Mostraban «undefined» (la IA las escribe como texto y la
  página esperaba campos). Al verificarlas en Crossref: de 323, solo 60 existen (22 con su DOI correcto + 38 reales
  con DOI equivocado, corregido por título + autor). El resto citaba DOIs de otros artículos o inexistentes →
  quitadas. Las 60 quedan reconstruidas con los datos oficiales (autores, revista, año, DOI). 32 artículos de
  PRODIGY y 15 de Alejandro quedan sin referencias (la sección se oculta). 💡 Su TEXTO también lo escribió la IA:
  revisar o despublicar esos artículos.
  Los generadores ahora verifican cada referencia en Crossref antes de publicar; con menos de 2 reales el artículo
  NO sale (`verificarReferencias`, MIN_REFS_REALES). `renderRefs` acepta texto u objeto y escapa todo.
- ✅ **Orbe IA** (js/orbe-ia.js, gemelo): el buscador de /preguntas filtra mientras escribes (ahora por todas las
  palabras, sin tildes) y con Enter le pregunta a la IA: esfera de puntos que «piensa», luego la respuesta palabra
  por palabra + «Hablar con una persona». Usa `window._phdrPreguntaIA` (header.js → /api/gemini, mismo contexto del
  chat). Port en JS puro del componente React de 21st.dev (ADR-001: sin React/Tailwind/TS).
- ✅ **Flujo de escaneos** (js/flujo-escaneos.js, gemelo) en el hero de Envía tu escáner: líneas que convergen al
  laboratorio con «archivos» de colores; tocar abre una onda. Líneas en capa estática, solo visible, idle, reduce-motion.
  En Alejandro reemplaza la cinta aether de esa página.
- ✅ **Portafolio v2**: filtros justo bajo el menú (antes tapados), en celular una fila deslizable y no pegajosa;
  fotos 4:3 con brillo de carga, contador de fotos, sin texto de relleno, 2 columnas en celular.
  **Caso v2**: portada grande que abre la galería, visor 3D Exocad bajo demanda (computador: al acercarse; celular: al
  tocar «Ver diseño en 3D» — antes bajaba varios MB al abrir y atrapaba el scroll), alto del visor según pantalla,
  deslizar con el dedo en la galería.
- Versiones: header.js `v=20261006b`, orbe-ia.js / flujo-escaneos.js `v=20261006`, articles.js `v=20261006`.

## 2026-10-06  (Blog sin artículos en blanco ni repetidos · modo claro legible · cargas más rápidas · 50/50)

- ✅ **Blog PRODIGY: los 82 artículos abrían EN BLANCO desde jun-2026** («getArticle is not defined»). El generador
  automático reescribe `articles.js` completo y borró las funciones que vivían al final del archivo. Ahora viven en
  `js/articulos-util.js` (cargado por journal.html y article.html), fuera del alcance del generador.
- ✅ **Artículos repetidos** (mismo tema publicado 2-3 veces): PRODIGY 82→64, Alejandro 40→25 (queda la versión más
  reciente de cada tema; respaldo en git). Los enlaces viejos redirigen a la versión vigente del mismo tema y salen del
  sitemap. Causa: `pickTopics` buscaba un campo `slug` que no existe → nunca filtraba. Ahora (ambos generadores) un
  tema no se repite antes de 120 días, primero van los nunca publicados, y si un tema vuelve a salir REEMPLAZA al
  anterior (un artículo por tema). `readExistingArticles` evalúa el archivo completo (la regex cortaba en el primer `];`).
  💡 Temas libres hoy: PRODIGY 11, Alejandro 4 → cuando se acaben, el cron no publica hasta que un tema cumpla 120 días
  (o se agreguen temas a TOPIC_POOL).
- ✅ **Portafolio: la página 2 quedaba en blanco** (ambas webs). `animations.js` animaba las tarjetas con
  `gsap.from(opacity:0)` y al cambiar de página las nuevas quedaban invisibles. Quitado (las tarjetas ya tienen su
  propia entrada). Paginador: el botón deshabilitado tenía dos `style` (no se veía apagado) y la página activa era
  magenta claro con letra blanca.
- ✅ **Listas desplegables blancas con letra blanca** (Windows/Chrome, p. ej. calculadora de ahorro en diseño remoto):
  regla común para las opciones (`:where(select) option` fondo #121a26) en header.js y reportar-problema.js.
- ✅ **Modo claro**: Alejandro tenía su modo claro viejo (variables sueltas → textos blancos sobre blanco); ahora usa el
  mismo de PRODIGY (inversión única). Nuevo corrector de contraste solo en modo claro (header.js): los textos de acento
  que quedaban en pastel (2-4:1) se ajustan hasta AA y se restauran al volver a oscuro. Medido por píxeles en 12 páginas
  a 375 px: textos que fallaban SOLO en claro 143→43 (el resto son números decorativos con degradado).
- ✅ **Menú, barra de acceso, «Haz tu pedido» y pie en inglés/portugués** (PRODIGY): antes quedaban en español al
  elegir EN/PT. Diccionario en header.js; también el aviso «Diseño 24h · Fabricación…».
- ✅ **Ley 50/50**: «Pagas solo cuando apruebas» (diseño remoto, ambas webs) → «50% para iniciar · 50% contra entrega».
- ✅ **Soporte Alejandro**: los 4 canales en un renglón en escritorio (2 en tableta, 1 en celular) — menos scroll.
- ✅ **Botones magenta con letra blanca** #D946A6 (3.9:1) → #B0267F (6.1:1) en 128 bloques / 90 archivos (ambas webs).
- 🟡 **Carga**: Font Awesome sin bloquear (7 páginas + flujos), PayPal SDK fuera del `<head>` de flujo-diseño,
  supabase/auth-guard/reportar con `defer` en flujos de PRODIGY (en Alejandro flujo-diseño NO: exige sesión inline),
  ícono del hero en SVG (era la imagen LCP vía fuente de íconos). Medir en vivo con Lighthouse.
- ✅ **Google Analytics contaba DOS visitas por página** en 30 páginas de PRODIGY y 14 de Alejandro (cada página traía
  su propio `<script>` de GA y header.js lo volvía a configurar). Ahora header.js es el único cargador: crea la cola
  de gtag al instante (el botón «Aceptar cookies» funciona aunque GA no haya bajado), reaplica el consentimiento ya
  dado (antes volvía a quedar «denied» en cada página) y pide gtag.js (190 KB) + Clarity DESPUÉS del evento load.
  💡 Desde hoy las visitas en GA bajan ~a la mitad: no es menos tráfico, es el conteo real.
- ✅ **Globo de marcas del inicio** (orbiting-ecosystem.js, ambas webs): redimensionaba el canvas 60 veces por
  segundo y giraba aunque no se viera (2 s de CPU en Lighthouse). Ahora se arma al acercarse, gira solo visible.
- ✅ supabase-js fijado a 2.110.2 con integridad (SRI) en envía-tu-escáner (ambas), envía-alineadores y
  escáner a domicilio (antes `@2` sin versión: más lento y sin verificación).
- 📏 **Lighthouse móvil (simula 4G lento + CPU ×4)**: flujo-diseño LCP 9.1→6.2 s. En una conexión normal
  (medido sin simulación) todas las páginas pintan el contenido en 0.7-0.9 s.
- Versiones: header.js `v=20261006`, orbiting-ecosystem.js `v=20261006`, footer.js / reportar-problema.js `v=20261002n`, animations.js `v=20261002`,
  articles.js / articulos-util.js `v=20261002`, articles-ac.js `v=20261002`.

## 2026-10-02  (Pulso clicable · ruta del caso pública · correos de acceso por marca · DMARC Alejandro)

- ✅ **Lighthouse móvil (8 páginas en producción) + revisión estática de buenas prácticas móviles.** Antes: rendimiento
  61-81 (LCP 3.5-9 s), accesibilidad 91-98, SEO 100 (seguimiento 66 = noindex a propósito), prácticas 54-57 en PRODIGY
  (100 en Alejandro: la diferencia es Microsoft Clarity + Google signals). Arreglado: three.js (~250 KB) ya no se
  descarga al abrir «Envía tu escáner» (solo al elegir un STL; verificado) ni se precarga en celular en los flujos
  (stl-multi-viewer v=20261002); respaldo de fuente con medidas de Inter en el inicio de Alejandro (CLS 0.16);
  `theme-color` en 22 páginas; 23 campos de datos de OTRA persona con `autocomplete="off"` (el navegador ponía el
  nombre del doctor como paciente) y 3 de WhatsApp con teclado numérico (`type=tel`).
  Medido después: inicio de Alejandro CLS 0.16→0 (rend 66→71); «Envía tu escáner» LCP 5.6→4.2 s (rend 63→70);
  flujo-diseño LCP 9.1→7.8 s. Fuente de respaldo también en «Envía tu escáner» (salto por carga de fuente).

- ✅ **Accesibilidad para VER CASOS en el celular** (axe-core WCAG 2.2 AA a 375 px, con caso simulado): seguimiento,
  revisión del diseño, panel del cliente, portafolio y caso (ambas webs). Arreglado: «Estado de producción» (7 pasos
  en una fila → los últimos fuera de la pantalla) ahora en grilla de 4; sin «Haz tu pedido» flotante en el
  seguimiento; «Consultar mi caso» solo ícono en celular + espacio abajo para no tapar; errata `1rem.` que anulaba su
  estilo; ~25 páginas con los botones flotantes (subir/tema/WhatsApp) SIN estilos (3 botoncitos de 14 px al final) →
  estilo común `:where()` en header.js y ocultos en celular; idioma más grande; textos legales con contraste AA
  (footer.js + 6 páginas); nombres accesibles (inicio en revisión, WhatsApp en caso de Alejandro, comprobante en el
  panel); «Aprobar diseño» con magenta más oscuro (4.5:1); cierre de modal y «Cerrar sesión» del dock con área de
  toque ≥32 px; mover.html ya deja ampliar. Resultado: 0 fallas axe salvo los botones magenta con letra blanca
  (3.9:1, decisión de marca). header.js v=20261002c · footer.js / rol-actual.js v=20261002.

- ✅ **Vigía de seguridad diario** (`functions/api/vigia.js`): desde el servidor, con la anon key pública, revisa 19
  tablas, 6 vistas, 19 funciones que leen y 8 carpetas privadas + la salud de servicios externos. Lo corre una vez al
  día el cron de SLA (alerta-sla.js) y si algo falla deja «🛡️ Vigía: N problemas» en la campana del admin. También
  en el panel de pruebas (botón «Vigía del servidor» y dentro de «Revisar todo»). Solo lee. Va en 2 invocaciones
  (`?parte=datos|funciones`): en una sola superaba el límite de 50 llamadas de Cloudflare y tumbó una corrida del
  cron (500, ya corregido). Corrida manual verificada: `vigia: {ok:false, problemas:5}` → los que cierra el SQL
  pendiente de funciones definer; quedó el aviso en la campana.
- 🟡 `sql/funciones-search-path-2026.sql` (opcional, bajo riesgo): fija `search_path = public, extensions` en las 34
  funciones que marca el asesor (mismo comportamiento que hoy).
- ✅ Deriva del núcleo compartido revisada (audit-nucleo, 18 archivos): solo configuración por marca (CORS, nombres,
  correos, rutas del panel) y estilo; ningún arreglo de seguridad faltante en Alejandro.

- ✅ **Auditoría móvil completa (360 px, código actual): 97 públicas + 58 /app (sesión simulada) en las dos webs.**
  Arreglado: scroll lateral en flujo-impresion (mismo `1fr` que fresado; tarjetas de material de 36 px → 2 columnas;
  css/flujo-impresion v=20261002), flujo-lab, nosotros (grilla de 4 puntajes fija), inicio de Alejandro (pasos con
  `repeat(4,1fr)` en línea), diseno-remoto ×2 (select que no encogía), app/agregar-caso, app/reportes-web ×2,
  app/metricas ×2, login ×2 (cifras que no cabían). Campos <16 px (zoom del iPhone): regla común inyectada al inicio de
  js/reportar-problema.js (carga en casi todas las páginas de ambos sitios; v=20261002) + reportes-web y
  escaneo-fotogrametria. Quedan a propósito: mapa-sitio (diagrama desplazable), orden-produccion (hoja imprimible),
  abanico de /links. Pendiente aparte: deriva del núcleo compartido (audit-nucleo: 18 archivos con diferencias).

- ✅ **Revisión en celular (390 px, producción, 21 páginas de las dos webs):** la cabecera compartida dejaba SOPORTE,
  tema, IA y HAZ TU PEDIDO fuera de la pantalla (cortados) y el aviso «Diseño 24h…» cortado → ≤900 px se ocultan
  (están en el menú ☰ y el botón flotante), ≤640 px también el aviso. `flujo-fresado`: el formulario medía 446 px
  (scroll lateral) porque `.container` usaba `1fr` y la grilla de materiales trae `repeat(6,1fr)` en línea → 6 tarjetas
  de 48 px; ahora `minmax(0,1fr)` y 2 columnas en celular. header.js v=20261002 (PRODIGY) / 20261002b (Alejandro).
- ✅ **Auditoría runtime de páginas** (audit-live): PRODIGY 97 páginas, Alejandro 60 → sin errores JS ni 4xx reales
  (solo /api/health-check 404 en el servidor local, normal). audit-live ya no recorre las carpetas de agentes.

- 🔴→🟡 **Fabricación cobrada sin verificar (auditoría de funciones públicas):** el «ya pagué» del doctor dejaba
  `cotizacion_fab_estado = pago_confirmado` y el trigger `enrutar_diseno_aprobado` lo toma como PAGADO → al aprobar,
  el caso iba solo a producción sin que nadie verificara. El comprobante además pisaba la cotización con el monto del
  doctor, y un doctor con sesión podía marcar `fabricacion_pagada` directo. `sql/fabricacion-pago-verificado-2026.sql`
  (pendiente): «ya pagué» → `pago_enviado`, el trigger de protección bloquea esos campos a clientes, nace sin pagar.
  Panel (Fabricación): nueva tarjeta «📩 El cliente avisa que pagó» para verificar; revision-diseno muestra
  «Pago en verificación» también con `pago_enviado` (antes los comprobantes no aparecían en ninguna columna).
- Menores anotados (sin arreglar): textos sin límite en prodigy_rd_log/_set_pais/_solicitar_fab_internacional, URL
  de comprobante libre en el aviso al equipo, el cupón devuelve el correo del referidor, precio del pedido lo manda
  el navegador (conocido: alerta de precio + verificación manual).

- 🔴→🟡 **Auditoría de funciones SECURITY DEFINER** (asesor de Supabase: 80 ejecutables por anónimo; revisadas con
  código + prueba anónima en producción). Graves: `generar_url_firmada` (enlace firmado a CUALQUIER archivo del bucket
  privado `casos`), `prodigy_crear_revision_token` (guardia rota → anónimo podía crear token y APROBAR diseños),
  `prodigy_clv_doctores` (sin guardia: correos e ingresos por doctor), funciones que BORRAN/purgan sin guardia
  (`limpiar_pedidos_prueba`, `prodigy_purgar_stl_vencidos`, expirar cotizaciones, limpiar campana). Además el dashboard
  de Alejandro, embudo, top doctores, inventario… legibles sin sesión. `sql/funciones-definer-permisos-2026.sql`:
  reescribe en la BD la guardia rota (mismo patrón NULL) en todas, guardia a 4 sin guardia, quita EXECUTE a anon (y a
  authenticated en las de servidor) y pasa a `security_invoker` las 7 vistas SECURITY DEFINER (pedidos_reales daba
  correo/teléfono/paciente/precio de todos los pedidos al anónimo). Pendiente de correr. Panel de pruebas: 11 funciones
  más en la prueba anónima.

- ✅ **Decisiones de Alejandro (2-oct, SQL v2 corrido y verificado):** cada negocio independiente → las 5 métricas `prodigy_*` solo cuentan
  `negocio = prodigy` (antes sumaban Alejandro CAD/CAM); contabilidad SÍ las ve; calidad solo tiempos de entrega;
  Mayra (alineadores) NO. `sql/fix-guardia-metricas-2026.sql` v2 (archivo canónico, re-correr). `calidad.html`
  mostraba 4 tarjetas «—» (leía campos que la función nunca tuvo) → ahora días por servicio hasta calidad.
  `taller.html`: contadores con estados reales (empacados/por despachar · aprobados en calidad · en terminado y maquillaje).

- ✅ **Limpieza:** `diseno-remoto.html` mostraba siempre «— casos en producción» (style duplicado anulaba el
  display:none) y el contador leía `pedidos` como anónimo (ya cerrado) → quitado. `/api/wa-auto` eliminado en ambos
  repos (nadie lo llamaba; CallMeBot sin clave). PENDIENTES.md con el resumen del 2-oct arriba.

- ✅ **Primer informe del panel de pruebas con sesión admin: 75 ✅, 0 ❌.** Lo que no podía ver (tablas vacías) lo
  revisé en las políticas y encontré:
  - 🔴→✅ **`pedidos`: política `anon_diseno_review_select`** (SQL corrido 2-oct: 0 políticas anon, funciones listas) — cualquiera sin sesión listaba TODOS los pedidos en
    revisión con todas sus columnas (paciente, correo, teléfono, precio, NIT). Hoy vacía. La usaba solo «fabricar
    desde el diseño» (flujo-fresado/impresión ?from_diseno). `sql/pedidos-acceso-anon-2026.sql`: RPC
    `pedido_para_fabricar(uuid)` (solo código, paciente y STL de ESE pedido) + DROP de la política + RPC admin
    `auditoria_acceso_anon()` para que el panel detecte políticas abiertas aunque la tabla esté vacía. El front
    (flujos + panel) queda en commit local hasta que se corra el SQL (lo exige audit-schema-live).
  - ✅ `push_subscriptions`: `push_select_own` (anon, true) dejaba leer todas las suscripciones y los INSERT con
    `true` dejaban registrarse con el user_id de otro (recibir sus notificaciones). `sql/push-suscripciones-2026.sql`
    (corrido 2-oct, verificado: anon no lee ni inserta con user_id ajeno); seguimiento-caso (ambos repos) guarda con insert simple.
- ✅ **WhatsApp «Hola Dr. Dr.»:** si el nombre ya trae Dr./Dra./Doctor(a) ya no se repite (ambos repos).

- ✅ **Panel de pruebas: «Revisar todo y generar informe»** → informe Markdown (primero lo que falla) para copiar o
  descargar .md; opción de incluir las que escriben (STL de 1 KB que se borra, correo, IA). Listas desplegables con
  contraste (salían blancas). SQL de métricas corrido: anon ya no puede (verificado).
- ✅ **IA de redes:** `gemini-2.0-flash` ya no respondía (502) → modelos 2.5 con respaldo, sin "pensar".
- ✅ **Salud del servidor:** 3 falsas alarmas (ipapi 429, Wikipedia sin User-Agent, Factus 403) ya cuentan como "responde".
- ✅ **Panel de pruebas (`app/pruebas-carga.html`) rehecho:** 4 pruebas (seguridad, módulos, foto antes/después) NUNCA
  corrían: su código estaba dentro de `<script src="panel-tips.js">` (el navegador ignora el contenido). Nuevo botón
  «Revisar todo» (no escribe ni gasta cuota) con resumen ✅/⚠️/❌; subida con tope 50 MB, buckets reales (no existía
  `disenos-cad`) y borra la prueba; funciones nuevas (atrasados, tiempo por etapa, transportadora); 19 tablas;
  seguridad como anónimo (tablas comparando con lo que ve el admin, funciones, archivos, endpoints, vista);
  WhatsApp (bandeja + texto por estado sin enviar); seguimiento público sin datos personales; correo de prueba;
  guía de cobros honesta (antes marcaba ✅ cosas sin configurar).
- ✅ **`/api/revision-notify` cerrado:** era abierto (cualquiera mandaba correo a gerencia + WhatsApp con el texto que
  quisiera, y el botón de pruebas mandaba uno REAL). Ahora exige el token de revisión recién usado de ese pedido, toma
  código/doctor/notas de la BD y avisa una sola vez por token. `revision-express.html` manda el token.
- ✅ **`/api/social-copy`:** aceptaba solo `ADMIN_SECRET` (no existe) → el generador del panel siempre daba 401. Ahora
  admin con sesión o cron.
- 🔴→🟡 **Fuga en métricas (la cazó el panel de pruebas):** las 5 funciones `prodigy_*` (semana, ingresos, top,
  forecast, tiempos) tenían la guardia `IF NOT (rol IN … OR email IN …)`: sin sesión (o cliente sin rol) da NULL y NO
  bloquea → un anónimo leía el dashboard con ingresos. `sql/fix-guardia-metricas-2026.sql` (guardia a prueba de NULL
  con `es_admin_lab()` + quita EXECUTE a anon). Pendiente que Alejandro lo corra.
- ✅ **`/api/health-check`:** las alertas (correo + WhatsApp) salen como máximo 1 vez por hora (soporte.html lo llama
  en cada visita).

- ✅ **Pulso del laboratorio:** cada etapa (y «Esperan al doctor») es un botón que filtra la tabla de pedidos;
  «Quitar filtro» o tocarla otra vez la limpia; si el panel repinta la tabla (Actualizar/sus filtros) se suelta solo.
- ✅ **envia-tu-scanner:** títulos de sección centrados; nueva «Así avanza tu caso dentro del laboratorio» (9 etapas,
  la del doctor en dorado), pulso CSS solo visible en pantalla y arrancado en idle; en celular, lista vertical.
- 🟡 **Correos de acceso por marca:** `docs/correos-auth/` (4 plantillas Go: dorado Alejandro / magenta PRODIGY según
  `user_metadata.negocio` o el dominio de regreso). Falta pegarlas en Supabase (LEEME.md). Alejandro: login y header
  ya mandan `negocio` + `emailRedirectTo` al registrarse.
- ✅ **DMARC alejandrocadcam.com → `p=quarantine`** (sin buzones en el dominio; solo Resend envía, DKIM alineado).
  Redeploy de Alejandro para tomar `RESEND_API_KEY`/`FROM_EMAIL`.

## 2026-10-01 (tarde)  (WhatsApp que sí llega · seguimiento con el estado real · laboratorio 3D v5)

- ✅ **Cuentas implícitas en el servidor (todos los flujos):** envia-alineadores, flujo-fresado y flujo-impresión ya no
  hacen `auth.signUp` en el navegador con una clave que mandaban por WhatsApp al número que escribiera cualquiera;
  llaman a `/api/cuenta-implicita` (origen `alineadores` → solicitudes_scanner; `pedido` → pedidos sin sesión, código
  de los últimos 15 min). Clave aleatoria solo al correo. Correo validado estricto (va en filtro PostgREST).
  `/api/send-email` sin sesión ya no acepta nada (la bienvenida sale solo desde el servidor con CRON_SECRET).
  Alejandro: mismo endpoint propio (usaba una clave FIJA en el código; verificado: 0 cuentas con esa clave).

- 🟡 **Pulso del laboratorio (panel interno, pestaña Pedidos):** tarjeta «en vivo» inspirada en un componente React de
  pipeline de agentes, rehecha en vanilla JS + SVG (`js/pulso-lab.js`, sin React/Tailwind — ADR-001). Datos reales:
  casos por etapa (Recepción → Diseño → Producción → Por despachar / En camino / Entregados hoy), desglose fresado ·
  impresión · maquillaje, cuántos esperan al doctor, teletipo con los últimos cambios de etapa (`pedido_bitacora`),
  WhatsApp por enviar (→ bandeja) y atrasados (→ métricas). Los puntos solo corren por tramos con casos; quieto con
  «reducir movimiento»; se pausa con la pestaña oculta; cada 60 s. En celular, fichas en vez del diagrama.

- ✅ **Turno del doctor en el seguimiento (ambos repos):** si el caso espera al doctor, aparece un recuadro dorado con qué hacer
  y un botón: aprobar el diseño → su panel de cliente (`login?redirect=/app/client-panel.html#aprobar=COD`); archivo con
  error o pregunta → WhatsApp. En el panel, `#aprobar=COD` pone ese caso primero en el aviso y lo muestra en pantalla.
  El aviso «Tu revisión está pendiente» ya no sale con CAMBIOS_SOLICITADOS (ese turno es del diseñador). Alejandro: el
  botón del aviso abre la aprobación (antes llevaba a «caso no encontrado»).
- 🟡 **Laboratorio 3D v6:** vuelve a mostrar todo el laboratorio (las estaciones fuera del recorrido quedan atenuadas),
  microscopio junto a la cámara en Calidad, botón «Revisar y aprobar en mi panel».
- ✅ 🔴 **Cuenta del doctor en «Envía tu escáner» creada en el SERVIDOR** (`/api/cuenta-implicita`): antes la página la
  creaba con `auth.signUp` y el navegador conocía la clave (cualquiera podía abrir una cuenta a nombre del correo de otro
  doctor y quedar con sesión). Ahora solo si ese correo acaba de dejar la solicitud (15 min), la clave temporal la genera
  el servidor y SOLO va al correo; si ya tenía cuenta no se toca. Pendiente igual en envia-alineadores, flujo-fresado,
  flujo-impresion y el escáner de Alejandro.
- ✅ Correos: botones con texto blanco en Gmail; llamadas internas entre funciones con CRON_SECRET (sin límite por IP).
- ✅ Cloudflare (vía la conexión MCP, a pedido de Alejandro): `STAFF_n_APIKEY/PHONE` pasadas a **Secret** en los dos
  proyectos, mismos valores; verificadas las 13 y 7 variables después del cambio.
- ✅ **Resend en Cloudflare (PRODIGY):** `RESEND_API_KEY` (Secret, solo envío, dominio prodigylabdental.com) y `FROM_EMAIL`
  agregadas el 1-oct. Botón «Enviarme un correo de prueba» en Configuración → Verificar edge functions.
  🟡 Alejandro: falta verificar `alejandrocadcam.com` en Resend (no tiene sus DNS) y su clave aparte.
- 🔴 **La web NO envía correos:** `cf pages get` confirma que en Cloudflare no existe `RESEND_API_KEY` (ni `FROM_EMAIL`).
  Pasos en `PENDIENTES-DNS-EMAIL.md` §4–5 (clave en Cloudflare + SMTP de Supabase para el reset).
- ✅ **Casos atrasados:** `sql/casos-atrasados-2026.sql` (🟡 falta correr) → Métricas muestra «Atrasados ahora» (más del
  doble de la mediana de su etapa) y el cron de SLA deja UN resumen diario en la campana del admin.
- ✅ **Alejandro: correos arreglados y cerrados** (paridad): su `send-email` exigía una clave secreta que el navegador
  nunca manda → no salía ningún correo. Ahora: admin con sesión → a cualquiera; cliente → a sí mismo; sin sesión → solo
  la confirmación de un pedido recién creado (texto del servidor, una vez por pedido).
- ✅ 🔴 **Correo abierto cerrado:** `/api/send-email` dejaba a CUALQUIERA mandar correos a cualquier dirección con el
  remitente de PRODIGY (relevo de spam/phishing a nuestro nombre). Ahora: equipo con sesión → a cualquier doctor;
  cliente → solo a sí mismo; sin sesión → solo la bienvenida de «Envía tu escáner» a un correo con solicitud de los
  últimos 15 min y con el texto armado en el servidor. Paneles de diseño, producción y mensajero y `emailnotif.js`
  mandan su sesión. (Alejandro ya exigía clave.)
- ✅ **Rastreo de guía** (Servientrega, Coordinadora y TCC directo; otras → búsqueda) en el WhatsApp y en el 3D.
- ✅ **Mensajero:** su ruta es solo lo que va en moto; arriba ve «Van por transportadora». **Métricas:** «Tiempo por
  etapa» (bitácora de cambios) para ver dónde se atrasa la producción, incluido Terminado y maquillaje.
- ✅ **Panel de producción:** el WhatsApp muerto (nunca tuvo el teléfono) queda en manos de la Bandeja; los correos
  ahora sí leen el correo del pedido y van con la sesión del equipo.
  🟡 Falta correr `sql/rastreo-tiempos-2026.sql` (dos funciones de solo lectura).
- ✅ **Estado EN_ACABADO «Terminado y maquillaje»** (decisión: lo marca fresado): columna y botón en el panel de
  producción (fresado/lab) y en operación; agregado a las listas de producción (portal, contabilidad, inventario, panel
  interno, buscador), a la Bandeja y a los WhatsApp. `docs/CONTRATO-ESTADOS.md` actualizado.
- ✅ **Despacho por transportadora** (otra ciudad): opción 🚚 en Despachos con empresa y guía; el caso queda en
  camino, el WhatsApp lleva la guía, el 3D muestra el camión y se marca «Entregado» desde Despachos de hoy.
  🟡 Falta correr `sql/envios-transportadora-acabado-2026.sql` (columnas en despachos + cola + seguimiento).
- ✅ 💡 **Supabase en plan GRATIS → máximo 50 MB por archivo** (confirmado en Storage → Settings, 1-oct). Antes la web
  dejaba elegir archivos de hasta 500 MB y fallaban al subir. Ahora `formatos.js` y `upload-guard.js` (ambos repos) avisan
  ANTES de subir y sugieren ZIP o enlace de Drive/WeTransfer; alineadores 100→50 MB; preguntas frecuentes corregida.
  Si se pasa a Pro: subir `LIMITE_PLAN_MB` en `js/formatos.js` y el 50 de `js/upload-guard.js`.
- ✅ **Bandeja de WhatsApp fase 2** (🟡 falta correr `sql/avisos-whatsapp-fase2-2026.sql`): cola también para Alejandro
  CAD/CAM (su propia bandeja y su `notify-wa` de solo diseño); campana a secretaría cuando entra un aviso dorado;
  el seguimiento devuelve `foto_entrega` (foto del mensajero) y el 3D la muestra en «Entregado».
- ✅ **Laboratorio 3D en vivo** (aprobado v9): `/seguimiento-caso` muestra «Así va tu caso en el laboratorio» con la
  estación real del caso (`js/laboratorio-3d.js`, se carga solo al mostrar un caso; sin WebGL queda la barra de pasos).
  Reglas en UN archivo: `js/caso-etapas.js` (tipo de trabajo por `flujo` o prefijo CAD-/PROD-/LAB-, estado → estación y
  turno). En celular el estado va debajo del lienzo. Portal del cliente: «Ver en el laboratorio».
- ✅ **Bandeja de WhatsApp** (`app/bandeja-whatsapp.html`, secretaría/admin/operación): cada cambio de etapa de un caso
  de PRODIGY encola un aviso (`avisos_whatsapp` + trigger); la secretaria lo envía con el número de PRODIGY en dos clics.
  Antes solo diseño y operación avisaban (fresado, calidad, despacho y reparto nunca). Los dorados (aprobar diseño,
  reenviar archivos) van primero. Los paneles ya no abren WhatsApp si el aviso quedó en la bandeja. 🟡 Falta correr
  `sql/avisos-whatsapp-2026.sql` (después de `sql/storage-permisos-2026.sql`).
- ✅ 🔴 **Permisos de archivos** (`sql/storage-permisos-2026.sql`, 🟡 falta correr): `dental-cases` y `pedidos-archivos` se
  podían listar y bajar sin sesión; portafolio se subía con `user_metadata`; evidencias abiertas a cualquier registrado;
  una política sin bucket dejaba subir a cualquier bucket. Faltaban los buckets `diseno-archivos` y `prodigy-files`
  (fallaban comprobante y fotos del portal, fotos de la revisión y la subida masiva). Buckets hoy casi vacíos (334 MB,
  todo portafolio): se cierra antes de que haya archivos de pacientes.
- 🟡 **Laboratorio 3D v8–v9:** estaciones Empaque → Reparto (moto, o camión si va por transportadora) → Entregado
  (consultorio con sillón); microscopio y cámara en Calidad.
- 💡 **BSS en pausa** (decisión de Alejandro): solo PRODIGY y Alejandro CAD/CAM. `audit-nucleo` ya no lo compara.
- ✅ 🔴→✅ **WhatsApp "Tu diseño está listo" nunca salía desde el panel de diseño:** `notify-wa` no tenía mensaje para
  `REVISION_CLIENTE` (respondía «sin mensaje»). Agregados además EN_DISENO, CAMBIOS_SOLICITADOS, ERROR_STL, EN_IMPRESION.
- ✅ 🔴→✅ **El enlace del WhatsApp decía "caso no encontrado":** iba a `seguimiento-caso?pedido=COD` sin la llave del caso.
  Ahora, si llama alguien del equipo (sesión verificada, roles de `app_metadata`), el enlace lleva `&key=`; sin sesión, va al portal.
  Los 3 paneles (diseño, operación, interno) mandan su sesión. Números de 10 dígitos colombianos → se antepone 57.
- ✅ **WhatsApp oficial (Cloud API de Meta) listo e inerte:** `notify-wa` envía solo con plantillas aprobadas si existen
  `WA_TOKEN` + `WA_PHONE_ID`; si no, abre wa.me como siempre. Pasos y textos de plantillas: `docs/WHATSAPP-OFICIAL.md`.
- ✅ **Seguimiento público (ambos repos):** usaba el enum `estado` → casi todo salía «Recibido» (uno despachado también).
  Ahora usa `estado_operativo` (en cuanto se corra el SQL) y el dueño con sesión ve su caso aunque el enlace no traiga
  la llave (botón «Ver» del portal, que antes daba «no encontrado»). La actualización cada minuto ya manda la llave.
- 🟡 **SQL pendiente de correr:** `sql/seguimiento-estado-operativo-2026.sql` (agrega `estado_operativo` a `buscar_pedido_publico`).
- 🟡 **Laboratorio 3D v5 (vista previa, no integrado):** estaciones según el código (CAD- solo diseño · PROD- fresado o
  impresión · LAB- completo), estación nueva Terminado (maquillaje, glaseado, ajuste), cámara de fotos en Calidad,
  bandeja en dorado cuando el turno es del doctor. Propone el estado nuevo `EN_ACABADO`.

---

## 2026-10-01  (Arquitectura · skills de agentes · herramientas de pruebas)

- ✅ 💡 **ADR-001 — monolito modular por producto + núcleo compartido.** `ARCHITECTURE.md` reescrito
  (estaba en jun-2026): decisión vs monolítica / multi-repo / microservicios / hexagonal / por módulos,
  9 módulos de negocio, tabla "¿dónde va esto?", deuda por etapas. Medido: 36 JS en común con Alejandro
  (12 idénticos, 24 con diferencias) y 14 functions (13 con diferencias); push enviado desde 2 runtimes.
- ✅ **Skills propias** (versionadas): `prodigy-arquitectura`, `prodigy-cambio-bd`, `prodigy-publicar`,
  `prodigy-preview-visual` en `.claude/skills/` y `.agents/skills/` (`node tools/sync-skills.mjs`).
- ✅ **Skills de terceros** (no versionadas, en `skills-lock.json`): skill-creator (Anthropic), find-skills
  (Vercel), supabase + supabase-postgres-best-practices (Supabase), web-design-guidelines (Vercel),
  playwright-cli. `.gitignore` solo deja pasar `prodigy-*`; `_middleware.js` bloquea `/.claude/`,
  `/.agents/` y `/skills-lock.json`.
- ✅ Instalados globales: `@playwright/cli` 0.1.22 (+ Chromium, Firefox, WebKit) y `@testsprite/testsprite-cli` 0.13.0.
- 🟡 **TestSprite**: falta `testsprite setup` con la API key de Alejandro (servicio en la nube).
- 🟡 **MCP Supabase** solo lectura agregado en local: falta autenticar en `/mcp`.
- ✅ 🔴→✅ **Enlace ajeno en WhatsApp a clientes:** los mensajes "Diseño listo" y "Caso entregado" del panel
  interno llevaban a `https://prodigy.pages.dev/app/client-panel` — un sitio de OTRA persona ("Typing Prodigy").
  Corregido a `https://prodigylabdental.com/app/client-panel`.
- ✅ **CORS laxo (ambos repos):** 26 chequeos en 18 functions de PRODIGY y 15 en 12 de Alejandro aceptaban
  cualquier `*.pages.dev` (y `x.pages.dev.atacante.com`) y cualquier origen con "localhost". Ahora regex anclada
  al proyecto propio. Guía de seguridad corregida (ella misma enseñaba el patrón malo). 🔴 BSS tiene el mismo
  patrón en 7 functions: sin remoto git, queda pendiente.
- ✅ `tools/audit-nucleo.mjs` (deriva del núcleo) y `audit.mjs` §5 (CORS por substring + dominios *.pages.dev ajenos).

---

## 2026-09-29  (Alineadores: pago y bloqueo · equipo: vinculación y perfil de diseño · crons)

- ✅ Alineadores: pago en los primeros 10 días; tolerancia hasta el 12, casos **en espera** el 13-14, **bloqueo** desde el 15 (`sql/alineadores-bloqueo-por-pago-2026.sql`, corrido); liberación automática al quedar al día; comprobante del abono a la técnica; WhatsApp de dudas en el menú y por caso.
- ✅ Equipo: **vinculación** nómina / prestador en «Equipo y roles» (app_metadata.vinculacion).
- ✅ Admin → «Mis casos de diseño» en la sección Hoy; en `operario-diseno.html` el técnico ya no ve enlaces al panel admin ni a la web pública y tiene **Cerrar sesión**.
- ✅ **Reparto de casos de diseño ARMADO y APAGADO** (`sql/diseno-tareas-asignacion-2026.sql`, corrido y publicado): tareas por especialidad (guías / exocad / blender), modo bolsa / automático / manual, nómina primero → mismo cliente → menos carga; tarifas por prestador × complejidad (`operarios_tarifas`). En «Equipo y roles»: nivel 1-3, disponible, tarifas y tarjeta de reparto. La vista de tareas del técnico se hace al activarlo (hoy Alejandro diseña todo). Tarifas de prestadores: por definir en la sesión de pricing.
- ✅ Cuentas de alineadores conciliadas (WhatsApp + planillas de la técnica y del cliente); detalle con montos solo en `temporal/` (privado). Regla: a la técnica se le paga por **corte mensual** (viabilidades incluidas); si una viabilidad pasa a planificación se cruzan cuentas.
- ✅ Políticas `alineadores-2026-09-29b`: pago en los primeros 10 días, saldo vencido; **sábados no laborables** (se puede subir el caso, el trabajo empieza el siguiente día hábil).
- ✅ Purga de STL usa `SUPABASE_SERVICE_ROLE_KEY` y la URL del proyecto: en Cloudflare solo falta `CRON_SECRET`.
- ✅ **R-14** (onboarding, `sb.rpc(...).catch is not a function`, cuenta de Panorámica): ocurrió el **28-sep 16:26**, ANTES del arreglo de las 22:31 (`e094218`, línea 446 de la versión vieja); lo publicado ya está corregido. Marcarlo como resuelto en reportes-web.
- ✅ **Auditoría de creación de pedidos** (30-sep): 12 páginas (flujos diseño/fresado/impresión/lab, 4 calculadoras, escáner, domicilio, alineadores) cargan sin errores con sesión; aceptación de términos + tratamiento de datos obligatoria antes de enviar; protección de doble envío. Corregido: **impresión 3D no avisaba al equipo** (sin notify-staff); **modo prueba** solo marcaba pedidos de diseño → ahora fresado, impresión y lab; rol **«Pruebas (pedidos ficticios)»** asignable en Equipo y roles. 🔴 Por decidir: (1) guía quirúrgica en diseño muestra anticipo/saldo en pantalla pero el WhatsApp dice «pago 100% al confirmar»; diseño/fresado/impresión piden 100% y lab 50/50 (CLAUDE.md dice 50/50); (2) la clave temporal de la cuenta creada al pedir (fresado, impresión, escáner, alineadores) se «envía» por `/api/wa-auto` pero PRODIGY no tiene `CALLMEBOT_APIKEY` y CallMeBot no escribe a clientes → nunca llega.
- ✅ **Auditoría general interna** (29-sep): estática (anon key, IDs, enlaces: OK), contrato BD (OK), seguridad (sin service_role en el repo, listas de admin iguales, functions con verificación; csp-report y health-check públicas a propósito y con límite), runtime CON SESIÓN (nuevo `tools/audit-live-sesion.mjs`). Corregido: 406 en `referidos` y `staff_departamentos` (`.single()`→`.maybeSingle()`), botón push oculto si OneSignal falla (**OneSignal de PRODIGY no está configurado para web**: «App not configured for web push»), etiqueta de rol del portal ya no sale de user_metadata, rel noopener, reduced-motion en caso-qr. Pendiente: correr el runtime con sesión de diseño/operario cuando las cuentas de prueba tengan rol.
- ✅ **Auditoría portales operario/cliente** (29-sep): 🔴 rol `secretaria` rebotaba en bucle (login la mandaba a la bandeja y la bandeja no la dejaba entrar) → corregido (+ `sql/secretaria-bandeja-2026.sql` corrido: ve y actualiza solicitudes); **menú en celular** tipo cajón con botón «Menú» (antes se ocultaba sin forma de navegar ni salir: portal del doctor, operador, admin; en diseño/calidad/contabilidad aplastaba el contenido); **Cerrar sesión** en el distintivo de rol de todos los paneles (taller y bandeja no tenían); menú lateral fijo en calidad, contabilidad, diseño, operador, precios y configuración; bandeja con campana y rol. Mismo cajón y salida en Alejandro. Pendiente menor: subpáginas sin campana/«¿Algo falla?» (papelería, orden de producción, rastreo, mover, anonimizar).
- ✅ **Login (ambos repos)**: ojo para ver la contraseña (8 s); pestañas Cliente/Operador/Admin con ayuda y **aviso si la cuenta no tiene ese acceso** (botones «Entrar como …» / «Cerrar sesión»); admin + «Operador» → sus casos de diseño; nota en Registrarme (solo clientes). Cuentas de prueba `jackalejandroc+guias@` y `+exocad@` creadas por registro (quedan como cliente hasta asignarles rol). Portal: «Ver programa» repetido quitado.
- ✅ **Panel de diseño (PRODIGY)**: botón **Archivos** por caso (descarga lo que subió el doctor, sin comprobantes); «enviar al doctor» siempre pasa por la ventana de subida del visor (antes el botón, el arrastre o la vista previa lo mandaban sin visor). `sql/diseno-storage-disenadores-2026.sql` corrido: el rol `diseno` lee `pedidos-archivos` y lee/sube/reemplaza en `dental-cases` (antes solo admin). Artículo de ayuda «Diseñar un caso».
- ✅ **Alejandro CAD/CAM — panel admin con la identidad de PRODIGY** (`css/admin-luxe.css` propio, Inter, menú y tarjetas) + **dock compartido** campana · rol (se portaron `js/notif-panel.js` y `js/rol-actual.js`: antes el distintivo de rol tapaba la campana y los enlaces de la barra). Menú sin cajas sueltas ni ✨.
- ✅ Claves de CallMeBot (`STAFF_*`) pasadas a **Secret** en Cloudflare (ambos proyectos); WhatsApp de reportes verificado en PRODIGY (R-16).
- ✅ **Reportes de la web** (ambos repos): botón **Copiar reporte completo** (texto con todo: datos, lo que pasó antes, dónde falló, conversación e IA) y **Copiar los visibles**; el detalle va DEBAJO de la lista a lo ancho, en dos columnas (datos | técnico + respuesta).
- ✅ **Crons de GitHub arreglados** (29-sep): faltaba el secret `CRON_SECRET` (creado en GitHub y en Cloudflare) y el dominio propio le ponía el reto «Just a moment» (403) al robot de GitHub → los workflows ahora llaman a `https://dental-portfolio-em6.pages.dev/api/...` (la función exige igual el Bearer). Alerta SLA probada: 200 `{"ok":true,"alertas":0}`. **Purga STL PAUSADA** (solo manual) hasta avisar a los clientes: aviso ya en «Mis Casos» del portal; alineadores no se purgan (otros buckets), falta definir su retención.

## 2026-09-28  (Alineadores fase 2 · respaldo por email · bitácora automática · lista de pendientes)

- ✅ **Entregas de alineadores** (`sql/alineadores-fase2-2026.sql`, corrido): la técnica entrega viabilidad/planificación (texto, archivos, enlace) desde `app/alineadores.html` (✈️); el cliente aprueba o pide cambios en `app/facturacion-alineadores.html` → «Mis casos» (2 revisiones incluidas, aviso de costo desde la 3ª). Campana: caso nuevo → técnica, entrega → cliente, respuesta → técnica. Comisión PayPal por cliente (`alineadores_clientes.comision_paypal`: Panorámica 12 %, resto comisión normal). Sin enlace PayPal → botón «Pedir enlace de pago» por WhatsApp. Global66 descartado por el cliente.
- 🟡 **Correo de respaldo** al admin (`functions/api/respaldo-alineadores.js`): caso del cliente, caso por la página pública, entrega de la técnica, respuesta del cliente y pago reportado, con enlaces firmados de 7 días. Requiere Resend con dominio verificado.
- ✅ **Bitácora automática + alarmas** (`sql/bitacora-alarmas-2026.sql`, corrido): trigger en pedidos y pedidos_doctor → `pedido_bitacora` (se ve en ficha-caso «Quién hizo qué»); aviso admin en 2ª y 3ª+ modificación. `prodigy_pedidos_sla_vencido` estaba ROTA (42804) y 3 RPC de SLA eran ejecutables sin sesión → arreglado; `.github/workflows/alerta-sla.yml` cada 4 h (lun-sáb).
- ✅ Panel de diseño por especialidad (guías / blender / exocad) · Bandeja: convertir solicitud en caso (alineadores) o pedir la orden al doctor · Panel admin y Centro de ayuda con identidad de marca (solo Inter) · Legal: sub-procesadores Gemini y Resend · Guía `docs/GUIA-RESET-CONTRASENA.md`.
- ✅ Arreglado: Centro de ayuda caía por 2 artículos con `notas` como texto (desde el 24-sep).
- ✅ **Bug sistémico supabase-js** (ambos repos): `builder.catch()` lanzaba TypeError ANTES de enviar → escrituras perdidas (onboarding no redirigía, logs, historial de diseño, movimientos de inventario, leads de mantenimiento/soporte, newsletter). 20 lugares → `Promise.resolve(builder).catch(...)`.
- ✅ Onboarding: indicativo de todos los países con búsqueda (`js/paises-tel.js`, +1 por código de área: 809/829/849 = RD), selects con caja, logo; **ONBOARDING_ACTIVO=false** en login (suspendido, reactivar luego). Clientes de alineadores entran directo a su portal.
- ✅ client-panel: fresado/impresión/lab visibles pero sin orden para clientes fuera de Colombia (aviso + WhatsApp). Íconos de la app (icon-192/512) estaban en blanco → gema PRODIGY; Alejandro: corona.
- ✅ Alineadores hacia el cliente a nombre de PRODIGY; «viabilidad y valoración del caso»; refinamiento solo tras terminar el tratamiento, antes = **modificación de la planeación** (políticas `alineadores-2026-09-28b`, lista única en `js/aln-comun.js`, portal sin enlaces al sitio público).
- ✅ **Abonos a la técnica** (`sql/alineadores-abonos-tecnica-2026.sql` + privado `temporal/alineadores-abono-y-perfil-2026.sql`, corridos): Mayra recibió 400.000 el 26-ago (no 840.000) → pagado 400.000 · saldo 500.000. `alineadores_pagos.parte`, RPC `aln_registrar_abono_tecnica` (FIFO, divide el cargo parcial), botón «Registrar abono». Perfil de Panorámica corregido (+1 809 747 3980, RD).
- ✅ **Rediseño alineadores** (tablero técnica/admin + portal cliente): pestañas (Casos / Cuentas / Resumen · Mis casos / Estado de cuenta / Mis pagos), KPIs, filtros chip (por hacer, esperando al cliente, en tratamiento, refinamiento sin costo, término vencido, faltan datos, solo valoración), gráficos sin librerías (dona + barras), tabla → tarjetas en celular, solo Inter. **Fase del tratamiento** por pronóstico: fin = `fecha_fin_tratamiento` o envío + «N meses»; refinamiento sin costo 6 meses tras el fin; después término vencido. Campo «Fin estimado» en el caso (se calcula solo). Lógica/estilos compartidos: `js/aln-comun.js`, `css/aln.css`. Artículo `aln-tablero` en el Centro de ayuda. Fix: escJ en ruta de archivo del cliente (onclick), estado «Cancelado» en el modal, error visible al guardar.
- ✅ SQL privado `temporal/alineadores-consulta-y-fin-2026.sql` (corrido): HIST-26-19 = consulta (sin pago a la técnica, al cliente sí como valoración) + fin estimado en casos planificados.
- ✅ **Histórico 2026 de alineadores** (20 casos ene→sep, cruce planilla de Mayra + planilla «CASOS 2026 RD» + WhatsApp): SQL privado `temporal/alineadores-historico-2026.sql` (ignorado por git: lleva pacientes), corrido (v2). Las cifras de esta primera versión se corrigieron después (abono real de 400.000 y corte mensual; ver 29-sep). Casos `HIST-26-xx` = entregados por correo/WhatsApp antes del portal. Tablero de la técnica: menú + cerrar sesión, sección **«Mis cuentas»** (pendiente caso por caso + pagado por mes); fechas DATE ya no salen un día antes.
- ✅ Cancelación del cliente **máx. 1 hora** y sin entregas (RPC `aln_cancelar_caso`) · avisos WhatsApp CallMeBot por persona (`alineadores_avisos_wa`, tablero → «Avisos WhatsApp») · **aceptación explícita de políticas** al subir un caso (checkbox + versión; trigger rechaza sin aceptación; sección `terminos-y-legal#politica-alineadores`). SQL `sql/alineadores-cancelar-avisos-2026.sql` corrido.

## 2026-09-24  (AUDITORÍA de todo lo hecho 23-24 sep — ambos repos)

- ✅ Pruebas: audit.mjs, audit-schema-live, smoke (227), audit-live (runtime), sondeos de seguridad en producción (RLS anon, buckets, funciones sin sesión) → OK.
- ✅ **XSS en onclick** (111 lugares, 23 páginas, ambos repos): `'${escH(x)}'` no escapaba la comilla simple → un dato con `'` (comprobante del cliente, archivo de formulario público, código de pedido anónimo) ejecutaba JS al hacer clic el equipo. Nuevo `window.escJ` (escape JS + HTML) en `<head>`. `editar(JSON)` de gestionar-usuarios también.
- ✅ `js/notif-panel.js` (ambos): `esc` sin comillas dobles + onclick → escJ; ?v=20260924.
- ✅ `js/header.js` cambió el 23-sep (allowlist /envia-alineadores) sin subir ?v= → navegadores con caché seguían mandando a mantenimiento. ?v=20260924 en 44 páginas.
- ✅ `app/alineadores.html`: los precios al CLIENTE ($90/$30…) estaban en el código que carga la técnica → quitados (se sugiere el último monto usado). Rol `diseno` fuera de la página.
- ✅ `gestion-usuarios.js`: no deja editar cuentas admin (pisar su app_metadata.role les quitaba permisos en BD).
- ✅ `flujo-diseno.html`: `TASA_COP_USD` duplicada tumbaba **todo js/pagos.js** → botón «Pagar con Wompi» roto (desde abril).
- ✅ `soporte.html`: el panel de estado marcaba la base de datos caída siempre (raíz /rest/v1/ da 401 con anon) → /auth/v1/health.
- ✅ `_headers` /app/* (antes solo *.html: la URL bonita /app/x quedaba sin no-store ni X-Robots) · `_redirects` bloquea /tools/* y /tests/* (se servían).
- ⏳ **Correr `sql/alineadores-endurecer-2026.sql`**: rol diseno veía casos/archivos/pago de la técnica; técnica y secretaría podían crear/borrar casos (crear = cargos); **NULL NOT IN** dejaba a cuentas sin rol usar aln_vincular_cliente/aln_completar_caso; bucket 150→50 MB.
- ✅ SQL `alineadores-endurecer-2026.sql` corrido (anon → 42501 en las RPC). Verificación de BD `sql/verificar-seguridad-2026.sql` (solo lectura) corrida 24-sep: **16/16 OK** (sin rol diseno, crear/borrar solo admin, COALESCE en RPCs, anon sin EXECUTE, buckets privados, RLS por negocio, cuentas sospechosas eliminadas, ningún admin fuera de los 4 correos).
- ✅ Auditoría 2 (otros ángulos, ambos repos): foco atrapado en el diálogo de reporte (teclado); Inter solo al abrir el formulario; avisos «sin datos de pacientes» + aviso de IA externa; a la IA se le mandan los nombres de archivo como `archivo.stl` (suelen llevar el nombre del paciente); tope global de WhatsApp (>12 en 30 min de visitantes/errores automáticos → solo bandeja); `qr-demo.html` con auth-guard; PayPal +US$0,30 fijo en el cálculo de comisión.
- 🟡 Pendiente de decisión: tema admin "Obsidiana y Champán" + ayuda.html usan Sora/champán (no siguen ESTANDARES-UX-TIPOGRAFIA.md).

## 2026-09-23/24  (Alineadores piloto · usuarios multi-rol · admin luxe · Centro de ayuda · reportes web)

- ✅ **Alineadores** (cliente Panorámica Digital 3D + técnica Mayra, rol exclusivo `alineadores`): `envia-alineadores.html` (pública), `app/nueva-orden-alineadores.html`, `app/alineadores.html` (cuentas cliente USD vs pago técnica COP; Mayra no ve precios del cliente), `app/facturacion-alineadores.html` (portal de cobro + comprobantes). Precios vigentes $90/$30 (alza $120/$40 = solo propuesta). Protocolo: `docs/PROTOCOLO-ALINEADORES.md`.
- ✅ **Usuarios**: `app/gestionar-usuarios.html` + `functions/api/gestion-usuarios.js` (crear/roles múltiples/activar-desactivar/borrar; admins solo por email). `auth-guard.js` multi-rol (`roles[]`, `active`).
- ✅ **Admin** tema "Obsidiana y Champán" (`css/admin-luxe.css`), menú reorganizado (Hoy + grupos), ayuda contextual (`js/admin-hints.js`), dock arriba-derecha sin choques (campana + rol).
- ✅ **Centro de ayuda** `app/ayuda.html` + `app/ayuda-articulos.json` (24 artículos).
- 🟡 **"¿Algo no funciona?"** (24-sep): botón salvavidas en 39 páginas `/app/` + 9 formularios públicos (`js/reportar-problema.js`) → `/api/reportar-problema` → tabla `reportes_web` (+ bucket privado `reportes-capturas`) → aviso WhatsApp STAFF_1..3 → bandeja `app/reportes-web.html` (menú Hoy, badge de nuevos). Captura errores JS y subidas fallidas solos (agrupados por huella, máx 3/visita). **Requiere correr `sql/reportes-web-2026.sql`.**
- 🔴→✅ `auth-guard.js` tenía 3 cambios (admins, rol alineadores, multi-rol/desactivar) sin subir `?v=` → navegadores con caché de 1 año corrían la versión vieja. Subido a `?v=20260924` en las 46 páginas.
- 🟡 **Asistente IA (Gemini, gratis) en "¿Algo no funciona?"** (24-sep, fase 2): tras enviar el reporte, `functions/api/asistente-soporte.js` responde en vivo (streaming); WhatsApp al equipo solo si la persona toca «Necesito al equipo» o se va sin resolver. Bandeja con «Analizar con IA» (diagnóstico + respuesta sugerida). Rediseño con paleta de marca completa + solo Inter (ESTANDARES-UX-TIPOGRAFIA.md). SQL `sql/reportes-web-ia-2026.sql` corrido. Usa la `GEMINI_API_KEY` que ya existe (Claude opcional con `IA_PROVEEDOR=claude` + `ANTHROPIC_API_KEY`, de pago). Portado gemelo a Alejandro CAD/CAM.
- ⏳ Pendiente: UI de entregas de Mayra (`sql/alineadores-entregas-2026.sql` sin correr), filtro por especialidad en operario-diseno, asistente IA sobre el JSON de ayuda, handle de PayPal.

## 2026-09-22  (SISTEMA DE GESTIÓN DE LAB COMPLETO — sesión larga)

> Todo desplegado y en vivo (main). SQL de esta sesión YA CORRIDOS por el usuario. Ver también memoria [[project_sistema_gestion_lab]].

### Fases del roadmap (docs/ROADMAP-GESTION-LAB.md)
- **Fase 1 — Código cliente `DR-####`**: `sql/codigo-cliente-doctor-2026.sql` (trigger+secuencia en `doctores_perfil`). Panel `app/clientes.html` (código, WA directo, nº casos) para admin/operator/contabilidad/secretaria.
- **Fase 2 — Material por caso**: registración ya existía en `inventario.html`. Vista "Material usado" en el historial del rastreo. `sql/fase3-material-sin-costo-2026.sql` = RPC `material_por_caso` (item+cantidad SIN costo, solo-staff) → técnicos ven material sin precio.
- **Fase 3 — RBAC (dinero por rol)**: RPC `puede_producir` (`sql/fase3-puede-producir-2026.sql`) valida pago SIN exponer montos. `operario.html`, `operario-diseno.html`, `operator-panel.html` YA NO leen pago_estado/precio_total → usan el RPC. **DECISIÓN usuario:** mensajero/calidad SÍ ven el saldo (`saldo_pendiente_monto`) porque lo COBRAN en entrega (regla: no entregar sin cobrar). NO se ocultó. Pendiente Fase 3 fina: separar contacto del Dr por rol.
- **Fase 4 — Incidencias**: `sql/pedido-incidencias-2026.sql` (tabla `pedido_incidencias`, RLS: Dr solo lee las de SU caso `visible_cliente=true`). Registrables desde rastreo (botón Incidencia) y desde el escaneo (mover: "Reportar problema/duda — no iniciar" → avisa staff + banner rojo al escanear).
- **Fase 5 — Notif diseño→revisión**: `operario-diseno` al pasar a REVISION_CLIENTE manda email al Dr (Resend) + WhatsApp a secretaria. FIX: antes seleccionaba solo 'codigo' pero usaba p.email → nunca disparaba.

### Piezas nuevas (todas en `/app/`, solo-staff, RLS por tablas separadas)
- **`orden-produccion.html`**: orden imprimible **carta apaisada 2-up** (2 casos/hoja, `?c=CODE&c2=CODE2`), **doctor por CÓDIGO** (privacidad, paciente sí visible), **odontograma FDI 2 dígitos**, tabla de **tiempos por área + V°B° supervisor**, obs doble (odontólogo/interno), checklist elementos, instrucciones QR paso a paso, firmas recepción/calidad/supervisor. Botón "Orden" en rastreo.
- **`papeleria.html`**: guía del sistema QR + protocolos por área (8) + por tipo de trabajo (4). Imprimir → plastificar → pegar en estaciones. Link en panel.
- **`caso-qr.html`**: enrutador (staff→mover, público→seguimiento). **`qr-demo.html`**: prueba tamaños QR (12–30mm).
- **`mover.html`** (escaneo): role-aware (pre-selecciona área del rol vía `ROL_AREA`), **prompts por área** (`AREA_TIPS`: qué revisar), cadena de custodia (componentes+estado), **foto de handoff** (constancia de responsabilidad; en diseño = captura del diseño), reportar incidencia, banner incidencia abierta.
- **`rastreo.html`**: tablero con **duración por área** (métricas de tiempo), material (RPC), incidencias, historial. Botones Etiqueta(auto-print)/Orden/Mover/Incidencia.
- **`pedido_seguimiento`** (tabla solo-staff): área/técnico actual FUERA de `pedidos` (evita fuga al Dr por select('*')). **`pedido_movimientos`** (custodia+fotos, bucket `caso-fotos`).

### QR / impresión
- **Link corto `/c/CÓDIGO`** (ruta en `_redirects` → caso-qr) → QR menos denso, imprime chico. etiqueta+orden lo usan.
- **Auto-print**: `etiqueta.html?c=X&print=1` abre el diálogo de impresión solo. El botón "Etiqueta" del rastreo lo usa → 1 clic imprime.
- **Impresora (decisión):** para 1-clic del sistema → **SVANTTO Y42BT USB (~$40)** + rollos 50×30mm térmica directa. Mini Bluetooth (SINMARK SK58/HZTZ Y50/ORICO ~$10-14) = solo desde su app (pegar `/c/CÓDIGO`), no del sistema salvo que sea "USB de datos + driver Windows". NO usan guías de mensajería (descartado). Órdenes → láser oficina + bond carta 75g.
- **Recibo del Dr** (`recibo-caso.html`): + QR de contacto → `/links` (todos los WhatsApp).

### Infra
- **Vercel/deploy.yml ELIMINADOS** (21-sep): solo Cloudflare Pages despliega. deploy.yml borrado, remote `prodigio` y secret `PRODIGY_WEB_TOKEN` quitados.
- Audit-schema-live: allowlisteados falsos positivos `pedido_incidencias.show` y `.area` (bleed de `.classList`/ternarios).

### PENDIENTE (para la próxima)
- **Mantenimiento por estación/máquina (QR por equipo)** — esperando lista/fotos de máquinas del usuario (fresadora, impresora 3D, horno sinterizado, etc.).
- Campos de orden por flujo (diseño/fresado/lab) · recibo de entrega del Dr (mensajero, firma) · dashboard de métricas (tiempo promedio por área) · Fase 3 fina (contacto del Dr por rol).
- **PROBLEMA DE CHAT:** la API rechazó leer imágenes nuevas (contexto saturado de imágenes). Para lo visual → chat nuevo (la memoria pone al día).

---

## 2026-09-21  (Rastreo físico de casos + etiqueta QR + cadena de custodia — PRODIGY)

### 🟡 Seguimiento físico interno con QR (falta configurar áreas/técnicos reales + probar)
- **Problema:** no había forma de saber en qué área/estación está cada caso ni qué técnico lo tiene → riesgo de perder piezas (llave implante, tornillos, materiales) sin responsable.
- **`app/etiqueta.html`**: etiqueta térmica **50×30mm** con QR (→ `mover.html?c=CÓDIGO`) + código + doctor. Se imprime y se pega en la orden física. QR vía api.qrserver.com (ya en CSP).
- **`app/mover.html`**: lo que abre el QR. Rápido en celular: caso → área (botones) + técnico (dropdown) + **componentes que recibe** (checklist: llave implante, tornillos, análogos, modelo, antagonista, aditamentos, material, registro) + **estado** (completo/falta/obs) + **foto opcional** (bucket `caso-fotos`) + Guardar. Escribe `pedido_movimientos` + actualiza `pedidos.area_actual/tecnico_actual`.
- **`app/rastreo.html`**: tablero admin — cada caso, área, técnico, hace cuánto (⚠️ si +48h quieto), filtro por área, historial completo por caso (quién/qué/porqué/cuándo + fotos).
- **SQL** (idempotentes, YA corridos): `seguimiento-fisico-casos-2026.sql` (tabla `pedido_movimientos` [accion, area, tecnico, componentes, estado_recibo, fotos[], nota, por_email] + bucket privado `caso-fotos`) y `seguimiento-interno-privado-2026.sql`.
- **PRIVACIDAD (crítico):** la ubicación interna (área/técnico actual) NO va en `pedidos` (el `client-panel` hace `select('*')` → fuga al doctor). Vive en tabla **solo-staff `pedido_seguimiento`** (RLS admin/operator + 4 admin). Notas de pérdida, custodia, técnicos e historial están en `pedido_movimientos` (también solo-staff). El doctor solo ve el seguimiento público (RPC `buscar_pedido_publico`, sin área/técnico). Se DROPearon `pedidos.area_actual/tecnico_actual/area_updated_at`.
- Enlazado en panel-interno: "Rastreo de Casos" ✨.
- 🔴 **PENDIENTE:** el usuario debe dar las **áreas / técnicos / componentes reales** (hoy hay listas de ejemplo en el JS de `mover.html`) + probar con impresora térmica. Posible mejora futura: auto-generar la etiqueta al crear el pedido.
- 💡 Modelo elegido (para 100 casos/día): dispositivo logueado como staff escanea el QR; el técnico se elige de un dropdown (no requiere login por persona). El `mover.html` requiere sesión staff (auth-guard).

---

## 2026-09-21  (Bandeja de Solicitudes + contexto al staff + registro del Dr)

### 🟡 Nueva pantalla admin `app/bandeja-solicitudes.html` (falta ver en vivo)
- **Problema resuelto:** los leads de `solicitudes_scanner` y `citas_domicilio` NO se mostraban en NINGÚN panel → llegaban por WhatsApp/campanita pero no había dónde gestionarlos (cotizar, cobrar, descargar STL). Todo era manual.
- **Bandeja** (responsive, móvil): 2 tabs (Escáner / Domicilio), KPIs (nuevos/pendientes/sin contactar), por caso muestra Nº, doctor, contacto, servicio, notas + botones: **Escribir** (WA), **Cotizar y cobrar** (WA con plantilla que pide protocolo + 50/50), **descargar STL** (signed URL de `scanner-uploads`) / **Mapa** (domicilio), y selector para cambiar `estado`. Gate: `ProdigyAuth.require(['admin','operator'])` + body oculto. Enlazada en el menú del panel-interno (junto a Pedidos Doctores).
- **Contexto al staff (Pieza B):** `notify-staff.js` (ambos repos) ahora acepta `contexto`. El WhatsApp de escáner/domicilio explica: "⚠️ Carril rápido: SIN pago ni datos completos. Cotizar y pedir material/color/antagonista…". El link del panel en el mensaje ahora apunta a la Bandeja.
- **Registro del Dr (Pieza C):** tras enviar, escáner (ambos) y domicilio muestran botón **"Crear mi cuenta y seguir el caso"** → `/app/login.html?nuevo=1&caso=<código>&email=<email>`. El WA del doctor ahora incluye su Nº de caso.
- **SQL:** `sql/fix-rls-bandeja-admins-2026.sql` (idempotente) — amplía la RLS de scanner+domicilio a los 4 admin (antes solo 2 → gerencia@/casos@ verían la bandeja vacía). **Correr en Supabase.**
- 💡 Los 2 embudos son a propósito: flujos = pedido configurado + abono; escáner/domicilio = carril rápido sin fricción → la Bandeja cierra el puente lead→pedido pagado.

---

## 2026-09-20  (Alertas de leads + Nº de caso rastreable — PRODIGY + Alejandro)

### 🟡 Todo formulario de cliente ahora avisa al staff por WhatsApp + genera Nº de caso (falta ver en vivo)
- **`functions/api/notify-staff.js`** (ambos repos): acepta `codigo` y `tipo` → el WhatsApp al staff ahora dice "Nº caso: SC-260920-A3F" y el tipo de flujo.
- **`envia-tu-scanner.html`** (ambos): genera `codigo` (`SC-YYMMDD-XXXX`), lo guarda en `solicitudes_scanner.codigo`, lo muestra al doctor en pantalla de éxito y lo manda al staff.
- **`escaner-domicilio.html`** (PRODIGY): antes NO avisaba al staff → ahora sí. Genera `codigo` (`DOM-YYMMDD-XXXX`), lo guarda en `citas_domicilio.codigo`, lo muestra en paso 2 y lo incluye en el WhatsApp del anticipo.
- **`flujo-diseno` / `flujo-fresado` / `flujo-lab`** (PRODIGY) y **`flujo-diseno`** (Alejandro): al guardar el pedido con éxito (`!_e`) → `fetch('/api/notify-staff')` con el código real del pedido (`STATE.ordenId`).
- **`calculadora.html`** (PRODIGY): al guardar cotización con contacto (nombre/tel) → avisa al staff. Las 3 calculadoras que NO piden contacto (fresado/diseño/impresión) NO avisan (no hay a quién responder).
- **SQL**: `sql/add-codigo-casos-lead-2026.sql` (idempotente) agrega `codigo` a `solicitudes_scanner` y `citas_domicilio` (tablas compartidas → cubre ambos negocios). **Correr en Supabase.**
- **SMTP Supabase**: activado custom SMTP (Resend, noreply@prodigylabdental.com, "PRODIGY Lab Dental") → los emails de auth (confirmación registro, reset clave) ya salen bien.
- 💡 WhatsApp automático AL DOCTOR no es posible (CallMeBot solo números registrados); el doctor recibe: Nº de caso en pantalla + link WhatsApp + (scanner) email de portal.

---

## 2026-09-23  (sábado fuera del cálculo de entregas — PRODIGY)

### ✅ calcularFechaEntrega y turnos ya no cuentan el sábado (autorizado por Alejandro)
Regla: el sábado (8am-12m) es solo atención y pendientes; **lo que entra el sábado cuenta desde el lunes**.
La web ya lo decía desde el 18-sep, pero el cálculo seguía contando la mañana del sábado y prometía un día antes.

- **`js/flujo-impresion.js`** (7 cambios): `calcularFecha24h` (el sábado completo empuja a lunes, antes solo desde las 12) · `calcularFechaEntrega` (arranque y avance de día saltan sábado; bloque "sábado después de 1 PM" eliminado por inalcanzable) · `construirFecha` de `calcularFechasTurno` · `sumarHorasHabiles` (fuera `esSabadoHabil` y la franja 8:00-12:30; `min` quedaba sin uso y se retiró → lint limpio).
- **`flujo-fresado.html`**: `construirFecha` de `calcularFechasTurnoFresado`.
- **Verificado con la función real extraída del archivo** (no una copia): vie 10:00 → vie 18:00 · vie 16:00 → lun 14:00 · **sáb 09:00 → lun 16:00** · lun 09:00 → lun 17:00. `node --check` + `npm run lint` + `audit.mjs` OK.
- Cache-busters: `flujo-impresion.js?v=20260923`, SW `prodigy-v41` + `MAP.md SW_VERSION` igualado (lo exige el smoke test).
- 💡 `js/fechas-habiles.js` ya tenía `sabadoHabil:false` → diseño y lab no se tocaron. Alejandro CAD/CAM no aplica (solo diseño, sin producción).

---

## 2026-09-19  (Google Business Profile — PRODIGY)

### 🟡 Ficha de Google enlazada (falta ver en vivo tras deploy)
- Enlace de reseñas: `https://g.page/r/CXIbumfcmmh0EBM/review` (I mayúscula, verificado: la variante con l cae en google.com). Ficha: `maps.google.com/?cid=8388124577401281394`.
- `js/footer.js`: ícono de Google en redes + "Déjanos tu reseña en Google" en Portal Profesional. Preview headless OK.
- `index.html`: `hasMap` en el LocalBusiness (JSON-LD válido).
- Cache-busters: footer.js → `v=20260919` (45 refs), SW `prodigy-v40`. `audit.mjs` OK.
- 💡 Alejandro CAD/CAM NO se porta: es otra marca y necesita su propia ficha.
- 🔴 Pendiente (manual, en business.google.com): poner el horario nuevo en la ficha (L-V 8–18, sáb 8–12).

---

## 2026-09-18  (horario real del laboratorio — PRODIGY)

💡 **Regla de negocio:** L-V 8am–6pm (corte 5pm) · **sábado 8am–12m solo atención y pendientes de la semana** · domingos/festivos cerrado. **Lo que entra el sábado cuenta desde el lunes.** La web decía "L-S 8am–6pm" en todas partes y prometía producción el sábado.

### 🟡 Textos + schema + widget (falta ver en vivo tras deploy)
- **Textos:** diseno-remoto, flujo-lab, escaner-domicilio, terminos-y-legal, calculadora-fresado, nosotros, escaneo-fotogrametria, soporte-exocad, calculadora-diseno (FAQ), articles.js, en/* (4 landings).
- **Schema.org:** index, nosotros, soporte → L-V 08–18 + Sáb 08–12; mantenimiento → `openingHours` array. JSON-LD validado.
- **`js/header.js`:** widget de urgencia usa día de **producción L-V** (+festivos si `PFechas` está cargado). Antes un viernes 10am prometía envío lunes (contaba el sábado); ahora martes. Sábado ya no muestra countdown. Chatbot: horario nuevo en el prompt.
- `js/fechas-habiles.js` ya tenía `sabadoHabil:false` → diseño/lab ya calculaban bien, no se tocó.
- Cache-busters: header.js → `v=20260918` (87 refs), articles.js → `v=20260918`, SW `prodigy-v39`.
- ✅ `node --check` + `tools/audit.mjs` OK · simulación del widget OK.

### 🔴 Pendiente — requiere permiso (INTOCABLE)
`calcularFechaEntrega()` de **flujo-fresado.html** (~3506) y **js/flujo-impresion.js** (~1094, ~1134, ~1264 `esSabadoHabil`) todavía tratan el **sábado en la mañana como día de producción** → un caso de sábado 10am promete entrega un día antes de lo real. No se tocó por la regla INTOCABLE de CLAUDE.md.

---

## 2026-09-07  (auditoría web/áreas — GitHub Action rota)

### 🔴→🟡 GitHub Action "Purga STL Storage Semanal" fallaba cada semana
Diagnóstico en vivo (log run 34026824896 + curl directo): **3 causas independientes**.
1. Faltan env vars en Cloudflare Pages ("Prodigy App") → la Function `purgar-stl-storage.js` da 500
   `{"error":"No configurado"}` a cualquier request. 2. Secret `CRON_SECRET` de GitHub **vacío**
   (`gh secret list` no lo lista). 3. Cloudflare **Managed Challenge** a las IPs de datacenter de
   GitHub → 403 `Just a moment…` antes de llegar a la Function (desde IP residencial sí responde).
- `.github/workflows/purga-stl-semanal.yml` → ahora **auto-diagnosticante**: el `::error::` dice cuál
  de las 3 causas falló (challenge / env vars / secret), +UA de navegador, +guard de secret vacío. ✅ push.
- `docs/FIX-CRON-PURGA-STL.md` → los 3 pasos de config (dashboard): env vars CF, secret GitHub, regla
  WAF "Skip" para `/api/purgar-stl-storage` (seguridad la sigue dando el bearer). 🟡 **pendiente: el
  usuario ejecuta los 3 pasos** y corre el workflow (workflow_dispatch) para verificar 200.
- Alejandro CAD/CAM NO tiene esta función/workflow → sin paridad.

### 🟢 Ronda de auditoría web/áreas — resultado: código SANO + 1 fix
Corridas `tools/audit.mjs` (estático) y `tools/audit-schema-live.mjs` (contrato ↔ BD real): **0 críticos**
(sólo aviso SEO trivial: `links.html` h1=0, página noindex). Barridos manuales de seguridad:
- **noindex + auth-guard en `/app/*`** → todas las páginas reales protegidas. `admin-panel` (stub de
  redirección), `success` (post-pago público) y `cambiar-contrasena` (guard inline vía getSession) = OK.
- **XSS en paneles de staff** → limpio; `escH()`/`escF()`/`esc()` usados consistentemente (p. ej.
  contabilidad facturas, panel-interno tablas). Los `${...}` sin escH que aparecen son strings de
  WhatsApp/email/confirm o `p.codigo`/números, no `innerHTML`.
- **Endpoints `/api/*` con service-role** → todos validan: `factura.js` (verificarAdmin→403),
  `send-email.js` (endurecido: rate-limit IP+destinatario, plantillas server-side, `escMail` en
  text/subject/temp_pass), `referido-reward.js` (revalida `pago_estado=pago_confirmado`), webhooks
  verifican firma, crons exigen `CRON_SECRET`.
- **FIX** `app/anonimizar.html` → única `/app/` sin auth-guard; procesa fotos de pacientes → gateada a
  roles de staff. ✅ push. Alejandro no tiene esa página → sin paridad.
- **client-panel.html** → SELECT principal usa whitelist `CAMPOS_CLIENTE` (sin notas_operador,
  cotizacion_fab_monto, monto_base, operador_id). UI bien acotada. 🟡 *Recomendación (diseño, no exploit):*
  RLS es por fila, no por columna → un doctor con su JWT podría `select=*` su propio pedido y ver campos
  internos (p. ej. `cotizacion_fab_monto` = costo/margen del lab). Si importa esa confidencialidad,
  exponer los pedidos al doctor vía vista/RPC security-definer con sólo columnas cliente. No verificable
  sin cuenta de doctor.
- **seguimiento-caso.html** (público) → `buscar_pedido_publico(p_codigo[,p_nonce])`: RPC anon devuelve
  sólo campos operativos (servicio/material/estado/entrega), enmascara nombre del paciente ("Caso
  Registrado"), `null` para código inexistente. Códigos ALEATORIOS (crypto hex / 36⁸) → no enumerables.
  Bien diseñado, sin hallazgo.

### 🔴→✅ Fuga cross-negocio — paneles PRODIGY veían pedidos de Alejandro (2026-09-11)
PRODIGY y Alejandro comparten la tabla `pedidos` (columna `negocio`). Las queries de `cotizaciones`/
`analytics` SÍ filtraban `.eq('negocio','prodigy')`, pero **~33 queries de `pedidos`** en los paneles de
staff (contabilidad, calidad, operario, operario-diseno, operator-panel, panel-interno, metricas,
ficha-caso) **NO** → colas de producción mezclaban ambos negocios y los **financieros contaban la
facturación de Alejandro** (RLS no aísla por negocio, comprobado). Fix: agregado `.eq('negocio','prodigy')`
a todas las listas/agregados de pedidos de staff (script + manual). Alejandro ya filtraba (mis-casos/
metricas/admin-panel con 'alejandrocadcam') → sin cambio. Pendiente: la vista `pedidos_operacion` NO
expone `negocio` → los 3 buckets de taller.html no se pueden aislar client-side (ya estaban rotos por
estados fantasma; requiere agregar negocio a la vista).

### 🔴→✅ Alejandro entregaba diseños ROTOS — enum ficticio en pedidos.estado (22P02)
Auditoría flujo Alejandro: NO usa `estado_operativo`; todo su estado estaba en el enum `estado` con
valores inventados (revision/en_diseno/aprobado/entregado/cancelado). `admin-panel` (subir diseño + modal
de edición) los ESCRIBÍA a pedidos.estado → 22P02 → el UPDATE fallaba → `link_diseno` no se guardaba → el
doctor NUNCA veía su diseño ni el botón Revisar/Aprobar. La aprobación del doctor ya se había arreglado
(quitando su estado ficticio) pero la SUBIDA no. Fix: estado granular migrado a `estado_operativo` (texto,
canónico); modal/badge/feedback-UI/KPIs leen estado_operativo + link_diseno/diseno_aprobado. Verificado:
estado=eq.revision→400. Falta probar en vivo la entrega de un diseño.

### 🔴→✅ Mismatch CANCELADO — cancelados no se ocultaban / queries de Alejandro rotas (22P02)
Auditoría flujo interno (cruce estados escritos↔leídos):
- **PRODIGY** `panel-interno-operaciones.html:3419` (torre de control) excluía `"CANCELADO"` pero el estado
  real es `CANCELADO_DOCTOR` → los pedidos cancelados seguían apareciendo como trabajo activo. Fix: → `CANCELADO_DOCTOR`.
- **Alejandro** `mis-casos.html:277` y `metricas.html:148` filtraban el **enum `estado`** (compartido) por
  `"cancelado"/"CANCELADO"` (no existen en el enum) → **HTTP 400 → la lista "mis casos" del doctor NO
  cargaba** y las métricas reventaban. Fix: → `.not('estado_operativo','eq','CANCELADO_DOCTOR')` (texto, válido).
  Verificado en vivo: antes 400, ahora 200.
- **Tool blind spot**: `audit-schema-live` no parseaba `.in('estado','("a","b")')` (valores entre comillas
  dentro del paréntesis) → por eso no cazó el bug de Alejandro. Añadido `evListQ` en AMBOS repos → ahora lo caza.

### 🔴→✅ BUG DE FLUJO — el operario no podía aprobar diseño ni QA (22P02 al escribir el enum)
Auditoría del flujo interno: `operario.html` y `operario-diseno.html` escribían el enum `estado` con
valores operativos que NO existen en el enum (`DISENO_FINALIZADO`, `QA_APROBADO`, `terminado`) → cada
UPDATE reventaba con **22P02** → `toast('Error')` → **el pedido no avanzaba** (se atoraba al aprobar
diseño, al aprobar QA, y en el handoff de entrega digital). Verificado en vivo: `estado=eq.DISENO_FINALIZADO`
→ HTTP 400. El bug ya se había arreglado en UN punto (operario-diseno:534, con comentario) pero quedó
vivo en 5 más. Fix: eliminadas las 5 escrituras inválidas al enum (operario.html ×3, operario-diseno ×2);
la máquina real la lleva `estado_operativo` (texto). Alejandro no tiene estos paneles → sin paridad.
⚠️ `audit-schema-live` NO lo cazó: valida valores de enum sólo en FILTROS (eq/in), no en escrituras
(`updates.estado=`). Candidato a endurecer la herramienta.

### 🟢 Leads invisibles + WA roto en success — arreglados (audit "uno por uno")
Los 3 callers doctor-facing que pegaban a la Edge notify-wa (401 silencioso):
- **envia-tu-scanner / escaner-domicilio** (ambos repos): el lead se guardaba en `solicitudes_scanner`/
  `citas_domicilio` pero **ningún panel las lee** → leads invisibles. Fix: `sql/fix-alertar-leads-scanner-
  domicilio.sql` — trigger AFTER INSERT que crea notificación interna (campanita del panel, rol admin)
  con los datos del lead en el mensaje. 🟡 falta correr el SQL (BD compartida → 1 run cubre ambos).
  Limpiados los fetch muertos a la Edge.
- **success.html**: tras pagar, el doctor veía un bloque de **ERROR de WhatsApp** (el endpoint daba 401)
  y el mensaje "WhatsApp enviado" era falso (nunca auto-enviaba). Reemplazado por un **botón client-side**
  que abre WhatsApp del lab con su número de orden (siempre funciona). Quitada la const `NOTIFY_WA_URL`
  sin uso. ✅ push (auto-deploy).

### 🟢 Hardening — Edge Functions filtraban `e.message` al cliente (backlog health-check)
Ítem de PENDIENTES (fuga cosmética de detalles internos). Endurecidos los endpoints donde el caller
NO es de confianza (mensaje genérico al cliente + `console.error` server-side para no perder depuración):
- PRODIGY: `track-event` (anon/analytics), `csp-report` (anon), `send-push`, `bienvenida-referido`.
- Alejandro (paridad): `send-email` (estaba menos endurecido que el de PRODIGY), `wa-auto`.
- SE DEJARON intactos los de caller de confianza donde el mensaje es útil: `factura` (admin),
  `purgar-stl` (cron), `churn-alert`/`resumen` (cron), `stripe-webhook` (suspendido). Auto-deploy al push.

### 🟢 Ruteo de notificaciones post-pago — auditado + 2 mejoras aplicadas (ambos repos)
`_deptDePedido(flujo)` produce diseno/fresado/impresion (default diseno) → coinciden con `staff.departamentos`.
Flujos reales: diseno/fresado/impresion/lab (lab→diseno). RPC `prodigy_mis_notifs` enruta por `p_dept`
(escalar, del cliente) + `_rol_real` (del JWT, seguro). Correcto para staff de 1 depto. Mejoras:
- **A) Notif de "pago recibido"** ahora va a `destinatario_rol='contabilidad'` (antes 'admin'). El admin
  la SIGUE viendo (el RPC deja ver a admin/superadmin toda notif por rol) y ahora finanzas también.
  Editado en paypal-capture, paypal-webhook (ambos repos) y webhook-handler (PRODIGY, shared).
- **B) Staff multi-departamento**: `notif-panel.js` (ambos repos) ahora acepta `dept` como array y,
  si hay varios, llama al RPC por cada uno y fusiona (dedupe por id) — sin cambiar la BD/RPC.
  `operario.html` pasa `_myDepts` completo (antes sólo `[0]`). Un solo depto = 1 llamada (igual que antes).
- 🟡 Requiere: redeploy de `webhook-handler` (lado Wompi) para que la parte A del pago Wompi tome efecto.
  Lo demás (PayPal functions + notif-panel.js) auto-deploya al pushear.

### 🔴 CRÍTICO (RLS/GRANTS) — `anon` puede DELETE/UPDATE tablas sensibles [FALTA correr SQL]
Auditoría RLS en vivo (anon key pública vía PostgREST): lectura anon bien tapada (pedidos/clientes/
pagos/cotizaciones/perfiles → `[]`, count 0; INSERT pedidos → 401). **PERO** DELETE y PATCH devuelven
**204** en pedidos, pagos, clientes, casos_portafolio, perfiles, reviews, cotizaciones → el rol `anon`
tiene **GRANT de UPDATE/DELETE indebido**. Explotable con la anon key pública (va en el bundle JS):
un anónimo podría borrar/alterar datos (p. ej. el portafolio con `FOR ALL USING(visible=true)`).
- `sql/audit-anon-grants.sql` (read-only) → lista alcance exacto (grants + RLS + políticas).
- `sql/fix-anon-write-grants.sql` → REVOKE DELETE de anon en todo (ningún flujo usa anon DELETE; los
  "borrados" del front son soft-delete vía UPDATE) + REVOKE UPDATE en las 7 tablas sensibles.
  Preserva escrituras anón legítimas (feedback_casos, referidos, leads, push_subscriptions,
  doctores_perfil; INSERT de cotizaciones/leads/scanner/citas). BD compartida → 1 run cubre ambos.
- ✅ **RESUELTO** (usuario corrió ambos SQL). Verificado en vivo post-fix: DELETE anón → 401 en todas
  las tablas; UPDATE anón (payload real) → 401 en las 7 sensibles; SELECT portafolio → 200 (lecturas
  intactas). Nota: un PATCH con body `{}` vacío da 204 aunque el permiso esté revocado (PostgREST
  corta sin evaluar columnas) — usar siempre una columna real al verificar permisos de UPDATE.

### 🟠 Catch derivado — `fix-bloat-pedidos-etapa2.sql` habría FALLADO (policy dependía de cliente_id)
El dump de `pg_policies` reveló que la política `pedidos_update_own` usa `cliente_id IN (SELECT id FROM
clientes WHERE user_id=auth.uid())` → depende de `pedidos.cliente_id`, la columna que E2 dropea.
Postgres rechaza dropear una columna de la que depende una policy → E2 (como estaba) rollbackea.
Mi verificación previa de E2 miró vistas/código pero NO políticas RLS. **Corregido**: E2 ahora hace
`DROP POLICY pedidos_update_own` + recrea con `user_id = auth.uid()` (canónico, sin el join legacy)
antes del DROP COLUMN. Sigue transaccional (si otra policy/vista aún referencia cliente_id, rollbackea
nombrándola). Lección: al planear un DROP COLUMN, revisar TAMBIÉN `pg_policies`, no sólo vistas/código.

---

## 2026-08-27 → 09-04  (frente de PAGOS + varios)

### 🟢 PayPal internacional SEGURO (reemplazo de Stripe suspendido) — ambos repos
Stripe suspendido → PayPal como riel internacional, construido con el patrón seguro de Wompi:
- `functions/api/paypal-create-order.js` — crea la orden con el **precio autoritativo de la BD** (`precio_total`
  +5.4% que absorbe el cliente → USD). El monto nunca viene del cliente.
- `functions/api/paypal-capture.js` — captura server-side, verifica `COMPLETED` + referencia + monto, marca
  Pagado (service-role) e inserta en `pagos`. Idempotente.
- `functions/api/paypal-webhook.js` — red de reconciliación (verifica firma del webhook con `PAYPAL_WEBHOOK_ID`).
- `js/pagos.js` — `abrirCheckoutPayPal` server-side (sin captura en navegador, cierra el hueco viejo);
  `inicializarPasarelas(...,referencia)` renderiza el botón; tarjeta habilitada (guest). Solo país≠CO.
- **Cableado**: `flujo-diseno` (modal de éxito, país≠CO) + **`pagar.html`** (link universal `/pagar?ref=CODIGO`
  para el modelo cotización-por-WhatsApp) con PayPal + Wompi + **Transferencia (sin comisión)**.
- 🔴 **Falta ACTIVARLO** (config, no código): ver `docs/ACTIVAR-PAGOS.md`.

### ✅ Auditoría de pagos (Wompi + PayPal) + fixes
- Wompi (`wompi-signature`, `webhook-handler`): sólidos (monto autoritativo, firma timing-safe, idempotente,
  anti-DoS). **Bug arreglado**: CORS de `wompi-signature` solo permitía prodigylabdental.com → bloqueaba los
  pagos Wompi de Alejandro (`alejandrocadcam.pages.dev`). Ahora allowlist dinámico (+`.pages.dev`).
- `supabase/config.toml`: versiona `verify_jwt=false` para `wompi-signature`/`verify-price` → un redeploy ya no
  rompe los pagos. (El fix del hueco de dinero de wompi-signature v2.0 sigue **pendiente de redeploy**.)

### ✅ Post-pago
- Cliente: banner "¡Pago Confirmado!" con nº de orden + botón **"Confirmar por WhatsApp"** (un-toque, prefill).
  PayPal ahora redirige a `seguimiento-caso?pago=ok` (mismo banner que Wompi).
- Staff: al confirmar pago se insertan **2 notificaciones internas** (la campana) — `admin/finanzas` + el
  **departamento de producción según el flujo** (diseño/fresado/impresión). En paypal-capture/webhook + Wompi webhook.
- `recordatorio-pago`: ahora manda el **link de pago** `/pagar?ref=` (antes seguimiento-caso).
- 💡 Aclarado: WhatsApp automático real necesitaría la API de Meta (evitada por costo/fricción); el aviso al
  cliente es un-toque wa.me; el aviso al staff es la campana (100% automático, sin WhatsApp).

### ✅ Otros (fin de agosto)
- **Autosave del perfil del doctor** (nombre/whatsapp/ciudad en localStorage) portado a diseño/impresión/lab
  (antes solo fresado).
- **Huérfanas** al linktree: `diseno-remoto`, `nosotros` (ya estaban en sitemap).
- **Gobernanza SQL**: `tools/sql-map.mjs` (reconcilia código↔repo, clasifica duplicadas/muertas) + baseline de
  vistas (`sql/_baseline/views.sql`) + 3 RPC muertas dropeadas. `tools/audit-schema-live.mjs` valida columnas +
  RPCs + **valores de enum** contra la BD real, en el **pre-push** (ambos repos).
- **Contratos**: `docs/CONTRATO-ESTADOS.md`, `docs/CONTRATO-COLUMNAS-PEDIDOS.md`.
- **Verificado en vivo** (PENDIENTES viejos ya resueltos): buckets Storage privados ✓, DMARC ✓.

## 2026-08-25

### ✅ Instagram PRODIGY: @labdentalprodigy → @prodigylabdental
Alejandro se queda con el perfil `@prodigylabdental` (el que ya coincide con el dominio y con el TikTok)
y deja de usar `@labdentalprodigy`. Reemplazadas las 7 referencias de la cuenta vieja en el sitio:
`index.html` (Schema.org sameAs + icono social), `js/footer.js` (footer global: href + title + aria-label),
`nosotros.html` (Schema.org sameAs), `patient.html` (href + texto visible), `mantenimiento.html`,
`terminos-y-legal.html`.
- **NO se tocó** el email admin `labdentalprodigy@gmail.com` (57 archivos: auth-guard, RLS SQL, edge functions,
  VAPID_SUBJECT). Es identidad de login/autorización, no red social.
- **NO se tocó** el WhatsApp `573212816716` (203 refs) — el número no cambia.
- **NO se tocó** `@jackcarvajal` de los 46 artículos (`articles.js` + `article.html`) — es la cuenta de autor
  ligada a Alejandro CAD/CAM, no al laboratorio.
- 🔴 Pendiente **fuera del código** (Meta Business Suite): desvincular el número de WhatsApp del perfil viejo
  y vincularlo al nuevo; mover la Página de Facebook al perfil nuevo; NO eliminar `@labdentalprodigy`
  (dejarlo con post de redirección) para evitar que el handle quede libre y lo tome un tercero.

## 2026-08-18

### ✅ Dual-estado abordado (contrato + convergencia + prevención)
`pedidos` tenía dos sistemas de estado en paralelo: `estado` (enum de 4 valores: Pendiente/Pagado/En Producción/
Despachado) y `estado_operativo` (texto, la máquina real de ~18 estados). Raíz de los 22P02.
- **Contrato**: `docs/CONTRATO-ESTADOS.md` — `estado_operativo` = verdad; `estado` = flag grueso legado; reglas.
- **Bug latente arreglado**: `client-panel` (y `recibo-caso`) decidían "entregado/cancelado/activos" leyendo
  `estado`, que **nunca** tiene esos valores → el doctor nunca veía el estado *Entregado*, el stat "entregados"
  daba 0, y el STL/calificación de entregados no aparecían. Migrado a `estado_operativo` (=`ENTREGADO`, etc.).
  `estadoBadge()` ahora prioriza `estado_operativo`. **Portado a Alejandro** (mismo patrón en sus 3 puntos).
- **Prevención**: `audit-schema-live.mjs` ahora valida también los **valores** de filtro de `estado` contra el
  enum real (caza 22P02 pre-push), además de columnas y RPCs. Ambos repos limpios.
- Etapa 2-DB (trigger que derive `estado` desde `estado_operativo`) NO se hizo: la convergencia de código ya
  elimina el drift y el enum mezcla pago+progreso; un trigger sería frágil. Se deja como opción futura.

### ✅ PREVENCIÓN — `audit-schema-live.mjs` + gate en pre-push (recomendación macro implementada)
Raíz de casi todos los 400 de esta sesión = schema drift (código pide columnas/RPCs que la BD ya no tiene).
Nuevo `tools/audit-schema-live.mjs`: extrae cada tabla·columna·RPC que usa el código y la **prueba contra la
base REAL** (42703/42P01/42P13/22P02/PGRST202). Se autovalida contra el esquema vigente → sin snapshot que
mantener; filtra ruido (mayúsculas=valores de enum) + allowlist de falsos positivos (jsonb/embed/bleed).
**Cableado al `.git/hooks/pre-push`** (corre `audit.mjs` + `audit-schema-live.mjs`; no bloquea si no hay red).
Probado en el push: ✓ todo lo que el código pide existe. Habría cazado cada 400 de hoy antes de desplegar.

### 🔴→✅ Auditoría RUNTIME (headless) — 3 clases de bug reales en producción
Corrí `audit-live` (carga real headless). Hallazgos + fixes (todos verificados en vivo con curl):
1. **Filtro de enum roto en 5 queries sobre `pedidos`** — `.not('estado','in','("cancelado","CANCELADO")')` (y `.eq` en métricas) daban **22P02/400** porque el enum `estado_pedido` **solo tiene {Pendiente, Pagado, En Producción, Despachado}** (no existe 'cancelado'). Afectaba: `operario` (tablero), `operario-diseno`, `operator-panel`, `panel-interno:4047`, `metricas:371`. Quitado el filtro (nunca excluía nada; los cancelados-por-doctor se ocultan por `estado_operativo`). Las 2 de `pedidos_doctor` (estado TEXTO) quedan OK.
2. **`createClient` de undefined en 5 páginas** (`metricas`, `metricas-churn`, `metricas-referidos`, `pruebas-carga`, `referidos-portal`) — cargaban supabase con **`defer`** pero el inline lo usa durante el parseo → `window.supabase` aún no existía. Quitado `defer` (como las páginas que funcionan).
3. **RPC `prodigy_forecast_semana`** — 400 `column created_at does not exist`: el SELECT externo del bloque "por día" usaba `created_at`, pero la subconsulta lo renombró a `dia/dow`. Corregido a `dow`/`dia` en `sql/patch-analytics-rpc-authz-2026.sql` (🟡 re-ejecutar).

### ✅ Auditoría edge functions (seguridad) + pasada a11y/perf públicas
**Edge functions** — revisadas las 27: `stripe-webhook` verifica firma HMAC en tiempo constante (sin fake-payments);
`factura` gateada con `verificarAdmin` que usa **`app_metadata.role`** (correcto, no user_metadata) + emails
hardcodeados; los POST públicos (gemini, send-email, notify-wa, referido-reward, etc.) tienen CORS allowlist +
rate-limit por IP (`caches.default`). Sin fuga de secretos. Nota menor: varias devuelven `e.message` al cliente
(fuga cosmética de detalles internos, no crítica).
**a11y/perf públicas** (44 páginas): 0 `<img>` sin alt, 0 `<html>` sin lang, 100% con bloque `prefers-reduced-motion`.
Arreglado: `recibo-caso.html` era dark sin `<meta color-scheme>` (flash blanco) → añadido; y `preconnect` faltante
a Google Fonts/cdnjs en 10 páginas live (calculadoras, flujos, guias-quirurgicas, referidos, links, revision-express).

### 🔴→✅ Vista `pedidos_operacion` desfasada rompía el tablero operario y el panel QA (400)
Auditando los selects contra la vista encontré (y verifiqué EN VIVO, 42703) que `operario.html:442` (tablero),
`operario.html:456` (comprobantes fab) y `calidad.html:396` (QA) pedían columnas que la vista no expone
(`cotizacion_fab_*, fabricacion_tipo, nombre_doctor, pago_estado, fotos_empaque, nota_calidad, timestamp_qa`) →
el `SELECT` fallaba entero → **no cargaban casos**. La vista es `security_invoker=true` (respeta la RLS del
invocador, no oculta filas), así que el fix seguro fue repuntar a `from('pedidos')` (mismas filas, todas las
columnas, sin recrear la vista). +`nombre_paciente` en el tablero. Validado en vivo + 0 fantasmas.

### ✅ Fase 2A+2B — Entrega consolidada / batching (idea de SINDEKAR)
**2A (doctor · `client-panel`)**: los casos activos se **agrupan por `fecha_entrega`** (columna que ya existe; los flujos ya la guardan) → 2+ casos misma fecha ⇒ "📦 Entrega agrupada · [fecha] — N casos se despachan juntos en una sola mensajería".
**Cortes reales (¡son DOS, según el flujo!)**: **mediodía (12 PM)** = express / sinterizado rápido (ver `MATRIZ_FRESADO` y el bloqueo `hora>=12` del sinter rápido) y **5:00 PM** = estándar. El aviso ahora es de 3 tramos (antes de 12 / entre 12 y 17 / después de 17), hora Colombia. NO inventé un corte único.
**2B (mensajero · `app/mensajero.html`)**: la lista de despachos se **agrupa por doctor+dirección** con encabezado "📦 Misma ruta · Dr · dir · N casos — una sola parada"; las tarjetas quedan contiguas y **cada caso conserva sus acciones** (no toqué la lógica de entrega). Solo agrupación visual → una parada por doctor/dirección.
- Sin migración, sin cron, sin tocar el intake. Lote = emergente de (doctor + fecha_entrega) / (doctor + dirección).
- **Alejandro NO aplica**: es solo diseño, sin despachos → no se porta.

**2C (operario · `app/operario.html`) — nesting de fabricación**: en los tableros de **fresado/impresión**, las tarjetas que comparten **material + color** muestran badge "▣ Nido {material} {color} · N casos" (mismo disco/placa en un solo montaje). Agrupa por columnas reales de la vista `pedidos_operacion` (material/color_vita) — la vista NO tiene fecha_entrega/nombre_doctor, así que el nesting es por material (que es lo correcto para fresado). Solo badge, sin reordenar el kanban.
- 🐛 **Fix de paso**: `operario.html` (chequeo de pago antes de producir, ~línea 596) consultaba `pago_estado,nombre_doctor` de la VISTA `pedidos_operacion` (no los tiene) → 400 → el protocolo de pago mostraba "pendiente" siempre. Repuntado a `from('pedidos')` (mismo patrón que el fix de :621).

### ✅ Feature — "Pedido en curso" / ventana de gracia (idea de SINDEKAR)
Tras crear un pedido, el doctor puede **cancelarlo** mientras un operario no haya iniciado la validación.
- **client-panel**: botón *Cancelar* en casos activos (visible solo con `estado_operativo` vacío o `VALIDACION_PENDIENTE`) → marca `estado_operativo='CANCELADO_DOCTOR'` (columna TEXTO, **no toca el enum `estado` frágil** — no acepta 'cancelado', da 22P02) + sello en `notas_cambios`. Badge *Cancelado* en historial; `activos` excluye cancelados.
- **operario.html**: el kanban filtra por lista de estados → **oculta `CANCELADO_DOCTOR` solo**, sin cambios de código.
- **4 flujos** (diseño/fresado/impresión/lab): aviso en el modal de éxito con link al panel. Sin migración SQL (RLS ya permite self-update).
- 🟡 **Follow-up**: `panel-interno-operaciones` y las RPC de métricas cuentan por `estado` (enum, sigue 'Pendiente' en un cancelado) → leve sobreconteo interno. Pendiente: excluir `estado_operativo LIKE 'CANCELADO%'` en esos conteos, o agregar un valor de enum de cancelación.
- 💡 **Fase 2 (pendiente decisión de negocio)**: corte diario ("suba STL hasta las 12:00 PM") que agrupa varios STL del doctor en un pedido/entrega por lote — requiere definir hora de corte + política de agrupación.

### ✅ Auditoría de las edge functions (Cloudflare `functions/api/*`) — mismo schema-drift
Auditadas las 27 functions serverless (service_role, sin RLS que las tape). 3 bugs reales:
- **resumen-mensual.js** — consultaba `pedidos?select=...,total,...` (fantasma) → 400, el resumen mensual no salía → `precio_total`.
- **RPC `prodigy_cotizaciones_por_vencer`** — seleccionaba `c.codigo/c.doctor/c.whatsapp` inexistentes en `cotizaciones` (42703) → `expire-cotizaciones` no enviaba WA de por-vencer → `LEFT(id,8)/doctor_nombre/doctor_tel` (`sql/fix-cotizaciones-por-vencer.sql`, 🟡 falta correr).
- **lead-magnet.js** — insertaba `recurso_descargado/fuente/negocio` en `leads_doctores` (no existen) → 400, **los leads de lead-magnet se perdían** → `origen`+`notas` (sin SQL).
- **Paridad Alejandro**: mismo bug en `alejandro_cotizaciones_por_vencer` (tabla compartida) → arreglado (`sql/fix-cotizaciones-por-vencer.sql` en su repo, 🟡 falta correr). `resumen-semanal.js` ya usaba `precio_total` (sano).
- Limpias (verificadas vs esquema): pagos, analytics_events, veneer_leads, notificaciones_internas, logs_incidencias, stripe-*, factura, referido-reward.

### ✅ Validación total front↔BD (con esquema real de las 57 tablas)
`tools/audit-schema.mjs --schema-all` cruzó todo el código contra el esquema real. De 35 candidatos:
- **Arreglado**: `leads_doctores` — panel ordenaba `.order('fecha_descarga')` (inexistente) → 400 en lista de leads → `created_at`.
- **Falsos positivos**: cotizaciones (`cantidad/material` van en jsonb `items`), catalogo.precio_base (bleed).
- **Arreglados (2ª/3ª pasada, autónomo, validados con audit-schema)**: Alejandro `envia-tu-scanner` (insertaba `negocio` inexistente → se perdían solicitudes de escáner) y `admin-panel` cotizaciones (`doctor→doctor_nombre`); `alejandro_top_servicios` reconstruida; app/calidad QA (`fotos_calidad→fotos_empaque`, `timestamp_calidad→timestamp_qa`, quitado `calidad_user_id`); operario:621 (`nombre_doctor` vía pedidos base); metrics-churn (alias); **equipo_mantenimiento** → creada tabla `mantenimiento_log` + repuntado el código.
- **Pendiente SQL (correr en Supabase)**: `sql/fix-pedidos-doctor-revisiones.sql` (ADD COLUMN revisiones_usadas), `sql/create-mantenimiento-log.sql` (CREATE TABLE). Vistas (`pedidos_operacion`/`doctors_inactivos`/`despachos`) opcionales. Ver `sql/PENDIENTE-otros-ghosts.md`.

### ✅ FAQ /preguntas — categoría "Servicios" (10 preguntas)
Diseño CAD, software, materiales fresado, solo fresado, impresión 3D, Lab Full, niveles, escaneo domicilio, Aidite, fotogrametría. + filtro + schema FAQPage (12→22). También ~14 respuestas nuevas en el artefacto de WhatsApp.

### ✅ Métricas RPCs — DESPLEGADAS
Ejecutado en Supabase con éxito. Enum `estado` comparado como `::text` (el enum desplegado difiere del repo — ni `cancelado` ni `Cancelado` validaban). Consolidado en `sql/EJECUTAR-EN-SUPABASE-metricas.sql`.

---

## 2026-08-17

### ✅ Herramientas de auditoría automática (`tools/`) — prevención pre-deploy
Nacen de los bugs recurrentes (anon key rotada→401, column mismatches→400). En ambos repos + git hook `pre-push`:
- `tools/audit.mjs` (estático, ~1s): anon key drift, IDs duplicados, enlaces internos rotos, SEO básico.
- `tools/audit-live.mjs` (runtime headless): errores JS de consola, llamadas Supabase/API 4xx, páginas vacías.
- `tools/audit-schema.mjs` (contrato front↔BD): extrae tablas/columnas/RPCs que toca el código y valida vs esquema real (`--schema`) → caza columnas fantasma. Ver `tools/README.md` y CLAUDE.md §9.

### ✅ Auditoría de backend/BD (raíz de los 400) — schema drift
`audit-schema` + `information_schema` revelaron: `pedidos` con ~130 columnas (4 "total"), 6 tablas `pedidos*`
solapadas, columnas bilingües. **RPCs de dashboard/recordatorios rotas por columnas fantasma** — corregido en repo
(`p.total→precio_total`, `p.doctor→nombre_doctor`, `servicio→tipo_trabajo`, `p.whatsapp→telefono`, enum
`cancelado`/`CANCELADO`/`en_diseno`→valores reales). ✅ RESUELTO y DESPLEGADO en Supabase (2026-08-18, enum como ::text). Ver `sql/PENDIENTE-metricas-rpcs.md`.

### ✅ Otros hallazgos de las herramientas
- **portafolio.html** + app/agregar-caso: `casos_portafolio?publicado` (columna inexistente) → `visible`. 400→200.
- **app/calidad + contabilidad**: link "Cerrar sesión" `../login.html` (root inexistente) → `/app/login.html`.
- Contador de waitlist: fallback elegante cuando total=0 (RPC `waitlist_labs_count` ya corre).

### ✅ Home: coverflow de servicios por flujo/categoría
Chips `Todos/Diseño CAD/Fresado/Impresión 3D/Lab Full` que filtran las tarjetas (`data-cat`) + CTA contextual
"Pedir por flujo de X". `coverflow-svc.js` retrocompatible. Iconos con su color original.

### ✅ Atención al cliente — artefacto de respuestas WhatsApp
Artefacto con mensajes auto (bienvenida/ausencia) + ~17 respuestas rápidas por tema (copiar/pegar, con atajos)
+ guía de automatización en 3 niveles (App WhatsApp Business → no-code → Cloud API + bot Gemini en Cloudflare).
https://claude.ai/code/artifact/0290c216-5dd1-4a87-bbab-5c4569b66351

### ✅ Reglas anti-slop
CLAUDE.md §9 (verificar esquema real antes de tocar BD, correr audit tools, no columnas bilingües/tablas solapadas)
+ memoria de sesión. Nace de los hilos de X (gastonfoncea/adevsays) sobre slop de IA sin guía.

---

## 2026-08-11

### ✅ Auditoría profunda del sitio (crawler CDP) — bugs JS reales corregidos
Rastreo headless de ~40 páginas PRODIGY + ~38 Alejandro. Errores JS que **mataban el JS de la página**
(mismo patrón que la página vacía de guías):
- **caso.html** (ambos): `const PALABRAS_PROHIBIDAS` duplicado con `content-guard.js` → SyntaxError. Renombrado a `_CASO`.
- **nosotros.html**: `null.classList` en `onScroll` (no existe `#navbar`, lo inyecta header.js) → guarda `if(!nav)return`.
- **patient.html**: `escapeHtml is not defined` en `renderError` (estaba anidada) → definida en scope exterior.
- **calculadora-diseno** (Alejandro): `biomecanica-rules.js` tenía `mensaje` con template literal `${opts}` que se evaluaba **en carga** → ReferenceError rompía el módulo. A string estático (como PRODIGY). Bump v20260811.
💡 Los "8 slugs rotos" del coverflow y `/terminos` (Alejandro) eran **falsos positivos**: los resuelve `_redirects` (el server local no lo procesa).

### ✅ Analytics propio nunca registró — enrutado por edge function
`prodigy-analytics.js` insertaba directo en `analytics_events` con columnas en inglés (`event/page/ts/props`→400)
y además `anon` tiene INSERT **revocado por diseño** (→401). Ahora POST a `/api/track-event` (service_role,
rate-limit, sanitización) con contrato `{evento,pagina,negocio,metadata}`; `session_id` va en metadata. Bump v20260811.
💡 Regla: 400 = columna inexistente; 401 en insert = RLS/GRANT revocado (el camino correcto es la edge function).

### 🔴→✅ Anon key vieja/rotada rompía features (calculadoras, soporte, waitlist)
6 archivos PRODIGY (calculadora-diseno/fresado/impresion, soporte, para-laboratorios, app/metricas) + 5 Alejandro
(calculadora-diseno, cursos, flujo-diseno, soporte, app/metricas) usaban una anon key **antigua (iat 2024)** que
daba **401** — mientras los otros 58 archivos usan la vigente (iat 2026). Rompía en silencio el guardado de
cotizaciones, tickets de soporte y el form+contador de waitlist. Reemplazada por la key vigente en los 11.
💡 Cómo se detectó: `sb.rpc('waitlist_labs_count')` daba 401 con la key vieja; decodificar el JWT (iat/exp) reveló
la diferencia. Verificado: RPC pasó de 401 → 200. Contador con fallback elegante cuando total=0 ('sé de los primeros').

### 🟡 Panel de métricas (app/metricas) — RPCs rotas por schema drift
`tools/audit-live.mjs` detectó 400 en las RPCs del dashboard. Probadas directo: `prodigy_dashboard_semana`
usaba enum `'cancelado'` (real: `'Cancelado'` → **corregido en repo, falta re-ejecutar**); `prodigy_top_doctores`
(`column p.doctor` → `nombre_doctor`), `prodigy_ingresos_por_canal` (`p.total` → `monto_total`),
`prodigy_tiempos_entrega`/`prodigy_pedidos_por_material` (`servicio` no existe en la tabla desplegada).
El esquema desplegado difiere del repo (`pedidos` es RLS, no introspectable con anon). Detalle en
`sql/PENDIENTE-metricas-rpcs.md`. Interno (admin), no afecta al público.

### ✅ casos_portafolio: columna 'publicado' inexistente → 'visible'
Contador de casos del **portafolio público** (y stat de app/agregar-caso) usaban `?publicado=eq.true` (columna
que no existe) → 400. Cambiado a `visible`. Verificado 400→200. (Detectado por audit-live.)

### ✅ IDs duplicados (HTML inválido)
- `theme-btn` (flujo-fresado/impresion): 2 botones → `id`→clase `.theme-btn` + selectores JS.
- `journal-search`: había 2 cajas de búsqueda → quitada la duplicada.
- `seguimiento-caso` (ambos): panel `#resultado`/`#noEncontrado` **duplicado entero** (copia B muerta) → eliminada.

### ✅ Limpieza / sanitización
- Home: eliminado `#modal-canal` + `abrirModalCanal` + form + signup (122 líneas huérfanas del canal).
- Home: CSS muerto del canal (`glowGreen/Blue/Cyan/Ink`, `.cajon-whatsapp/drive/wetransfer/dropbox`, glint,
  `.canales-envio-persuasive`, `.cajones-persuasive-grid` — quitado solo el selector muerto de los grupos con `.cajon-persuasive` vivo).

### ✅ Home: sección canal → registro + coverflow por categoría
- **"SELECCIONA TU CANAL DE ENVÍO"** (Drive/WeTransfer/WhatsApp) anulada → **"Crea tu cuenta y envía tu primer caso"**
  con 6 beneficios + CTA al sistema propio (`/flujo-diseno`). Quitado el CTA duplicado "PEDIR MI CASO AHORA".
- **Coverflow de servicios por flujo**: chips `Todos/Diseño CAD/Fresado/Impresión 3D/Lab Full` que filtran
  (data-cat multi-valor) + CTA contextual "Pedir por flujo de X". `coverflow-svc.js` retrocompatible + centrado inicial. Bump v20260811.

### ✅ Otros
- **diseño-remoto** (ambos): iconos emoji→FA, flujo primario al sistema propio, hover en tarjetas.
- **guías-quirúrgicas** (ambos): reveal robusto (threshold 0 + fallback scroll) — `.12` dejaba el contenido vacío.
- **8 tarjetas de servicios** del home iban a 404 → `_redirects` 301 a `/diseno-remoto` / `/impresion-3d`.
- **instalar-app.html** creado en Alejandro (paridad; footer enlazaba a página inexistente → 404 site-wide).
- Emoji quitado del `<h3>` CAPACIDAD DE PRODUCCIÓN (a11y).

### 🟡 Pendiente (SQL — correr en Supabase)
- **Contador de waitlist**: `sql/waitlist-count-rpc.sql` — RPC `waitlist_labs_count()` (anon no puede SELECT por RLS).
  El código ya llama la RPC con fallback silencioso; falta **ejecutar el SQL** para que muestre el número.

---

## 2026-07-25

### 🔴→✅ Captura de leads 100% rota — columna fantasma recurso_descargado

`leads_doctores` no tiene `recurso_descargado` (real: `notas`); los 9 inserts la usaban → PGRST204/400
→ ningún lead se capturó nunca (calculadoras, journal/blog lead-magnets, cursos, nosotros, soporte).
Corregido recurso_descargado→notas en PRODIGY (6 inserts + panel-interno lectura) y Alejandro (3 inserts
+ admin-panel lectura). Además `whatsapp` es NOT NULL y los forms de contacto (nosotros PRODIGY,
soporte Alejandro) no lo mandaban → añadido whatsapp:'—'. `origen` tiene CHECK (categórico), por eso
el texto va a `notas`. Filas 'AUDIT BOT BORRAR' también en leads_doctores.
💡 Método: PGRST204 al insertar = columna que no existe en la tabla; 23514 = viola CHECK; 23502 = NOT NULL.

### ✅ El bug RETURNING también en las 5 calculadoras (cotizaciones)

Barrido multilínea de `.insert().select()` en páginas públicas: las 5 calculadoras (PRODIGY
calculadora/-diseno/-fresado/-impresion + Alejandro calculadora-diseno) guardaban la cotización con
`.insert(payload).select('id')` → RETURNING revierte el insert anon (42501) → ninguna cotización
pública se guardó nunca (mostraba "✓ Guardada" en falso). Mismo fix: id uuid client-side + sin .select.
`app/inventario.html` (lotes_material con RETURNING) es staff autenticado → no aplica. Filas de prueba
'AUDIT BOT BORRAR' también en cotizaciones (limpieza en verificar-pedido-prueba §2b).

### ✅ Auditoría de transiciones de estado — 5 UPDATEs rotos por enum

Con `pedidos` ya no-vacía, auditadas las transiciones del staff contra la BD real. Enum `estado_pedido`
= Pendiente/En Diseño/En Revisión/En Producción/Pagado; `estado_operativo`/`pago_estado` = TEXT libre.
Corregidos 5 updates que escribían valores inexistentes al enum `estado` (todo el UPDATE fallaba):
PRODIGY `operator-panel` (terminado→se quita), `mensajero` (EN_REPARTO→estado_operativo), `panel-interno`
(POR_DESPACHAR→estado_operativo); Alejandro `client-panel` aprobar-diseño y pedir-cambios (estado
inválido dentro del update con diseno_aprobado/notas → fallaba todo; nunca funcionaron). Flujo de escáner
verificado sano. 🟡 Pendiente: Alejandro usa un enum de estado ficticio en su display (client-panel:684,
admin-panel, calculadora-diseno) — refactor dedicado al enum real. Dejó filas 'AUDIT BOT BORRAR' en
pedidos y solicitudes_scanner (limpieza en sql/verificar-pedido-prueba-2026-07.sql).
💡 Método: `estado_operativo`/`pago_estado` aceptan cualquier valor (text), `estado` es enum estricto —
probado con `?col=eq.valor` (error 22P02 = valor fuera del enum).

## 2026-07-23

### 🔴 Auditoría pre-lanzamiento — sospechoso de por qué `pedidos` sigue vacío

Barrido de "qué falta para lanzar". Infra OK (webs 200, APIs vivas, chatbot `/api/gemini` responde,
sitemaps 200). Confirmado por screenshots del usuario: `WOMPI_INTEGRITY_SECRET` ya existe en Supabase
Secrets, buckets sensibles ya privados (`pedidos-archivos`, `dental-cases`, `evidencias-entrega`,
`scanner-uploads`, `casos`); `portafolio`/`links-media` siguen PUBLIC (correcto, contenido público).
Faltan secrets Meta (WhatsApp auto). Existe `PADDLE_API_KEY` (pasarela Paddle configurada).

🔴 **Hallazgo:** los 4 flujos de creación (`flujo-diseno.html:2104`, `flujo-fresado.html:4184`,
`flujo-lab.html:979`, `js/flujo-impresion.js:2285`) mandan `tipo_trabajo` pero NO `servicio`.
`schema-completo.sql:52` declara `servicio text NOT NULL` y ningún patch del repo lo renombra/dropea.
Si en la BD real `servicio` sigue NOT NULL sin default → todo INSERT de pedido revienta → tabla vacía
(explicaría el count=0 histórico). Creado `sql/diagnostico-pedidos-columnas-2026-07.sql` para
confirmarlo ANTES de la prueba en vivo. Como la tabla `pedidos` es compartida, el fix sirve para
PRODIGY y Alejandro de una vez. 💡 `schema-completo.sql` está desactualizado — NO es fuente de verdad.

### ✅ CAUSA RAÍZ del count=0 encontrada y corregida

El diagnóstico (corrido por Alejandro en Supabase) reveló: columnas obligatorias de `pedidos` =
`precio_base`, `precio_total`, `tipo_trabajo`. Los flujos **nunca mandaban `precio_base`** (NOT NULL
sin default) → todo INSERT reventaba en silencio. `servicio` descartado (ya no existe en la BD).
Corregido `precio_base` (= `STATE.total`, subtotal) en los 5 INSERT: PRODIGY `flujo-diseno.html:2117`,
`flujo-fresado.html:4195`, `flujo-lab.html:986`, `js/flujo-impresion.js:2297` + Alejandro
`flujo-diseno.html`. Bug 2: `client-panel.html` pedía `servicio` (inexistente) en su `.select()` →
habría roto el panel del cliente al ver el 1er pedido; quitado del SELECT (render ya cae a `tipo_trabajo`).
🟡 Falta la prueba en vivo tras deploy (crear pedido real → confirmar en `pedidos`).

### 🔬 Auditoría profunda vía anon REST — 3 obstáculos en cadena

Usando la anon key (pública) contra PostgREST se validó el INSERT sin depender de la prueba
manual. Cada obstáculo estaba oculto tras el anterior:
1. ✅ `precio_base` faltante (ya corregido).
2. ✅ `estado:'Borrador'` → el enum `estado_pedido` real NO tiene 'Borrador' (repo desactualizado).
   Valores reales: Pendiente/En Diseño/En Revisión/En Producción/Pagado. Corregido a 'Pendiente'
   en los 5 flujos (PRODIGY x4 + Alejandro).
3. 🔴 RLS 42501: insert anónimo que cumple todas las condiciones de la policy del repo igual es
   rechazado → la policy `pedidos_insert_flujo_publico` desplegada ≠ repo (o no existe). Bloquea
   la creación de pedidos de clientes sin sesión. Creado `sql/diagnostico-policies-insert-pedidos-2026-07.sql`;
   fix probable: re-ejecutar `patch-pedidos-insert-anon-2026-07.sql`.
Verificado además: todas las columnas leídas por paneles y escritas por los INSERT existen en la BD.

### ✅ CAUSA RAÍZ DEFINITIVA del count=0 — el RETURNING de .select('id')

Tras descartar columnas, enum, policies y triggers, la prueba decisiva: POST anónimo con
`Prefer: return=minimal` → **201** (el insert SÍ está permitido). El culpable era el
`.insert([...]).select('id')` de los flujos: el `.select()` añade un `RETURNING id` que exige
una policy SELECT para anon sobre la fila nueva; como no existe, PostgREST **revierte todo el
insert** y devuelve 42501. Por eso `pedidos` llevaba 730 días vacía pese a que el insert era válido.
**Fix sin SQL:** cada flujo genera su `id` (uuid) con `crypto.randomUUID()` (con fallback) y lo manda
en el insert; se elimina el `.select('id')`. El flujo conserva el id para `pedido_archivos`.
Aplicado en los 5 flujos (PRODIGY: diseno/fresado/lab/impresion + Alejandro diseno). `node --check` OK.
💡 Método de sondeo con anon key: `Prefer: return=minimal` vs `return=representation` aísla si un
fallo es del INSERT o del RETURNING. Dejó 2 filas de prueba 'AUDIT BOT BORRAR' (borrar con
sql/verificar-pedido-prueba-2026-07.sql §2b).
💡 Método útil para el futuro: probar columnas/enums/policies contra prod con la anon key vía
`?select=col` (columna), `?estado=eq.valor` (enum) y POST de prueba (RLS) — sin tocar el Dashboard.
💡 Confirmado (3ª vez) que los .sql del repo (schema-completo, enum, policies) están desactualizados
vs la BD viva.

### 🎨 Kit de marca Alejandro CAD/CAM — fix servicio duplicado

Artefacto Claude: s3 renombrado de "Wax-up / Sonrisa" (duplicaba s4) a "Guía quirúrgica"/"Surgical guide"
en i18n ES/EN + 3 títulos estáticos. Republicado en misma URL.

## 2026-07-19

### ✅ Cadena de diseño completa — el eslabón que faltaba

Preparando la validación end-to-end aparecieron **tres cortes** en la misma cadena
(cliente sube → operario diseña → doctor revisa → cliente descarga). Cada uno rompía el
flujo por su cuenta:

**1. El diseño del modal QA nunca le llegaba al doctor** — `app/operario-diseno.html`
El botón principal (QA de cada caso) escribía en `link_diseno`, pero la carga masiva escribía
en `html_diseno_url`, y `revision-diseno.html` **exige `html_diseno_url`**. Todo diseño subido
por el camino natural era invisible para el doctor. Además un link de Drive tampoco serviría:
el visor hace `fetch()` del HTML y Drive lo bloquea por CORS.
Fix: campo para **subir el visor Exocad (.html)** → `dental-cases/{id}/v{n}.html`, firmado a
`html_diseno_url`. Botón nuevo **"Enviar al doctor a revisar"** (`REVISION_CLIENTE`,
`stl_liberado=false`) — antes solo existía "Aprobar y entregar", que se saltaba la revisión.

**2. El doctor no podía ver sus propios pedidos** — `sql/patch-cliente-ve-sus-pedidos-2026-07.sql` ✅
Tres columnas distintas para lo mismo: el flujo no guardaba `email`, el panel filtra por
`.eq('email', email)`, y la única policy de SELECT miraba `doctor_uid` (que nadie escribe).
RLS le negaba todas las filas → panel vacío.
Fix: el flujo guarda `email` + `user_id` si hay sesión; policies de SELECT y UPDATE que
reconocen al dueño por `user_id` OR `doctor_uid` OR `email`. El UPDATE abre la fila, no las
columnas — las sensibles siguen protegidas por `trg_restrict_client_pedido_updates`.

Con esto la cadena cierra de punta a punta por primera vez.

### ✅ Entorno de pruebas · Tour corregido · Fechas con festivos

**🧪 Modo prueba — `sql/patch-modo-prueba-2026-07.sql` ✅ EJECUTADO**
Se podía probar el sistema solo creando pedidos reales. Ahora un usuario con
`app_metadata.role = 'test'` recorre todos los flujos sin pagar:
- Columna `es_prueba` + vista `pedidos_reales` (KPIs y facturación excluyen las pruebas)
- El trigger de estado inicial respeta `pago_estado='pago_confirmado'` **solo** si `es_prueba`;
  si alguien manda `es_prueba=true` sin el rol, se le quita
- `limpiar_pedidos_prueba()` borra todo el rastro — **no se expone a la API** a propósito
- `js/modo-prueba.js`: se activa **solo con sesión real**, nunca con un parámetro de URL o
  localStorage (eso lo encendería cualquiera). Franja fija en pantalla.
- 🔴 **Falta crear el usuario** en Dashboard → Authentication → Users + asignarle el rol.
  💡 Tras asignarlo hay que **cerrar y reabrir sesión**: el rol viaja dentro del JWT.

**🎯 Tour — apuntaba a botones equivocados**
Los selectores eran genéricos: `'[type=submit], .btn-enviar, .btn-primary'`. `querySelector`
devuelve el **primer** match de toda la página, así que "Envía el caso" señalaba el botón
**ACCESO del header**. Y los 4 flujos compartían el mismo guion (`TOURS[f] = TOURS['flujo-diseno.html']`)
pese a tener IDs distintos. Ahora cada flujo tiene su guion con IDs reales, verificados uno a
uno contra su HTML. En fresado/impresión se apunta a `#btn-submit` y no a
`#btn-whatsapp-confirm`, que vive en un modal cerrado y no sería visible.

**📅 Fechas de entrega — `js/fechas-habiles.js` (ambos repos)**
`flujo-diseno` y `flujo-lab` calculaban así: `if (d !== 0 && d !== 6 && h >= 8 && h < 18)`.
Saltaban fin de semana pero **no conocían los festivos** — 18 al año en Colombia, casi todos
lunes — ni el corte de 5 PM que anuncia el propio banner. Un pedido de **viernes 6 PM
prometía entrega el sábado**.
Además los criterios no coincidían: impresión documenta "Lunes a Sábado" y diseño saltaba
también el sábado — el mismo caso daba fechas distintas según por dónde entrara.
- Módulo compartido: festivos (fijos + Ley Emiliani + Pascua por Butcher), días hábiles,
  corte configurable en un solo `CFG`.
- Verificado: 18 festivos en 2026 · viernes 17-jul 6PM → **martes 21** (el 20 es festivo) ·
  16 h hábiles desde jueves 9AM → viernes 3PM.
- Avisa **"(incluye N festivos)"** — mata el reclamo de *"me dijeron 24 horas"*.
- ⚠️ **NO se tocó** `calcularFechaEntrega()` de fresado ni impresión: están INTOCABLE y ya
  calculaban bien con su propia copia de los festivos.

---

### 🔴🔴 HALLAZGO MAYOR — NINGÚN PEDIDO SE ESTABA GUARDANDO (resuelto)

```sql
SELECT negocio, count(*) FROM pedidos GROUP BY negocio;   -- → 0 filas
```

**La tabla `pedidos` estaba VACÍA.** Nunca se guardó un pedido, en ninguno de los dos
proyectos. Todo el negocio ha corrido a punta del mensaje de WhatsApp: la base, los
paneles, los reportes y los KPIs miraban una tabla sin una sola fila.

**Causa** — la única política de INSERT sobre `pedidos` era:
```sql
FOR INSERT TO authenticated WITH CHECK (doctor_uid = auth.uid())
```
Dos bloqueos, cada uno suficiente por sí solo:
1. `TO authenticated` — los 4 flujos públicos se llenan **sin login**. El rol es `anon`,
   que no figuraba en ninguna política de INSERT → rechazo garantizado.
2. `WITH CHECK (doctor_uid = auth.uid())` — el JS **nunca envía `doctor_uid`**. Un
   `WITH CHECK` que no da TRUE deniega, así que ni un doctor con sesión habría pasado.

**Por qué nadie se enteró** — los 4 flujos hacían `if (error) console.warn(...)`. El doctor
veía *"¡Orden registrada!"*, el WhatsApp salía normal, y el pedido nunca existió.
Mismo vicio que el CBCT perdido: **el fallo ocurre pero es MUDO**. Van tres casos del mismo
patrón en dos días — archivos, log de auditoría y ahora el pedido entero.

**Sobre la auditoría anterior:** `patch-mass-assignment-insert-pedidos-2026-07.sql` razonaba
sobre *"un doctor **AUTENTICADO** podía insertar con `pago_estado='pago_confirmado'`"*.
La premisa era falsa — en estos flujos nadie está autenticado. Se auditó un escenario que no
existía mientras el real estaba roto. 💡 Su trigger sigue siendo correcto y **es justamente lo
que hace seguro abrir el INSERT a `anon`**.

**Fix:**
- `sql/patch-pedidos-insert-anon-2026-07.sql` ✅ **EJECUTADO** — política de INSERT para `anon`
  con guardas (no puede atribuirse `doctor_uid`/`user_id`, `negocio` válido, `codigo` y
  `nombre_doctor` obligatorios, techo de monto). `pedidos_insert_owner` reescrita para aceptar
  `doctor_uid` NULL. **No se abre SELECT a `anon`**: escribe y no ve nada.
- `js/pedido-guard.js` (ambos repos) — el fallo deja de ser mudo: aviso en pantalla al doctor
  (su WhatsApp SÍ salió, lo que falló es el registro), copia en `localStorage` y rastro en
  `logs_incidencias`.

**🔴 PENDIENTE — la prueba que valida todo:** crear un caso desde `/flujo-diseno` en ventana
privada (sin sesión) y verificar que aparece en `pedidos` y en `/ficha`. Hasta que eso pase,
nada de esta ronda está confirmado con datos reales.

### ✅ Ficha única de caso — `/ficha` (`app/ficha-caso.html`)
Para responderle a un doctor o validar un caso había que recorrer varios paneles. Ahora una
búsqueda (código, doctor o paciente) muestra en una pantalla: datos y estado, **lo que envió
el doctor** vs. **lo que se entregó** (separado por etapa desde `pedido_archivos`), archivos
de casos viejos leídos de las columnas antiguas, entrega/mensajería e historial de quién hizo
qué. Avisa *"N archivos no llegaron"* y *"este caso no tiene ningún archivo"*.

---

## 2026-07-18

### ⚠️ Ronda 5d — CI en verde en ambos repos (los correos de "Run failed")

**Alejandro fallaba en CADA push desde hacía tiempo** → un correo por cada uno. Con el CI
permanentemente en rojo, un fallo real pasa desapercibido: fue exactamente lo que ocurrió.
- `offline.html` no existía → **creada** y enlazada en `sw.js` (entra al PRECACHE y es el
  fallback sin red). Antes caía en `/404.html`, que dice "no encontrada" — mensaje equivocado
  cuando el problema es que no hay internet. Avisa que los archivos del caso NO se enviaron.
- **24 handlers JS inline** en `index.html`: solo cambios de `border-color` en hover →
  pasados a CSS (`.svc-card` / `.svc-gold` / `.svc-cyan`). Se ve igual, no depende de JS y no
  choca con una CSP que prohíba código en atributos.
- `instalar-app.html` no existe en ese proyecto: la lista de FAQPage se copió de PRODIGY.
  Sacada de la lista con nota.
- Resultado: **89 ✅ 0 ❌**.

**🔴 Deploy de PRODIGY roto por mí (`46aa0b3`)** — escribí `FlujoUploader.registrarEnPedido()`
sin `window.` en `js/flujo-impresion.js`, que está en el lint crítico y usa `window.FlujoUploader`
en el resto. eslint → `no-undef` → deploy caído.
- 💡 **LECCIÓN (segunda vez que pasa):** correr `npm run lint` **antes** de pushear, no solo
  `smoke-tests`. Los tests pasaban; el lint no. Son dos puertas distintas del workflow.

---

### ✅ Ronda 5c — Aprobación → producción · Contabilidad · Registro de archivos

**🔴 La aprobación del doctor no llegaba a producción (resuelto)**
`prodigy_rd_aprobar()` escribe `estado_operativo='DISENO_APROBADO'`, pero el trigger de
avisos evalúa `NEW.estado IN ('APROBADO','APROBADO_CLIENTE')`. **Columnas distintas** y nada
pone jamás `estado` en `'APROBADO'` → esa rama **nunca se ejecutó**. Y `departamento_actual`
solo se escribía en el enrutado manual, así que el caso aprobado no caía en la bandeja de
ninguna área: esperaba a que alguien lo notara a ojo.
- `sql/patch-aprobacion-a-produccion-2026-07.sql` ✅ **EJECUTADO**. Tres ramas:
  fabricación pagada → enruta y avisa al área · sin pago → avisa a admin sin enrutar
  (producir sin cobrar consume material a riesgo) · solo diseño → avisa que hay que liberar.
- 💡 La rama vieja sobre `estado` sigue muerta pero no se elimina: ese mismo trigger maneja
  otros casos que sí funcionan (CAMBIOS_SOLICITADOS, pago, urgente).

**✅ Contabilidad — de solo cifras a ver archivos y personas**
Antes solo leía `pedidos`. Dos tabs nuevos:
- **Productividad:** agrupa `historial_diseno.actor` por persona y clasifica cada acción en
  diseños / revisiones / producción, con última actividad y export CSV. No necesitó parche
  de BD: `auth_historial_all` ya permite SELECT a todo autenticado.
- **Archivos por caso:** busca por código, doctor o paciente; lista diseño, STL y fotos
  firmando la ruta al momento (1h). Trae además el **despacho de mensajería** (estado,
  fechas, novedades) — lo que cierra el ciclo del cobro y contabilidad no veía.
- 🔴 `sql/patch-contabilidad-archivos-2026-07.sql` **PENDIENTE**. Las policies de storage
  listan roles uno por uno y `'contabilidad'` no estaba en ninguna. Se agregan 3 de
  **solo lectura**: verifica, no produce, y así no altera la evidencia que audita.

**✅ Tabla `pedido_archivos` — un registro por archivo**
Los archivos vivían en 4 columnas sin estructura (`stl_url` con URLs pegadas por `' | '`,
`stl_urls`, `stl_ruta`, `fotos_feedback`). No se podía saber cuántos archivos debían llegar,
ni qué pedidos están incompletos, ni cuál imagen es la radiografía y cuál la toma de color.
- 🔴 `sql/patch-pedido-archivos-2026-07.sql` **PENDIENTE**. Etapa + tipo clínico
  (escaneo, cbct, radiografía, foto_clinica, proyecto_cad, librería, diagnóstico, diseño,
  stl_final, comprobante, factura, evidencia) + bucket + **ruta, no URL firmada**.
  Vista `pedidos_archivos_resumen` para ver qué trae y qué le falta a cada caso.
- `js/registro-archivos.js` deduce el tipo por extensión y nombre. El ZIP es ambiguo
  (CBCT o librería): si el nombre sugiere tomografía se marca `cbct`, que es el caso que más
  importa no perder.
- **`registrarFallo()`** deja constancia de lo que NO llegó — antes un archivo descartado no
  dejaba ninguna huella en la base. Esa era la razón de que el CBCT perdido fuera invisible.
- 💡 NO migra ni borra columnas: se llena en paralelo. Migrar de golpe rompería los paneles.

**✅ Paridad Alejandro** — `3624660` (mismo bug del CBCT, crítico ahí porque las guías
quirúrgicas dependen del CBCT) y `a7922c3` (registro de archivos). El SQL corre una sola vez
(Supabase compartido); el código va repo por repo.

### 🔴 PENDIENTE — Alejandro no tiene `revision-diseno.html`
PRODIGY ofrece fabricación al aprobar el diseño (Colombia: fresado/impresión · internacional:
solicitud especial con envío). **Alejandro no tiene esa página**, y siendo el proyecto más
orientado a diseño es justo donde más ingreso se deja sobre la mesa: el cliente aprueba y
nadie le ofrece fabricar.

---

### 🔴 Ronda 5 — FLUJO DE ARCHIVOS: 5 fallas que impedían entregar (resueltas)

Auditoría completa del ciclo de archivos (cliente sube → operario trabaja → cliente recibe).
Se encontraron fallas **silenciosas**: nadie veía un error, pero el caso llegaba incompleto
o el entregable nunca alcanzaba al doctor.

**1 · El STL final no le llegaba al doctor** 🔴→✅
- `operario-diseno.html:669` sube el STL al bucket **`dental-cases`** y guarda la ruta en `stl_ruta`.
- `client-panel.html` lo buscaba en **`prodigy-files`** → *"Error generando link"* siempre.
- Fix: constante `BUCKET_STL = 'dental-cases'` + soporte para el formato antiguo (URL completa).

**2 · La purga dejaba archivos huérfanos y rompía la referencia** 🔴→✅
- `purgar-stl-storage.js` borraba de **`diseno-archivos`** (tercer bucket distinto).
- El DELETE daba 404 → se contaba como éxito (línea 41) → **igual limpiaba la BD**.
- Resultado: el archivo real quedaba para siempre ocupando espacio y la referencia se destruía.
- Fix: `rutaDesdeUrl()` extrae bucket+ruta de la URL firmada (`stl_urls` guarda URLs, no rutas).

**3 · El botón STL nunca aparecía en el panel interno** 🔴→✅
- Pedía `stl_ruta?.startsWith('https://')`, pero `stl_ruta` guarda una ruta (`{id}/v1.stl`).
- Fallo mudo: el botón simplemente no se dibujaba. Fix: `abrirSTL()` firma al vuelo.

**4 · El CBCT se perdía en silencio** 🔴→✅
- `flujo-uploader.js` permitía `.zip`, pero `upload-guard.js` bloqueaba la firma `50 4B 03 04`.
- El CBCT viaja **siempre** como ZIP de cortes DICOM; los `.3oxz` de 3Shape también son ZIP.
- El archivo pasaba la primera validación y moría en la segunda con solo un `console.warn`:
  el doctor creía haber enviado la tomografía y el caso llegaba sin ella.
- Peor: **fallaba distinto según el flujo** — `flujo-diseno` no cargaba `upload-guard.js`,
  así que ahí sí subía. Mismo archivo, resultado distinto según la página.
- Fix: se quitó la firma ZIP de la lista de bloqueo (el riesgo real es el ejecutable, que sigue
  bloqueado) + `flujo-diseno` ya carga el guard como los otros tres.

**5 · Todos los errores de subida eran mudos** 🔴→✅
- Las 4 rutas de fallo (extensión, tamaño, firma, 3 reintentos agotados) hacían `continue`
  con solo un `console.warn`. `showUploadError()` existía pero nadie la llamaba.
- Fix: se acumulan en `fallidos[]` y se muestran al terminar. Retorno **retrocompatible**
  (sigue siendo un array; `.fallidos` va colgado como propiedad) para no romper los 4 flujos.

**Causa raíz común: CUATRO listas de formatos que no coincidían**
`stl-multi-viewer.js` · `flujo-uploader.js` · `upload-guard.js` · `flujo-diseno.html` inline.
Efectos: el `.pdf` se podía subir pero no seleccionar; se anunciaba `.constructioninfo`
(Exocad) pero el código esperaba `.constructionfile` → rechazado; `.3ox` anunciado y no aceptado.

- **NUEVO `js/formatos.js`** — fuente única. Define categorías, extensiones y **contextos con
  obligatoriedad**: `cliente_caso` (obligatorio, mín. 1, 500MB) · `cliente_revision` (opcional)
  · `cliente_pago` (obligatorio, 10MB) · `operario_diseno` · `operario_evidencia`.
- Incluye lo que faltaba: librerías (`.zip .rar .7z`), Exocad (`.constructioninfo .dxd`),
  3Shape (`.3oxz .3ox`), HEIC/HEIF (iPhone).

### ✅ Ronda 5b — Visor universal

**NUEVO `js/visor-universal.js` (`PVisor`)** — los visores existían solo del lado de *subir*:
el doctor veía su STL en 3D al mandarlo, pero **no podía ver nada de lo que se le entregaba**.
Y el PDF no tenía visor en ningún lado.

| Tipo | Render |
|---|---|
| HTML (export Exocad) | iframe aislado — el flujo modelo, el único que ya funcionaba bien |
| STL / OBJ / PLY | Three.js con OrbitControls (antes solo STL; OBJ y PLY salían como ícono) |
| Imágenes | `<img>` con zoom |
| PDF | visor nativo del navegador |
| ZIP / DICOM | tarjeta + descarga |

Carga perezosa (solo pinta la pestaña abierta), Three.js bajo demanda, `Escape` cierra.
Montado en `client-panel` → botón **Visor** por caso: diseño + modelo 3D + fotos.

### ⚠️ Seguridad — sandbox del iframe del visor Exocad
`revision-diseno.html:854` tenía `sandbox='allow-scripts allow-same-origin'`. **Esas dos
banderas juntas se anulan**: el contenido enmarcado puede quitarse el sandbox y, al ser
`srcdoc`, heredaba el origen de la página → acceso al DOM y a la sesión del doctor.
Fix: `sandbox='allow-scripts'` + `referrerpolicy='no-referrer'`. Los export de Exocad son
autocontenidos, no necesitan same-origin.

### 💡 Decisión — notas de voz descartadas
Se evaluó permitir audio en el feedback clínico. **Se descartó**: el operario no puede revisar
12 casos con audios, el buscador Ctrl+K no encuentra nada dentro de un audio, y en un reclamo
un texto es evidencia y un audio no. El canal es **texto + imagen** — una foto marcando el
margen es más precisa que cualquier descripción. Anotado en `js/formatos.js` para que nadie
lo re-agregue sin revisar la decisión.

### 🔴 PENDIENTE — el STL cae en dos buckets según quién lo suba
- Diseño CAD → `dental-cases` · Producción y Operación → `diseno-archivos`
- El cliente solo lee de `dental-cases`: **si el STL final lo sube Producción, el doctor
  sigue sin poder descargarlo.** Hoy se arregló la ruta principal (Diseño CAD).
- Hay **5 buckets** para un mismo caso (`pedidos-archivos`, `prodigy-files`, `dental-cases`,
  `diseno-archivos`, `evidencias-entrega`) — uno por panel que lo escribió, no por etapa.
- Lo correcto: `caso-entrada` / `caso-entrega` / `evidencias`. Requiere migración.

### 🔴 PENDIENTE — el cliente no recibe todo lo que debería
Hoy solo obtiene diseño y STL. Faltan: **factura PDF**, fotos de entrega/firma, y poder
recuperar sus propios archivos. Requiere tabla `pedido_archivos` (un registro por archivo con
tramo, tipo y estado) — hoy todo va en `stl_url`, una sola columna de texto con URLs pegadas
por `' | '`, sin forma de saber si un pedido llegó completo.

---

## 2026-07-18

### ✅ Ronda 4 — features de operación, pruebas y paridad

**Nuevos módulos (PRODIGY + portados a Alejandro):**
- `js/imprimir.js` — **Orden de trabajo** (sin precios, para el operario) y **Remisión de
  entrega** (con firma), en A4 vía impresión nativa: sin librerías ni CDNs. Botón 🖨️ en cada
  resultado del buscador Ctrl+K.
- `js/rol-actual.js` — **franja de color + chip** con el panel y el rol actual (Administración
  dorado, Diseño azul, Producción naranja, Calidad verde, Mensajería verde WA, Contabilidad
  magenta). Selector **"Ir a…"** solo para admin: salta entre paneles sin cerrar sesión.
  💡 Resuelve la confusión de rol siendo pocas personas cubriendo varios puestos.
- **Notificaciones internas (#6):** la tabla `notificaciones_internas` y `notif-panel.js` ya
  existían, pero **nadie creaba avisos** — el panel solo escuchaba. Se agregó el helper
  `_notificarInterno()` y se dispara al **enrutar a fabricación** (avisa al área) y en
  **cambios de estado** (TERMINADO/LISTO_DESPACHAR → mensajería; ENTREGADO → contabilidad).

**Panel de pruebas (`/app/pruebas-carga`) — para medir antes/después del lanzamiento:**
- **Seguridad por rol:** verifica que un anónimo no lea tablas privadas y que las vistas
  `pedidos_operacion`/`pedidos_entrega` no expongan datos del paciente.
- **Módulos del panel:** que carguen los 7 scripts con su tamaño.
- **Snapshot antes/después:** guarda filas y tiempos por tabla y compara (▲/▼ y delta ms).

### 🔴 RLS — políticas que consultaban `auth.users` (resuelto)
- `cotizaciones` y `referidos` salían en ❌ **sin mensaje** en "Verificar tablas".
- Causa: `cotiz_auth_select` y `ref_auth_select` hacían
  `(SELECT email FROM auth.users WHERE id = auth.uid())`. El rol `authenticated` **no tiene
  permiso sobre el esquema `auth`**, así que la política **lanzaba un error** en vez de denegar.
  Por eso fallaba solo estando logueado (un anónimo obtenía 200 — verificado con curl).
  Además `cotiz_auth_select` comparaba `user_id`, columna inexistente (el campo es `doctor_email`).
- Fix: usar `auth.email()` (lee el JWT, sin tocar `auth.users`). Parche
  `sql/patch-fix-politicas-auth-users-2026-07.sql` + query para detectar otros casos.
- 💡 **Lección:** una política RLS que consulta `auth.users` rompe para usuarios autenticados.
  Usar siempre `auth.email()` / `auth.uid()`.

### ✅ Paridad Alejandro CAD/CAM
- `app/metricas.html` cargaba auth-guard pero **nunca llamaba require()** → sin proteger.
  Corregido con `ACAuth.require('admin')`. (Alejandro expone `ACAuth`, no `ProdigyAuth` —
  ojo con los falsos positivos al auditar.)
- Portados y adaptados: `rol-actual`, `panel-tips`, `historial`, `imprimir`. Verificado en vivo:
  los 4 responden 200 en ambos dominios.

### 🔴 CI ROTO — el deploy no publicaba (resuelto)
- El workflow **"Deploy PRODIGY" fallaba en cada push** durante horas: los cambios de seguridad
  y el tour de clientes **no llegaban a producción** aunque `git push` decía OK.
- Causa: 5 smoke tests fallando. 3 los rompí yo al retirar la CSP `Report-Only` con
  `nonce-PLACEHOLDER` (estaba rota y saturaba `/api/csp-report`); se reemplazaron por asserts
  sobre la CSP enforcing real. 1 era desfase `MAP.md` v36 vs `sw.js` v37. 1 exigía
  `/cotizaciones` en PRECACHE, pero esa ruta **no es pública** (solo el panel autenticado,
  `no-store`) → precachearla serviría contenido privado; se cambió por verificar que
  `/app/` esté en `NEVER_CACHE` (sw.js ya lo hacía bien).
- 💡 **Lección: al verificar `/js/*` en producción hay que incluir el `?v=` del cache-buster.**
  Esos assets se cachean **1 año como `immutable`**; sin el parámetro, el CDN devuelve la copia
  vieja y parece que el deploy falló (me pasó dos veces).
- 💡 **Lección: un `git push` exitoso NO significa desplegado.** Verificar siempre contra
  producción (curl con `-L`: las URLs `.html` hacen 308 a la ruta limpia).
- Resultado: 227 tests ✅ 0 ❌ y deploy destrabado.

### ✅ Verificación de producción (41 checks)
- 13 páginas públicas, landing EE.UU. + términos, 10 páginas del panel, 8 módulos JS,
  health-check y 4 pruebas de seguridad (anon NO lee `pedidos`, `clientes`, `veneer_leads`
  ni `logs_incidencias`): **todo correcto**.
- health-check: DEGRADED con **0 críticos**. Los 3 degradados son servicios externos
  (ipapi.co 429, Wikipedia 403, Factus DIAN 403), no código propio.
- El `207` de health-check es intencional (`allOk?200: critical?503:207`).

### ✅ Bot IA actualizado
- Verificado en vivo (gemini-2.5-flash, 200). Se agregó al prompt el servicio de carillas
  para EE.UU. (precios USD, descuentos, tiempos, garantía, 50/50, B2B con licencia) y se
  eliminó el bloque **duplicado** de referidos que gastaba tokens en cada consulta.

### ✅ Auditoría exhaustiva del panel (27 páginas, 11 roles)
- **Estructura:** HTML correcto en las 27. El bug de `<div>` sin cerrar era exclusivo de
  `panel-interno-operaciones` (ya resuelto). **0 handlers muertos** (los `window.fn = ...` daban falso positivo).
- **🔴 Seguridad (corregido):** 5 páginas cargaban `auth-guard.js` pero NUNCA llamaban `require()`
  → sin validar sesión/rol: `cotizaciones`, `metricas`, `metricas-churn`, `metricas-referidos`,
  `pruebas-carga`. Se agregó `ProdigyAuth.require([...])` a cada una.
- **Roles:** 11 roles, todos con panel de aterrizaje, sin bucles de redirección. Admin por email.
- **🔴 RLS desalineado (parche SQL ejecutado):** las políticas verificaban `app_metadata.role='admin'`
  pero el admin se identifica por EMAIL → RLS lo bloqueaba (causa del **403 en `referidos`**).
  Además 7 tablas (incl. 22 políticas de storage) usan roles inexistentes `'staff'`/`'operario'`.
  → `sql/patch-roles-rls-alineacion-2026-07.sql` (Parte 1 ejecutada: admin ya tiene el rol).
  💡 Tras ejecutarlo hay que **cerrar sesión y volver a entrar** para que el JWT tome el rol.

### ✅ UX — Mejoras del panel (ronda 3)
- **`js/historial.js`** (4 paneles): el panel ya registraba todo con `_auditLog()` en
  `logs_incidencias` pero **nadie podía verlo**. Ahora hay botón "Actividad reciente" que
  traduce los registros a lenguaje claro ("Cambió el estado de un pedido ABC-123 · email ·
  hace 2 h"). Filtrable por caso: `window.verHistorial('caso-123')`.
- **Móvil del mensajero** (es quien más lo usa desde el celular): botones de 48px a lo ancho,
  resumen en 2 columnas (1 en <380px), filas apiladas, modales a pantalla casi completa,
  inputs a 16px (evita el zoom automático de iOS).
- **🔴 Accesibilidad (WCAG):** `mensajero.html` y `taller.html` traían `user-scalable=no` /
  `maximum-scale=1` → **impedían hacer zoom**. Eliminado. 0 paneles de `/app/` bloquean el zoom.

### ✅ UX — Mejoras del panel (ronda 2)
- **`js/mi-dia.js`** (6 paneles): tarjeta "Mi día" con la tarea principal de cada rol y números
  REALES (diseño→casos en su flujo; calidad→casos en QA; inventario→materiales bajo mínimo;
  mensajero→entregadas hoy/pendientes; admin→pedidos totales/en producción/listos).
  Las consultas se tomaron del código real de cada panel, no inventadas.
- **`js/buscador.js`** (10 paneles): buscador global **Ctrl+K** por código, doctor o cliente
  desde cualquier pantalla. Flechas para navegar, Enter abre, Esc cierra. Botón visible en el
  sidebar. Escapa HTML de los datos de Supabase.
- **Semáforo de estados unificado:** `ENTREGADO` usaba dos verdes distintos (#00FF41 / #22c55e)
  y `EN_REPARTO` dos colores (#00d2ff / #f97316) según la vista → confundía. Unificado a
  ENTREGADO=#00FF41 y EN_REPARTO=#f97316 (el cyan ya lo usa EN_PRODUCCION). 0 inconsistencias.
- **Verificado:** los 3 puntos de borrado (portafolio/waitlist/referidos) YA confirmaban antes
  de eliminar — no hay riesgo de borrado accidental.

### ✅ UX — Asistente de ayuda (`js/panel-tips.js`, en 23 paneles)
- Tooltips al pasar el mouse / enfocar con teclado sobre menú y botones. Las ayudas se asignan
  solas leyendo `switchTab('X')` y la función del `onclick` (no hay que tocar el HTML).
- Usa **delegación de eventos** → funciona con botones creados dinámicamente.
- Botón flotante **"?"** con guía rápida **adaptativa** (cada rol ve solo sus secciones).
- Tarjeta **"¿qué hago aquí?"** por panel, ocultable (localStorage).
- **Estados vacíos accionables** en el panel principal: dicen qué hacer, no solo "sin datos".

---

## 2026-07-17

### ✅ RESUELTO — Panel en blanco / "los botones no abren" (bug sistémico)
- **Causa raíz:** HTML malformado en `panel-interno-operaciones.html`:
  1. **6 `<div>` sin cerrar** en varios tab-panel (tab-pedidos +1, tab-clientes +1,
     tab-equipo +1, tab-despachos +2, tab-torre +2) → cada tab quedaba ANIDADO dentro
     del anterior. Al cambiar de pestaña, `switchTab` ponía el padre en `display:none`
     y ocultaba a los hijos → pantalla en blanco en TODO el panel.
  2. **`</main>` mal ubicado** (cerraba tras 7 tabs) → 11 tab-panels quedaban FUERA de
     `#main-content` y no renderizaban.
- **Cómo se halló:** diagnóstico en pantalla de la CADENA DE ANCESTROS reveló que
  `tab-portafolio` tenía como padre a `tab-pedidos` (imposible si fueran hermanos).
- **Fix:** cerrados los 6 `<div>` + movido `</main>` al final del último tab. Ahora los
  18 tab-panels son hijos directos de `#main-content` (balance 370/370).
- **Además:** `switchTab` fuerza `display` por style inline (paneles con `display:none`
  inline no abrían); tab Portafolio reconstruido limpio con `subirCasoSimple()`.
- 💡 Lección: ante "todo el panel en blanco/no abre", sospechar HTML malformado
  (divs sin cerrar que anidan) ANTES que CSS/JS. El diag de cadena de ancestros lo caza.
- **Pendiente menor:** quitar el diag temporal del banner café de `switchTab` (queda inofensivo, solo dispara si un tab colapsa).
- **"Los botones/funciones del panel no sirven"** — en gran parte porque la **DB está vacía**
  (0 pedidos, $0, 0 clientes) y hay features en construcción. Falta distinguir bug real vs sin-datos.
- **RLS:** tabla `referidos` da 403 al leer desde el panel (KPI referidos) — falta política de lectura para admin.
- **RPC `prodigy_forecast_semana`** devuelve 400 (no existe o params) — el forecast semanal no carga.

### ✅ Panel interno — fixes aplicados
- `switchTab` blindado: null-guard del panel + try/catch en cargadores (un fallo ya no deja todo en blanco).
- Detector de errores en pantalla (banner rojo ante cualquier error JS/promesa) — **se dejó activo**.
- Despachos: quitado subquery SQL dentro de `.not('id','in','(SELECT...)')` (PostgREST no lo soporta →
  daba 400 y "sin asignar" salía vacío). Exclusión ahora client-side.
- `auth-guard.js`: **cliente Supabase singleton** (antes creaba uno nuevo por llamada → "Multiple
  GoTrueClient" y carreras de sesión que dejaban páginas del panel sin abrir). Portado a Alejandro. +cache-buster v=20260717.
- `_headers`: eliminada CSP `Report-Only` rota (`nonce-PLACEHOLDER`) que saturaba `/api/csp-report` con 429.
- 💡 El panel usa `verificarAdmin()` propio (no `ProdigyAuth.require()`), auth admin por **email**.

### ✅ Servicio de carillas (landing US `/en/veneers`) — PRODIGY + Alejandro
- Cotizador con **precios + estimado en vivo** (e.max $89, feldespática $139, zirconia $59, corona e.max
  $69, implante+Ti $159, inlay/onlay $65) + descuentos volumen/primer-caso + envío gratis 12+.
- Bloque de **pago** (tarjeta/PayPal/transferencia) + gancho ES para dentistas latinos.
- **Galería de casos** before/after (6 slots) — falta subir fotos a `/assets/veneers/case-1..6.jpg`.
- **Captura de leads a Supabase**: tabla `veneer_leads` + edge fn `/api/veneer-lead` (ambos negocios).
  Verificado end-to-end (`{"ok":true}`). SQL: `sql/tabla-veneer-leads-2026-07.sql` (ya ejecutado).
- Fix contraste del `<select>` (options oscuras + `color-scheme:dark`).
- 💡 Bypass para ver desde Colombia: `?preview=1`.

### ✅ Infra / backend
- **Cloudflare env vars restauradas** (estaban ausentes → TODO el backend Supabase caído):
  `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` en proyecto Prodigy **y** Alejandro. health-check pasó CRITICAL→DEGRADED.
- `health-check.js`: fallback a `SERVICE_KEY` si falta `ANON_KEY`.

### ✅ Contenido / calidad
- **Encoding:** reparados 45+ caracteres corruptos `�` (login, reset-password, onboarding, articles) en
  PRODIGY y Alejandro. BSS estaba limpio. (Pendiente menor: 2 archivos de fuente en `patients/` con 1 glifo roto.)
- **Favicons:** marca por sitio — 💎 PRODIGY, 👑 Alejandro, ✈️ BSS. Reparados corruptos "??", +cobertura
  100% (BSS no tenía ninguno → +58 páginas).
- Eslogan `sobre-mi` Alejandro → "Diseño con excelencia estética premium…".

### ✅ Documentación / referencia
- `DIRECTORIO-PROYECTOS.md` (repo) + Artifact — mapa de los 3 proyectos, URLs públicas/privadas, bypass, accesos.
- Artifact **Índice completo** (181 páginas filtrables) + Artifact **Playbook de carillas**.

---

## Estado general (snapshot 2026-07-17)
- **Webs públicas:** PRODIGY, Alejandro, BSS — en vivo y funcionando. Landings de carillas listas para anuncios.
- **Backend Supabase:** operativo (env vars restauradas). Tabla `veneer_leads` capturando.
- **Panel interno:** RENDERIZA pero la app está **en construcción + DB vacía**; tab Portafolio con bug abierto.
- **dental-concierge (BSS):** repo SIN remoto git → se despliega por subida directa a Cloudflare.

---

## 🗓️ Sesión 14-18 sep 2026 — SEO alto ticket, aislamiento por negocio, WhatsApp leads

### Alejandro CAD/CAM — SEO freelance alto ticket (Exocad/3Shape)
- Cluster bilingüe EN+ES con pares hreflang: smile-design↔diseno-sonrisa, implant-esthetics↔estetica-implantes, surgical-guides↔guias-quirurgicas, all-on-x↔diseno-full-arch, clear-aligners↔alineadores. Schema Service+FAQPage+BreadcrumbList, geo Bogotá.
- +4 FAQ long-tail en surgical-guides y all-on-x (freelance, all-on-4 vs 6, printer/resina) + cross-link mutuo.
- Posicionamiento "calidad extrema + personalización, no producción masiva".
- Testimonios reales (con permiso) en 6 landings + guias (15 en total). Estrellas decorativas, SIN AggregateRating (Google ignora reseñas propias).
- **Fix noindex accidental** en diseno-remoto + guias-quirurgicas (estaban en sitemap 0.9 con canonical propio → bloqueadas de Google). GSC lo reportaba.
- **Fix bug `">`** en tarjetas de casos (diseno-remoto onerror con `\"` → `&quot;`).
- Link corto /wa y /wa-en (redirect WhatsApp para bio Instagram).

### Precios (PROVISIONAL — pricing pendiente, no estudiado)
- calculadora-diseno PRECIOS_USD bajado ~15% + USD_COP 4000→3400 (ambos repos, paridad).

### Aislamiento por negocio (BD compartida) — SQL corridos
- **casos_portafolio:** +columna `negocio`; filtros `.in([negocio,'ambos'])` en portafolio/caso/diseno-remoto/patient/admin; selector "Publicar en" (Ambos/Solo PRODIGY/Solo Alejandro) en agregar-caso + inserts (panel-interno); 21 casos existentes → 'ambos'. Grid destacado ahora muestra tipos variados (no 4 iguales).
- **solicitudes_scanner:** +columna `negocio`; tag en insert (alejandrocadcam/prodigy); admin de Alejandro filtra su marca + legacy null. (Histórico: insertar `negocio` sin columna daba 400 → leads perdidos.)

### WhatsApp leads (notify-staff)
- `functions/api/notify-staff.js` (ambos repos): avisa al staff por WhatsApp (CallMeBot) al entrar lead. Destinatarios en env STAFF_n_PHONE/APIKEY. Llamado desde envia-tu-scanner. **INERTE hasta configurar env.**
- Ruteo: alejandrocadcam → Alejandro (573219581949)+esposa(5212311034504); prodigy → PRODIGY(573212816716)+Alejandro.

### Infra / IA / push (paridad ambos)
- `OneSignalSDKWorker.js` en raíz — faltaba, push fallaba en silencio.
- robots.txt: ClaudeBot **permitido** (aparecer en respuestas de Claude).

### Artifacts entregados (herramientas de negocio)
- Catálogo WhatsApp Alejandro + PRODIGY · Guión de cierre WhatsApp · Manual de anuncios Meta principiantes · Tablero de campaña compartido (db, Alejandro+esposa).

### PENDIENTE usuario
- CallMeBot + env STAFF_* (activar aviso leads) · vincular teléfono esposa a WhatsApp Business · lanzar Meta (prueba, carillas/estética) · sesión de pricing · GSC: solicitar indexación landings nuevas.
