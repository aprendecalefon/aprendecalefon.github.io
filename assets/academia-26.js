(() => {
'use strict';
const host=document.getElementById('ac-muestra-aula');
if(!host||host.shadowRoot)return;
const root=host.attachShadow({mode:'open'});
const $=selector=>root.querySelector(selector);
const curricula=[[{"name":"Curso animado","doc":false,"mods":[{"name":"Módulo 0 · Bienvenida","items":[{"t":"Bienvenida al curso","d":34,"free":0},{"t":"Qué vas a aprender","d":37,"free":1},{"t":"Cómo aprovechar el curso","d":45,"free":2}]},{"name":"Módulo 1 · Seguridad y normativa","items":[{"t":"El monóxido de carbono","d":43},{"t":"Ventilación y tiro","d":58},{"t":"Fugas de gas","d":35},{"t":"Normativa: dónde se puede instalar","d":79}]},{"name":"Módulo 2 · Cómo funciona por dentro","items":[{"t":"Las partes del calefón","d":43,"free":3},{"t":"El circuito del agua","d":44,"free":4},{"t":"El circuito del gas","d":32},{"t":"El encendido electrónico","d":33},{"t":"El intercambiador y la salida de gases","d":30},{"t":"La secuencia completa","d":33}]},{"name":"Módulo 3 · Tipos de calefón","items":[{"t":"Tiro natural","d":41},{"t":"Tiro forzado","d":39},{"t":"Ionizado o con piloto","d":37},{"t":"Termostáticos y convencionales","d":29},{"t":"Cómo leer la placa","d":50},{"t":"Las marcas más comunes","d":31}]},{"name":"Módulo 4 · Herramientas y mediciones","items":[{"t":"El kit básico","d":39},{"t":"El multímetro","d":233}]}]},{"name":"Instalación","doc":false,"mods":[{"name":"Herramientas","items":[{"t":"Herramientas y aparatos de medición"},{"t":"Herramientas para tu maleta · Parte 2"},{"t":"Herramientas para grifería y cañerías de cobre"},{"t":"Prensaestopas M10, M12 y M20"}]},{"name":"Instalación y normativa","items":[{"t":"Cómo elegir el calefont para la casa","d":103},{"t":"Cómo instalar un calefont I En terreno","d":386},{"t":"Cambiar un calefón de interior a exterior","d":456},{"t":"Elegir calefón según 1, 2 o 3 servicios","d":354},{"t":"Normativas e instalaciones de gas · Parte 1","d":795},{"t":"Normativas e instalaciones de gas · Parte 2","d":795},{"t":"Normativa de instalación de gas (2021)","d":1522},{"t":"Tips prácticos para instalar artefactos a gas","d":1337},{"t":"Normativa general de gas en calefones (2023)","d":2507},{"t":"Tecnología y productos Junkers Bosch","d":2011},{"t":"Tips de instalación de calefón","d":268}]},{"name":"Presión y caudal","items":[{"t":"Presión de gas de entrada y caudal de agua caliente · Rheem 11 L"}]},{"name":"Malas instalaciones y mantención","items":[{"t":"Malas instalaciones"},{"t":"Calefón deteriorado por falta de mantención y mal ducto de evacuación"},{"t":"No te olvides de la mantención del calefón"}]}]},{"name":"Conversión","doc":false,"mods":[{"name":"Conversión de gas","items":[{"t":"Configurar placa para conversión: HydroWind Plus","d":90},{"t":"Configurar placa para conversión: HydroPower Plus","d":61},{"t":"Cómo convertir un calefón de gas natural a gas licuado","d":581},{"t":"Cambio de inyectores (espreas) de gas natural a gas licuado","d":691},{"t":"Conversión Bosch tiro forzado y regulador de gas","d":437},{"t":"Medidas de inyectores y vástago a gas natural"}]}]},{"name":"Tiro natural","doc":false,"mods":[{"name":"Curso 1 · Fallas y reparación","items":[{"t":"Fallas y reparación de calefón · Clase 1","d":129},{"t":"Fallas y reparación de calefón · Clase 2","d":425},{"t":"Fallas y reparación de calefón · Clase 3","d":277},{"t":"Fallas y reparación de calefón · Clase 4","d":191},{"t":"Fallas y reparación de calefón · Clase 5","d":368},{"t":"Fallas y reparación de calefón · Clase 6","d":439},{"t":"Fallas y reparación de calefón · Clase 7","d":425},{"t":"Fallas y reparación de calefón · Clase 8","d":180},{"t":"Fallas y reparación de calefón · Clase 9","d":487},{"t":"Fallas y reparación de calefón · Clase 10","d":319},{"t":"Fallas y reparación de calefón · Clase 11","d":475},{"t":"Fallas y reparación de calefón · Clase 12","d":350},{"t":"Corriente continua y corriente alterna","d":199},{"t":"Cómo usar el tester para reparar un calefón","d":405,"free":5},{"t":"Reparación de calefón en terreno","d":385,"free":6},{"t":"Cómo medir corriente continua con multímetro","d":294},{"t":"Cómo saber si un interruptor está malo o un cable cortado","d":315},{"t":"No enciende: a veces la pila nueva es el problema","d":227},{"t":"No enciende: una de las causas más comunes","d":999}]},{"name":"Curso 2 · Clases 1 a 4","items":[{"t":"Clase 1 · El calentador de agua instantáneo","d":557},{"t":"Clase 2 · Fallas del calentador a gas","d":563},{"t":"Clase 3 · Agua fría en invierno: causas y solución","d":367},{"t":"Clase 4 · El sistema hidráulico y la membrana","d":894}]},{"name":"En general: funcionamiento y reparación","items":[{"t":"6 pasos básicos para reparar cualquier calefón","d":1134},{"t":"Comparación de calentadores de agua Junkers vs Splendid","d":522},{"t":"Fallo térmico y sonda de ionización","d":445,"free":7},{"t":"Funcionamiento del calefón (Splendid y Junkers)","d":888},{"t":"Unboxing: Splendid vs Junkers","d":1647},{"t":"Capacitación: calefón automodulante","d":5176},{"t":"Calibrar perillas del calentador","d":213},{"t":"Reparación Bosch Confort 13BP","d":685},{"t":"Reparación Cinsa: válvula de gas dañada","d":605},{"t":"Cómo funciona un calefón y cómo reparar sus fallas","d":467},{"t":"Encendido paso a paso en calefones multiválvula (Junkers Hydro)","d":106},{"t":"Medición de continuidad en calefones multiválvula","d":128},{"t":"Medición de resistencia en componentes de calefón multiválvula","d":134},{"t":"Medición de voltaje en calefones multiválvula","d":117},{"t":"Reparación de calefón a gas","d":293},{"t":"La membrana del calefón","d":433},{"t":"Panel de calefont electrónico","d":250},{"t":"Calorex hace chispa y no enciende: electroválvula","d":873},{"t":"Calentador 5,5 L · Parte 1","d":863},{"t":"Calentador 5,5 L · Parte 3","d":1267},{"t":"Reemplazar el tornillo base de la electroválvula"}]},{"name":"Mediciones con tester","items":[{"t":"Medición del portapilas: voltaje continuo"},{"t":"Medición de las bujías de encendido"},{"t":"Medición de la sonda de ionización"},{"t":"Sonda de ionización: medir la señal en microamperios"},{"t":"Medición de la termocupla y su bobina"},{"t":"Probar con una pila la bobina de la termocupla (llama piloto)"},{"t":"Voltaje continuo en los conectores de las electroválvulas"},{"t":"Resistencia y continuidad de la electroválvula · Splendid"},{"t":"Voltaje de las válvulas de gas · Junkers MiniMAXX WR"},{"t":"Prueba de resistencia de las válvulas de gas · Junkers WR"}]},{"name":"Válvula Tonka","items":[{"t":"IRMgas: válvula Tonka","d":530},{"t":"Válvula Tonka · Video 4","d":323},{"t":"Splendid Master con válvula Tonka"}]},{"name":"Junkers, Bosch y Splendid","items":[{"t":"Falla del calefón: válvula de agua · Parte 1","d":422},{"t":"Falla del calefón: válvula de agua · Parte 2","d":486},{"t":"Válvula de gas Junkers: válvula piloto (roja) y servo (verde)","d":434},{"t":"Fallas del calefón Junkers","d":788},{"t":"Microinterruptor del Junkers MiniMAXX","d":415},{"t":"Medición de electroválvulas · MiniMAXX","d":100},{"t":"Reparación de Bosch MiniMAXX con válvula dañada","d":828},{"t":"Reparación de calefones Bosch paso a paso","d":501},{"t":"Bosch 16 L tiro natural: cambio de la válvula solenoide","d":1230},{"t":"Códigos de falla · HydroPower Plus","d":134},{"t":"Fallas del calefón Splendid","d":1119},{"t":"Junkers HydroPower Plus","d":88},{"t":"Parámetros de funcionamiento HydroPower Plus","d":104},{"t":"Junkers HydroPower: hidrogenerador y fallas","d":734},{"t":"Junkers HydroPower no enciende","d":638,"free":8},{"t":"Error EA en Junkers HydroCompact: rearme","d":39},{"t":"Funcionamiento de las válvulas de gas · Junkers MiniMAXX WR"},{"t":"Cambio del módulo de encendido · Splendid Master 11 L"}]},{"name":"Equipos Orbis","items":[{"t":"Orbis 315 PBO: mantención y reparación","d":826},{"t":"Orbis con botonera: funcionamiento y servicio","d":1197},{"t":"Orbis: no enciende, se apaga, diafragma y cámara de agua","d":661},{"t":"Cambio de diafragma con muelle (Volcan / Orbis Ecotermo)","d":1129},{"t":"Cambio de diafragma en Orbis a botonera","d":471},{"t":"Desmontar y mantener el panel de control","d":1223},{"t":"Cómo funciona el diafragma y sus fallas","d":1778},{"t":"Orbis no enciende: solución paso a paso","d":374},{"t":"Fallas comunes en calefón ionizado (Rheem / Saiar)","d":652},{"t":"Limpieza del piloto en Orbis","d":286},{"t":"Fuga en el panel o quemador: cambio de junta tórica","d":382}]}]},{"name":"Tiro forzado","doc":false,"mods":[{"name":"Tiro forzado en general","items":[{"t":"Clásic 12 L: el quemador no enciende","d":949},{"t":"Mantención del Haceb Smart","d":1168},{"t":"Revisión del presostato en tiro forzado","d":107},{"t":"Función del presostato","free":9},{"t":"Clásic 16 TF versión nueva · Parte 1","d":324}]},{"name":"Mediciones con tester","items":[{"t":"Voltaje alterno de entrada · Junkers HydroWind Easy 10 L"},{"t":"Voltaje de las electroválvulas · HydroWind Easy 10 L"},{"t":"Electroválvula del HydroWind Easy 10 L"},{"t":"Precaución: voltaje alto en el extractor"}]},{"name":"Junkers, Bosch, Mademsa y Haceb","items":[{"t":"Bosch 16 L tiro forzado · Parte 1","d":722},{"t":"Bosch 16 L tiro forzado · Parte 2","d":901},{"t":"Bosch 6 L tiro forzado · Parte 1","d":480,"free":10},{"t":"Bosch 6 L tiro forzado · Parte 2","d":464},{"t":"Bosch 8 L tiro forzado","d":1521},{"t":"Bosch Therm 8000","d":543},{"t":"Bosch tiro forzado no enciende","d":868},{"t":"Capacitación Haceb Coral","d":788},{"t":"Código de error E2 y otros","d":613},{"t":"Feria de capacitación 2021: tecnologías nuevas","d":1992},{"t":"Haceb 12 L tiro forzado: falla de transformador","d":615},{"t":"Haceb Coral 10 TF: error 13 y cambio de placa","d":572},{"t":"Haceb automodulante · Capacitación 1","d":372,"free":11},{"t":"Haceb automodulante · Capacitación 2","d":480},{"t":"Haceb automodulante · Capacitación 3","d":704},{"t":"Junkers HydroWind Plus: instalación y mantención","d":297},{"t":"Junkers tiro forzado estanco 12 L: mantención","d":176},{"t":"Mantención Mademsa / Haceb tiro forzado","d":1168},{"t":"Prueba de funcionamiento Bosch y Haceb","d":612},{"t":"Vanward / Mademsa: errores E1, E3 y otros","d":585},{"t":"Mademsa / Haceb: pruebas de funcionamiento"}]},{"name":"Rheem y Splendid","items":[{"t":"Formación técnica Splendid","d":2374},{"t":"Rheem con botonera","d":168},{"t":"Rheem tiro forzado 18-21 L","d":3836}]}]},{"name":"Manuales y PDF","doc":true,"mods":[{"name":"PDF y manuales","items":[{"t":"Manual Vitality 713"},{"t":"Mediciones con tester"},{"t":"Clase online: calefón ionizado (PDF)"}]}]}]];
const icons={
  plus:'<path d="M5 12h14M12 5v14"/>',
  play:'<path fill="currentColor" stroke="none" d="M6 4a1.4 1.4 0 0 1 2.1-1.2l13 8a1.4 1.4 0 0 1 0 2.4l-13 8A1.4 1.4 0 0 1 6 20Z"/>',
  book:'<path d="M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21"/>',
  x:'<path d="M5 5l14 14M19 5 5 19"/>'
};
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[name]+'</svg>';
const roomBrands=['Junkers','Bosch','Splendid','Orbis','Rheem','Mademsa'];
const totals=curricula.map(groups=>groups.filter(g=>!g.doc).reduce((a,g)=>a+g.mods.reduce((n,m)=>n+m.items.length,0),0));
const roomText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const roomNorm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/tester|multitester|multimetro/g,'medidor').replace(/calefont/g,'calefon').replace(/hidropower/g,'hydropower').replace(/(\d+)\s*l\b/g,'$1l').replace(/[^a-z0-9]+/g,' ').trim();
const roomTime=d=>d?Math.floor(d/60)+':'+String(d%60).padStart(2,'0'):'';
const padRoom=n=>String(n).padStart(2,'0');
function brandRibbon(){
 return `<section class="brandStrip" aria-labelledby="modelsHeading"><div class="wrap brandWrap">
 <div class="modelsText">
   <h2 id="modelsHeading">¿Y si te toca otro modelo?</h2>
   <p>Aprende a reconocer el serpentín, el quemador y el cuerpo de agua en distintos calefones, aunque por fuera se vean diferentes.</p>
 </div>
 <button type="button" class="modelsPhoto" data-action="models" aria-haspopup="dialog" aria-label="Ampliar imagen de 35 modelos de calefón">
   <span class="modelsFrame"><img src="./assets/modelos-calefon.webp" width="926" height="528" alt="35 calefones de diferentes tamaños, diseños y tipos de control" loading="lazy" decoding="async"></span>
   <span class="modelsCaption">Modelos de referencia<span><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M10 6v8M6 10h8"/></svg>Ampliar</span></span>
 </button>
 <div class="brandPrompt"><strong>Marcas que verás en las clases</strong><span>Elige una para ver sus videos en el aula.</span></div>
 <div class="brandShelf">${roomBrands.map(n=>`<button type="button" data-maker="${n}" aria-controls="aula" aria-label="Ver clases de ${n}" aria-pressed="false">${n==='Bosch'?'<b>BOSCH</b>':'<img alt="'+n+'" src="./assets/brand-assets/'+n.toLowerCase()+(n==='Rheem'?'.svg':'.png')+'">'}</button>`).join('')}</div></div></section>`;
}
function classroomBlock(){
 return `<section class="classSection" id="aula" aria-labelledby="roomTitle"><div class="wrap">
 <div class="classHeader"><div><div class="label"><i></i>Vista previa del aula</div>
 <h2 id="roomTitle" tabindex="-1">Explora las ${totals[0]} clases</h2></div>
 <a class="link studentLogin" href="/aula/">Ya soy alumno · Ingresar</a></div>
 <div class="roomBox">
 <div class="roomTools"><div class="roomTabs" role="group" aria-label="Filtrar por contenido"></div>
 <label class="roomFind"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.8"/><path d="m15.2 15.2 5.5 5.5"/></svg>
 <input type="search" aria-label="Buscar en el aula" placeholder="Buscar marca, falla o pieza" maxlength="80" autocomplete="off"><button type="button" aria-label="Borrar búsqueda" hidden>×</button></label></div>
 <div class="quickSearch"><span>Prueba con</span><button type="button" data-term>Bosch no enciende</button><button type="button" data-term>Sonda de ionización</button><button type="button" data-term>Presostato</button><button type="button" data-full>Entrar al aula de prueba →</button></div>
 <div class="roomGrid"><div class="roomStage"></div>
 <div class="roomLibrary"><div class="roomStatus"><strong aria-live="polite"></strong><button type="button" data-roomreset hidden>Ver todo</button></div><div class="roomList" role="region" aria-label="Contenido del curso" tabindex="0"></div></div></div>
 </div>
 <div class="roomBelow"><p>165 clases en 21 módulos. Incluye 21 clases animadas, 144 videos técnicos y 3 PDF.</p>
 <button type="button" class="btn primary" data-buy>Inscribirme por $29.990</button></div>
 </div></section>`;
}

root.innerHTML=`<style>:host{display:block;--a:#ff9149;--rgb:255,134,56;--muted:#b7c3d5;color:#f6f9ff;font:500 16px/1.55 Manrope,Arial,sans-serif;overflow-wrap:break-word;color-scheme:dark}
*{box-sizing:border-box}
[hidden]{display:none!important}
.wrap{width:min(89%,1240px);margin:auto}
h2,h3,p{margin:0}
h2,h3{letter-spacing:-.05em;line-height:1.1;font-weight:800}
h2{font-size:clamp(32px,3.1vw,48px)}
h3{font-size:1.32rem;letter-spacing:-.03em;line-height:1.28}
p{color:var(--muted);line-height:1.65}
a,button{color:inherit;padding:0;text-decoration:none;font:inherit;cursor:pointer;border:none;background:none;-webkit-tap-highlight-color:transparent}
button:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid var(--a);outline-offset:2px}
svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round;flex:none}
.btn,.label{display:flex;align-items:center}
.btn{border-radius:10px;font-weight:800;letter-spacing:-.01em;justify-content:center;min-height:46px;padding:10px 20px;gap:9px;line-height:1.25;font-size:1rem;text-align:center}
.primary{background:var(--a);color:#07101c;box-shadow:0 5px 24px rgba(var(--rgb),.12)}
.primary:hover{filter:brightness(1.06)}
.ghost{border:1px solid #4b5a70;background:#17243552}
.link{color:var(--a);font-weight:700}
.link:hover{text-decoration:underline;text-underline-offset:3px}
.label{font:600 .8rem/1.45 "IBM Plex Mono",monospace;color:var(--a);text-transform:uppercase;letter-spacing:.09em;gap:12px}
.label i{width:27px;height:2px;background:currentColor;flex:none}
details{border-bottom:1px solid #2c3c53}
summary{cursor:pointer;list-style:none;font-weight:700;letter-spacing:-.015em}
summary::-webkit-details-marker{display:none}
summary svg{color:var(--a)}
details[open] summary svg{transform:rotate(45deg)}
dialog{width:min(96vw,990px);max-width:96vw;max-height:90dvh;padding:0;border-radius:19px;background:#0a1627;color:white;border:1px solid #2c4059;overscroll-behavior:contain}
dialog::backdrop{background:#010611ce;backdrop-filter:blur(6px)}
#close{background:#1e3148;border-radius:50%;width:42px;height:42px;position:absolute;top:10px;right:12px;display:grid;place-items:center}
#inner{padding:clamp(16px,3vw,30px)}
#inner .label{padding-right:40px}
#modalTitle{font-size:clamp(1.35rem,3.4vw,1.9rem);margin:12px 24px 16px 0;outline:none}
.roomStatus strong{overflow-wrap:anywhere}
.roomFilm .roomCard .cardLong{font-size:clamp(14px,1.2vw,17px);line-height:1.2;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.roomFilm button.welcome{position:relative;width:100%;height:100%;display:grid;place-items:center;background:#060e1b}
.welcome img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover;opacity:.78}
.welcome span{position:relative;display:grid;place-items:center;background:#ff9149;color:#07101c;width:52px;aspect-ratio:1/1;border-radius:50%}
.welcome span svg{margin-left:3px}
.welcome:hover span{background:#fff}
.roomFilm button:focus-visible{outline-offset:-4px;outline-color:#fff}
.roomCard .btn{max-width:100%}
@media(max-width:450px){.roomFilm .roomCard strong{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}}

.classJump,.brandWrap,.roomTools,.classHeader,.roomBelow,.roomStatus,.roomLine,.roomFoot,.roomGo,.roomFind,.roomTabs,.roomList summary,.lessonTime{display:flex;align-items:center;justify-content:space-between}
.brandStrip{background:#fff;color:#172335}
.brandWrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);grid-template-areas:"text photo" "prompt photo" "brands photo";column-gap:5%;align-content:center;padding-block:clamp(32px,3.7vw,54px)}
.modelsText{grid-area:text}
.modelsText h2{font-size:clamp(1.8rem,2.8vw,2.65rem);text-wrap:balance}
.modelsText p{color:#405369;max-width:53ch;margin-top:.8rem;font-size:1rem;line-height:1.55}
.modelsPhoto{display:block;grid-area:photo;width:100%;margin:auto;max-width:640px;cursor:zoom-in;border-radius:12px}
.modelsFrame{display:block;background:white;overflow:hidden;border-radius:10px}
.modelsFrame img{display:block;width:100%;height:auto;transform:scale(1.022)}
.modelsCaption,.modelsCaption span,.modelsControls{display:flex;align-items:center;justify-content:space-between;gap:.45rem}
.modelsCaption{margin-top:.8rem;color:#50627b;font-size:.875rem;line-height:1.3}
.modelsCaption span{font-weight:800;color:#953f06}
.modelsCaption svg{width:18px;height:18px;stroke-width:2}
.modelsPhoto:hover .modelsCaption span{text-decoration:underline;text-underline-offset:4px}
.brandPrompt{grid-area:prompt;line-height:1.35;margin:1.35rem 0 .6rem;padding-top:1rem;border-top:1px solid #dde4ee}
.brandPrompt strong{display:block;letter-spacing:-.02em;font-weight:800;font-size:16px}
.brandPrompt span{display:block;margin-top:4px;color:#4c6076;font-size:.9rem}
.brandShelf{grid-area:brands;min-width:0;display:grid;align-items:center;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px 14px}
.brandShelf button{min-width:0;min-height:50px;padding:5px 7px;display:flex;align-items:center;justify-content:center;border:1px solid #e2e9ef;border-radius:10px}
.brandShelf button:hover,.brandShelf button[aria-pressed=true]{background:#fff7ef;border-color:#ff984a}
.brandShelf img{display:block;width:100%;height:28px;object-fit:contain;max-width:108px}
.brandShelf [data-maker=Rheem] img{height:36px}
.brandShelf button:focus-visible,.modelsPhoto:focus-visible{outline-color:#a53c00}
dialog:has(.modelsView){width:min(96vw,990px)}
dialog:has(.modelsView) #inner{padding:clamp(16px,3vw,30px)}
dialog:has(.modelsView) #modalTitle{font-size:clamp(1.35rem,3.4vw,1.9rem);margin:12px 24px 16px 0}
.modelsView{max-height:54dvh;overflow:auto;overscroll-behavior:contain;border-radius:10px;background:#fff}
.modelsView:focus-visible{outline:2px solid var(--a)}
.modelsView img{display:block;object-fit:contain;width:100%;height:auto;max-height:54dvh}
.modelsView.zoomed img{width:max(926px,170%);max-width:none;max-height:none}
.modelsControls{margin-top:14px;flex-wrap:wrap;justify-content:start;gap:.55rem 1.1rem}
.modelsControls .btn{min-height:44px;padding:9px 17px;font-size:.93rem}
.modelsControls span{font-size:.875rem;color:var(--muted)}
.modelsControls span:empty{display:none}
.brandShelf b{font:900 clamp(17px,2vw,29px)/1 Arial,sans-serif;letter-spacing:-.045em;color:#e30613}
.classSection{background:linear-gradient(160deg,#0b1729 0%,#030b18 60%);padding:clamp(34px,4.3vw,70px) 0 clamp(30px,3.1vw,50px)}
.classHeader{margin-bottom:24px;gap:18px;align-items:end}
.classHeader h2{margin-top:10px;outline:none}
.studentLogin{font-size:14px;padding-block:6px}
.roomBox{border:1px solid #304058;border-radius:18px;overflow:hidden;background:#091529;box-shadow:0 16px 72px #0002}
.roomTools{gap:14px;flex-wrap:wrap;padding:15px 20px;background:#101e32;border-bottom:1px solid #2b405b}
.roomTabs{justify-content:flex-start;gap:5px;flex-wrap:wrap}
.roomTabs button{min-height:40px;font-size:14px;border-radius:8px;color:#c4d1e1;padding:8px 10px;font-weight:700;white-space:nowrap}
.roomTabs button span{font-size:12px;font-variant-numeric:tabular-nums;opacity:.85;margin-left:3px}
.roomTabs button:hover{background:#1f3149}
.roomTabs button[aria-pressed=true]{color:var(--a);background:rgba(var(--rgb),.105)}
.roomFind{flex:auto;min-width:207px;max-width:335px;background:#061120;gap:9px;border:1px solid #394e68;border-radius:9px;padding-inline:13px;color:#afc0d4;min-height:44px}
.roomFind:focus-within{border-color:var(--a)}
.roomFind svg{width:18px}
.roomFind input{border:0;outline:0;background:transparent;width:100%;min-width:0;color:#fff;font:inherit;font-size:14px;padding:0}
.roomFind input::-webkit-search-cancel-button{display:none}
.roomFind input::placeholder{color:#9fb1ca}
.roomFind button{font-size:23px;width:26px}
.roomGrid{display:grid;grid-template-columns:minmax(0,1.62fr) minmax(310px,1fr)}
.roomStage{padding:clamp(16px,2vw,28px);min-width:0;align-self:start}
.roomFilm,.roomCard,.roomFilm video{aspect-ratio:16/9;width:100%;border-radius:11px;overflow:hidden;display:block;background:#01050a}
.roomFilm video{object-fit:contain}
.roomLine{align-items:baseline;font-size:12.5px;line-height:1.5;font-weight:700;letter-spacing:.01em;gap:12px;margin:18px 0 10px;color:#c4d3e9}
.roomLine b{color:var(--a);flex:none}
.roomStage h3{font-size:clamp(20px,2vw,29px);line-height:1.25;letter-spacing:-.035em}
.roomStage h3 small{font-size:.72em;font-weight:500;color:#b5c5d8;white-space:nowrap}
.roomStage p,.roomBelow p{font-size:15px;margin-top:9px}
.roomFoot{margin-top:16px;flex-wrap:wrap;gap:12px;font-size:14px}
.roomFoot [data-return]{display:none}
.roomCard{position:relative;isolation:isolate}
.roomCard>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1;opacity:.19;filter:blur(3px)}
.roomCard>div{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px;height:100%;text-align:center;padding:12px}
.roomCard strong{font-size:clamp(17px,1.75vw,26px);line-height:1.27;letter-spacing:-.02em;max-width:29ch}
.roomCard .btn{font-size:15px;min-height:44px}
.roomCard>div>svg{width:30px;height:30px;color:var(--a)}
.roomLibrary{display:flex;flex-direction:column;background:#0c192c;min-width:0;border-left:1px solid #2b405b;position:relative}
.roomStatus{min-height:55px;padding:13px 18px;font-size:15px;gap:8px;border-bottom:1px solid #2b405b}
.roomStatus button{flex:none;font-size:13px;color:var(--a);font-weight:700}
.roomList{flex:1 1 0;height:0;min-height:320px;overflow:auto;scrollbar-width:thin;scrollbar-color:#425a79 transparent}
.roomList:focus-visible{outline:1px solid #657993;outline-offset:-1px}
.roomList summary{padding:14px 17px;font-size:14.5px;gap:10px;line-height:1.4}
.roomList summary small{display:block;color:#97aec8;font-size:11px;font-weight:700;letter-spacing:.035em;margin-bottom:3px;text-transform:uppercase}
.roomList summary b{font-size:12px;font-weight:700;color:#b0c2d5;flex:none;margin-left:auto}
.roomList summary svg{width:16px;height:16px}
.roomList summary:hover,.lessonRow:hover{background:#142744}
.roomList details[open] summary{background:#12233b}
.lessonRow{width:100%;display:grid;grid-template-columns:20px minmax(0,1fr) auto;gap:9px;font-size:14px;text-align:left;align-items:center;padding:12px 16px;color:#d7e3f4;line-height:1.37;min-height:48px;border-left:3px solid transparent}
.lessonRow+.lessonRow{border-top:1px solid #ffffff0c}
.lessonRow[aria-pressed=true]{border-left-color:var(--a);background:rgba(var(--rgb),.09);color:#fff}
.lessonRow small{display:inline-block;font-size:11px;color:var(--a);font-weight:700;margin-left:7px}
.lessonNumber,.lessonTime{color:#a2b6cd;font-size:12px;font-variant-numeric:tabular-nums;gap:6px}
.lessonTime svg{width:15px;height:15px}
.lessonTime svg:has(use){color:var(--a)}
.roomEmpty{padding:22px}.roomEmpty button{margin-top:12px}
.roomBelow{margin-top:20px;gap:18px}
.roomBelow p{margin:0;max-width:64ch}
.roomBelow .btn{flex:none;min-height:48px}
@media(max-width:1190px){
 .roomTools{padding:13px;gap:9px}
 .roomTabs{gap:2px}.roomTabs button{font-size:13px;padding-inline:7px}
 .roomFind{max-width:none}
 .roomGrid{grid-template-columns:minmax(0,1.42fr) minmax(300px,1fr)}
 .roomList{min-height:335px}
 .brandShelf{gap:6px}
}
@media(max-width:920px){
 .brandWrap{grid-template-columns:1fr 1fr;grid-template-areas:"text photo" "prompt prompt" "brands brands";gap:10px 4%;padding:28px 0}
 .brandPrompt{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;justify-content:center;margin:.45rem 0 0}
 .brandPrompt span{margin:0}.brandShelf{width:100%;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}.brandShelf img{height:28px}
 .roomFind{flex-basis:100%}.roomTools{align-items:stretch}
 .roomTabs{justify-content:space-between;width:100%}
}
@media(max-width:820px){
 .roomGrid{grid-template-columns:minmax(0,1fr)}
 .roomLibrary{border:0;border-top:1px solid #2b405b}
 .roomList{height:min(52dvh,470px);min-height:245px;flex:auto}
 .roomFoot [data-return]{display:inline-block;color:#e1e9f3;font-weight:700}
 .roomBox.filtered .roomLibrary{order:-1}
 .roomBox.filtered .roomList{height:min(41dvh,375px)}
 .roomBox.filtered .roomStage{border-top:1px solid #2b405b}
 .roomStage p,.roomBelow p{font-size:14px}.roomFind input{font-size:16px}
}
@media(max-width:710px){
 .brandWrap{grid-template-columns:minmax(0,1fr);grid-template-areas:"text" "photo" "prompt" "brands";padding:30px 0;gap:12px}.brandPrompt{display:grid;gap:3px;text-align:center}
 .modelsText h2{font-size:clamp(1.6rem,6vw,2rem)}
 .modelsPhoto{margin-top:5px}.modelsCaption{margin-top:10px}
 .brandShelf{grid-template-columns:repeat(3,minmax(0,1fr));gap:4px 10px}
 .brandShelf button{padding:8px;min-height:47px}.brandShelf b{font-size:clamp(18px,5.6vw,25px)}
 .brandShelf img{height:26px;max-width:115px}.brandShelf [data-maker=Rheem] img{height:34px}
 .classHeader{display:block;margin-bottom:14px}
 .classHeader h2{font-size:clamp(25px,6.6vw,32px);margin-top:8px}
 .studentLogin{display:inline-block;font-size:13px;margin-top:4px}
 .roomBox{border-radius:14px}
 .roomTools{padding:10px;gap:10px}
 .roomTabs{justify-content:flex-start;gap:3px}
 .roomTabs button{font-size:13px;padding:5px 8px;min-height:36px;border:1px solid #273b56}
 .roomTabs button[aria-pressed=true]{border-color:rgba(var(--rgb),.5)}
 .roomFind{min-width:0}
 .roomStage{padding:13px}.roomLine{font-size:11.8px;margin:13px 0 8px;gap:8px}
 .roomStage p{font-size:13px;line-height:1.45}
 .roomFoot{margin-top:12px;font-size:13px}.roomFoot>*{min-height:35px;display:flex;align-items:center}
 .roomCard>div{gap:9px}.roomCard>div>svg{display:none}
 .roomCard strong{font-size:15px}.roomCard .btn{font-size:14px;padding:7px 12px;min-height:40px}
 .roomBelow{display:grid;gap:14px}
 .roomStatus{min-height:46px;font-size:14px;padding:9px 13px}
 .roomList summary{padding:12px 13px;font-size:14px}
 .lessonRow{padding:12px 10px;gap:7px;font-size:13.5px}
}
@media(max-width:380px){.roomTabs button{font-size:12px;padding-inline:6px}.roomQty small{font-size:12px}.roomGo{font-size:13px;gap:5px}.roomFoot{font-size:12px}.roomLine{font-size:11px}.roomCard strong{font-size:14px}.roomCard .btn{font-size:13px;min-height:35px}.roomCard>div{gap:6px;padding:5px}}

.quickSearch{display:flex;gap:4px 16px;align-items:center;padding:4px 20px;flex-wrap:wrap;background:#101e32;color:#b6c8df;font-size:.85rem;border-bottom:1px solid #2b405b}
.quickSearch button{color:#f0f5fc;min-height:36px;font-weight:650}
.quickSearch button:hover{text-decoration:underline}
.quickSearch [data-full]{color:#ff9f60;margin-left:auto}
@media(max-width:820px){.quickSearch{padding:3px 10px;justify-content:center}.quickSearch span,.quickSearch [data-term]{display:none}.quickSearch [data-full]{margin:0;min-height:41px}}
</style>${brandRibbon()}${classroomBlock()}
<dialog aria-labelledby="modalTitle">
  <button id="close" type="button" aria-label="Cerrar">${icon('x')}</button>
  <div id="inner">
    <div class="label">Modelos de referencia</div>
    <h2 id="modalTitle" tabindex="-1">Calefones de distintas marcas</h2>
    <div class="modelsView" tabindex="0" role="region" aria-label="Imagen de referencia"><img src="./assets/modelos-calefon.webp" width="926" height="528" alt="35 calefones con distintas carcasas, controles y salidas de gases" loading="lazy"></div>
    <div class="modelsControls"><button type="button" class="btn ghost" data-action="modelZoom" aria-pressed="false">Acercar imagen</button><span role="status"></span></div>
  </div>
</dialog>`;
const modal=$('dialog');
const zoomBtn=$('[data-action=modelZoom]');
function zoom(enlarge){
  const pane=$('.modelsView');
  pane.classList.toggle('zoomed',enlarge);
  zoomBtn.setAttribute('aria-pressed',String(enlarge));
  zoomBtn.textContent=enlarge?'Ver imagen completa':'Acercar imagen';
  $('.modelsControls span').textContent=enlarge?'Desplázate por la imagen para ver los detalles.':'';
  pane.scrollTop=pane.scrollLeft=0;
}
zoomBtn.onclick=()=>zoom(zoomBtn.getAttribute('aria-pressed')!=='true');
$('[data-action=models]').onclick=()=>{modal.showModal();zoom(false);modal.scrollTop=0;$('#modalTitle').focus({preventScroll:true})};
$('#close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{
  if(e.target!==modal)return;
  const r=modal.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
});
function stopFilm(){const movie=$('.roomStage video'); if(movie)movie.pause()}
root.addEventListener('click',event=>{
 const b=event.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-buy')){stopFilm();window.acInscribir()}
 if(b.hasAttribute('data-samples')){stopFilm();window.acMuestra()}
 if(b.hasAttribute('data-free')){
  stopFilm();
  if(typeof window.detail==='function'&&typeof window.openClassroom==='function')window.detail(Number(b.dataset.free));
  else window.acMuestra();
 }
});
function setupClassroom(){
 const section=$('#aula'),groups=curricula[0],list=$('.roomList'),panel=$('.roomStage'),tabs=$('.roomTabs'),search=$('.roomFind input'),erase=$('.roomFind button'),status=$('.roomStatus strong'),reset=$('[data-roomreset]');
 const rows=[];
 groups.forEach((g,s)=>g.mods.forEach((m,b)=>m.items.forEach((l,j)=>rows.push({...l,s,b,j,code:rows.length,search:roomNorm(l.t),other:roomNorm(g.name+' '+m.name),doc:g.doc}))));
 const filters=[['Todas',totals[0]],...groups.map(g=>[g.doc?'PDF':g.name,g.mods.reduce((sum,m)=>sum+m.items.length,0)])];
 let active=-1,selected=null;
 const mobile=()=>matchMedia('(max-width:820px)').matches;
 function jump(target,focus=false){
   if(focus)$('#roomTitle').focus({preventScroll:true});
   const header=document.querySelector('header');
   const top=header&&['sticky','fixed'].includes(getComputedStyle(header).position)?header.getBoundingClientRect().height:0;
   const y=scrollY+target.getBoundingClientRect().top-top-(target===section?0:10);
   window.scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
 }
 function previewInfo(l){
  if(l.t==='Bosch 8 L tiro forzado')return ['terreno-bosch.mp4','terreno-bosch.jpg','Mediciones en un Bosch 8 L'];
  if(l.t==='Haceb 12 L tiro forzado: falla de transformador')return ['terreno-haceb.mp4','terreno-haceb.jpg','Falla del transformador en un Haceb 12 L'];
  if(l.t==='La secuencia completa')return ['logica.mp4','logica-poster.jpg','Secuencia de encendido'];
  return null;
 }
 const lock='<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>';
 function setStage(l){
  selected=l.code;
  const info=previewInfo(l),free=l.free!=null,doc=l.doc;
  const sub=groups[l.s].name+' · '+groups[l.s].mods[l.b].name;
  const mark=free?'Clase gratis':info?'Fragmento del curso':doc?'PDF incluido':'Curso completo';
  const label=roomText(l.t);
  let frame='';
  if(l.free===0){
   frame=`<button type="button" data-free="0" class="welcome" aria-label="Ver Bienvenida al curso gratis"><img alt="" loading="lazy" src="./assets/cover-intro.jpg"><span>${icon('play')}</span></button>`;
  }else if(info){
    frame=`<video aria-label="${roomText(info[2])}" controls playsinline poster="./assets/${info[1]}" preload="none" src="./assets/${info[0]}"></video>`;
  }else{
    const action=free?`<button type="button" class="btn primary" data-free="${l.free}">${icon('play')}Ver clase gratis</button>`:'<button type="button" class="btn primary" data-buy>Ver inscripción</button>';
    frame=`<div class="roomCard"><img alt="" src="./assets/logica-poster.jpg"><div>${free?icon('play'):doc?icon('book'):lock}<strong class="${label.length>44?'cardLong':''}">${label}</strong>${action}</div></div>`;
  }
  const hint=free?'Puedes ver esta clase sin registrarte.':info?'Estás viendo un fragmento. La clase completa está incluida en el curso.':doc?'Recibes este documento con el curso.':'La inscripción incluye esta clase y el resto del programa.';
  stopFilm();
  panel.innerHTML=`<div class="roomFilm">${frame}</div>
   <div class="roomLine"><span>${roomText(sub)}</span><b>${mark}</b></div>
   <h3>${label}${l.d?'<small> · '+roomTime(l.d)+'</small>':''}</h3>
   <p>${hint}</p>
   <div class="roomFoot"><button type="button" data-return>Ver temario</button><button type="button" class="link" data-samples>Ver 3 clases gratis</button></div>`;
  panel.querySelector('[data-return]').addEventListener('click',()=>{jump($('.roomLibrary'));list.focus({preventScroll:true})});
  list.querySelectorAll('[data-lesson]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.lesson===selected)));
 }
 tabs.innerHTML=filters.map(([title,n],i)=>`<button type="button" data-cat="${i-1}" aria-pressed="${i===0}">${title} <span>${n}</span></button>`).join('');
 function sync(fromSearch=false){
  const raw=search.value.trim(),q=roomNorm(raw),terms=q.split(' ').filter(t=>t&&!['el','la','los','las','de','del','en','con','un','una'].includes(t));
  const specific=roomBrands.concat('Haceb').some(n=>terms.includes(roomNorm(n)));
  $('.roomBox').classList.toggle('filtered',!!raw);
  const rowsShown=rows.filter(l=>(active<0?(!l.doc||!!q):l.s===active)&&terms.every(t=>l.search.includes(t)||(!specific&&l.other.includes(t))));
  tabs.querySelectorAll('[data-cat]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.cat===active)));
  root.querySelectorAll('[data-maker]').forEach(el=>el.setAttribute('aria-pressed',String(specific&&roomNorm(el.dataset.maker)===q)));
  const docs=rowsShown.filter(l=>l.doc).length,vid=rowsShown.length-docs;
  const quantity=[vid>0?vid+(vid===1?' clase':' clases'):'',docs?docs+' PDF':''].filter(Boolean).join(' y ');
  status.textContent=quantity?quantity+(raw?' · '+raw:''):'Sin coincidencias';
  reset.hidden=!raw&&active===-1;
  erase.hidden=!raw;
  if(!rowsShown.length){stopFilm();
   list.innerHTML='<div class="roomEmpty"><p>Prueba con otra palabra o revisa todas las categorías.</p><button type="button" class="link" data-showall>Ver todo el temario</button></div>';
   panel.innerHTML='<div class="roomEmpty"><h3>Sin resultados</h3><p>Prueba con «'+'Junkers'+'» o «presostato».</p></div>';
   selected=null;return;
  }
  const keep=rowsShown.find(l=>l.code===selected);
  const initial=(fromSearch?keep:null)||rowsShown.find(l=>l.free===0)||rowsShown.find(l=>previewInfo(l))||rowsShown.find(l=>l.free!=null)||rowsShown[0];
  setStage(initial);
  const blocks=new Map();
  for(const l of rowsShown){const k=l.s+'-'+l.b;if(!blocks.has(k))blocks.set(k,[]);blocks.get(k).push(l)}
  list.innerHTML=[...blocks.values()].map((items,i)=>{
   const l=items[0],group=groups[l.s],name=group.mods[l.b].name;
   const summary=active===-1?'<small>'+roomText(group.name)+'</small>':'';
   return `<details${(raw||i===0||items.some(l=>l.code===selected))?' open':''}><summary><span>${summary}${roomText(name)}</span><b>${items.length}</b>${icon('plus')}</summary>
   ${items.map(l=>`<button class="lessonRow" data-lesson="${l.code}" aria-pressed="${l.code===selected}"><span class="lessonNumber">${padRoom(l.j+1)}</span><span>${roomText(l.t)}${l.free!=null?'<small>Gratis</small>':previewInfo(l)?'<small>Fragmento</small>':''}</span><span class="lessonTime">${l.d?roomTime(l.d):''}${l.free!=null||previewInfo(l)?icon('play'):l.doc?icon('book'):lock}</span></button>`).join('')}</details>`;
  }).join('');
  list.scrollTop=0;
 }
 const clearAll=()=>{active=-1;search.value='';sync()};
 tabs.onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;active=+b.dataset.cat;search.value='';sync()};
 search.oninput=()=>{if(search.value)active=-1;sync(true)};
 erase.onclick=()=>{clearAll();search.focus({preventScroll:true})};
 reset.onclick=clearAll;
 list.onclick=e=>{
  if(e.target.closest('[data-showall]'))return clearAll();
  const b=e.target.closest('[data-lesson]');if(!b)return;
  const l=rows[+b.dataset.lesson];if(l.code!==selected)setStage(l);
  if(mobile())jump(panel);
 };
 window.acExplorar=()=>{clearAll();jump(section,true)};
 root.querySelectorAll('[data-term]').forEach(b=>b.onclick=()=>{active=-1;search.value=b.textContent;sync();jump(section,true)});
 $('[data-full]').onclick=()=>{stopFilm();if(window.openClassroom)window.openClassroom();else window.acMuestra()};
 document.addEventListener('click',e=>{if(e.target!==host)stopFilm()},true);
 function navigate(id){
   if(location.hash==='#'+id)document.getElementById(id).scrollIntoView();
   else location.hash=id;
 }
 window.acMuestra=()=>navigate('seleccion');
 window.acInscribir=()=>navigate('comprar');
 document.querySelectorAll('a[href="#temario"]').forEach(b=>b.addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
   e.preventDefault();
   if(location.hash!=='#temario')history.pushState(null,'','#temario');
   window.acExplorar();
 }));
 root.querySelectorAll('[data-maker]').forEach(b=>b.onclick=()=>{active=-1;search.value=b.dataset.maker;sync();jump(mobile()?$('.roomTools'):section,true)});
 sync();
}

