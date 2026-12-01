/* Video de YouTube «limpio» — portada propia y, al tocarla, el reproductor SIN botones de YouTube:
   controls=0 + una capa encima que tapa título, logo y sugeridos (nadie sale de la página).
   Controles propios: subtítulos en español (si hay), sonido, pantalla completa y barra de avance.
   Al terminar vuelve la portada con una tarjeta de llamada a la acción (en vez de los sugeridos).
   API de YouTube por postMessage: no carga scripts externos. Estilos: css/yt-limpio.css.

   Uso:
   <div class="yt-fachada" data-yt="ID_DEL_VIDEO" data-yt-titulo="Título accesible del iframe"
        data-yt-final="¿Pregunta de cierre?" data-yt-cta="Texto del botón" data-yt-cta-href="#ancla"
        data-yt-subs='[[inicio_s, fin_s, "texto"], ...]'>          (subtítulos: opcional)
     <button type="button" class="yt-portada" aria-label="Reproducir …">
       <img src="https://i.ytimg.com/vi/ID/maxresdefault.jpg" alt="…" width="1280" height="720" loading="lazy">
       <span class="yt-play" aria-hidden="true">…</span>
     </button>
   </div>
   Mismo comportamiento que el video del Rapid 5 de escaner-domicilio.html. */
