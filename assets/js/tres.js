import * as T from 'three';
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),tr=(p,a,b)=>{const x=lim((p-a)/(b-a));return x*x*(3-2*x)},mez=(a,b,k)=>a+(b-a)*k;
const logo=await fetch('assets/js/logo.json').then(r=>r.json());

function motor(canvas,w,h){const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true});r.setPixelRatio(1);r.setSize(w,h,false);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;return r}
// estudio: cuarto claro con paneles negros, para que el metal tenga contraste
function estudio(r){const s=new T.Scene(),p=(w,h,x,y,z,c)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c,c,c),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 s.add(new T.Mesh(new T.SphereGeometry(30,32,16),new T.MeshBasicMaterial({color:new T.Color(.62,.61,.6),side:T.BackSide})));
 for(let i=0;i<7;i++)p(1.1+i%3*.7,26,-9+i*3.1,(i%2)*2,13-Math.abs(i-3)*.9,[.02,2.4,.05,.9,.015,2,.04][i]);p(9,14,-12,2,4,.015);p(5,16,11,0,7,.02);p(16,4,0,-11,4,.03);p(14,7,2,12,3,4.2);p(4,12,-6,3,11,2.6);p(3,10,6,2,-12,3);
 const g=new T.PMREMGenerator(r),t=g.fromScene(s,.025).texture;g.dispose();return t}