setupClassroom();
})();

(() => {
'use strict';
const model=document.getElementById('acModel');
const dialog=document.getElementById('acTurn');
const viewer=document.getElementById('acViewer');
const points=[
 ['Intercambiador y serpentín','¿Cómo pasa el calor al agua?','En la clase de componentes verás el recorrido del agua por el serpentín y cómo se transfiere el calor.'],
 ['Quemadores','¿En qué momento aparece la llama?','Sigue la secuencia de encendido en la animación. Luego podrás reconocer en qué etapa se interrumpe cuando un calefón falla.'],
 ['Perillas','¿Por qué cambia la temperatura?','Identifica qué regula cada mando y cómo se relaciona el caudal de agua con la temperatura de salida.']
];
let release;
model.querySelectorAll('[data-point]').forEach((button,i)=>{
 button.onclick=()=>window.show(...points[i],i===1?'Ver el encendido · 33 s':'Ver las partes del calefón gratis',()=>i===1?window.film(2):window.detail(3));
});
function enlarge(){
 viewer.innerHTML='<button type="button" data-cover aria-pressed="false">Ver con tapa</button><canvas tabindex="0" aria-label="Modelo de calefón. Arrastra o usa las flechas para girar."></canvas><div class="acTurns"><button type="button" data-turn="-30" aria-label="Girar a la izquierda">↶</button><button type="button" data-turn="detail">Acercar al cuerpo de agua y gas</button><button type="button" data-turn="30" aria-label="Girar a la derecha">↷</button></div><p data-explain></p>';
 dialog.showModal();
 try{
   const canvas=viewer.querySelector('canvas');
   release=mountHeater(canvas,viewer,false,model.classList.contains('covered'));
   canvas.focus({preventScroll:true});
 }catch{dialog.close();window.film(2)}
}
dialog.addEventListener('close',()=>{release?.();release=null;viewer.onclick=null;viewer.replaceChildren()});
document.getElementById('acMagnify').onclick=document.getElementById('acRotate').onclick=enlarge;
document.getElementById('acSequence').onclick=()=>{dialog.close();window.film(2)};
try{
 mountHeater(document.getElementById('acHeater'),model,true);
}catch{
 model.innerHTML='<button type="button"><img class="acFallback" src="assets/logica-poster.jpg" alt="Interior del calefón">Ver el encendido · 33 s</button>';
 model.querySelector('button').onclick=()=>window.film(2);
}
function mountHeater(out,controller,hero=false,covered=false){
let W = 800, H = 800;
const glc = document.createElement('canvas'); glc.width = W; glc.height = H;
out.width = W; out.height = H;
const ctx = out.getContext('2d');
let gl; try{gl = glc.getContext('webgl', { antialias: true, preserveDrawingBuffer: true, alpha: true, premultipliedAlpha: true });
}catch{gl=null}
// ---------- matemática ----------
const V = (x, y, z) => [x, y, z];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = a => Math.hypot(a[0], a[1], a[2]), norm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const lerp = (a, b, t) => a + (b - a) * t;
function mat4mul(a, b) { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; }
function persp(fov, asp, n, f) { const t = 1 / Math.tan(fov / 2); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); }
function lookAt(e, c, u) { const z = norm(sub(e, c)), x = norm(cross(u, z)), y = cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); }
const I4 = () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
// ---------- shader ----------
const VS = `attribute vec3 aP; attribute vec3 aN; uniform mat4 uVP; varying vec3 vN; varying vec3 vW;
void main(){ vW=aP; vN=aN; gl_Position=uVP*vec4(aP,1.0); }`;
const FS = `precision mediump float; varying vec3 vN; varying vec3 vW; uniform vec3 uC; uniform float uA; uniform vec3 uEye; uniform float uSpec; uniform float uMet;
void main(){ vec3 n=normalize(vN); vec3 V=normalize(uEye-vW); if(dot(n,V)<0.0) n=-n;
 vec3 L1=normalize(vec3(0.35,0.9,0.6)), L2=normalize(vec3(-0.8,0.2,0.5)), L3=normalize(vec3(0.6,-0.3,-0.7));
 float d=max(dot(n,L1),0.0)*0.62+max(dot(n,L2),0.0)*0.25+max(dot(n,L3),0.0)*0.15+0.34;
 float sp=pow(max(dot(n,normalize(L1+V)),0.0),36.0)*uSpec+pow(max(dot(n,normalize(L2+V)),0.0),24.0)*uSpec*0.5;
 float fr=pow(1.0-max(dot(n,V),0.0),2.5);
 vec3 env=mix(vec3(0.55,0.55,0.58),vec3(1.0),0.5+0.5*reflect(-V,n).y);
 vec3 c=uC*d*(1.0-uMet*0.35)+uC*env*uMet*0.45+mix(vec3(1.0),uC,uMet*0.6)*sp+fr*0.18*env;
 gl_FragColor=vec4(c*uA,uA); }`;
function sh(t, s) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; }
const loc = {}; if(gl)try{ const prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('Shader'); ['aP', 'aN'].forEach(k => loc[k] = gl.getAttribLocation(prog, k)); ['uVP', 'uC', 'uA', 'uEye', 'uSpec', 'uMet'].forEach(k => loc[k] = gl.getUniformLocation(prog, k));
gl.enable(gl.DEPTH_TEST);}catch{gl=null}
if(!gl){W=H=512;out.width=W;out.height=H}

