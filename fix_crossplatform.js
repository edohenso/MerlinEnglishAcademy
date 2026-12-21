const fs = require('fs');
const path = 'C:/Users/Rodrigo/Documents/Default Project/english learning project/english_vocabulario_2000_crossplatform.html';
let html = fs.readFileSync(path, 'utf8');

/* ================================================================
   1. SVG ICON DEFINITIONS
   ================================================================ */
const svgDefs = `
<!-- SVG Icons (cross-platform) -->
<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
  <!-- study (books) -->
  <symbol id="i-study" viewBox="0 0 24 24"><path d="M4 19V5a2 2 0 012-2h8a2 2 0 012 2v14M4 19l8-3 8 3M4 19h16M14 4v7l3-1.5L20 11V4"/></symbol>
  <!-- flashcards (card layers) -->
  <symbol id="i-flash" viewBox="0 0 24 24"><rect x="3" y="5" width="14" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="7" y="7" width="14" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/></symbol>
  <!-- quiz (pencil paper) -->
  <symbol id="i-quiz" viewBox="0 0 24 24"><path d="M17 3a2.83 2.83 0 114 4L7.5 20.5 2 22l1.5-5.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <!-- listening (headphones) -->
  <symbol id="i-listen" viewBox="0 0 24 24"><path d="M3 18v-6a9 9 0 0118 0v6" fill="none" stroke="currentColor" stroke-width="2"/><rect x="1" y="15" width="4" height="6" rx="1" fill="currentColor"/><rect x="19" y="15" width="4" height="6" rx="1" fill="currentColor"/></symbol>
  <!-- review (repeat) -->
  <symbol id="i-review" viewBox="0 0 24 24"><path d="M17 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 11V9a4 4 0 014-4h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M7 23l-4-4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 13v2a4 4 0 01-4 4H3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
  <!-- search -->
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M21 21l-4.35-4.35" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
  <!-- target -->
  <symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2" fill="currentColor"/></symbol>
  <!-- package (groups) -->
  <symbol id="i-package" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <!-- check-small ( ✔ ) -->
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <!-- x-small ( ✖ ) -->
  <symbol id="i-xmark" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></symbol>
  <!-- speaker -->
  <symbol id="i-speaker" viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
  <!-- arrow-right ( ➡ ) -->
  <symbol id="i-right" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <!-- arrow-left ( ⬅ ) -->
  <symbol id="i-left" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <!-- shuffle -->
  <symbol id="i-shuffle" viewBox="0 0 24 24"><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <!-- check-bold ( ✅ ) -->
  <symbol id="i-checkok" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 12l3 3 5-6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <!-- warning ( ⚠ ) -->
  <symbol id="i-warn" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" fill="none" stroke="currentColor" stroke-width="2"/><line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17" r="1" fill="currentColor"/></symbol>
  <!-- celebration ( 🎉 ) -->
  <symbol id="i-party" viewBox="0 0 24 24"><path d="M5.8 11.3L2 22l10.7-3.8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 3h4M14 2l1 3M20 8l-3 1M22 14l-3-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18 12a2 2 0 100-4 2 2 0 000 4zM7.5 7.5a2 2 0 100-4 2 2 0 000 4z" fill="currentColor"/></symbol>
  <!-- x-bold ( ❌ ) -->
  <symbol id="i-xbold" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 9l-6 6M9 9l6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
  <!-- thinking ( 🤔 ) -->
  <symbol id="i-think" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 14s1.5 2 4 2 4-2 4-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/></symbol>
  <!-- thumbs up ( 👍 ) -->
  <symbol id="i-thumb" viewBox="0 0 24 24"><path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <!-- sad ( 😔 ) -->
  <symbol id="i-sad" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16s-1.5-2-4-2-4 2-4 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/></symbol>
  <!-- chart ( 📊 ) -->
  <symbol id="i-chart" viewBox="0 0 24 24"><rect x="3" y="12" width="4" height="9" rx="1" fill="currentColor"/><rect x="10" y="7" width="4" height="14" rx="1" fill="currentColor"/><rect x="17" y="3" width="4" height="18" rx="1" fill="currentColor"/></symbol>
  <!-- upload ( 📤 ) -->
  <symbol id="i-upload" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <!-- download ( 📥 ) -->
  <symbol id="i-download" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <!-- eyes ( 👀 ) -->
  <symbol id="i-eyes" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/></symbol>
  <!-- page ( 📄 ) -->
  <symbol id="i-page" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
  <!-- chart-up ( 📈 ) -->
  <symbol id="i-trend" viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="17 6 23 6 23 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <!-- trash ( 🗑 ) -->
  <symbol id="i-trash" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <!-- question ( ❓ ) -->
  <symbol id="i-question" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
  <!-- moon (dark mode) -->
  <symbol id="i-moon" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <!-- palette (themes) -->
  <symbol id="i-palette" viewBox="0 0 24 24"><circle cx="13.5" cy="6.5" r="2" fill="currentColor"/><circle cx="17.5" cy="10.5" r="2" fill="currentColor"/><circle cx="8.5" cy="7.5" r="2" fill="currentColor"/><circle cx="6.5" cy="12" r="2" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.04-.23-.29-.38-.63-.38-1.02 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-5.17-4.49-8.94-10-8.94z" fill="none" stroke="currentColor" stroke-width="2"/></symbol>
  <!-- checkmark ( ✓ ) for theme active -->
  <symbol id="i-tick" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></symbol>
</svg>`;

