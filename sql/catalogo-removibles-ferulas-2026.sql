-- =====================================================================
-- CATÁLOGO DE DISEÑO — FÉRULAS Y REMOVIBLES A PRECIO DE MERCADO (decisión de Alejandro, 3-dic-2026)
--
-- Problema: las férulas y los removibles estaban muy por debajo del mercado colombiano de diseño
--   (férula $35.000 contra $90.000–100.000 de Sindekar, Ares, Rubén Galvis y un volante de diseñador;
--   prótesis total y parcial a $120.000 en ese volante; Nicolás Sandoval de Ingelab cobra US$75 ≈ $300.000 por
--   arcada de dentadura, solo diseño) y faltaban trabajos que piden los laboratorios
--   (dentadura completa, monobloque, protector deportivo, férula de blanqueamiento).
-- Regla (solo diseño; pesos = PRODIGY y Alejandro en Colombia · dólares = exterior, con la misma proporción
--   de la corona: US$12 = $30.000, o sea dólares = pesos ÷ 2.500, más caro afuera por comisiones):
--   · Férula miorrelajante / descarga (Michigan) ...... $90.000   US$36
--   · Férula de reposicionamiento ...................... $90.000   US$36
--   · Plano de mordida · Guía de desgaste .............. $90.000   US$36
--   · Protector deportivo .............................. $90.000   US$36   (nuevo)
--   · NTI / splint oclusal ............................. $60.000   US$24
--   · Férula de blanqueamiento, por arcada ............. $25.000   US$10   (nuevo)
--   · Retenedor Hawley o Essix ......................... $38.000   US$15
--   · Dentadura completa, por arcada ................... $300.000  US$80   (nuevo; lo que cobra Ingelab, consejo de Nicolás)
--   · Monobloque (prueba de dentadura), por arcada ..... $150.000  US$40   (nuevo; la mitad de la dentadura)
--   · Parcial flexible ................................. $120.000  US$48   (nuevo)
--   · Esqueleto / PPR .................................. $120.000  US$48
--   · Base de sobredentadura ........................... $130.000  US$52
-- Los ids nuevos no existen en ningún flujo (verificado el 3-dic contra la base real). Las filas nuevas
-- no cambian los formularios (el flujo de diseño solo lee los ids que ya tiene); las usan el asistente,
-- las listas y, más adelante, la calculadora.
--
-- 100 % IDEMPOTENTE (fija los valores; correrlo dos veces da lo mismo).
-- Copiar TODO → Supabase SQL Editor → Run.
-- =====================================================================

INSERT INTO public.catalogo AS c (id, categoria, flujo, nombre, precio, precio_usd, activo)
VALUES
  ('ferula',                'cad_removible', 'diseno', 'Férula Miorrelajante',                            90000, 36, true),
  ('ferula_repo',           'cad_removible', 'diseno', 'Férula de Reposicionamiento',                     90000, 36, true),
  ('plano_mordida',         'cad_removible', 'diseno', 'Plano de Mordida',                                90000, 36, true),
  ('guia_desgaste',         'cad_removible', 'diseno', 'Guía de Desgaste',                                90000, 36, true),
  ('protector_deportivo',   'cad_removible', 'diseno', 'Protector Deportivo',                             90000, 36, true),
  ('splint_nti',            'cad_removible', 'diseno', 'NTI / Splint Oclusal',                            60000, 24, true),
  ('ferula_blanqueamiento', 'cad_removible', 'diseno', 'Férula de Blanqueamiento (por arcada)',           25000, 10, true),
  ('retenedor',             'cad_removible', 'diseno', 'Retenedor Hawley o Essix',                        38000, 15, true),
  ('dentadura_total',       'cad_removible', 'diseno', 'Dentadura Completa (por arcada)',                300000, 80, true),
  ('monobloque',            'cad_removible', 'diseno', 'Monobloque — prueba de dentadura (por arcada)',  150000, 40, true),
  ('parcial_flexible',      'cad_removible', 'diseno', 'Parcial Flexible',                               120000, 48, true),
  ('esqueleto',             'cad_removible', 'diseno', 'Esqueleto / PPR',                                120000, 48, true),
  ('sobredentadura',        'cad_removible', 'diseno', 'Base de Sobredentadura',                         130000, 52, true)
ON CONFLICT (id) DO UPDATE
SET categoria  = EXCLUDED.categoria,
    flujo      = EXCLUDED.flujo,
    nombre     = EXCLUDED.nombre,
    precio     = EXCLUDED.precio,
    precio_usd = EXCLUDED.precio_usd,
    activo     = true,
    updated_at = now();

-- ── VERIFICACIÓN — debe dar 13 filas con los valores de arriba ──
SELECT id, nombre, precio, precio_usd
FROM public.catalogo
WHERE flujo = 'diseno' AND id IN ('ferula','ferula_repo','plano_mordida','guia_desgaste','protector_deportivo','splint_nti',
  'ferula_blanqueamiento','retenedor','dentadura_total','monobloque','parcial_flexible','esqueleto','sobredentadura')
ORDER BY precio DESC, id;