// ---------- constructores ----------
function G() { return { p: [], n: [] }; }
function tri(g, a, b, c, na, nb, nc) { g.p.push(...a, ...b, ...c); g.n.push(...na, ...(nb || na), ...(nc || na)); }
function quad(g, a, b, c, d, n) { tri(g, a, b, c, n); tri(g, a, c, d, n); }
function basis(d) { const a = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; const u = norm(cross(d, a)); return [u, cross(d, u)]; }
// sólido de revolución: perfil [[r, h], ...] a lo largo del eje d desde c
function lathe(g, c, d, prof, seg = 32, rot = 0) {
  if(!gl)seg=Math.min(seg,16); d = norm(d); const [u, v] = basis(d);
  const ring = (r, h, a) => add(add(c, mul(d, h)), add(mul(u, r * Math.cos(a)), mul(v, r * Math.sin(a))));
  for (let i = 0; i < prof.length - 1; i++) { const [r0, h0] = prof[i], [r1, h1] = prof[i + 1]; const dr = r1 - r0, dh = h1 - h0;
    for (let j = 0; j < seg; j++) { const a0 = j / seg * 6.2832 + rot, a1 = (j + 1) / seg * 6.2832 + rot;
      const rad = a => add(mul(u, Math.cos(a)), mul(v, Math.sin(a)));
      const nn = a => norm(add(mul(rad(a), dh), mul(d, -dr)));
      const flat = seg <= 8; const nA = flat ? nn((a0 + a1) / 2) : nn(a0), nB = flat ? nA : nn(a1);
      tri(g, ring(r0, h0, a0), ring(r1, h1, a0), ring(r1, h1, a1), nA, nA, nB); tri(g, ring(r0, h0, a0), ring(r1, h1, a1), ring(r0, h0, a1), nA, nB, nB); } }
}
const cylP = (r, L, caps = true) => caps ? [[0, 0], [r, 0], [r, L], [0, L]] : [[r, 0], [r, L]];
function cyl(g, a, b, r, seg = 24, caps = true) { lathe(g, a, sub(b, a), cylP(r, len(sub(b, a)), caps), seg); }
function hexN(g, a, b, r) { lathe(g, a, sub(b, a), cylP(r, len(sub(b, a))), 6, Math.PI / 6); }
function thread(g, a, b, r, pitch = 0.016) { const L = len(sub(b, a)); const pr = [[0, 0]]; for (let h = 0; h <= L + 1e-6; h += pitch) { pr.push([r * 0.9, h]); if (h + pitch / 2 < L) pr.push([r, h + pitch / 2]); } pr.push([r * 0.9, L], [0, L]); lathe(g, a, sub(b, a), pr, 28); }
function box(g, c, sz) { const [x, y, z] = c, [w, h, d] = sz.map(v => v / 2); const P = (i, j, k) => [x + i * w, y + j * h, z + k * d];
  quad(g, P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1), [0, 0, 1]); quad(g, P(1, -1, -1), P(-1, -1, -1), P(-1, 1, -1), P(1, 1, -1), [0, 0, -1]);
  quad(g, P(1, -1, 1), P(1, -1, -1), P(1, 1, -1), P(1, 1, 1), [1, 0, 0]); quad(g, P(-1, -1, -1), P(-1, -1, 1), P(-1, 1, 1), P(-1, 1, -1), [-1, 0, 0]);
  quad(g, P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), P(-1, 1, -1), [0, 1, 0]); quad(g, P(-1, -1, -1), P(1, -1, -1), P(1, -1, 1), P(-1, -1, 1), [0, -1, 0]); }