// Inject SVG defs right after <body>
html = html.replace(/(<body[^>]*>)/, '$1' + svgDefs);

/* ================================================================
   2. REPLACE ALL EMOJI WITH <svg class="icon">
   ================================================================ */

// Helper: create SVG use tag
function ico(id) {
  return `<svg class="icon" viewBox="0 0 24 24"><use href="#${id}"/></svg>`;
}

// -- Mode buttons (header) --
html = html.replace('📚 Estudiar', ico('i-study') + ' Estudiar');
html = html.replace('🃏 Tarjetas', ico('i-flash') + ' Tarjetas');
html = html.replace('📝 Examen', ico('i-quiz') + ' Examen');
html = html.replace('🎧 Escuchar', ico('i-listen') + ' Escuchar');
html = html.replace('🔁 Difíciles', ico('i-review') + ' Difíciles');

// -- Theme toggle --
html = html.replace('🎨 Temas', ico('i-palette') + ' Temas');

// -- Theme categories --
html = html.replace('<span class="theme-cat-icon">✦</span>', `<span class="theme-cat-icon">${ico('i-star')}</span>`);
// Actually ✦ is a Unicode char, let's handle it
html = html.replace('✦', ico('i-star'));
html = html.replace('🎀', ico('i-party')); // cute cat icon - reuse party as cute
html = html.replace('⚔', ico('i-flash')); // medieval - reuse flash/swords concept

// -- Search & filters --
html = html.replace('🔍 Buscar palabra', ico('i-search') + ' Buscar palabra');
html = html.replace('🎯 Solo no aprendidas', ico('i-target') + ' Solo no aprendidas');

// -- Groups --
html = html.replace('📦 Grupos', ico('i-package') + ' Grupos');
html = html.replace(">✔ Todos<", `>${ico('i-check')} Todos<`);
html = html.replace(">✖ Ninguno<", `>${ico('i-xmark')} Ninguno<`);

// -- Study buttons --
html = html.replace('🔊 Escuchar<span class="shortcut"', ico('i-speaker') + ' Escuchar<span class="shortcut"');
html = html.replace('🔊 Ejemplo', ico('i-speaker') + ' Ejemplo');
html = html.replace('⬅ Anterior', ico('i-left') + ' Anterior');
html = html.replace('➡ Siguiente', ico('i-right') + ' Siguiente');
html = html.replace('🔀 Aleatorio', ico('i-shuffle') + ' Aleatorio');
html = html.replace('✅ Aprendida', ico('i-checkok') + ' Aprendida');
html = html.replace('⚠️ Difícil', ico('i-warn') + ' Difícil');

// -- Quiz buttons --
html = html.replace('✔ Comprobar', ico('i-check') + ' Comprobar');

// -- Flashcard buttons --
html = html.replace('🔊 Escuchar word in fc', ico('i-speaker') + ' Escuchar'); // won't match, handle below
html = html.replace('>❌ No sé<', `>${ico('i-xbold')} No sé<`);
html = html.replace('>🤔 Difícil<', `>${ico('i-think')} Difícil<`);
html = html.replace('>👍 Sé<', `>${ico('i-thumb')} Sé<`);
html = html.replace('>✅ Fácil<', `>${ico('i-checkok')} Fácil<`);

// -- Flashcard front audio button --
html = html.replace(/<button class="btn-audio big"[^>]*>🔊<\/button>/,
  `<button class="btn-audio big" onclick="event.stopPropagation();fcSpeak()" style="background:rgba(255,255,255,.2);border:none;border-radius:50%;width:48px;height:48px;cursor:pointer">${ico('i-speaker')}</button>`);

// -- Flashcard back example speaker button --
html = html.replace(/<button onclick="event\.stopPropagation\(\);fcSpeakExample\(\)"[^>]*>🔊<\/button>/,
  `<button onclick="event.stopPropagation();fcSpeakExample()" style="flex-shrink:0;background:var(--accent);border:none;border-radius:50%;width:32px;height:32px;cursor:pointer;color:#fff">${ico('i-speaker')}</button>`);

