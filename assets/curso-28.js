const clases=[["Bienvenida al curso","1LlPN7p4O2yi_NnXa3ssbsN7lqI2F8aw3",34],["Qué vas a aprender","1ccvS2ed514Tw8xFmPMP2qnVtSbTqu48B",37],["Cómo aprovechar el curso","1ReQgiQxgnNR2YUmxXTJO_5s8JdQc4gQj",45],["Las partes del calefón","1giynzBWnaTj34qonohcgvDUDE6Dz_zRu",43],["El circuito del agua","1YT6k-sfCPLwJUFwIyrBqVggghJxE4Wev",44],["Cómo usar el tester para reparar un calefón","1-oAX4OgcCYDRWyT2H3wtqx3UZSIHW_6X",405],["Reparación de calefón en terreno","1NGmn6zOjBOHfIYRjsBRbj1K_5h34wGjR",385],["Fallo térmico y sonda de ionización","1k9Qe0fySJdkypb-RgjirqRz0iLHSNeHP",445],["Junkers HydroPower no enciende","1qc1ANo3en2xk8xHlSAm5_iV-EQbHZR-V",638],["Función del presostato","1fprr6hTtC6nyH5uhgCCBZ7u0eFvfnCyq",null],["Bosch 6 L tiro forzado · Parte 1","1yp3Il4oXP3D5txLr8gOSlFY0vN8NxtL_",480],["Haceb automodulante · Capacitación 1","1Xx4KWCcwrOOR-pPcshxq0fo95BcBuzxR",372]];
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
 <a class="link studentLogin" href="aula/">Ya soy alumno · Ingresar</a></div>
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
.label{font:750 .81rem/1.45 Manrope,Arial;color:var(--a);text-transform:uppercase;letter-spacing:.09em;gap:12px}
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
.modelsFrame{display:block;position:relative;background:white;overflow:hidden;border-radius:14px;box-shadow:0 20px 50px -24px #1e354b40,0 0 0 1px #101e3010}
.modelsFrame img{display:block;width:100%;height:auto}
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

:host{--a:#ff843d;--rgb:255,132,61;--muted:#bcc6d1;--ease:cubic-bezier(.22,.8,.24,1);background:#f6f7fa}
.wrap{width:min(89.8%,1400px)}
.brandStrip{background:linear-gradient(#fff,#f6f7fa 85%);color:#080e17}
.brandWrap{padding-block:clamp(50px,6vw,104px)}
.brandShelf{row-gap:10px}
.brandShelf button{background:#fff;border-color:#e1e6ed;box-shadow:0 2px 4px #203c5f04}
.modelsCaption span{color:#913e10}
.classSection{position:relative;background:radial-gradient(ellipse 66% 46% at 8% 0%,#22355290,transparent),radial-gradient(ellipse 40% 27% at 85% 0%,#ff843d14,transparent),#080e17;padding-block:clamp(52px,6vw,105px);border-radius:clamp(24px,4vw,76px) clamp(24px,4vw,76px) 0 0}
.classSection:before{content:'';position:absolute;inset:0 15% auto;height:1px;background:linear-gradient(90deg,transparent,#ff843d,#ffca91,#ff843d,transparent);opacity:.9}
.roomBox{position:relative;isolation:isolate;background:#0b121e;border-color:#344256;box-shadow:0 32px 74px -25px #0009}
.roomLibrary,.roomTools,.quickSearch{background:#101925}
.roomTools,.quickSearch,.roomLibrary,.roomStatus,.roomList details,.roomStage{border-color:#ffffff19}
.roomTools{background:linear-gradient(115deg,#182331,#101925);border-bottom:0}
.quickSearch{background:linear-gradient(115deg,#16212f,#101925)}
.roomList summary{background:#151f2d}
.roomList details[open] summary{background:#1b293b}
.roomList summary:hover,.lessonRow:hover{background:#1f3045}
.roomFind{background:#080e17;border-color:#344256}
.roomFind:focus-within{border-color:var(--a);box-shadow:0 0 0 3px #ff843d1a}
.roomTabs button{position:relative}
.roomTabs button:after{content:'';position:absolute;inset:auto 20% 0;height:2px;border-radius:2px;background:var(--a);transform:scaleX(0)}
.roomTabs button[aria-pressed=true]:after{transform:scaleX(1)}
.roomTabs button[aria-pressed=true],.lessonRow[aria-pressed=true]{background:linear-gradient(104deg,#ff843d26,#ff843d0c)}
.lessonRow[aria-pressed=true] .lessonNumber,.roomLine b,.lessonRow small,.roomStatus button{color:#ffa66f}
.roomFilm{box-shadow:0 0 0 1px #ffffff10,0 17px 30px -16px #0009}
.welcome span{background:#ff843d;box-shadow:0 0 0 7px #ff843d26,0 7px 26px #060e1a85}
.primary{background:linear-gradient(116deg,#ff995b,#ff843d 75%)}
h2{font-size:clamp(2rem,4.1vw,4.2rem);letter-spacing:-.06em}
.modelsText h2{font-size:clamp(2rem,3.8vw,3.9rem);max-width:14ch}
.modelsText p,.brandPrompt strong,.roomBelow p,.roomStage p{font-size:1rem}
.brandPrompt span,.roomStatus strong,.modelsCaption{font-size:.94rem}
.roomFind input{font-size:1rem}
.photoSlices{display:none}
@media all{
 .photoSlices{display:block;position:absolute;inset:0;pointer-events:none;overflow:hidden;background:white;animation:removeSlices 1.08s linear forwards}
 .photoSlices img{position:absolute;inset:0;height:100%;clip-path:inset(0 var(--right) 0 var(--left));animation:assemble .66s var(--ease) var(--lag) both}
 .modelsText.arrived h2,.classHeader.arrived h2{animation:headline .72s var(--ease)}
 .modelsText.arrived p,.classHeader.arrived .label{animation:rise .58s var(--ease)}
 .brandShelf.arrived button{animation:rise .56s var(--ease) var(--lag) backwards}
 .brandShelf button,.modelsFrame,.btn,.welcome span,.modelsCaption svg{transition:transform .35s var(--ease),box-shadow .35s,border-color .22s,background-color .22s}
 .roomTabs button,.lessonRow,.roomFind,.roomList summary{transition:color .2s,background-color .23s,border-color .25s,box-shadow .23s}
 .roomTabs button:after,.roomList summary svg,.roomTabs button span{transition:transform .32s var(--ease)}
 .roomTabs button span{display:inline-block}
 .roomTabs button[aria-pressed=true] span{transform:translateY(-1px)}
 .roomStage h3,.roomStage p,.roomLine{animation:lessonText .37s var(--ease)}
 .roomFilm>.welcome,.roomFilm>.roomCard{animation:poster .34s var(--ease)}
 dialog[open]{animation:rise .29s var(--ease)}
 @supports (mask-composite:exclude) or (-webkit-mask-composite:xor){
  .roomBox.arrived:after{content:'';position:absolute;inset:0;z-index:1;border-radius:inherit;pointer-events:none;padding:2px;
   background:linear-gradient(111deg,transparent 33%,#ff843d7a 43%,#ff843d 48%,#ffefda 50%,#ff843d 52%,transparent 67%) 100% 0/320% 100%;
   -webkit-mask:linear-gradient(black 0 0) content-box,linear-gradient(black 0 0);-webkit-mask-composite:xor;
   mask:linear-gradient(black 0 0) content-box,linear-gradient(black 0 0);mask-composite:exclude;opacity:0;
   animation:roomEdge 1.52s cubic-bezier(.28,.6,.33,.95)}
 }
 @media(hover:hover) and (pointer:fine){
  .brandShelf button:hover{transform:translateY(-3px);box-shadow:0 9px 22px -9px #89421836}
  .modelsPhoto:hover .modelsFrame{transform:translateY(-4px);box-shadow:0 25px 62px -21px #18355052}
  .modelsPhoto:hover .modelsCaption svg{transform:scale(1.12)}
  .welcome:hover span{transform:scale(1.07);box-shadow:0 0 0 12px #ffffff1a,0 7px 26px #060e1a85}
  .primary:hover{transform:translateY(-2px);box-shadow:0 10px 28px -7px #ff843d55}
 }
}
@keyframes assemble{from{opacity:.06;transform:translateY(12%);clip-path:inset(0 var(--right) 80% var(--left))}}
@keyframes removeSlices{0%,93%{opacity:1}100%{opacity:0}}
@keyframes headline{from{opacity:.3;transform:translateY(14px);clip-path:inset(-6% 0 62%)}to{opacity:1;transform:none;clip-path:inset(-6% 0 -6%)}}
@keyframes rise{from{opacity:.25;transform:translateY(12px)}}
@keyframes lessonText{from{opacity:.65;transform:translateY(5px)}}
@keyframes poster{from{opacity:.68;transform:scale(1.014)}}
@keyframes roomEdge{0%{opacity:0;background-position:100% 0}15%,68%{opacity:1}100%{opacity:0;background-position:0 0}}
:host(.stillRoom) *,:host(.stillRoom) *::before,:host(.stillRoom) *::after{animation:none!important;transition:none!important}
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
   window.scrollTo({top:y,behavior:document.documentElement.classList.contains('quiet')?'instant':'smooth'});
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
  if(initial.code!==selected)setStage(initial);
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

// The photo stays in layout. Briefly draw seven exact crops over it, then discard them.
function assemblePhoto(frame){
 const photo=frame.querySelector('img');
 function reveal(){
  if(!photo.naturalWidth||document.documentElement.classList.contains('quiet'))return;
  const bounds=frame.getBoundingClientRect();
  if(bounds.bottom<=0||bounds.top>=innerHeight)return;
  const overlay=document.createElement('span');
  overlay.className='photoSlices';
  overlay.setAttribute('aria-hidden','true');
  for(let column=0;column<7;column++){
   const tile=photo.cloneNode(false);
   tile.alt='';
   tile.loading='eager';
   tile.style.setProperty('--left',100*column/7+'%');
   tile.style.setProperty('--right',100*(6-column)/7+'%');
   tile.style.setProperty('--lag',column*55+'ms');
   overlay.append(tile);
  }
  frame.append(overlay);
  setTimeout(()=>overlay.remove(),1150);
 }
 if(photo.complete)reveal();
 else photo.addEventListener('load',reveal,{once:true});
}
if('IntersectionObserver' in window){
 root.querySelectorAll('.brandShelf button').forEach((btn,i)=>btn.style.setProperty('--lag',i*59+'ms'));
 const enter=new IntersectionObserver(entries=>{
  for(const {isIntersecting,target} of entries){
   if(!isIntersecting)continue;
   enter.unobserve(target);
   if(target.matches('.modelsFrame'))assemblePhoto(target);
   else target.classList.add('arrived');
  }
 },{rootMargin:'0px 0px -4% 0px',threshold:0.045});
 root.querySelectorAll('.modelsText,.modelsFrame,.brandShelf,.classHeader,.roomBox').forEach(el=>enter.observe(el));
}
})();