function sphere(g, c, r, seg = 12) { const pr = []; for (let i = 0; i <= seg; i++) { const a = -Math.PI / 2 + i / seg * Math.PI; pr.push([r * Math.cos(a), r * Math.sin(a)]); } lathe(g, c, [0, 1, 0], pr, seg * 2); }
// placa plana con contorno convexo (en plano definido por ejes u,v) y espesor a lo largo de n
function plate(g, c, u, v, n, poly, th) { const P = ([a, b], s) => add(add(c, add(mul(u, a), mul(v, b))), mul(n, s)); const m = poly.length;
  for (let i = 1; i < m - 1; i++) { tri(g, P(poly[0], th / 2), P(poly[i], th / 2), P(poly[i + 1], th / 2), n); tri(g, P(poly[0], -th / 2), P(poly[i + 1], -th / 2), P(poly[i], -th / 2), mul(n, -1)); }
  for (let i = 0; i < m; i++) { const a = poly[i], b = poly[(i + 1) % m]; const e = [b[0] - a[0], b[1] - a[1]]; const nn = norm(add(mul(u, e[1]), mul(v, -e[0]))); quad(g, P(a, -th / 2), P(b, -th / 2), P(b, th / 2), P(a, th / 2), nn); } }
function roundRect(w, h, r, k = 6) { const pts = []; [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 1], [-w / 2 + r, -h / 2 + r, 2], [w / 2 - r, -h / 2 + r, 3]].forEach(([cx, cy, q]) => { for (let i = 0; i <= k; i++) { const a = (q + i / k) * Math.PI / 2; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } }); return pts; }
function lobes(R, rc, n = 3, rot = 0, k = 10) { const pts = []; for (let j = 0; j < n; j++) { const a = rot + j / n * 6.2832; for (let i = 0; i <= k; i++) { const b = a - Math.PI / n + i / k * 2 * Math.PI / n; pts.push([R * Math.cos(a) + rc * Math.cos(b), R * Math.sin(a) + rc * Math.sin(b)]); } } return pts; }
// tubo estriado (ranuras longitudinales)
function fluted(g, a, b, r, nf = 22, depth = 0.12) { const d = norm(sub(b, a)), L = len(sub(b, a)); const [u, v] = basis(d); const N = nf * 4;
  const R = j => r * (1 - depth * (Math.floor(j / 2) % 2)); const P = (j, h) => { const t = j / N * 6.2832; return add(add(a, mul(d, h)), add(mul(u, R(j) * Math.cos(t)), mul(v, R(j) * Math.sin(t)))); };
  for (let j = 0; j < N; j++) { const t = (j + 0.5) / N * 6.2832; let nn = add(mul(u, Math.cos(t)), mul(v, Math.sin(t))); if (Math.floor(j / 2) % 2 !== Math.floor((j + 1) / 2) % 2) { const t2 = (j + 1) / N * 6.2832; nn = norm(add(mul(u, -Math.sin(t2)), mul(v, Math.cos(t2)))); if (Math.floor(j / 2) % 2 === 0) nn = mul(nn, -1); }
    quad(g, P(j, 0), P(j, L), P(j + 1, L), P(j + 1, 0), mul(nn, -1)); } }