// -- Listening mode --
html = html.replace('🔊 Escuchar palabra', ico('i-speaker') + ' Escuchar palabra');
html = html.replace('>⏭ Saltar<', `>${ico('i-right')} Saltar<`);

// -- Empty states --
html = html.replace('<span class="big-emoji">🎉</span>', `<span class="big-emoji">${ico('i-party')}</span>`);
html = html.replace(/<span class="big-emoji">😔<\/span>/g, `<span class="big-emoji">${ico('i-sad')}</span>`);

// -- Stats & progress section --
html = html.replace('📊 Progreso', ico('i-chart') + ' Progreso');
html = html.replace('📤 Exportar', ico('i-upload') + ' Exportar');
html = html.replace('📥 Importar', ico('i-download') + ' Importar');
html = html.replace('👀 Vistas', ico('i-eyes') + ' Vistas');
html = html.replace('📄 Palabra', ico('i-page') + ' Palabra');
html = html.replace('📈 Progreso de', ico('i-trend') + ' Progreso de');
html = html.replace('🗑 Reiniciar', ico('i-trash') + ' Reiniciar');

// -- Search placeholder remaining emoji --
html = html.replace('🔍 Buscar', ico('i-search') + ' Buscar');
html = html.replace('🎯 Solo', ico('i-target') + ' Solo');

// -- Result symbols in JS (textContent, won't show as SVG but let's handle HTML ones) --
// These are set via textContent in JS so they'll remain as text. That's OK for ✔ ❌ since
// they're basic Unicode that renders everywhere. Let's keep them as-is.

// -- Footer question mark --
html = html.replace('>❓<', `>${ico('i-question')}<`);

// -- Fix remaining emoji in btn-audio and other inline buttons --
// fc speak button already handled above

/* ================================================================
   3. ADD SVG ICON CSS
   ================================================================ */
const iconCSS = `
.icon{width:1.15em;height:1.15em;vertical-align:-0.2em;fill:none;stroke:currentColor;stroke-width:0;flex-shrink:0}
.icon use{fill:inherit;stroke:inherit}
.mode .icon,.modo .icon{width:1.1em;height:1.1em;vertical-align:-0.15em}
.big-emoji .icon{width:2em;height:2em}
`;

// Inject icon CSS right after the :root CSS block
html = html.replace(/(\}\s*\n\s*body\.dark\{)/, iconCSS + '\n$1');

/* ================================================================
   4. FIX FONT STACK FOR LINUX
   ================================================================ */
html = html.replace(
  'font-family:"Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif',
  'font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"Noto Sans",Ubuntu,Cantarell,sans-serif'
);

/* ================================================================
   5. FIX CARD FLIP FOR FIREFOX
   ================================================================ */
// Add a Firefox-specific fix after the existing flip CSS
const flipFix = `
/* Firefox card flip fix */
@supports (-moz-appearance:none){
  .fc-front,.fc-back{backface-visibility:-moz-hidden-unless-overflowed;-moz-backface-visibility:hidden}
  .fc-card{transform-style:flat}
  .fc-card.flipped .fc-front{visibility:hidden}
  .fc-card.flipped .fc-back{visibility:visible}
  .fc-card:not(.flipped) .fc-front{visibility:visible}
  .fc-card:not(.flipped) .fc-back{visibility:hidden}
}
`;
html = html.replace(/(\.fc-back\s*\{[^}]*\})/, '$1' + flipFix);

/* ================================================================
   6. FIX BACKDROP-FILTER FOR FIREFOX
   ================================================================ */
const backdropFix = `
/* backdrop-filter fallback */
.modo{background:rgba(255,255,255,.85)}
body.dark .modo{background:rgba(30,35,60,.85)}
@media(prefers-color-scheme:dark){.modo{background:rgba(30,35,60,.85)}}
@supports (backdrop-filter:blur(1px)){
  .modo{background:rgba(255,255,255,.12);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
}
`;
html = html.replace(/(\.modo\{[^}]*backdrop-filter[^}]*\})/, '$1' + backdropFix);

// Fix -webkit-overflow-scrolling
html = html.replace('-webkit-overflow-scrolling:touch;', '');

/* ================================================================
   7. ADD BIG-EMOJI CSS FOR SVG
   ================================================================ */
html = html.replace(/(\.big-emoji\{[^}]*\})/, '$1 .icon{width:2em;height:2em}');

// Write back
fs.writeFileSync(path, html, 'utf8');
console.log('Done! All changes applied.');
