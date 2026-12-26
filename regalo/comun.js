/* Ruleta de regalos Redyz: piezas que usan la página y el panel */
'use strict';
const $=i=>document.getElementById(i),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const P={video:{t:'Ganaste la edición de un video',c:'Edición de un video',n:'videos',f:'Edicion-de-video',m:'la edición de un video'},
 carrusel:{t:'Ganaste la edición de un carrusel',c:'Edición de un carrusel',n:'carruseles',f:'Edicion-de-carrusel',m:'la edición de un carrusel'},
 historias:{t:'Ganaste un pack de 5 historias',c:'Pack de 5 historias',n:'packs de historias',f:'Pack-de-5-historias',m:'un pack de 5 historias'},
 cincuenta:{t:'Ganaste el 50 % en un servicio',c:'50 % de descuento',n:'del 50 %',f:'50-de-descuento',m:'un 50 % de descuento en un servicio (no aplica para paquetes de creación de contenido)'}};
const TIPOS=['video','carrusel','historias'],TODOS=[...TIPOS,'cincuenta'];
const cod=n=>'RDZ-'+String(n).padStart(3,'0'),di=(t,e='msg')=>{$(e).textContent=t};
/* datos: proyecto de Firebase compartido con la agenda de SM, en colecciones propias */
let fs=null,auth=null;
try{firebase.initializeApp(window.FIREBASE_CONFIG);fs=firebase.firestore();if(firebase.auth)auth=firebase.auth()}catch(e){console.warn('Firebase no disponible',e)}
const REG=()=>fs.doc('ruleta_ajustes/reglas'),CON=()=>fs.doc('ruleta_estado/contador'),PAR=u=>fs.doc('ruleta_participantes/u-'+u);
/* ---------- bono: imagen de historia con nombre ---------- */
const NY=1406,base={},CIERRE=Date.parse('2026-12-31T05:00:00Z');
const carga=k=>base[k]||=fetch('bono-'+k+'.jpg?v=2').then(r=>{if(!r.ok)throw 0;return r.blob()}).catch(e=>{delete base[k];throw e});
async function haz(k,nom,num,muestra){
 const[img]=await Promise.all([carga(k).then(b=>createImageBitmap(b)),document.fonts.load('600 52px Unbounded').catch(()=>{}),document.fonts.load('600 26px Manrope').catch(()=>{})]);
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const g=c.getContext('2d');g.drawImage(img,0,0);g.textAlign='center';g.textBaseline='middle';
 if(nom){let s=54;g.fillStyle='#1d1b24';do{g.font=`600 ${s}px Unbounded, Manrope, sans-serif`;s-=2}while(g.measureText(nom).width>690&&s>22);g.fillText(nom,540,NY)}
 if(num){g.font='600 27px Manrope, sans-serif';g.fillStyle='#6F6596';g.fillText('Código '+cod(num),540,1687)}
 if(muestra){g.save();g.translate(540,1010);g.rotate(-.42);g.font='700 150px Unbounded, sans-serif';g.fillStyle='rgba(111,101,150,.2)';g.fillText('MUESTRA',0,0);g.restore()}
 return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(0),'image/png'))}
/* guardar en el celular: menú de compartir si existe (Instagram, galería); si no, descarga */
async function guardaImg(blob,nombre,donde){
 const f=new File([blob],nombre,{type:'image/png'}),tactil=matchMedia('(pointer:coarse)').matches;
 if(tactil&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e&&e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nombre;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 if(donde)di('¿No se guardó? Mantén presionada la imagen del bono y elige guardar.',donde)}