// tubo por curva bezier (cables)
function bez(p0, p1, p2, p3, n = 18) { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, s = 1 - t; o.push(add(add(mul(p0, s * s * s), mul(p1, 3 * s * s * t)), add(mul(p2, 3 * s * t * t), mul(p3, t * t * t)))); } return o; }
function wire(g, pts, r = 0.011) { for (let i = 0; i < pts.length - 1; i++) { cyl(g, pts[i], pts[i + 1], r, 8, false); if (i) sphere(g, pts[i], r, 4); } }
function screwHead(g, c, d, r = 0.022, slot = 'cross') { lathe(g, c, d, [[0, 0], [r, 0], [r, 0.006], [r * 0.85, 0.012], [r * 0.5, 0.015], [0, 0.016]], 16); }
let MOUNT = true; const RX = q => [q[0], -q[2], q[1]];
function upload(g) { if (MOUNT) for (let i = 0; i < g.p.length; i += 3) { const a = RX([g.p[i], g.p[i + 1], g.p[i + 2]]), b = RX([g.n[i], g.n[i + 1], g.n[i + 2]]); g.p[i] = a[0]; g.p[i + 1] = a[1]; g.p[i + 2] = a[2]; g.n[i] = b[0]; g.n[i + 1] = b[1]; g.n[i + 2] = b[2]; } const n = g.p.length / 3, data = new Float32Array(n * 6); for (let i = 0; i < n; i++) { data.set(g.p.slice(i * 3, i * 3 + 3), i * 6); data.set(g.n.slice(i * 3, i * 3 + 3), i * 6 + 3); } if(!gl)return {data,n}; const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return { b, n }; }
const hex = h => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
const meshes = [], transp = [];
function part(build, color, o = {}) { const g = G(); build(g); const m = Object.assign({ buf: upload(g), c: hex(color), a: 1, spec: 0.5, met: 0.6 }, o); (m.a < 1 ? transp : meshes).push(m); return m; }

let LABEL = null, TG = V(0.55, 2.3, 0.5), RAD = 16;
// ---------- materiales ----------
const BRASS = 0xD6A63A, BRASS_D = 0xB8862A, ZINC_Y = 0xC9B24C, ALU = 0xB9BDC3, ALU_D = 0x9DA2A9, STEEL = 0xC8CCD2, BLACK = 0x1A1A1A, CHROME = 0xDCDFE4;
const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1];

