// ——— LO ÚNICO QUE HAY QUE LLENAR ———
const ENLACES={instagram:'https://instagram.com/noe_club',subtitulos:'',curso:'',uno:''}; // pon aquí el enlace de cobro y el botón cambia solo

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const R=[ // icono, número, nombre, frase, qué trae, palabra
 ['zona','01','Zona segura','Para que Instagram no se coma tu texto.',['Plantilla PNG de 1080×1920','La regla lista para pegarle a Claude','PDF de una hoja'],'ZONA'],
 ['reglas','02','5 reglas para tu Claude','Las aprendí repitiendo videos.',['Las 5 reglas en un bloque para copiar','El porqué de cada una','PDF'],'REGLAS'],
 ['revisa','03','Antes de entregar','La revisión que paso a cada video.',['Un texto que pegas antes de mandar','Claude revisa en vez de decirte «quedó bien»','PDF'],'REVISA'],
 ['nota','04','Corrige una sola vez','La plantilla para dar notas.',['Plantilla de corrección','Para que no vuelva a pasar en el siguiente video','PDF'],'NOTA'],
 ['luz','05','Luz de película','4 transiciones para CapCut o Premiere.',['4 videos de luz en vertical','Cómo ponerlos, paso a paso','Puedes usarlos con tus clientes'],'LUZ'],
 ['sonido','06','6 sonidos','Efectos para tus videos, sin créditos.',['Tap, clic, ding, golpe, subida y aire','Cuándo usar cada uno','Puedes usarlos con tus clientes'],'SONIDO'],
 ['errores','07','8 errores que se repiten','La lista que paso antes de mandar.',['Los 8 errores','Cómo comprobar cada uno','PDF para imprimir'],'ERRORES'],
 ['frases','08','20 frases para Claude','Cópialas tal cual.',['Para cortar, color, texto y sonido','Sin saber programar','PDF'],'FRASES'],
 ['ficha','09','La ficha de tu cliente','Para no preguntar dos veces.',['Ficha para llenar','Sirve con cualquier programa','PDF'],'FICHA'],
 ['cliente','10','Que te den buenas notas','Menos vueltas, menos enojos.',['Un mensaje listo para tu cliente','Cómo pedir cambios con segundo exacto','PDF'],'CLIENTE']];

$('#indice').innerHTML=R.map(([k,n,t,f],i)=>`<button class="fol" data-i="${i}" style="--n:${i%5};--g:${(i%2?1.6:-1.6)}deg">
<span class="cuerpo"><span class="atras"></span><img class="asoma" style="--k:0" src="assets/portadas/${n}.jpg" alt="" loading="lazy"><img class="asoma" style="--k:1" src="assets/portadas/${n}.jpg" alt="" loading="lazy">
<span class="frente"><canvas data-icono="${k}" width="300" height="300"></canvas></span></span>
<span class="pie"><b>${t}</b><i>${n}</i></span></button>`).join('');

const ver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('ver')}),{threshold:.12});$$('.fol,.sube-ver').forEach(x=>ver.observe(x));
requestAnimationFrame(()=>setTimeout(()=>document.body.classList.add('ya'),120));

// ficha de cada regalo
const visor=$('#visor'),sonidos=['tap','clic','ding','golpe','subida','aire'];let ahora=0,antesFoco;
function vista([k,n]){
 if(k==='luz')return `<div class="luces">${[1,2,3,4].map(i=>`<video src="assets/luz/${i}.mp4" autoplay muted loop playsinline></video>`).join('')}</div>`;
 if(k==='sonido')return `<div class="pads">${sonidos.map(s=>`<button data-son="${s}"><b>▶</b>${s}</button>`).join('')}</div>`;
 return `<img src="assets/portadas/${n}.jpg" alt="">`}
function abrir(i){ahora=(i+R.length)%R.length;const r=R[ahora],[k,n,t,f,trae,p]=r;
 $('#v-vista').innerHTML=vista(r);$('#v-num').textContent='Gratis '+n;$('#v-titulo').textContent=t;$('#v-frase').textContent=f;
 $('#v-trae').innerHTML=trae.map(x=>`<li>${x}</li>`).join('');const d=$('#v-bajar');d.href=`assets/regalos/${n}.zip`;d.download=`Noe Club ${n}.zip`;
 if(!visor.open){antesFoco=document.activeElement;visor.showModal();document.body.classList.add('cerrado')}}
$$('.fol').forEach(b=>b.onclick=()=>abrir(+b.dataset.i));
visor.addEventListener('close',()=>{document.body.classList.remove('cerrado');$('#v-vista').innerHTML='';antesFoco&&antesFoco.focus()});
visor.addEventListener('click',e=>{if(e.target===visor)visor.close();const s=e.target.closest('[data-son]');if(s){new Audio(`assets/sonidos/${s.dataset.son}.wav`).play()}});
$('#cerrar').onclick=()=>visor.close();$('#antes').onclick=()=>abrir(ahora-1);$('#sigue').onclick=()=>abrir(ahora+1);
addEventListener('keydown',e=>{if(!visor.open)return;if(e.key==='ArrowRight')abrir(ahora+1);if(e.key==='ArrowLeft')abrir(ahora-1)});

// probador de subtítulos
const E=[['degradado-pro-rosa','Degradado rosa'],['degradado-pro-azul','Degradado azul'],['degradado-pro-dorado','Degradado dorado'],['amarillo-neon','Amarillo neón'],['naranja-brillo','Naranja brillo'],['cian-impacto','Cian impacto'],['cian-cursiva','Cian cursiva'],['azul-condensado','Azul condensado'],['blanco-cursiva','Blanco cursiva'],['rosa-cursiva','Rosa cursiva'],['dorado-elegante','Dorado elegante'],['durazno-redondo','Durazno redondo'],['gris-gigante','Gris gigante'],['limpio-poppins','Limpio'],['basico','Básico']];
const muestra=$('#muestra'),chips=$('#chips');let est=0,solo=true;
chips.innerHTML=E.map((e,i)=>`<button data-e="${i}">${e[1]}</button>`).join('');
function poner(i){est=(i+E.length)%E.length;muestra.classList.remove('pop');void muestra.offsetWidth;muestra.src=`assets/muestras/${E[est][0]}.jpg`;muestra.alt='Estilo '+E[est][1];muestra.classList.add('pop');$$('#chips button').forEach((b,j)=>b.setAttribute('aria-pressed',j===est))}
chips.onclick=e=>{const b=e.target.closest('button');if(b){solo=false;poner(+b.dataset.e)}};poner(0);E.forEach(e=>new Image().src=`assets/muestras/${e[0]}.jpg`);
let visto=false;new IntersectionObserver(es=>visto=es[0].isIntersecting).observe($('.probador'));
setInterval(()=>{if(solo&&visto)poner(est+1)},1600);

// videos: solo corren cuando se ven
const corre=new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()}),{threshold:.4});$$('.tira video').forEach(v=>corre.observe(v));

// tarjetas 3D que siguen al puntero
if(matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches)$$('.d3').forEach(c=>{c.onpointermove=e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.transform=`perspective(900px) rotateX(${-y*9}deg) rotateY(${x*11}deg)`};c.onpointerleave=()=>c.style.transform=''});

// botones de compra
$$('[data-compra]').forEach(a=>{const u=ENLACES[a.dataset.compra];a.href=u||ENLACES.instagram;if(u)a.textContent=a.dataset.listo});
$$('[data-ig]').forEach(a=>a.href=ENLACES.instagram);
