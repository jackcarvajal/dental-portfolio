-- =====================================================================
-- CATÁLOGO DE DISEÑO — FÉRULAS, REMOVIBLES E IMPLANTES A PRECIO DE MERCADO (decisiones de Alejandro, 3-dic-2026)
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
--   · Parcial (flexible o acrílica), 1 a 4 dientes ..... $150.000  US$40   (nuevo; «la parcial depende de unidades»)
--   · Parcial de 5 dientes o más ....................... $300.000  US$80   (nuevo; se cobra como dentadura, regla de Ingelab)
--   · Esqueleto / PPR .................................. $150.000  US$60
--   IMPLANTES Y FULL ARCH (Alejandro: «estos costos están un poco bajos»; los dólares no cambian salvo la encía):
--   · Full arch / híbrida, por diente .................. $35.000   US$12   (antes $30.000)
--   · Encía, por diente ................................ $15.000   US$5    (antes $10.000 / US$3)
--   · Barra de implantes ............................... $300.000  US$150  (antes $250.000; Sindekar $275.000)
--   · Corona atornillada ............................... $70.000   US$18   (antes $50.000; decisión de Alejandro)
--   · Pilar personalizado .............................. $70.000   US$18   (antes $25.000; decisión de Alejandro)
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
  ('parcial_flexible',      'cad_removible', 'diseno', 'Parcial Flexible o Acrílica (1 a 4 dientes)',    150000, 40, true),
  ('parcial_5mas',          'cad_removible', 'diseno', 'Parcial de 5 Dientes o Más (como dentadura)',    300000, 80, true),
  ('esqueleto',             'cad_removible', 'diseno', 'Esqueleto / PPR',                                150000, 60, true),
  ('sobredentadura',        'cad_removible', 'diseno', 'Base de Sobredentadura',                         130000, 52, true),
  ('all_on_4',              'cad_implantes', 'diseno', 'Full Arch / Híbrida (por unidad)',                35000, 12, true),
  ('encia_unidad',          'cad_implantes', 'diseno', 'Encía (por diente)',                              15000,  5, true),
  ('barra',                 'cad_implantes', 'diseno', 'Barra de Implantes (primaria)',                  300000, 150, true),
  ('corona_ator',           'cad_implantes', 'diseno', 'Corona Atornillada',                              70000, 18, true),
  ('pilar_pers',            'cad_implantes', 'diseno', 'Pilar Personalizado',                             70000, 18, true)
ON CONFLICT (id) DO UPDATE
SET categoria  = EXCLUDED.categoria,
    flujo      = EXCLUDED.flujo,
    nombre     = EXCLUDED.nombre,
    precio     = EXCLUDED.precio,
    precio_usd = EXCLUDED.precio_usd,
    activo     = true,
    updated_at = now();

-- ── VERIFICACIÓN — debe dar 19 filas con los valores de arriba ──
SELECT id, nombre, precio, precio_usd
FROM public.catalogo
WHERE flujo = 'diseno' AND id IN ('ferula','ferula_repo','plano_mordida','guia_desgaste','protector_deportivo','splint_nti',
  'ferula_blanqueamiento','retenedor','dentadura_total','monobloque','parcial_flexible','parcial_5mas','esqueleto','sobredentadura',
  'all_on_4','encia_unidad','barra','corona_ator','pilar_pers')
ORDER BY precio DESC, id;