// ================= MODELO v2 (cuerpo 10Y160, medidas reales: 1 = 100 mm) =================
// x: lado gas (0) -> lado agua (1.05) · y: arriba (0 = patas, 1.6 = punta varillas) · z: hacia el frente
const GX = 0, WX = 1.05, TY = 0.67;   // varilla gas, varilla agua, altura del tubo de unión
const BR = { spec: 0.7, met: 0.75 }, AL = { spec: 0.35, met: 0.35 }, ZN = { spec: 0.85, met: 0.75 };
// ---------- LADO GAS (aluminio fundido) ----------
part(g => {
  box(g, V(0.0, 0.235, 0), [0.28, 0.39, 0.24]);                    // bloque bajo la varilla (sin el costado que sobraba)
  lathe(g, V(GX, 0.42, 0), Y, [[0, 0], [0.13, 0], [0.12, 0.05], [0.11, 0.08], [0.11, 0.47], [0.13, 0.48], [0, 0.48]], 28); // columna bajo la varilla
  lathe(g, V(0.05, TY, 0), X, [[0, 0], [0.11, 0], [0.11, 0.15], [0, 0.15]], 28);   // salida hacia la unión
  box(g, V(0.04, 0.52, 0), [0.14, 0.2, 0.2]);                       // nervio entre columna y salida
  lathe(g, V(0, 0.17, 0.12), Z, [[0, 0], [0.085, 0], [0.085, 0.42], [0, 0.42]], 24);  // columna de aluminio de la entrada (une la tuerca con el cuerpo)
  box(g, V(0, 0.23, 0.34), [0.12, 0.1, 0.3]);                                    // nervio donde se apoya la electroválvula
  lathe(g, V(-0.02, 0.13, -0.12), [0, 0, -1], [[0, 0], [0.11, 0], [0.11, 0.07], [0, 0.07]], 24); // boca trasera
  plate(g, V(0.2, 0.015, -0.05), X, Z, Y, roundRect(0.26, 0.16, 0.05), 0.03);     // pata en L derecha
  box(g, V(0.1, 0.07, -0.05), [0.06, 0.1, 0.16]);
}, ALU, AL);
part(g => { for (const [x, z] of [[0.27, -0.05]]) cyl(g, V(x, 0.0, z), V(x, 0.032, z), 0.025, 14); }, 0x444444, { spec: 0, met: 0 });
part(g => { hexN(g, V(0, 0.17, 0.54), V(0, 0.17, 0.63), 0.11); thread(g, V(0, 0.17, 0.63), V(0, 0.17, 0.8), 0.1025, 0.016); }, ALU_D, { spec: 0.5, met: 0.5 });
part(g => lathe(g, V(0, 0.17, 0.74), Z, [[0.112, 0], [0.112, 0.08], [0.08, 0.095], [0, 0.095]], 32), 0xDDE6EE, { a: 0.5, spec: 0.9, met: 0 });
part(g => cyl(g, V(-0.02, 0.13, -0.19), V(-0.02, 0.13, -0.195), 0.08, 28), 0x2a2a2a, { spec: 0.2, met: 0 });
// ---------- ELECTROVÁLVULA: de lado, pegada a la columna de aluminio entre la tuerca y el cuerpo (bobina horizontal, mirando al frente) ----------
const EX = 0, EZ = 0.35;
LABEL = { lc: V(EX, 0.665, EZ - 0.01), a: V(EX - 0.16, 0.665, EZ - 0.13), b: V(EX + 0.16, 0.665, EZ - 0.13), c: V(EX - 0.16, 0.665, EZ + 0.11) };
part(g => {
  box(g, V(EX, 0.29, EZ), [0.5, 0.02, 0.44]);                                          // placa trasera con orejas (atornillada a la columna)
  box(g, V(EX, 0.65, EZ), [0.42, 0.02, 0.4]);                                          // placa del frente (etiqueta)
  box(g, V(EX - 0.2, 0.47, EZ), [0.02, 0.38, 0.4]); box(g, V(EX + 0.2, 0.47, EZ), [0.02, 0.38, 0.4]); // marco en U (costados)
}, ZINC_Y, ZN);
part(g => box(g, V(EX, 0.47, EZ), [0.38, 0.34, 0.38]), 0x1d1e21, { spec: 0.5, met: 0.1 });   // bobina
part(g => { box(g, V(EX, 0.47, EZ - 0.192), [0.3, 0.28, 0.008]); box(g, V(EX, 0.47, EZ + 0.192), [0.3, 0.28, 0.008]); }, 0x0e0e10, { spec: 0.2, met: 0 });
part(g => box(g, V(EX, 0.662, EZ - 0.01), [0.32, 0.004, 0.24]), 0xF4F1E6, { spec: 0.15, met: 0 }); // etiqueta al frente
part(g => { for (const [x, z] of [[-0.23, -0.19], [0.23, -0.19], [-0.23, 0.19], [0.23, 0.19]]) screwHead(g, V(EX + x, 0.3, EZ + z), Y, 0.02); }, STEEL, { spec: 0.9, met: 0.8 });
// cables bobina (amarillo, verde, rojo) al conector blanco
[[0xE8C21C, -0.02], [0x1FA34A, 0], [0xD63030, 0.02]].forEach(([c, d]) => part(g => wire(g, bez(V(EX + 0.14 + d, 0.66, EZ - 0.16), V(EX + 0.14 + d, 0.78, EZ - 0.3), V(-0.3, 0.78, 0.0), V(-0.42, 0.56 + d, 0.3))), c, { spec: 0.4, met: 0 }));
part(g => box(g, V(-0.42, 0.56, 0.34), [0.07, 0.12, 0.1]), 0xF5F5F5, { spec: 0.3, met: 0 });
// ---------- UNIÓN GAS / AGUA ----------
part(g => { plate(g, V(0.22, TY, 0), Z, Y, X, [[-0.2, -0.07], [-0.13, -0.11], [0.13, -0.11], [0.2, -0.07], [0.2, 0.07], [0.13, 0.11], [-0.13, 0.11], [-0.2, 0.07]], 0.04); }, CHROME, { spec: 0.9, met: 0.8 });
part(g => { for (const z of [-0.155, 0.155]) { hexN(g, V(0.24, TY, z), V(0.27, TY, z), 0.026); screwHead(g, V(0.27, TY, z), X, 0.022); } }, BRASS_D, { spec: 0.8, met: 0.7 });
part(g => {
  lathe(g, V(0.24, TY, 0), X, [[0, 0], [0.1, 0], [0.1, 0.03], [0.085, 0.04], [0.085, 0.25], [0.1, 0.27], [0.1, 0.29], [0, 0.29]], 32); // tubo de latón
  lathe(g, V(0.37, TY, -0.07), [0, 0, -1], [[0, 0], [0.08, 0], [0.08, 0.06], [0, 0.06]], 24);   // asiento trasero
  plate(g, V(0.37, TY - 0.06, -0.115), X, Y, Z, lobes(0.075, 0.04, 2, 1.5708), 0.03);           // oreja trasera
  plate(g, V(0.37, TY + 0.02, 0.08), X, Y, Z, roundRect(0.24, 0.13, 0.04), 0.03);               // tetón delantero (soporte switch)
}, BRASS, BR);
part(g => lathe(g, V(0.37, TY, -0.13), [0, 0, -1], [[0.045, 0], [0.065, 0], [0.065, 0.015], [0.045, 0.015]], 24), 0x111111, { spec: 0.6, met: 0 }); // o-ring
part(g => cyl(g, V(0.37, TY - 0.13, -0.11), V(0.37, TY - 0.13, -0.135), 0.02, 12), 0x3a2c08, { spec: 0, met: 0 });
// micro switch vertical bajo el tubo de unión, en soporte plateado
part(g => { box(g, V(0.358, TY + 0.03, 0.2), [0.012, 0.13, 0.22]); }, CHROME, { spec: 1.0, met: 0.9 });
part(g => { for (const z of [0.15, 0.25]) screwHead(g, V(0.352, TY + 0.03, z), [-1, 0, 0], 0.016); }, STEEL, { spec: 0.9 });
part(g => box(g, V(0.4, TY + 0.03, 0.2), [0.07, 0.11, 0.2]), 0x141414, { spec: 0.45, met: 0 });
part(g => { box(g, V(0.438, TY + 0.03, 0.17), [0.006, 0.03, 0.16]); cyl(g, V(0.438, TY + 0.015, 0.1), V(0.438, TY + 0.045, 0.1), 0.014, 10); }, STEEL, { spec: 1.0, met: 0.9 });
part(g => { for (const z of [0.15, 0.25]) screwHead(g, V(0.4, TY + 0.085, z), Y, 0.014); }, 0xC9A64A, { spec: 0.9 });
part(g => { for (const x of [0.385, 0.415]) cyl(g, V(x, TY + 0.03, 0.3), V(x, TY + 0.03, 0.35), 0.014, 10); }, 0x2b6fd6, { spec: 0.4, met: 0 });
[[0xD63030, 0.385], [0x2b5fd6, 0.415]].forEach(([c, x], i) => part(g => wire(g, bez(V(x, TY + 0.03, 0.35), V(x, TY + 0.05, 0.55), V(0.1, 0.75, 0.7), V(-0.3, 0.72 + i * 0.02, 0.62))), c, { spec: 0.4, met: 0 }));
part(g => box(g, V(-0.34, 0.73, 0.62), [0.1, 0.07, 0.06]), 0xF5F5F5, { spec: 0.3, met: 0 });
// ---------- CÁMARA DE LA MEMBRANA (2 tapas cuadradas-ovaladas con ceja) ----------
const MY = 0.6, MS = roundRect(0.5, 0.52, 0.13, 8);
part(g => {
  plate(g, V(0.585, MY, 0), Z, Y, X, MS.map(([a, b]) => [a * 0.92, b * 0.92]), 0.08);   // tapa gas
  plate(g, V(0.64, MY, 0), Z, Y, X, MS, 0.03);                                          // ceja
  plate(g, V(0.69, MY, 0), Z, Y, X, MS.map(([a, b]) => [a * 0.92, b * 0.92]), 0.07);   // tapa agua
  lathe(g, V(0.52, MY, 0), X, [[0, 0], [0.12, 0], [0.18, 0.025], [0, 0.025]], 32);
}, BRASS, BR);
const MSC = [[0.2, 0.2], [-0.2, 0.2], [0.2, -0.2], [-0.2, -0.2], [0.24, 0], [-0.24, 0]];
part(g => { MSC.forEach(([z, y]) => { cyl(g, V(0.535, MY + y, z), V(0.745, MY + y, z), 0.013, 10); screwHead(g, V(0.545, MY + y, z), [-1, 0, 0], 0.024); }); }, 0xC4703A, { spec: 0.8, met: 0.7 });
part(g => { MSC.forEach(([z, y]) => cyl(g, V(0.53, MY + y, z), V(0.545, MY + y, z), 0.03, 16)); }, STEEL, { spec: 0.8, met: 0.8 });
// ---------- LADO AGUA (latón fundido "M5") ----------
part(g => {
  box(g, V(0.84, 0.66, 0), [0.2, 0.3, 0.22]);                                           // caja de unión
  lathe(g, V(WX, 0.3, 0), Y, [[0, 0], [0.09, 0], [0.09, 0.3], [0.12, 0.36], [0.12, 0.6], [0.13, 0.61], [0, 0.61]], 28); // columna
  lathe(g, V(WX, 0.77, 0), X, [[0, 0], [0.1, 0], [0.1, 0.12], [0, 0.12]], 24);          // salida
  lathe(g, V(0.8, 0.52, 0.0), Z, [[0, 0], [0.075, 0], [0.075, 0.14], [0.065, 0.16], [0, 0.16]], 24); // buje del eje estriado
}, BRASS, BR);
part(g => thread(g, V(WX + 0.12, 0.77, 0), V(WX + 0.29, 0.77, 0), 0.1025, 0.016), BRASS, { spec: 0.85, met: 0.8 });
part(g => cyl(g, V(WX + 0.291, 0.77, 0), V(WX + 0.292, 0.77, 0), 0.08, 24), 0x4a3608, { spec: 0, met: 0 });
part(g => { fluted(g, V(0.8, 0.52, 0.16), V(0.8, 0.52, 0.52), 0.052, 26, 0.12); cyl(g, V(0.8, 0.52, 0.519), V(0.8, 0.52, 0.52), 0.046, 20); }, BRASS, { spec: 0.85, met: 0.75 });
part(g => cyl(g, V(0.8, 0.52, 0.521), V(0.8, 0.52, 0.522), 0.03, 16), 0x4a3608, { spec: 0, met: 0 });
// tuerca de unión + codo de entrada hacia el frente
part(g => { hexN(g, V(WX, 0.22, 0), V(WX, 0.32, 0), 0.115); }, BRASS_D, { spec: 0.85, met: 0.8 });
part(g => {
  lathe(g, V(WX, 0.0, 0), Y, [[0, 0], [0.085, 0], [0.085, 0.24], [0, 0.24]], 24);
  cyl(g, V(WX, 0.08, 0), V(WX, 0.08, 0.55), 0.075, 24, false); sphere(g, V(WX, 0.08, 0), 0.075, 10);
  plate(g, V(WX, 0.015, 0.02), X, Z, Y, [[-0.22, -0.06], [0.08, -0.08], [0.12, 0], [0.08, 0.08], [-0.22, 0.06], [-0.26, 0]], 0.03); // pata con 2 agujeros
}, BRASS, BR);
part(g => { thread(g, V(WX, 0.08, 0.55), V(WX, 0.08, 0.71), 0.1025, 0.016); }, BRASS, { spec: 0.85, met: 0.8 });
part(g => { for (const x of [WX - 0.2, WX + 0.08]) cyl(g, V(x, 0.0, 0.02), V(x, 0.032, 0.02), 0.025, 14); cyl(g, V(WX, 0.08, 0.711), V(WX, 0.08, 0.712), 0.08, 24); }, 0x4a3608, { spec: 0, met: 0 });
// ---------- VARILLAS con bridas de 3 orejas ----------
[GX, WX].forEach(x => {
  part(g => plate(g, V(x, 0.905, 0), X, Z, Y, lobes(0.1, 0.055, 3, 0.4), 0.014), ZINC_Y, ZN);
  part(g => { box(g, V(x - 0.05, 0.913, -0.02), [0.022, 0.004, 0.03]); box(g, V(x + 0.05, 0.913, -0.02), [0.022, 0.004, 0.03]); }, 0x2a2410, { spec: 0, met: 0 });
  part(g => { for (const a of [0.4 + 2.094, 0.4 + 4.188]) screwHead(g, V(x + 0.1 * Math.cos(a), 0.913, 0.1 * Math.sin(a)), Y, 0.022); }, STEEL, { spec: 0.9, met: 0.8 });
  part(g => lathe(g, V(x, 0.91, 0), Y, [[0, 0], [0.042, 0], [0.042, 0.03], [0.034, 0.04], [0.036, 0.04], [0.036, 0.68], [0.03, 0.69], [0, 0.69]], 24), 0xD8C46A, { spec: 1.0, met: 0.85 });
});
// ================= CALEFÓN COMPLETO (coordenadas ya montadas: x derecha, y arriba, z frente; 1 = 100 mm) =================
MOUNT = false;
const CX = 0.55, XL = -1.25, XR = 2.35, ZB = -0.42, ZF = 1.45, YB = -0.6, YT = 5.4;
const pipe = (g, pts, r) => { for (let i = 0; i < pts.length - 1; i++) { cyl(g, pts[i], pts[i + 1], r, 14, false); if (i) sphere(g, pts[i], r, 6); } };
const COP = 0xC8743F, COP_D = 0x9A5226, GALV = 0xBCC7CF;
// carcasa: placa trasera, marco y tapa (la tapa se puede quitar)
let ZONE = 'Carcasa y tapa';
part(g => box(g, V(CX, (YB + YT) / 2, ZB), [XR - XL, YT - YB, 0.03]), 0x2b3240, { spec: 0.1, met: 0.1 });
part(g => { for (const [x, z] of [[XL, ZB], [XR, ZB], [XL, ZF], [XR, ZF]]) box(g, V(x, (YB + YT) / 2, z), [0.03, YT - YB, 0.03]); for (const y of [YB, YT]) for (const z of [ZB, ZF]) box(g, V(CX, y, z), [XR - XL, 0.03, 0.03]); for (const y of [YB, YT]) for (const x of [XL, XR]) box(g, V(x, y, (ZB + ZF) / 2), [0.03, 0.03, ZF - ZB]); }, 0x8f96a3, { spec: 0.3, met: 0.3 });
part(g => { box(g, V(CX, YB, (ZB + ZF) / 2), [XR - XL, 0.03, ZF - ZB]); }, 0xd9dde3, { spec: 0.2, met: 0.2, a: 1, cover: true });
part(g => box(g, V(CX, (YB + YT) / 2, ZF), [XR - XL, YT - YB, 0.03]), 0xEEF5FF, { a: 1, spec: 0.3, met: 0, cover: true });
part(g => { box(g, V(CX, 2.0, ZF + 0.02), [1.3, 0.75, 0.02]); for (let k = 0; k < 10; k++) box(g, V(CX - 1.1 + k * 0.245, 4.9, ZF + 0.02), [0.1, 0.45, 0.02]); }, 0x10141d, { a: 1, spec: 0.5, met: 0, cover: true });
// perillas en la punta de las varillas (fuera de la tapa)
ZONE = 'Perillas';
part(g => { for (const x of [GX, WX]) { lathe(g, V(x, 0, ZF + 0.02), Z, [[0, 0], [0.21, 0], [0.23, 0.03], [0.23, 0.13], [0.2, 0.17], [0, 0.17]], 40); box(g, V(x, 0, ZF + 0.2), [0.06, 0.32, 0.06]); } }, 0xDDE2E8, { spec: 0.6, met: 0.3 });
// colector de gas + inyectores (al frente de los quemadores)
ZONE = 'Colector e inyectores';
const BN = 14, BX0 = -1.0, BW = 3.1 / BN, MZ = 1.12, MYc = 1.0;
part(g => { box(g, V(CX, MYc, MZ), [3.0, 0.17, 0.17]); hexN(g, V(CX, MYc - 0.085, MZ), V(CX, MYc - 0.17, MZ), 0.1); }, GALV, { spec: 0.75, met: 0.6 });
part(g => { for (let k = 0; k < BN; k++) { const x = BX0 + BW * (k + 0.5); hexN(g, V(x, MYc, MZ - 0.085), V(x, MYc, MZ - 0.12), 0.04); cyl(g, V(x, MYc, MZ - 0.12), V(x, MYc, MZ - 0.17), 0.025, 12); } }, BRASS, { spec: 0.9, met: 0.8 });
// quemadores (flautas): una por inyector, de adelante hacia atrás
ZONE = 'Quemadores (flautas)';
part(g => { for (let k = 0; k < BN; k++) { const x = BX0 + BW * (k + 0.5); box(g, V(x, 1.3, 0.3), [BW * 0.62, 0.62, 1.15]); lathe(g, V(x, MYc, 0.87), Z, [[0.03, 0], [0.075, 0], [0.075, 0.12], [0.06, 0.15], [0.03, 0.15]], 16); box(g, V(x, MYc + 0.04, 0.8), [BW * 0.45, 0.12, 0.16]); } }, 0x9E9B95, { spec: 0.7, met: 0.6 });
part(g => { for (let k = 0; k < BN; k++) { const x = BX0 + BW * (k + 0.5); box(g, V(x, 1.615, 0.3), [BW * 0.3, 0.012, 1.05]); } }, 0x2a2f38, { spec: 0, met: 0 });
part(g => { for (const x of [BX0 - 0.03, BX0 + 3.13]) box(g, V(x, 1.3, 0.3), [0.025, 0.7, 1.2]); }, GALV, { spec: 0.8, met: 0.6 });
// barra de electrodos: 2 bujías de chispa + 1 sensor de llama (ionización)
ZONE = 'Electrodos (chispa y sensor de llama)';
const ELX = [0.05, 0.4, 1.35];
part(g => box(g, V(0.7, 1.45, 0.98), [1.55, 0.05, 0.03]), GALV, { spec: 0.8, met: 0.6 });
part(g => { for (const x of ELX) { cyl(g, V(x, 1.38, 0.95), V(x, 1.72, 0.95), 0.04, 14); cyl(g, V(x, 1.48, 0.95), V(x, 1.56, 0.95), 0.055, 14); } }, 0xF2F3F5, { spec: 0.6, met: 0 });
part(g => { for (const x of ELX) pipe(g, [V(x, 1.72, 0.95), V(x, 1.8, 0.95), V(x, 1.8, 0.72)], 0.011); }, 0x9aa2b1, { spec: 0.7, met: 0.6 });
// cámara de combustión
ZONE = 'Cámara de combustión';
part(g => { box(g, V(CX, 2.45, -0.34), [3.3, 1.6, 0.04]); for (const x of [-1.07, 2.17]) box(g, V(x, 2.45, 0.3), [0.04, 1.6, 1.28]); }, 0x161a22, { spec: 0.1, met: 0.2 });
// intercambiador de calor con aletas + serpentín de cobre
ZONE = 'Intercambiador y serpentín';
part(g => box(g, V(CX, 3.75, 0.3), [3.24, 1.0, 1.22]), COP_D, { spec: 0.4, met: 0.6 });
part(g => { for (let i = 0; i < 54; i++) box(g, V(-1.03 + i * 0.06, 3.75, 0.3), [0.016, 1.04, 1.28]); }, 0xE39A62, { spec: 0.5, met: 0.6 });
// agua: salida del cuerpo -> sube por la derecha -> envuelve la cámara -> pasa por las aletas -> baja por la izquierda como agua caliente
ZONE = 'Cañería de agua (fría y caliente)';
const WO = V(WX + 0.29, 0, 0.77), RX2 = 2.24, LX2 = -1.14, FZ = 1.0, BZ = -0.4;
const coil = [WO, V(RX2, 0, 0.77), V(RX2, 1.85, 0.77), V(RX2, 1.9, FZ)];
for (let k = 0; k < 3; k++) { const y = 1.95 + k * 0.42; coil.push(V(LX2, y, FZ), V(LX2, y + 0.1, BZ), V(RX2, y + 0.2, BZ), V(RX2, y + 0.38, FZ)); }
coil.push(V(RX2, 3.45, 0.3), V(LX2, 3.45, 0.3), V(LX2, 3.75, 0.3), V(RX2, 3.75, 0.3), V(RX2, 4.05, 0.3), V(LX2 - 0.06, 4.05, 0.3));
part(g => pipe(g, coil, 0.058), COP, { spec: 0.7, met: 0.7 });
const HOT = [V(LX2 - 0.06, 4.05, 0.3), V(LX2 - 0.06, 0.2, 0.3), V(-0.8, 0.2, 0.3), V(-0.8, YB - 0.15, 0.3)];
part(g => pipe(g, HOT, 0.058), COP, { spec: 0.7, met: 0.7 });
part(g => { hexN(g, V(-0.8, YB + 0.02, 0.3), V(-0.8, YB - 0.08, 0.3), 0.11); thread(g, V(-0.8, YB - 0.08, 0.3), V(-0.8, YB - 0.24, 0.3), 0.1025, 0.016); }, BRASS, { spec: 0.85, met: 0.8 });
// gas: salida de arriba del cuerpo -> sube y va al colector por debajo
ZONE = 'Cañería de gas al colector';
part(g => pipe(g, [V(-0.02, 0.19, 0.13), V(-0.02, 0.72, 0.13), V(-0.02, 0.72, MZ), V(CX, 0.72, MZ), V(CX, MYc - 0.17, MZ)], 0.06), 0xB7BEC7, { spec: 0.7, met: 0.6 });
// corta-tiro y collar de salida de gases (Ø110)
ZONE = 'Corta-tiro y collar';
part(g => { box(g, V(CX, 4.72, 0.3), [3.4, 0.62, 1.5]); }, 0xB9C0CA, { spec: 0.6, met: 0.5 });
part(g => { cyl(g, V(CX, 5.03, 0.3), V(CX, 5.75, 0.3), 0.55, 40); cyl(g, V(CX, 5.4, 0.3), V(CX, 5.45, 0.3), 0.565, 40); }, 0xC9CFD8, { spec: 0.8, met: 0.7 });
// sensores: sobretemperatura en la salida de agua caliente y sensor de gases (humos) en el corta-tiro
ZONE = 'Sensores (sobretemperatura y gases)';
part(g => { box(g, V(LX2 - 0.06, 3.55, 0.42), [0.17, 0.13, 0.12]); cyl(g, V(-0.6, 4.6, 1.05), V(-0.6, 4.6, 1.12), 0.09, 20); }, 0xE6E6E6, { spec: 0.4, met: 0.2 });
part(g => { cyl(g, V(-0.6, 4.6, 1.12), V(-0.6, 4.6, 1.13), 0.06, 16); }, 0x9a3b2c, { spec: 0.2, met: 0 });
// módulo de control y caja de pilas
ZONE = 'Módulo de control';
part(g => box(g, V(-0.85, 0.3, 1.05), [0.45, 0.55, 0.28]), 0x1b1f29, { spec: 0.3, met: 0.1 });
part(g => sphere(g, V(-0.75, 0.15, 1.2), 0.03, 8), 0x22C55E, { spec: 0.9, met: 0 });
ZONE = 'Caja de pilas';
part(g => box(g, V(1.75, 0.6, 1.1), [0.62, 0.42, 0.42]), 0x10131a, { spec: 0.2, met: 0.1 });
part(g => { for (const y of [0.5, 0.7]) cyl(g, V(1.5, y, 1.32), V(2.0, y, 1.32), 0.08, 18); }, 0xD23A3A, { spec: 0.6, met: 0.1 });
// cables: módulo -> electrodos, electroválvula, micro switch, sensores, pilas
ZONE = 'Cables';
ELX.forEach((x, i) => part(g => wire(g, bez(V(x, 1.38, 0.95), V(x, 1.2, 1.25), V(-0.6, 0.9, 1.25), V(-0.9 + i * 0.05, 0.57, 1.05)), 0.013), 0x151515, { spec: 0.3, met: 0 }));
part(g => { wire(g, bez(V(-0.7, 0.1, 1.05), V(-0.6, 0.0, 1.0), V(-0.45, -0.1, 0.7), V(-0.42, -0.34, 0.56)), 0.013); wire(g, bez(V(-0.8, 0.03, 1.05), V(-0.75, -0.2, 1.0), V(-0.4, -0.4, 0.85), V(-0.34, -0.62, 0.73)), 0.013); }, 0xF2F2F2, { spec: 0.3, met: 0 });
part(g => { wire(g, bez(V(-1.0, 0.57, 1.0), V(-1.05, 2.5, 1.0), V(-1.1, 3.4, 0.6), V(LX2 - 0.06, 3.55, 0.48)), 0.012); wire(g, bez(V(-0.95, 0.57, 1.0), V(-0.9, 3.0, 1.25), V(-0.7, 4.4, 1.2), V(-0.6, 4.6, 1.13)), 0.012); }, 0xE8C21C, { spec: 0.3, met: 0 });
part(g => { wire(g, bez(V(-0.63, 0.35, 1.05), V(0.3, 0.45, 1.32), V(1.2, 0.65, 1.3), V(1.44, 0.6, 1.1)), 0.013); }, 0xD63030, { spec: 0.3, met: 0 });
// conexiones de abajo con anillo de color: caliente (rojo), gas (amarillo), fría (azul)
ZONE = 'Conexiones de abajo';
part(g => cyl(g, V(-0.8, YB - 0.1, 0.3), V(-0.8, YB - 0.14, 0.3), 0.12, 20), 0xFF4D3D, { spec: 0.4, met: 0 });
part(g => cyl(g, V(GX, -0.6, 0.17), V(GX, -0.64, 0.17), 0.12, 20), 0xFFD21F, { spec: 0.4, met: 0 });
part(g => cyl(g, V(WX, -0.52, 0.08), V(WX, -0.56, 0.08), 0.12, 20), 0x3B9CFF, { spec: 0.4, met: 0 });
// sombra suave (bajo la pieza montada)
MOUNT = false;
for (const [k, al] of [[1.0, 0.035], [0.8, 0.04], [0.6, 0.05], [0.4, 0.06]]) part(g => { const y = -0.95, cx = 0.55, cz = 0.5; for (let i = 0; i < 48; i++) { const a0 = i / 48 * 6.283, a1 = (i + 1) / 48 * 6.283; tri(g, V(cx, y, cz), V(cx + 2.6 * k * Math.cos(a1), y, cz + 1.4 * k * Math.sin(a1)), V(cx + 2.6 * k * Math.cos(a0), y, cz + 1.4 * k * Math.sin(a0)), [0, 1, 0]); } }, 0x000000, { a: al, spec: 0, met: 0, sh: true });
// ---------- dibujo ----------
let VP, EYE;
function draw(m) { gl.bindBuffer(gl.ARRAY_BUFFER, m.buf.b); gl.vertexAttribPointer(loc.aP, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(loc.aP); gl.vertexAttribPointer(loc.aN, 3, gl.FLOAT, false, 24, 12); gl.enableVertexAttribArray(loc.aN);
  gl.uniform3fv(loc.uC, m.c); gl.uniform1f(loc.uA, m.a); gl.uniform1f(loc.uSpec, m.spec); gl.uniform1f(loc.uMet, m.met); gl.drawArrays(gl.TRIANGLES, 0, m.buf.n); }
function project(p) { const x = VP[0] * p[0] + VP[4] * p[1] + VP[8] * p[2] + VP[12], y = VP[1] * p[0] + VP[5] * p[1] + VP[9] * p[2] + VP[13], w = VP[3] * p[0] + VP[7] * p[1] + VP[11] * p[2] + VP[15]; return [(x / w + 1) / 2 * W, (1 - y / w) / 2 * H, w]; }
// Rasterización por software del mismo modelo para visores sin WebGL.
const surface=gl?null:ctx.createImageData(W,H), depth=gl?null:new Float32Array(W*H);
function paintMeshCPU(){
 const pixels=surface.data,M=VP;pixels.fill(0);depth.fill(-Infinity);
 for(const mesh of meshes){
  if(mesh.cover&&!covered)continue;
  const d=mesh.buf.data,col=mesh.c;
  for(let i=0;i<d.length;i+=18){
   const x=d[i],y=d[i+1],z=d[i+2],X=d[i+6],Y=d[i+7],Z=d[i+8],a=d[i+12],b=d[i+13],c=d[i+14];
   const z0=M[3]*x+M[7]*y+M[11]*z+M[15],z1=M[3]*X+M[7]*Y+M[11]*Z+M[15],z2=M[3]*a+M[7]*b+M[11]*c+M[15];
   if(Math.min(z0,z1,z2)<.15)continue;
   const ax=(1+(M[0]*x+M[4]*y+M[8]*z+M[12])/z0)*W*.5,ay=(1-(M[1]*x+M[5]*y+M[9]*z+M[13])/z0)*H*.5;
   const bx=(1+(M[0]*X+M[4]*Y+M[8]*Z+M[12])/z1)*W*.5,by=(1-(M[1]*X+M[5]*Y+M[9]*Z+M[13])/z1)*H*.5;
   const cx=(1+(M[0]*a+M[4]*b+M[8]*c+M[12])/z2)*W*.5,cy=(1-(M[1]*a+M[5]*b+M[9]*c+M[13])/z2)*H*.5;
   const l=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),r=Math.min(W-1,Math.floor(Math.max(ax,bx,cx))),t=Math.max(0,Math.ceil(Math.min(ay,by,cy))),f=Math.min(H-1,Math.floor(Math.max(ay,by,cy)));
   if(l>r||t>f)continue;
   const det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(det)<.001)continue;
   const hx=(by-cy)/det,hy=(cx-bx)/det,kx=(cy-ay)/det,ky=(ax-cx)/det;
   let nx=d[i+3]+d[i+9]+d[i+15],ny=d[i+4]+d[i+10]+d[i+16],nz=d[i+5]+d[i+11]+d[i+17];
   const vx=EYE[0]-x,vy=EYE[1]-y,vz=EYE[2]-z;
   const scale=(vx*nx+vy*ny+vz*nz<0?-1:1)/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);
   nx*=scale;ny*=scale;nz*=scale;
   const lambert=.38+.65*Math.max(0,.3*nx+.79*ny+.53*nz)+.32*Math.max(0,-.83*nx+.2*ny+.51*nz)+.23*Math.max(0,.68*nx-.28*ny-.67*nz);
   const shine=Math.pow(Math.max(0,nx*.21+ny*.45+nz*.868),21)*mesh.spec*175;
   const red=col[0]*lambert*255+shine,green=col[1]*lambert*255+shine,blue=col[2]*lambert*255+shine;
   for(let py=t;py<=f;py++){
    let u=hx*(l-cx)+hy*(py-cy),v=kx*(l-cx)+ky*(py-cy),j=py*W+l;
    for(let px=l;px<=r;px++,j++,u+=hx,v+=kx){
     if(u<-.00001||v<-.00001||u+v>1.00001)continue;
     const dep=u/z0+v/z1+(1-u-v)/z2;if(dep<=depth[j])continue;
     depth[j]=dep;const q=j*4;pixels[q]=red;pixels[q+1]=green;pixels[q+2]=blue;pixels[q+3]=255;
    }
   }
  }
 }
 ctx.putImageData(surface,0,0);
}
let AZ = 30, EL = 14;
function drawFrame(az, el) {
  const tg = TG, r = RAD, A = az * Math.PI / 180, E = el * Math.PI / 180;
  EYE = [tg[0] + r * Math.cos(E) * Math.sin(A), tg[1] + r * Math.sin(E), tg[2] + r * Math.cos(E) * Math.cos(A)];
  VP = mat4mul(persp(30 * Math.PI / 180, W / H, 0.05, 80), lookAt(EYE, tg, [0, 1, 0]));
  if(!gl){paintMeshCPU()}else{
  gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.uniformMatrix4fv(loc.uVP, false, VP); gl.uniform3fv(loc.uEye, EYE);
  gl.disable(gl.BLEND); gl.depthMask(true); meshes.forEach(m=>{if(!m.cover||covered)draw(m)});
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); transp.forEach(m => { if(m.cover)return; if (!(m.sh && EYE[1] < -0.95)) draw(m); }); gl.depthMask(true); gl.disable(gl.BLEND);
  ctx.clearRect(0, 0, W, H); ctx.drawImage(glc, 0, 0);}
  // texto de la etiqueta (solo si mira hacia la cámara)
  const lc = LABEL ? LABEL.lc : V(0, -9, 0);
  if (!covered && LABEL && EYE[2] - RX(lc)[2] > 0.25) {
    const p0 = project(RX(LABEL.a)), p1 = project(RX(LABEL.b)), p3 = project(RX(LABEL.c));
    ctx.save(); ctx.setTransform((p1[0] - p0[0]) / 360, (p1[1] - p0[1]) / 360, (p3[0] - p0[0]) / 260, (p3[1] - p0[1]) / 260, p0[0], p0[1]);
    ctx.fillStyle = '#1b1b1b'; ctx.font = '600 56px "Times New Roman", serif'; ctx.fillText('10Y160 21#', 30, 100); ctx.fillStyle = '#555'; ctx.font = '400 38px "Times New Roman", serif'; ctx.fillText('2024. 12. 18. 2', 50, 180); ctx.restore();
  }
}