(function () {
  'use strict';
  var YT = 'https://www.youtube.com';
  var SVG = function (d) { return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#fff" d="' + d + '"/></svg>'; };
  var I_PLAY = '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#fff"/></svg>';
  var I_SON = SVG('M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05A4.5 4.5 0 0 0 16.5 12zM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06A9 9 0 0 0 14 3.23z');
  var I_MUDO = SVG('M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zM19 12c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a9 9 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z');
  var I_FULL = SVG('M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z');

  function boton(clase, etiqueta, icono) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = clase; b.setAttribute('aria-label', etiqueta); b.innerHTML = icono;
    return b;
  }

  function montar(box) {
    var ID = box.getAttribute('data-yt');
    if (!ID || !/^[\w-]{6,20}$/.test(ID)) return;
    var portadaHTML = box.innerHTML;
    var SUBS = [];
    try { SUBS = JSON.parse(box.getAttribute('data-yt-subs') || '[]'); } catch (_) { SUBS = []; }
    var subsOn = SUBS.length > 0;

    function iniciar() {
      box.innerHTML = '';
      var f = document.createElement('iframe');
      f.src = YT + '/embed/' + ID + '?autoplay=1&controls=0&rel=0&playsinline=1&iv_load_policy=3&disablekb=1&fs=0&enablejsapi=1&origin=' + encodeURIComponent(location.origin);
      f.title = box.getAttribute('data-yt-titulo') || 'Video';
      f.allow = 'autoplay; encrypted-media; picture-in-picture';
      f.setAttribute('tabindex', '-1');
      var escudo = boton('yt-escudo', 'Pausar o reproducir el video', '<span class="yt-play">' + I_PLAY + '</span>');
      var barra = document.createElement('div'); barra.className = 'yt-barra';
      var bCC = null, sub = null;
      if (SUBS.length) {
        bCC = boton('yt-btn yt-cc' + (subsOn ? '' : ' apagado'), 'Mostrar u ocultar los subtítulos en español', 'CC');
        bCC.setAttribute('aria-pressed', subsOn ? 'true' : 'false');
        barra.appendChild(bCC);
        sub = document.createElement('div'); sub.className = 'yt-sub'; sub.setAttribute('aria-live', 'polite');
      }
      var bSon = boton('yt-btn', 'Activar o quitar el sonido', I_SON);
      barra.appendChild(bSon);
      var bFull = null;
      if (document.fullscreenEnabled && box.requestFullscreen) { bFull = boton('yt-btn', 'Pantalla completa', I_FULL); barra.appendChild(bFull); }
      var prog = document.createElement('div'); prog.className = 'yt-progreso';
      box.appendChild(f); box.appendChild(escudo); if (sub) box.appendChild(sub); box.appendChild(barra); box.appendChild(prog);

      var ultimoT = 0;
      function pintarSub(t) {
        if (!sub) return;
        var txt = '';
        if (subsOn) for (var k = 0; k < SUBS.length; k++) { if (t >= SUBS[k][0] && t < SUBS[k][1]) { txt = SUBS[k][2]; break; } }
        if (sub.textContent !== txt) sub.textContent = txt;
        sub.classList.toggle('on', !!txt);
      }
      if (bCC) bCC.addEventListener('click', function () {
        subsOn = !subsOn;
        bCC.classList.toggle('apagado', !subsOn);
        bCC.setAttribute('aria-pressed', subsOn ? 'true' : 'false');
        pintarSub(ultimoT);
      });

      var estado = -1, mudo = false, dur = 0, conectado = false, intentos = 0;
      function enviar(obj) { if (f.contentWindow) f.contentWindow.postMessage(JSON.stringify(obj), YT); }
      function cmd(func, args) { enviar({ event: 'command', func: func, args: args || [], id: 1, channel: 'widget' }); }
      function pintarSon() {
        bSon.innerHTML = mudo ? I_MUDO + '<span>Activar sonido</span>' : I_SON;
        bSon.classList.toggle('yt-mudo', mudo);
      }
      var saludo = setInterval(function () {
        if (conectado || ++intentos > 20) { clearInterval(saludo); return; }
        enviar({ event: 'listening', id: 1, channel: 'widget' });
      }, 400);
      function alMensaje(e) {
        if (e.origin !== YT || e.source !== f.contentWindow) return;
        var d; try { d = JSON.parse(e.data); } catch (_) { return; }
        conectado = true;
        var info = (d && typeof d.info === 'object' && d.info) || {};
        var st = d.event === 'onStateChange' ? d.info : (typeof info.playerState === 'number' ? info.playerState : null);
        if (typeof info.duration === 'number' && info.duration > 0) dur = info.duration;
        if (typeof info.currentTime === 'number') {
          ultimoT = info.currentTime;
          pintarSub(ultimoT);
          if (dur) prog.style.width = Math.min(100, info.currentTime / dur * 100) + '%';
        }
        if (typeof info.muted === 'boolean' && info.muted !== mudo) { mudo = info.muted; pintarSon(); }
        if (typeof st === 'number') {
          estado = st;
          escudo.classList.toggle('pausado', st === 2);
          if (st === 0) terminar();
        }
      }
      window.addEventListener('message', alMensaje);
      // Si el navegador no deja arrancar con sonido, arranca sin sonido y ofrece activarlo
      setTimeout(function () {
        if (estado !== 1 && estado !== 3) { cmd('mute'); cmd('playVideo'); mudo = true; pintarSon(); }
      }, 2500);
      escudo.addEventListener('click', function () {
        if (estado === 1 || estado === 3) cmd('pauseVideo'); else cmd('playVideo');
      });
      bSon.addEventListener('click', function () {
        if (mudo) { cmd('unMute'); cmd('setVolume', [100]); mudo = false; } else { cmd('mute'); mudo = true; }
        pintarSon();
      });
      if (bFull) bFull.addEventListener('click', function () {
        if (document.fullscreenElement) document.exitFullscreen(); else box.requestFullscreen();
      });
      function terminar() {
        window.removeEventListener('message', alMensaje);
        clearInterval(saludo);
        if (document.fullscreenElement) document.exitFullscreen();
        box.innerHTML = portadaHTML;
        var pregunta = box.getAttribute('data-yt-final');
        var fin = document.createElement('div');
        fin.className = 'yt-final';
        var p = document.createElement('p'); p.className = 'yt-final-t'; p.textContent = pregunta || '';
        var bb = document.createElement('div'); bb.className = 'yt-final-b';
        var ctaTxt = box.getAttribute('data-yt-cta');
        if (ctaTxt) {
          var a = document.createElement('a'); a.className = 'yt-cta';
          a.href = box.getAttribute('data-yt-cta-href') || '#'; a.textContent = ctaTxt;
          bb.appendChild(a);
        }
        var otra = document.createElement('button'); otra.type = 'button'; otra.className = 'yt-otra'; otra.textContent = 'Ver de nuevo';
        bb.appendChild(otra);
        if (pregunta) fin.appendChild(p);
        fin.appendChild(bb);
        box.appendChild(fin);
        otra.addEventListener('click', iniciar);
        enlazar();
      }
    }
    function enlazar() { var b = box.querySelector('.yt-portada'); if (b) b.addEventListener('click', iniciar); }
    enlazar();
  }

  function todo() { document.querySelectorAll('.yt-fachada[data-yt]').forEach(montar); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', todo); else todo();
})();