const cromo=new T.MeshStandardMaterial({color:0xf1f1f1,metalness:1,roughness:.13});
const negro=new T.MeshPhysicalMaterial({color:0x111111,metalness:.25,roughness:.34,clearcoat:1,clearcoatRoughness:.16});
const mate=new T.MeshStandardMaterial({color:0x1a1a1a,metalness:.1,roughness:.62});
const M=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);return o};
const saca=(s,d,b=.05,seg=5)=>{const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:seg,curveSegments:28});g.translate(0,0,-d/2);return g};
function redondo(w,h,r){const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
function hacerLogo(m1=cromo,m2=cromo){const g=new T.Group(),v=o=>o.p.map(q=>new T.Vector2(q[0],q[1])),ext=logo.filter(o=>!o.hueco).sort((a,b)=>Math.max(...b.p.map(q=>q[1]))-Math.max(...a.p.map(q=>q[1])));
 const aro=new T.Shape(v(ext[0]));aro.holes.push(new T.Path(v(logo.find(o=>o.hueco))));g.add(M(saca(aro,.16,.022,4),m1),M(saca(new T.Shape(v(ext[1])),.13,.014,3),m2));return g}
function estrella(n=.17){const s=new T.Shape();s.moveTo(0,1);[[1,0],[0,-1],[-1,0],[0,1]].forEach(([x,y],i)=>{const a=(45-90*i)*Math.PI/180;s.quadraticCurveTo(Math.cos(a)*n,Math.sin(a)*n,x,y)});return saca(s,.05,.075,7)}

// ---------- iconos de Noé Club ----------
const caja=(w,h,r,d,m,x=0,y=0,z=0)=>M(saca(redondo(w,h,r),d,.04),m,x,y,z);
const I={
 zona(){const g=new T.Group(),s=redondo(1.1,1.86,.2);s.holes.push(new T.Path(redondo(.9,1.66,.12).getPoints(24)));g.add(M(saca(s,.16,.04),cromo),caja(.9,1.66,.12,.04,negro,0,0,-.04));const m=new T.Group();[[0,.48,.6,.05],[0,-.48,.6,.05],[-.3,0,.05,1],[.3,0,.05,1]].forEach(([x,y,w,h])=>m.add(caja(w,h,.02,.04,cromo,x,y,.1)));g.add(m);g.userData.a=t=>m.scale.setScalar(1+.06*Math.sin(t*2));return g},
 reglas(){const g=new T.Group(),f=[.55,0,-.55].map((y,i)=>{const o=new T.Group();o.add(caja(1.3,.3,.14,.2,i===1?negro:cromo,.18,0,0),M(new T.SphereGeometry(.15,32,24),i===1?cromo:negro,-.78,0,0));o.position.y=y;g.add(o);return o});g.userData.a=t=>f.forEach((o,i)=>o.position.x=.08*Math.sin(t*1.7+i*1.3));return g},
 revisa(){const g=new T.Group(),b=new T.Group();b.add(M(new T.TorusGeometry(.6,.12,24,72),cromo),M(new T.CircleGeometry(.52,48),new T.MeshStandardMaterial({color:0xffffff,metalness:.2,roughness:.05,transparent:true,opacity:.35,side:2})));const mg=M(new T.CapsuleGeometry(.13,.62,10,24),negro,.7,-.7,0);mg.rotation.z=Math.PI/4;b.add(mg);b.position.set(-.18,.18,0);g.add(b);g.userData.a=t=>b.position.set(-.18+.1*Math.cos(t*1.4),.18+.1*Math.sin(t*1.4),0);return g},
 nota(){const g=new T.Group(),p=new T.Group();p.add(M(new T.CylinderGeometry(.22,.22,1.3,6),cromo,0,.1,0),M(new T.ConeGeometry(.22,.4,6),negro,0,-.75,0),M(new T.CylinderGeometry(.23,.23,.14,32),negro,0,.8,0),M(new T.SphereGeometry(.22,32,16,0,Math.PI*2,0,Math.PI/2),cromo,0,.87,0));p.rotation.z=-.7;g.add(p);g.userData.a=t=>{p.position.x=.08*Math.sin(t*3);p.rotation.y=t};return g},
 luz(){const g=new T.Group(),e=M(estrella(.14),cromo),a=M(estrella(.14),negro,.72,.66,0),b=M(estrella(.14),cromo,-.7,-.62,0);e.scale.setScalar(.86);a.scale.setScalar(.36);b.scale.setScalar(.26);g.add(e,a,b);g.userData.a=t=>{e.rotation.z=t*.5;a.rotation.y=t*2;b.rotation.y=-t*2;a.scale.setScalar(.3+.1*Math.sin(t*3))};return g},
 sonido(){const g=new T.Group(),b=[-.76,-.38,0,.38,.76].map((x,i)=>{const o=M(new T.CapsuleGeometry(.12,.8,10,24),i%2?negro:cromo,x,0,0);g.add(o);return o});g.userData.a=t=>b.forEach((o,i)=>o.scale.y=.55+.85*Math.abs(Math.sin(t*2.2+i*.9)));return g},
 errores(){const g=new T.Group(),o=new T.Group();o.add(M(new T.TorusGeometry(.36,.15,24,64),cromo,0,.45,0),M(new T.TorusGeometry(.45,.17,24,64),cromo,0,-.4,0));g.add(o);g.userData.a=t=>o.rotation.y=.6*Math.sin(t*1.2);return g},
 frases(){const g=new T.Group(),c=new T.Shape();c.moveTo(-.55,-.52);c.lineTo(-.72,-1);c.lineTo(-.12,-.55);g.add(caja(1.8,1.2,.5,.3,cromo,0,.1,0),M(saca(c,.2,.04),cromo));const p=[-.45,0,.45].map(x=>{const s=M(new T.SphereGeometry(.13,32,24),negro,x,.1,.24);g.add(s);return s});g.userData.a=t=>p.forEach((o,i)=>o.position.y=.1+.14*Math.max(0,Math.sin(t*4-i*.8)));return g},
 ficha(){const g=new T.Group();g.add(caja(1.7,1.2,.14,.12,cromo));g.add(M(new T.SphereGeometry(.19,32,24),negro,-.45,.14,.14),caja(.46,.22,.11,.1,negro,-.45,-.2,.08));[[.32,.24,.62],[.3,0,.58],[.22,-.24,.42]].forEach(([x,y,w])=>g.add(caja(w,.09,.04,.08,negro,x,y,.08)));g.userData.a=t=>g.rotation.z=.08*Math.sin(t*1.3);return g},
 cliente(){const g=new T.Group(),a=new T.Group(),b=new T.Group();a.add(caja(1.2,.8,.36,.24,negro));b.add(caja(1.2,.8,.36,.24,cromo));a.position.set(-.3,.35,-.15);b.position.set(.28,-.3,.2);g.add(a,b);g.userData.a=t=>{a.position.y=.35+.07*Math.sin(t*2);b.position.y=-.3-.07*Math.sin(t*2)};return g},
 subtitulos(){const g=new T.Group();g.add(caja(1.8,1.3,.24,.14,negro));const a=caja(.7,.13,.06,.1,cromo,0,.14,.14),b=caja(1.3,.34,.1,.14,cromo,0,-.24,.16);g.add(a,b);g.userData.a=t=>{const k=(t*.9)%1;b.scale.setScalar(1+.12*Math.sin(Math.min(1,k*3)*Math.PI));a.position.y=.14+.04*Math.sin(t*3)};return g},
 sistema(){const g=new T.Group(),c=M(new T.BoxGeometry(.8,.8,.8),negro),a=M(new T.TorusGeometry(.95,.06,20,90),cromo),b=M(new T.TorusGeometry(.95,.06,20,90),cromo),e=M(estrella(.2),cromo,0,0,.5);e.scale.setScalar(.34);g.add(c,a,b,e);g.scale.setScalar(.95);g.userData.a=t=>{c.rotation.set(t*.5,t*.7,0);a.rotation.set(t*.8,.4,0);b.rotation.set(.4,t*.6,0);e.position.z=.75+.1*Math.sin(t*2)};return g},
 uno(){const g=new T.Group(),a=M(new T.TorusGeometry(.56,.16,28,80),cromo,-.34,0,0),b=M(new T.TorusGeometry(.56,.16,28,80),negro,.34,0,0);b.rotation.x=Math.PI/2.4;g.add(a,b);g.userData.a=t=>g.rotation.z=.2*Math.sin(t);return g},
 logo(){return hacerLogo()}
};
const LADO=600,rI=motor(document.createElement('canvas'),LADO,LADO),eI=new T.Scene(),cI=new T.PerspectiveCamera(28,1,.1,50);eI.environment=estudio(rI);cI.position.set(0,.35,5.6);cI.lookAt(0,0,0);
const iconos={};const lienzos=[...document.querySelectorAll('canvas[data-icono]')].map(c=>({c,x:c.getContext('2d'),k:c.dataset.icono,ve:false,f:c.closest('.carpeta')}));
const mira=new IntersectionObserver(es=>es.forEach(e=>{lienzos.find(l=>l.c===e.target).ve=e.isIntersecting}));lienzos.forEach(l=>mira.observe(l.c));
const carpetas=[...document.querySelectorAll('.carpeta')];
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
function pintarIconos(t){const tope=carpetas[0].offsetHeight*.98;lienzos.forEach(l=>{if(!l.ve)return;if(l.f){const s=carpetas[carpetas.indexOf(l.f)+1];if(s&&s.getBoundingClientRect().top<90)return}
  const o=iconos[l.k]||(iconos[l.k]=I[l.k]()),y=l.c.getBoundingClientRect().top/innerHeight;eI.add(o);o.rotation.y=-.3+(y-.3)*.9+.3*Math.sin(t*.8)+mx*.25;o.rotation.x=.12+my*.14;if(o.userData.a)o.userData.a(t);
  const n=l.c.width;rI.setViewport(0,0,n,n);rI.setScissor(0,0,n,n);rI.setScissorTest(true);rI.render(eI,cI);eI.remove(o);l.x.clearRect(0,0,n,n);l.x.drawImage(rI.domElement,0,LADO-n,n,n,0,0,n,n)})}

// ---------- inicio: el logo cae en la carpeta, la carpeta se abre y salen los reels ----------
const zona=document.getElementById('inicio'),lienzo=document.getElementById('mundo'),nombre=document.getElementById('nombre');
const r=motor(lienzo,2,2),e=new T.Scene(),c=new T.PerspectiveCamera(35,1,.1,80);e.environment=estudio(r);c.position.z=10;
let A=10,alto=6.306;function medir(){const w=lienzo.clientWidth,h=lienzo.clientHeight;r.setPixelRatio(Math.min(devicePixelRatio,w<800?1.6:1.75));r.setSize(w,h,false);c.aspect=w/h;c.updateProjectionMatrix();A=alto*c.aspect}medir();addEventListener('resize',medir);
const L=hacerLogo();e.add(L);
const sueltas=[[-.4,.3,1.2,.42,0],[.43,-.26,.6,.36,0],[-.3,-.34,1.6,.2,0],[.2,.4,-.6,.18,0],[-.45,-.08,-1,.15,0],[.08,-.42,1,.14,0],[-.16,.41,.4,.2,1],[.46,.08,1.1,.17,1],[-.4,-.4,.2,.15,1]].map(([x,y,z,s,aro],i)=>{const o=M(aro?new T.TorusGeometry(.8,.2,20,60):estrella(),cromo);o.userData={x,y,z,s,i,aro};e.add(o);return o});
const F=new T.Group(),FW=4.4,FH=3.1;{const s=new T.Shape(),w=FW/2,h=FH/2,q=.2;s.moveTo(-w+q,-h);s.lineTo(w-q,-h);s.quadraticCurveTo(w,-h,w,-h+q);s.lineTo(w,h-q);s.quadraticCurveTo(w,h,w-q,h);s.lineTo(-w+1.9,h);s.quadraticCurveTo(-w+1.72,h,-w+1.62,h+.2);s.quadraticCurveTo(-w+1.52,h+.36,-w+1.32,h+.36);s.lineTo(-w+q,h+.36);s.quadraticCurveTo(-w,h+.36,-w,h+.16);s.lineTo(-w,-h+q);s.quadraticCurveTo(-w,-h,-w+q,-h);F.add(M(saca(s,.05,.03),mate,0,0,-.12))}
const tapa=new T.Group();tapa.position.set(0,-FH/2,.12);tapa.add(M(saca(redondo(FW,FH*.9,.2),.05,.03),negro,0,FH*.45,0));F.add(tapa);const ancla=new T.Object3D();ancla.position.set(0,FH*.45,.16);tapa.add(ancla);e.add(F);
const RH=4.1,RW=RH*9/16,gR=new T.ShapeGeometry(redondo(RW,RH,.16),10);{const p=gR.attributes.position,u=gR.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/RW+.5,p.getY(i)/RH+.5)}
const cargar=new T.TextureLoader();
const reels=['1','2','4','3','1'].map((id,i)=>{const t=cargar.load(`assets/posters/${id}.jpg`);t.colorSpace=T.SRGBColorSpace;const m=new T.MeshBasicMaterial({map:t,side:2,toneMapped:false}),o=M(gR,m);e.add(o);
 const v=document.createElement('video');Object.assign(v,{muted:true,loop:true,playsInline:true,preload:'none',src:`assets/videos/${id}.mp4`});v.addEventListener('playing',()=>{if(m.map!==o.userData.vt){const vt=new T.VideoTexture(v);vt.colorSpace=T.SRGBColorSpace;o.userData.vt=vt;m.map=vt;m.needsUpdate=true}},{once:true});o.userData={i:i-2,v};return o});