const coverSwitch=controller.querySelector('[data-cover]');
const anchors=[V(-.07,3.78,.94),V(1.768,1.36,.875),V(0,0,1.68)];
function markParts(){
 const guides=controller.querySelector('.partGuides');
 guides.replaceChildren();
 controller.querySelectorAll('[data-point]').forEach((btn,i)=>{
  const [x,y]=project(anchors[i]);
  const ax=100*x/W,ay=100*y/H,ex=i===1?84:15;
  btn.style.left=ex+'%';btn.style.top=ay+'%';
  if(!covered){
   const guide=document.createElementNS('http://www.w3.org/2000/svg','g');
   guide.innerHTML=`<path d="M ${ex} ${ay} L ${ax} ${ay}"/><circle cx="${ax}" cy="${ay}" r=".9"/>`;
   guides.appendChild(guide);
  }
  btn.hidden=covered;
 });
}
let drag=null,raf=0,stopped=false,zoom=false;
const clamp=v=>Math.min(80,Math.max(-80,v));
const redraw=()=>{if(!raf&&!stopped)raf=requestAnimationFrame(()=>{raf=0;if(out.isConnected&&!stopped)drawFrame(AZ,EL)})};
function view(){
 TG=zoom?V(.52,.10,.25):V(.55,2.35,.50);
 RAD=zoom?5.7:15.1; EL=zoom?13:8; AZ=zoom?-20:22;
 if(coverSwitch){
  coverSwitch.textContent=covered?'Ver interior':'Ver con tapa';
  coverSwitch.setAttribute('aria-pressed',String(covered));
 }
 if(hero){
   controller.classList.toggle('covered',covered);
   controller.querySelector('[data-guide]').textContent=covered?'Toca «Ver interior» para explorar las piezas':'Toca los puntos para explorar el equipo';
   drawFrame(AZ,EL); markParts(); return;
 }
 controller.querySelector('[data-turn="detail"]').textContent=zoom?'Equipo completo':'Acercar al cuerpo de agua y gas';
 controller.querySelector('[data-explain]').textContent=covered?'Gira el calefón o toca «Ver interior» para ver sus piezas.':zoom?'Fíjate en la posición de los cuerpos de agua y gas. Gira el modelo para ver cómo están unidos.':'Arrastra el equipo o usa las flechas para girarlo.';
 drawFrame(AZ,EL);
}
if(coverSwitch)coverSwitch.onclick=()=>{covered=!covered;zoom=false;view()};
if(hero){
 view();
 return ()=>{stopped=true;gl?.getExtension('WEBGL_lose_context')?.loseContext()};
}
out.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;drag=[e.clientX,e.clientY,AZ,EL];out.setPointerCapture(e.pointerId)});
out.addEventListener('pointermove',e=>{if(!drag||!e.isPrimary)return;AZ=drag[2]-(e.clientX-drag[0])*.68;EL=clamp(drag[3]+(e.clientY-drag[1])*.45);redraw()});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])out.addEventListener(ev,()=>drag=null);
out.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();AZ+=e.key==='ArrowLeft'?-20:e.key==='ArrowRight'?20:0;EL=clamp(EL+(e.key==='ArrowUp'?10:e.key==='ArrowDown'?-10:0));redraw()});
controller.onclick=e=>{const turn=e.target.closest('[data-turn]')?.dataset.turn;if(!turn)return;if(turn==='detail'){covered=false;zoom=!zoom;view()}else{AZ+=Number(turn);redraw()}};
view();
return ()=>{stopped=true;cancelAnimationFrame(raf);gl?.getExtension('WEBGL_lose_context')?.loseContext()};
}

})();