const orden=[0,-1,1,-2,2],va=new T.Vector3(),qa=new T.Quaternion(),q0=new T.Quaternion(),eu=new T.Euler();
let ps=0,entra=0,tocando=false;
function escena(t,dt){const b=zona.getBoundingClientRect(),dentro=b.bottom>0;const meta=lim(-b.top/(b.height-innerHeight));ps=quieto?meta:ps+(meta-ps)*Math.min(1,dt*9);const p=ps;
 if((p>.22&&dentro)!==tocando){tocando=!tocando;reels.forEach(o=>tocando?o.userData.v.play().catch(()=>{}):o.userData.v.pause())}
 if(!dentro)return;entra=Math.min(1,entra+dt/1.5);const en=1-Math.pow(1-entra,4),movil=A<5;
 nombre.style.opacity=1-tr(p,.05,.2);nombre.style.transform=`translateY(${-p*60}vh)`;
 const sube=tr(p,.06,.3),abre=tr(p,.32,.5),baja=tr(p,.6,.84),esc=Math.min(1,A*.86/FW);
 F.scale.setScalar(esc);F.position.set(0,mez(-6.5,-.35,sube)-baja*6.6,-.6);F.rotation.set(mez(-.9,-.1,sube)+my*.04,mez(.7,0,sube)+mx*.09,0);tapa.rotation.x=abre*1.05;F.updateMatrixWorld(true);
 ancla.getWorldPosition(va);ancla.getWorldQuaternion(qa);const pone=tr(p,.08,.31),lx=movil?A*.27:A*.35,ly=movil?1.75:-1.25,ls=movil?.6:.95;
 L.position.set(mez(lx,va.x,pone),mez(ly+(1-en)*4+.07*Math.sin(t*1.1),va.y,pone)+Math.sin(pone*Math.PI)*.5,mez(1,va.z,pone)+Math.sin(pone*Math.PI)*1.2);
 q0.setFromEuler(eu.set(.12+my*.22,-.45+.35*Math.sin(t*.7)+mx*.45+(1-en)*7+p*16*(1-pone),.06*Math.sin(t*.9)));L.quaternion.slerpQuaternions(q0,qa,tr(pone,.55,1));L.scale.setScalar(mez(ls*en,.82*esc,pone));
 sueltas.forEach(o=>{const u=o.userData,k=1-Math.pow(1-lim(entra*1.5-u.i*.05),4);o.position.set(u.x*A*(movil?.96:1)+mx*.12*(u.z+1.5),u.y*alto+(p*(5+u.z*2.4)*1.5)+.1*Math.sin(t*.9+u.i*2),u.z);o.rotation.set(u.aro?.9+t*.4:.1*Math.sin(t+u.i),t*(.5+.08*u.i)+p*8,u.i*.4+.1*Math.sin(t*.6+u.i));o.scale.setScalar(u.s*k*(movil?.72:1))});
 const sep=movil?Math.min(1.5,A*.46):Math.min(2.45,A*.215),rs=movil?Math.min(1,A*.62/RW):Math.min(1,A*.19/RW);
 reels.forEach(o=>{const i=o.userData.i,n=orden.indexOf(i),s=tr(p,.38+n*.028,.6+n*.028),ab=tr(p,.55,.82),gi=(p-.82)*(movil?2.4:.8);const x=(i-gi)*sep*ab+i*.16*(1-ab)*s;
  o.visible=s>0.002;o.position.set(x,mez(F.position.y-.3*esc,.95,s)-ab*.95+.05*Math.sin(t+i),mez(-.62,1.1,tr(s,.6,1))-Math.abs(i-gi)*.42*ab+(2-n)*.03);o.rotation.set(0,-(i-gi)*.2*ab+mx*.05,(1-ab)*s*-i*.07);o.scale.setScalar(rs*mez(.62*esc/Math.max(rs,.01)*.78,1,tr(p,.5,.78)))});
 r.render(e,c)}
let ant=performance.now();function vuelta(a){const dt=Math.min(.05,(a-ant)/1000);ant=a;const t=quieto?0:a/1000;escena(t,dt);pintarIconos(t);requestAnimationFrame(vuelta)}requestAnimationFrame(vuelta);
