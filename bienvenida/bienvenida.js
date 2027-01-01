/* Pantallas de bienvenida de RF Studio */
{

const $=i=>document.getElementById('bv-'+i);
const cv=$('cv'),g=cv.getContext('2d'),ex=$('extra'),nav=$('nav'),pan=$('pan'),inp=$('nom'),hola=$('hola');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W=1,H=1,DPR=1,S=null,idx=0,nombre='',dentro=false,tEnt=0,T=0,mute=false;
const P={x:-999,y:-999,on:false,down:false};
const mf=m=>440*2**((m-69)/12);
const PEN=[57,60,62,64,67,69,72,74,76,79,81,84];
const PENX=[];for(let m=45;m<=96;m++)if([9,0,2,4,7].includes(m%12))PENX.push(m);
const CH=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]];
const hash=(c,i)=>{const h=Math.sin((c.charCodeAt(0)+1)*12.9898+i*78.233)*43758.5453;return h-Math.floor(h)};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const avail=()=>Math.max(240,H-300);
function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}

/* ---------- Sonido (sintetizado en el navegador) ---------- */
const A={};
function au(){
 try{
  if(!A.c){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;const c=A.c=new C();
   A.m=c.createGain();A.m.gain.value=mute?0:.6;A.an=c.createAnalyser();A.an.fftSize=256;A.fd=new Uint8Array(A.an.frequencyBinCount);
   const cp=c.createDynamicsCompressor();A.m.connect(cp);cp.connect(A.an);A.an.connect(c.destination);
   A.mus=c.createGain();A.mus.gain.value=0;A.sfx=c.createGain();A.sfx.gain.value=.9;
   const dl=c.createDelay(1),fb=c.createGain(),wet=c.createGain(),snd=c.createGain();dl.delayTime.value=.33;fb.gain.value=.38;wet.gain.value=.35;snd.gain.value=.5;
   A.mus.connect(A.m);A.sfx.connect(A.m);A.mus.connect(snd);A.sfx.connect(snd);snd.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(A.m);
   const b=c.createBuffer(1,c.sampleRate,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;A.ru=b;}
  if(A.c.state==='suspended')A.c.resume().catch(()=>{});
  return A.c;
 }catch(e){return null}
}
function nota(f,t,dur,tp,vol,dst,at=.01,lp=0){const c=A.c,o=c.createOscillator(),gn=c.createGain();o.type=tp;o.frequency.value=f;let n=o;if(lp){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=lp;o.connect(fl);n=fl}n.connect(gn);gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(vol,t+at);gn.gain.exponentialRampToValueAtTime(.0001,t+dur);gn.connect(dst||A.sfx);o.start(t);o.stop(t+dur+.05)}
function pingM(m,tp='sine',v=.12,dur=1.4,del=0){if(!au())return;nota(mf(m),A.c.currentTime+del,dur,tp,v,A.sfx)}
function bombo(t,dst){const c=A.c,o=c.createOscillator(),gn=c.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(40,t+.15);gn.gain.setValueAtTime(.55,t);gn.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(gn);gn.connect(dst||A.mus);o.start(t);o.stop(t+.32)}
function plat(t,v,dst){const c=A.c,s=c.createBufferSource();s.buffer=A.ru;const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=7000;const gn=c.createGain();gn.gain.setValueAtTime(v||.08,t);gn.gain.exponentialRampToValueAtTime(.001,t+.06);s.connect(f);f.connect(gn);gn.connect(dst||A.mus);s.start(t,Math.random()*.5);s.stop(t+.08)}
const M={on:false,timer:0};
function musica(st){if(!au())return;Object.assign(M,{bpm:90,pad:0,arp:0,kick:0,hat:0,bass:0,tipoArp:'sine',lp:0},st);M.on=true;M.step=0;M.next=A.c.currentTime+.08;const t=A.c.currentTime;A.mus.gain.cancelScheduledValues(t);A.mus.gain.setValueAtTime(0,t);A.mus.gain.linearRampToValueAtTime(1,t+1.5);clearInterval(M.timer);M.timer=setInterval(prog,50)}
function parar(){clearInterval(M.timer);M.on=false;if(!A.c)return;const t=A.c.currentTime;A.mus.gain.cancelScheduledValues(t);A.mus.gain.setValueAtTime(A.mus.gain.value,t);A.mus.gain.linearRampToValueAtTime(0,t+.4)}
function prog(){const c=A.c,d=60/M.bpm/4;while(M.next<c.currentTime+.15){paso(M.step,M.next,d);M.next+=d;M.step++}}
function paso(s,t,d){const k=s%16,ch=CH[Math.floor(s/16)%4];
 if(M.pad&&k===0)ch.forEach(m=>{nota(mf(m),t,d*17,'triangle',.045*M.pad,A.mus,.5);nota(mf(m-12),t,d*17,'sine',.05*M.pad,A.mus,.5)});
 if(M.bass&&(k===0||k===6||k===10))nota(mf(ch[0]-12),t,d*3,'sawtooth',.07,A.mus,.01,700);
 if(M.arp&&k%2===0){const pat=[0,1,2,1,2,0,1,2],m=ch[pat[k/2]]+12+(M.arp>1&&k>=8?12:0);nota(mf(m),t,d*3,M.tipoArp,.05,A.mus,.01,M.lp)}
 if(M.kick&&k%4===0)bombo(t);
 if(M.hat&&k%4===2)plat(t);
}
let SCR=null;
function scratch(on){if(!au())return;const c=A.c;if(on&&!SCR){const s=c.createBufferSource();s.buffer=A.ru;s.loop=true;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=800;f.Q.value=2;const gn=c.createGain();gn.gain.value=0;s.connect(f);f.connect(gn);gn.connect(A.sfx);s.start();SCR={s,f,gn}}else if(!on&&SCR){const t=c.currentTime;SCR.gn.gain.setTargetAtTime(0,t,.03);SCR.s.stop(t+.3);SCR=null}}
function scratchSet(w){if(!SCR)return;const t=A.c.currentTime,s=Math.min(1,Math.abs(w)/12);SCR.gn.gain.cancelScheduledValues(t);SCR.gn.gain.setTargetAtTime(s*.55,t,.01);SCR.f.frequency.setTargetAtTime(300+s*2600,t,.02);SCR.gn.gain.setTargetAtTime(0,t+.07,.05)}

/* ---------- Ayudas de dibujo y sonido para las nuevas ---------- */
function logoRF(x,y,s,col,acc){g.save();g.translate(x-s/2,y-s/2);g.scale(s/100,s/100);g.lineWidth=4;g.lineCap='butt';g.strokeStyle=col||'#f4f4f5';g.beginPath();g.moveTo(66,20);g.lineTo(20,20);g.lineTo(20,80);g.lineTo(80,80);g.lineTo(80,34);g.stroke();g.strokeStyle=acc||'#ef4444';g.beginPath();g.moveTo(72,20);g.lineTo(80,20);g.lineTo(80,28);g.stroke();g.fillStyle=col||'#f4f4f5';g.font='600 26px Inter,sans-serif';g.textAlign='center';g.textBaseline='alphabetic';g.fillText('RF',50,61);g.restore()}
function ruidoLoop(tipo,fr,q,vol){if(!au())return null;const c=A.c,s=c.createBufferSource();s.buffer=A.ru;s.loop=true;const f=c.createBiquadFilter();f.type=tipo;f.frequency.value=fr;f.Q.value=q;const gn=c.createGain();gn.gain.value=0;s.connect(f);f.connect(gn);gn.connect(A.sfx);s.start();gn.gain.setTargetAtTime(vol,c.currentTime,.3);return{gn,f,set(v){gn.gain.setTargetAtTime(v,c.currentTime,.05)},stop(){const t=c.currentTime;gn.gain.setTargetAtTime(0,t,.1);s.stop(t+.6)}}}
function oscLoop(tp,fr,lp){if(!au())return null;const c=A.c,o=c.createOscillator(),f=c.createBiquadFilter(),gn=c.createGain();o.type=tp;o.frequency.value=fr;f.type='lowpass';f.frequency.value=lp;gn.gain.value=0;o.connect(f);f.connect(gn);gn.connect(A.sfx);o.start();return{set(fr2,v){const t=c.currentTime;o.frequency.setTargetAtTime(fr2,t,.03);gn.gain.setTargetAtTime(v,t,.03)},stop(){const t=c.currentTime;gn.gain.setTargetAtTime(0,t,.05);o.stop(t+.4)}}}
function golpe(fr,dur,vol,tipo,del){if(!au())return;const c=A.c,t=c.currentTime+(del||0),s=c.createBufferSource();s.buffer=A.ru;const f=c.createBiquadFilter();f.type=tipo||'lowpass';f.frequency.value=fr;const gn=c.createGain();gn.gain.setValueAtTime(vol,t);gn.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(gn);gn.connect(A.sfx);s.start(t,Math.random()*.4);s.stop(t+dur+.02)}
function clack(){if(!au())return;golpe(1800+Math.random()*900,.05,.45,'bandpass');nota(150,A.c.currentTime,.05,'square',.035,A.sfx)}
function neon(tx,x,y,font,col,core,v,al){g.font=font;g.textBaseline='middle';g.textAlign=al;
 if(v>.1){g.save();g.shadowColor=col;g.fillStyle=col;g.globalAlpha=v;g.shadowBlur=28;g.fillText(tx,x,y);g.shadowBlur=10;g.fillText(tx,x,y);g.restore();g.fillStyle=core;g.globalAlpha=v*.9;g.fillText(tx,x,y);g.globalAlpha=1}
 else{g.strokeStyle='rgba(210,210,230,.22)';g.lineWidth=1.2;g.strokeText(tx,x,y)}}
function globo(b){const x=b.x+Math.sin(b.ph*8)*b.wg*6,y=b.y,r=b.r;g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1;g.beginPath();g.moveTo(x,y+r*1.25);g.quadraticCurveTo(x+Math.sin(b.ph*2)*8,y+r*2,x,y+r*2.9);g.stroke();
 const gr=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r*1.2);gr.addColorStop(0,'rgba(255,255,255,.75)');gr.addColorStop(.25,b.c);gr.addColorStop(1,b.c);g.fillStyle=gr;g.beginPath();g.ellipse(x,y,r,r*1.18,0,0,7);g.fill();
 g.fillStyle=b.c;g.beginPath();g.moveTo(x,y+r*1.12);g.lineTo(x-4,y+r*1.32);g.lineTo(x+4,y+r*1.32);g.fill();
 if(b.ch){g.fillStyle='#fff';g.font=`800 ${r*.95}px Inter,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(b.ch,x,y+1)}}
function pianoNota(m,v){if(!au())return;const c=A.c,t=c.currentTime,f=mf(m),dur=Math.max(1.2,4.2-(m-60)*.09),out=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(Math.min(9000,f*9),t);lp.frequency.exponentialRampToValueAtTime(Math.max(600,f*2.2),t+dur*.6);out.gain.value=.2*v;lp.connect(out);out.connect(A.sfx);
 [[1,1],[2,.55],[3,.28],[4,.16],[5,.09],[6,.05],[7,.03]].forEach(([n,a])=>{const o=c.createOscillator(),gn=c.createGain(),fd=dur/Math.pow(n,.7);o.frequency.value=f*n*(1+.0004*n*n);o.detune.value=(Math.random()-.5)*4;gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(a,t+.004);gn.gain.exponentialRampToValueAtTime(a*.35,t+.12);gn.gain.exponentialRampToValueAtTime(.0005,t+fd);o.connect(gn);gn.connect(lp);o.start(t);o.stop(t+fd+.05)});
 const s=c.createBufferSource();s.buffer=A.ru;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f*3;bp.Q.value=1.5;const hg=c.createGain();hg.gain.setValueAtTime(.25*v,t);hg.gain.exponentialRampToValueAtTime(.001,t+.03);s.connect(bp);bp.connect(hg);hg.connect(out);s.start(t,Math.random()*.5);s.stop(t+.05)}
const NM=(d)=>nombre.trim()||d||'Tu nombre';

const NUEVAS=[
/* 1. Lluvia en el vidrio */
{nom:'Lluvia',ac:'#93c5fd',bt:'#0c1a2e',title:'Escribe en el vidrio empañado',sub:'Limpia el vidrio con el dedo para ver la ciudad.',pista:'Pasa el dedo para limpiar el vidrio',hk:'Bienvenido a la ciudad',
 music:{bpm:76,pad:1,arp:1,tipoArp:'triangle'},
 init(){const c=this.fog||(this.fog=document.createElement('canvas'));c.width=Math.ceil(W);c.height=Math.ceil(H);this.f=c.getContext('2d');this.f.fillStyle='rgb(150,170,195)';this.f.fillRect(0,0,W,H);
  const cs=['255,183,77','255,99,99','125,211,252','253,224,71','240,171,252'];
  this.lu=Array.from({length:40},()=>({x:Math.random()*W,y:Math.random()*H*.8,r:10+Math.random()*36,c:cs[Math.floor(Math.random()*5)],f:Math.random()*6}));
  this.go=Array.from({length:90},()=>({x:Math.random()*W,y:Math.random()*H,r:.8+Math.random()*2.2}));this.cor=[];this.d=0;this.cl=0;this.fuente()},
 resize(){this.init()},
 fuente(){const n=nombre.trim();this.nt=n;if(!n)return;let fs=Math.min(W*.2,92);this.f.font=`${fs}px Pacifico,cursive`;const w=this.f.measureText(n).width;if(w>W*.84)fs*=W*.84/w;this.nf=`${fs}px Pacifico,cursive`},
 tipo(){this.fuente()},
 salir(){if(this.ll){this.ll.stop();this.ll=null}},
 lluvia(){if(!this.ll)this.ll=ruidoLoop('bandpass',1400,.6,.06)},
 frame(t,dt){const f=this.f,a=avail();g.fillStyle='#0b1220';g.fillRect(0,0,W,H);
  g.globalCompositeOperation='lighter';for(const l of this.lu){const k=.6+.4*(RM?1:Math.sin(t*.7+l.f)),gr=g.createRadialGradient(l.x,l.y,0,l.x,l.y,l.r);gr.addColorStop(0,`rgba(${l.c},${.6*k})`);gr.addColorStop(.6,`rgba(${l.c},${.25*k})`);gr.addColorStop(1,`rgba(${l.c},0)`);g.fillStyle=gr;g.fillRect(l.x-l.r,l.y-l.r,l.r*2,l.r*2)}g.globalCompositeOperation='source-over';
  logoRF(W/2,a*.18,Math.min(70,W*.17),'rgba(255,255,255,.9)');
  if(dentro)this.cl=Math.min(1,this.cl+dt*.5);
  f.globalCompositeOperation='source-over';f.fillStyle='rgba(150,170,195,.006)';f.fillRect(0,0,W,H);
  if(!RM&&Math.random()<dt*1.6)this.cor.push({x:Math.random()*W,y:-10,v:50+Math.random()*90,r:1.6+Math.random()*2});
  f.globalCompositeOperation='destination-out';f.fillStyle='#000';
  for(const c of this.cor){c.y+=c.v*dt;c.x+=Math.sin(c.y*.05)*.3;f.beginPath();f.arc(c.x,c.y,c.r*1.4,0,7);f.fill()}
  if(this.nt){f.font=this.nf;f.textAlign='center';f.textBaseline='middle';f.fillText(this.nt,W/2,a*.5)}
  f.globalCompositeOperation='source-over';
  g.globalAlpha=.8*(1-this.cl);g.drawImage(this.fog,0,0,W,H);g.globalAlpha=1;
  for(const d of this.go){g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.arc(d.x,d.y,d.r,0,7);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.fillRect(d.x-d.r*.4,d.y-d.r*.4,d.r*.5,d.r*.5)}
  g.fillStyle='rgba(220,235,255,.6)';for(const c of this.cor){g.beginPath();g.arc(c.x,c.y,c.r,0,7);g.fill()}
  this.cor=this.cor.filter(c=>c.y<H+10)},
 down(x,y){this.lluvia();this.lx=x;this.ly=y;this.limpia(x,y)},
 move(x,y){if(P.down)this.limpia(x,y)},
 limpia(x,y){const f=this.f;f.globalCompositeOperation='destination-out';f.strokeStyle='#000';f.lineCap='round';f.lineWidth=46;f.beginPath();f.moveTo(this.lx,this.ly);f.lineTo(x+.1,y);f.stroke();f.globalCompositeOperation='source-over';this.d+=Math.hypot(x-this.lx,y-this.ly);if(this.d>120){this.d=0;pingM(PENX[cl(Math.round((1-y/H)*(PENX.length-1)),0,PENX.length-1)],'sine',.05,1.6)}this.lx=x;this.ly=y},
 entrar(){this.lluvia();pingM(PENX[12],'sine',.1,2.5);return .4}
},
/* 2. Letrero de neón */
{nom:'Neón',ac:'#f472b6',bt:'#1f0a14',title:'Tu nombre en luces de neón',sub:'Toca las letras del letrero para que parpadeen.',pista:'Toca una letra del letrero',hk:'Letrero encendido',
 music:{bpm:84,pad:.8,arp:1,bass:1,tipoArp:'triangle'},
 init(){this.L=[];this.ab=0;this.pared();this.lay()},
 resize(){this.pared();this.lay()},
 pared(){const c=this.pc||(this.pc=document.createElement('canvas'));c.width=Math.ceil(W);c.height=Math.ceil(H);const o=c.getContext('2d');o.fillStyle='#120809';o.fillRect(0,0,W,H);const bh=26,bw=58;
  for(let r=0;r*bh<H;r++)for(let x=-(r%2)*bw/2;x<W;x+=bw){const s=hash('b',r*97+Math.round(x));o.fillStyle=`rgb(${38+s*18|0},${18+s*8|0},${20+s*8|0})`;o.fillRect(x+2,r*bh+2,bw-4,bh-4)}
  const v=o.createRadialGradient(W/2,H*.35,50,W/2,H*.35,Math.max(W,H)*.8);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.75)');o.fillStyle=v;o.fillRect(0,0,W,H)},
 lay(){const real=!!nombre.trim(),n=NM(),a=avail();let fs=Math.min(W*.18,92);g.font=`${fs}px Pacifico,cursive`;let w=g.measureText(n).width;if(w>W*.86){fs*=W*.86/w;g.font=`${fs}px Pacifico,cursive`;w=g.measureText(n).width}
  this.fs=fs;this.y=a*.55;let x=W/2-w/2;const old=this.L;
  this.L=[...n].map((c,i)=>{const cw=g.measureText(c).width,same=old[i]&&old[i].c===c&&old[i].real===real,o={c,x,w:cw,real,v:same?old[i].v:0,fl:same?old[i].fl:(real?.9:0)};x+=cw;return o})},
 tipo(ch){this.lay();if(ch)this.zum(.05)},
 zum(v){if(au())nota(120,A.c.currentTime,.22,'sawtooth',v||.04,A.sfx,.005,900)},
 frame(t,dt){g.drawImage(this.pc,0,0,W,H);const a=avail();let tot=0;
  for(const o of this.L){if(o.fl>0){o.fl-=dt;o.v=Math.random()<.55?1:.08;if(o.fl<=0)o.v=o.real?1:0}else if(o.real&&!RM&&Math.random()<dt*.05)o.fl=.12;tot+=o.v}
  const av=this.L.length?tot/this.L.length:0,gw=g.createRadialGradient(W/2,this.y,0,W/2,this.y,W*.7);gw.addColorStop(0,`rgba(34,211,238,${.22*av})`);gw.addColorStop(1,'rgba(34,211,238,0)');g.fillStyle=gw;g.fillRect(0,0,W,H);
  const ls=Math.min(64,W*.15);g.save();g.shadowColor='#f472b6';g.shadowBlur=18;logoRF(W/2,a*.22,ls,'#ffe4f1','#f472b6');g.restore();
  for(const o of this.L)neon(o.c,o.x,this.y,`${this.fs}px Pacifico,cursive`,'#22d3ee','#e0fbff',o.v,'left');
  this.ab+=((dentro&&t-tEnt>1.2?1:0)-this.ab)*dt*4;const ab=this.ab>.5&&Math.random()<.97?this.ab:this.ab*.3;
  neon('ABIERTO',W/2,a*.84,`800 ${Math.min(28,W*.07)}px Inter,sans-serif`,'#f87171','#ffe4e4',ab,'center')},
 down(x,y){for(const o of this.L)if(x>=o.x&&x<=o.x+o.w&&Math.abs(y-this.y)<this.fs*.7){o.fl=.5;this.zum(.06);return}this.zum(.025)},
 entrar(){this.L.forEach((o,i)=>o.fl=.25+i*.1);this.zum(.06);return .6}
},
/* 3. Máquina de escribir */
{nom:'Máquina de escribir',ac:'#dc2626',title:'Escribe tu nombre a máquina',sub:'Cada letra suena como una máquina de escribir. Toca la hoja para sellarla.',pista:'Toca la hoja para ponerle un sello',hk:'Carta recibida',
 music:{bpm:80,pad:.8,arp:1,bass:1,tipoArp:'triangle'},
 init(){this.st=[];this.n2=0;this.sd=false},
 hoja(){const a=avail(),w=Math.min(W*.86,460);return[W/2-w/2,42,w,a-46]},
 sello(x,y,r,rot,tx){g.save();g.translate(x,y);g.rotate(rot);g.strokeStyle='rgba(185,28,28,.8)';g.lineWidth=3;g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.lineWidth=1.5;g.beginPath();g.arc(0,0,r*.8,0,7);g.stroke();g.fillStyle='rgba(185,28,28,.85)';g.font=`${r*.55}px "Special Elite",monospace`;g.textAlign='center';g.textBaseline='middle';g.fillText(tx,0,2);g.restore()},
 frame(t){const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#2b1a10');bg.addColorStop(1,'#140c07');g.fillStyle=bg;g.fillRect(0,0,W,H);
  g.strokeStyle='rgba(255,220,180,.04)';g.lineWidth=2;for(let y=10;y<H;y+=14){g.beginPath();for(let x=0;x<=W;x+=20){const yy=y+Math.sin(x*.01+y)*3;x?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke()}
  const[x,y,w,h]=this.hoja();g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=24;g.shadowOffsetY=8;g.fillStyle='#f4eedd';g.fillRect(x,y,w,h);g.restore();
  g.strokeStyle='rgba(120,140,200,.18)';g.lineWidth=1;for(let ly=y+96;ly<y+h-10;ly+=30){g.beginPath();g.moveTo(x+16,ly);g.lineTo(x+w-16,ly);g.stroke()}
  const fs=Math.min(21,w*.052),px=x+24;logoRF(x+46,y+40,48,'#262626','#dc2626');
  g.fillStyle='#262626';g.textBaseline='alphabetic';g.font=`${fs*.8}px "Special Elite",monospace`;g.textAlign='right';g.fillText(new Date().toLocaleDateString('es-CR'),x+w-24,y+46);g.textAlign='left';
  const ln=(s,ly,n)=>{let cx=px;for(let i=0;i<(n??s.length);i++){const c=s[i];g.globalAlpha=.72+hash(c,i)*.28;g.fillText(c,cx,ly+(hash(c,i+3)-.5)*1.5);cx+=g.measureText(c).width}g.globalAlpha=1;return cx};
  g.font=`${fs}px "Special Elite",monospace`;ln('Hola,',y+92);
  g.font=`${fs*1.5}px "Special Elite",monospace`;const cx=ln(nombre.trim().slice(0,20),y+138);
  if(!dentro&&Math.floor(t*2)%2===0)g.fillRect(cx+2,y+142,fs*.7,2);
  if(dentro){g.font=`${fs}px "Special Elite",monospace`;const msg='Te damos la bienvenida a RF Studio. Pasa adelante.',k=Math.min(msg.length,Math.floor((t-tEnt)/.06));if(k>this.n2){this.n2=k;clack()}
   const ws=msg.split(' '),ls=[];let cur='';for(const wd of ws){const tst=cur?cur+' '+wd:wd;if(g.measureText(tst).width>w-48&&cur){ls.push(cur);cur=wd}else cur=tst}ls.push(cur);
   let left=k;ls.forEach((l,i)=>{if(left<=0)return;ln(l,y+184+i*30,Math.min(l.length,left));left-=l.length+1});
   if(k>=msg.length){if(!this.sd){this.sd=true;golpe(250,.2,.9)}this.sello(x+w-70,y+h-70,46,-.25,'ADELANTE')}}
  for(const s of this.st)this.sello(s.x,s.y,30,s.r,'RF')},
 down(x,y){const[hx,hy,w,h]=this.hoja();if(x>hx&&x<hx+w&&y>hy&&y<hy+h){this.st.push({x,y,r:(Math.random()-.5)*.6});if(this.st.length>10)this.st.shift();golpe(300,.15,.7);if(au())nota(90,A.c.currentTime,.15,'sine',.2,A.sfx)}},
 tipo(ch){if(ch)clack()},
 entrar(){if(au()){nota(2093,A.c.currentTime,1.4,'sine',.12,A.sfx);nota(4186,A.c.currentTime,.8,'sine',.04,A.sfx)}this.n2=0;return 1}
},
/* 4. Caja fuerte */
{nom:'Caja fuerte',ac:'#eab308',bt:'#1c1400',title:'Abre la caja fuerte',sub:'Gira la perilla con el dedo. Tu nombre está grabado en la placa.',pista:'Gira la perilla en círculo',hk:'Caja abierta',
 music:{bpm:90,pad:1,arp:1,bass:1,kick:.6,tipoArp:'triangle'},
 init(){this.a=0;this.tk=0;this.op=0;this.dr=false;this.fase=0},
 geo(){const a=avail(),S=Math.min(W*.8,a*.88);return[W/2,a/2+10,S]},
 tic(){const k=Math.floor(this.a/(Math.PI*2/100));if(k!==this.tk){const big=((k%10)+10)%10===0;this.tk=k;if(au())nota(big?1800:2600,A.c.currentTime,.03,'square',big?.06:.03,A.sfx)}},
 frame(t,dt){g.fillStyle='#0c0a09';g.fillRect(0,0,W,H);const[cx,cy,S]=this.geo(),x0=cx-S/2,y0=cy-S/2,dR=S*.22,dy=cy+S*.08;
  if(dentro){const e=t-tEnt;if(e<.9){this.a+=dt*9;this.tic()}else if(this.fase===0){this.fase=1;golpe(200,.35,.9);if(au())bombo(A.c.currentTime,A.sfx)}else this.op=Math.min(1,this.op+dt*.9)}
  if(this.op>0){g.fillStyle='#1c1917';rr(x0,y0,S,S,18);g.fill();const gr=g.createRadialGradient(cx,cy,0,cx,cy,S*.7);gr.addColorStop(0,`rgba(253,224,71,${.9*this.op})`);gr.addColorStop(.5,`rgba(202,138,4,${.5*this.op})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x0,y0,S,S);g.globalAlpha=this.op;logoRF(cx,cy,S*.42,'#fffbeb','#ef4444');g.globalAlpha=1}
  g.save();g.translate(x0,0);g.scale(1-this.op*.86,1);g.translate(-x0,0);
  const mg=g.createLinearGradient(x0,y0,x0+S,y0+S);mg.addColorStop(0,'#6b7280');mg.addColorStop(.5,'#374151');mg.addColorStop(1,'#1f2937');g.fillStyle=mg;rr(x0,y0,S,S,18);g.fill();g.strokeStyle='#9ca3af';g.lineWidth=2;g.stroke();
  g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=3;rr(x0+S*.05,y0+S*.05,S*.9,S*.9,12);g.stroke();
  g.fillStyle='#9ca3af';for(const[bx,by]of[[.09,.09],[.91,.09],[.09,.91],[.91,.91]]){g.beginPath();g.arc(x0+S*bx,y0+S*by,S*.018,0,7);g.fill()}
  const pw=S*.62,ph=S*.12,px=cx-pw/2,py=y0+S*.12,br=g.createLinearGradient(px,py,px,py+ph);br.addColorStop(0,'#fde68a');br.addColorStop(1,'#a16207');g.fillStyle=br;rr(px,py,pw,ph,6);g.fill();
  logoRF(px+ph*.55,py+ph/2,ph*.9,'#422006','#7f1d1d');
  const tx=NM();let fs=ph*.5;g.font=`700 ${fs}px "Space Grotesk",sans-serif`;const w=g.measureText(tx).width,mw=pw-ph*1.3;if(w>mw){fs*=mw/w;g.font=`700 ${fs}px "Space Grotesk",sans-serif`}g.textAlign='center';g.textBaseline='middle';const tcx=px+ph*1.05+mw/2;g.fillStyle='rgba(255,255,255,.5)';g.fillText(tx,tcx,py+ph/2+1);g.fillStyle='#422006';g.fillText(tx,tcx,py+ph/2);
  g.fillStyle='#111827';g.beginPath();g.arc(cx,dy,dR*1.12,0,7);g.fill();
  g.save();g.translate(cx,dy);g.rotate(this.a);const dg=g.createRadialGradient(-dR*.3,-dR*.3,0,0,0,dR);dg.addColorStop(0,'#f3f4f6');dg.addColorStop(1,'#6b7280');g.fillStyle=dg;g.beginPath();g.arc(0,0,dR,0,7);g.fill();
  g.strokeStyle='#1f2937';for(let i=0;i<100;i++){const an=i/100*6.283,l=i%10?dR*.08:dR*.16;g.lineWidth=i%10?1:2;g.beginPath();g.moveTo(Math.cos(an)*dR*.96,Math.sin(an)*dR*.96);g.lineTo(Math.cos(an)*(dR*.96-l),Math.sin(an)*(dR*.96-l));g.stroke()}
  g.fillStyle='#1f2937';g.font=`700 ${dR*.13}px Inter,sans-serif`;for(let i=0;i<10;i++){g.save();g.rotate(i/10*6.283);g.fillText(String(i*10),0,-dR*.66);g.restore()}
  const kg=g.createRadialGradient(0,0,0,0,0,dR*.4);kg.addColorStop(0,'#d1d5db');kg.addColorStop(1,'#4b5563');g.fillStyle=kg;g.beginPath();g.arc(0,0,dR*.4,0,7);g.fill();g.restore();
  g.fillStyle='#ef4444';g.beginPath();g.moveTo(cx,dy-dR*1.02);g.lineTo(cx-7,dy-dR*1.15);g.lineTo(cx+7,dy-dR*1.15);g.fill();
  const hx=cx+S*.38;g.strokeStyle='#d1d5db';g.lineWidth=Math.max(4,S*.02);g.lineCap='round';const ha=this.fase?Math.PI/4:0;for(let i=0;i<3;i++){const an=ha+i/3*6.283;g.beginPath();g.moveTo(hx,dy);g.lineTo(hx+Math.cos(an)*S*.065,dy+Math.sin(an)*S*.065);g.stroke()}g.fillStyle='#9ca3af';g.beginPath();g.arc(hx,dy,S*.024,0,7);g.fill();
  g.restore()},
 ang(x,y){const[cx,cy,S]=this.geo();return Math.atan2(y-(cy+S*.08),x-cx)},
 down(x,y){this.dr=true;this.pa=this.ang(x,y)},
 move(x,y){if(!this.dr||dentro)return;const a=this.ang(x,y);let d=a-this.pa;if(d>Math.PI)d-=6.283;if(d<-Math.PI)d+=6.283;this.pa=a;this.a+=d;this.tic()},
 up(){this.dr=false},
 entrar(){return 2}
},
/* 5. Globos */
{nom:'Globos',ac:'#fb7185',bt:'#fff',title:'Tu nombre en globos',sub:'Revienta con el dedo los globos que no tienen letra.',pista:'Toca los globos sin letra para reventarlos',hk:'¡Qué fiesta!',
 music:{bpm:108,pad:.6,arp:2,kick:.8,hat:1,bass:1,tipoArp:'triangle'},
 cols:['#ef4444','#f97316','#eab308','#22c55e','#3b82f6','#a855f7','#ec4899'],
 init(){this.b=[];this.pt=[];for(let i=0;i<7;i++)this.suelto(Math.random()*H);this.lay()},
 resize(){this.init()},
 suelto(y){const r=18+Math.random()*14;this.b.push({x:Math.random()*W,y:y??H+40,r,c:this.cols[Math.floor(Math.random()*7)],ch:'',vy:-(25+Math.random()*30),ph:Math.random()*6,wg:0})},
 lay(){const cs=nombre.replace(/\s+/g,'').toUpperCase().slice(0,14).split(''),n=cs.length,a=avail(),old=this.b.filter(b=>b.ch);this.b=this.b.filter(b=>!b.ch);const per=n>7?Math.ceil(n/2):n,r=Math.min(30,W/(Math.max(per,1)*2.5));
  cs.forEach((c,i)=>{const row=n>7&&i>=per?1:0,k=row?i-per:i,cnt=row?n-per:per,tx=W/2+(k-(cnt-1)/2)*r*2.3,ty=a*(.42+row*.24),o=old[i];this.b.push({x:o?o.x:tx,y:o?o.y:H+40,tx,ty,r,c:this.cols[i%7],ch:c,vy:0,ph:i,wg:0})})},
 tipo(ch){this.lay();if(ch)pingM(PENX[10+ch.charCodeAt(0)%8],'sine',.07,.6)},
 frame(t,dt){const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#1e1b4b');bg.addColorStop(.55,'#6b21a8');bg.addColorStop(1,'#7c2d12');g.fillStyle=bg;g.fillRect(0,0,W,H);
  logoRF(W/2,avail()*.14,Math.min(64,W*.15),'#fff','#fde047');
  for(const b of this.b){b.ph+=dt;b.wg*=.92;if(b.ch){if(dentro&&t-tEnt>.5)b.y-=(40+b.r)*dt*(1+(t-tEnt));else{b.x+=(b.tx-b.x)*dt*3;b.y+=(b.ty+Math.sin(b.ph*1.5)*6-b.y)*dt*3}}else{b.y+=b.vy*dt;b.x+=Math.sin(b.ph)*.3;if(b.y<-80){b.y=H+40;b.x=Math.random()*W}}globo(b)}
  for(const q of this.pt){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=200*dt;q.l-=dt*.7;g.fillStyle=q.c;g.globalAlpha=Math.max(0,q.l);g.fillRect(q.x-3,q.y-2,6,4);g.globalAlpha=1}
  this.pt=this.pt.filter(q=>q.l>0)},
 confeti(x,y,n){for(let i=0;i<n;i++){const a=Math.random()*6.283,s=60+Math.random()*220;this.pt.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-80,l:1,c:this.cols[i%7]})}},
 down(x,y){for(let i=this.b.length-1;i>=0;i--){const b=this.b[i];if(Math.hypot(x-b.x,(y-b.y)/1.18)<b.r+6){if(!b.ch){this.b.splice(i,1);this.confeti(b.x,b.y,18);golpe(2500,.1,.7,'highpass');if(au())nota(420,A.c.currentTime,.12,'triangle',.08,A.sfx);setTimeout(()=>{if(S===this)this.suelto()},1200)}else{b.wg=1;if(au())nota(700+Math.random()*300,A.c.currentTime,.25,'sine',.08,A.sfx)}return}}},
 entrar(){for(let i=0;i<10;i++)this.suelto(H+40+i*30);this.confeti(W/2,avail()*.45,60);return .3}
},
/* 6. Casete */
{nom:'Casete',ac:'#fb923c',bt:'#1c0f05',title:'Tu nombre en un casete',sub:'Arrastra el dedo de lado a lado para rebobinar la cinta.',pista:'Arrastra de lado a lado para rebobinar',hk:'Lado A sonando',
 music:{bpm:96,pad:.8,arp:1,kick:1,hat:1,bass:1,tipoArp:'triangle'},
 init(){this.a=0;this.w=0;this.p=.55;this.dr=false},
 salir(){if(this.sq){this.sq.stop();this.sq=null}},
 geo(){const a=avail(),cw=Math.min(W*.88,(a-30)*1.58);return[W/2,a/2+10,cw,cw/1.58]},
 frame(t,dt){g.fillStyle='#160d08';g.fillRect(0,0,W,H);const[cx,cy,cw,ch]=this.geo(),x0=cx-cw/2,y0=cy-ch/2;
  const bg=g.createRadialGradient(cx,cy,0,cx,cy,cw);bg.addColorStop(0,'rgba(251,146,60,.18)');bg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=bg;g.fillRect(0,0,W,H);
  if(!this.dr){const tw=dentro?2.4:0;this.w+=(tw-this.w)*Math.min(1,dt*2)}this.a+=this.w*dt;this.p=cl(this.p+this.w*dt*.004,.15,.85);
  g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=30;g.shadowOffsetY=10;g.fillStyle='#27272a';rr(x0,y0,cw,ch,ch*.07);g.fill();g.restore();
  g.fillStyle='#52525b';for(const[sx,sy]of[[.03,.05],[.97,.05],[.03,.95],[.97,.95],[.5,.93]]){g.beginPath();g.arc(x0+cw*sx,y0+ch*sy,ch*.02,0,7);g.fill()}
  const lx=x0+cw*.06,ly=y0+ch*.07,lw=cw*.88,lh=ch*.56;g.fillStyle='#fef3c7';rr(lx,ly,lw,lh,ch*.03);g.fill();
  g.fillStyle='#f97316';g.fillRect(lx,ly+lh*.8,lw,lh*.09);g.fillStyle='#ef4444';g.fillRect(lx,ly+lh*.89,lw,lh*.07);
  logoRF(lx+ch*.09,ly+ch*.09,ch*.15,'#1c1917','#ef4444');
  g.fillStyle='#1c1917';g.font=`700 ${ch*.05}px "Space Grotesk",sans-serif`;g.textBaseline='middle';g.textAlign='right';g.fillText('LADO A · C60',lx+lw*.96,ly+ch*.06);
  const tx=NM();let fs=ch*.12;g.font=`${fs}px Pacifico,cursive`;const w=g.measureText(tx).width;if(w>lw*.62){fs*=lw*.62/w;g.font=`${fs}px Pacifico,cursive`}g.textAlign='center';g.fillStyle='#1e3a8a';g.fillText(tx,cx+lw*.06,ly+ch*.13);
  const ww=cw*.58,wh=ch*.2,wx=cx-ww/2,wy=ly+ch*.21;g.save();rr(wx,wy,ww,wh,wh*.25);g.fillStyle='#0c0a09';g.fill();g.clip();
  for(const[k,s]of[[-1,this.p],[1,1-this.p]]){g.fillStyle='#4a2511';g.beginPath();g.arc(cx+k*cw*.2,wy+wh/2,ch*(.07+.1*s),0,7);g.fill()}g.restore();
  for(const k of[-1,1]){const rx=cx+k*cw*.2,ry=wy+wh/2,hr=ch*.065;g.save();g.translate(rx,ry);g.rotate(this.a*(k<0?1:1));g.fillStyle='#e7e5e4';g.beginPath();g.arc(0,0,hr,0,7);g.fill();g.fillStyle='#27272a';g.beginPath();g.arc(0,0,hr*.55,0,7);g.fill();g.fillStyle='#e7e5e4';for(let i=0;i<6;i++){g.rotate(Math.PI/3);g.fillRect(-hr*.1,-hr*.58,hr*.2,hr*.22)}g.restore()}
  g.fillStyle='#3f3f46';g.beginPath();g.moveTo(x0+cw*.18,y0+ch);g.lineTo(x0+cw*.24,y0+ch*.76);g.lineTo(x0+cw*.76,y0+ch*.76);g.lineTo(x0+cw*.82,y0+ch);g.fill();
  g.fillStyle='#18181b';for(const k of[-1,1]){g.beginPath();g.arc(cx+k*cw*.17,y0+ch*.87,ch*.035,0,7);g.fill()}},
 down(x){this.dr=true;this.lx=x;this.lt=performance.now();if(!this.sq)this.sq=oscLoop('sawtooth',200,1400)},
 move(x){if(!this.dr)return;const now=performance.now(),dt=Math.max(.008,(now-this.lt)/1000),v=(x-this.lx)/dt;this.lx=x;this.lt=now;this.w=v*.03;if(this.sq)this.sq.set(150+Math.min(1500,Math.abs(v)*.9),Math.min(.05,Math.abs(v)*.00012))},
 up(){this.dr=false;if(this.sq)this.sq.set(150,0)},
 entrar(){golpe(2600,.05,.6,'bandpass');return .3}
},
/* 7. Péndulo de Newton */
{nom:'Péndulo',ac:'#cbd5e1',bt:'#0f172a',title:'Tu nombre en movimiento',sub:'Jala la primera o la última esfera hacia afuera y suéltala.',pista:'Arrastra una esfera de la orilla hacia afuera',hk:'En movimiento',
 music:{bpm:84,pad:1,arp:1},
 init(){this.th=[0,0,0,0,0];this.w=[0,0,0,0,0];this.dg=-1},
 geo(){const a=avail(),r=Math.min(W*.075,a*.075),L=a*.48;return[W/2,a*.26,r,L]},
 frame(t,dt){const bg=g.createRadialGradient(W/2,H*.3,0,W/2,H*.3,Math.max(W,H));bg.addColorStop(0,'#1e293b');bg.addColorStop(1,'#020617');g.fillStyle=bg;g.fillRect(0,0,W,H);
  const[cx,y0,r,L]=this.geo(),th=this.th,w=this.w,x0=i=>cx+(i-2)*2*r,n=8,h=dt/n;
  for(let s=0;s<n;s++){for(let i=0;i<5;i++){if(i===this.dg)continue;w[i]+=-14*Math.sin(th[i])*h;w[i]*=.9996;th[i]+=w[i]*h}
   for(let i=0;i<4;i++){const xa=x0(i)+L*Math.sin(th[i]),xb=x0(i+1)+L*Math.sin(th[i+1]);if(xb-xa<2*r-.01){const va=w[i]*Math.cos(th[i]),vb=w[i+1]*Math.cos(th[i+1]);if(va>vb){const tmp=w[i];w[i]=w[i+1];w[i+1]=tmp;const rel=Math.abs(va-vb);if(rel>.15&&au())nota(2200+i*150,A.c.currentTime,.08,'triangle',Math.min(.12,rel*.08),A.sfx)}}}}
  logoRF(cx,y0*.58,Math.min(52,y0*.5),'#e2e8f0');
  const bw=6*r,bot=y0+L+r*1.6;g.strokeStyle='#94a3b8';g.lineCap='round';g.lineWidth=5;g.beginPath();g.moveTo(cx-bw,y0);g.lineTo(cx+bw,y0);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(cx-bw,y0);g.lineTo(cx-bw,bot);g.moveTo(cx+bw,y0);g.lineTo(cx+bw,bot);g.stroke();g.fillStyle='#475569';rr(cx-bw-20,bot,bw*2+40,10,5);g.fill();
  const cs=(nombre.replace(/\s+/g,'').toUpperCase()+'     ').slice(0,5);
  for(let i=0;i<5;i++){const bx=x0(i)+L*Math.sin(th[i]),by=y0+L*Math.cos(th[i]);g.strokeStyle='rgba(203,213,225,.6)';g.lineWidth=1;g.beginPath();g.moveTo(x0(i)-r*.5,y0);g.lineTo(bx,by);g.lineTo(x0(i)+r*.5,y0);g.stroke();
   const gr=g.createRadialGradient(bx-r*.35,by-r*.4,r*.1,bx,by,r);gr.addColorStop(0,'#ffffff');gr.addColorStop(.35,'#cbd5e1');gr.addColorStop(1,'#334155');g.fillStyle=gr;g.beginPath();g.arc(bx,by,r,0,7);g.fill();
   if(cs[i]!==' '){g.fillStyle='#0f172a';g.font=`800 ${r*.85}px Inter,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(cs[i],bx,by+1)}}},
 down(x,y){const[cx]=this.geo();this.dg=x<cx?0:4;this.w[this.dg]=0;this.move(x,y)},
 move(x){if(this.dg<0||!P.down)return;const[cx,,r,L]=this.geo(),i=this.dg,xa=cx+(i-2)*2*r;let s=cl((x-xa)/L,-.85,.85);s=i===0?Math.min(0,s):Math.max(0,s);this.th[i]=Math.asin(s);this.w[i]=0},
 up(){this.dg=-1},
 entrar(){this.dg=-1;this.th[0]=-.75;this.w[0]=0;return .2}
},
/* 8. Telón de teatro */
{nom:'Telón',ac:'#facc15',bt:'#1c1200',title:'Abre el telón',sub:'Arrastra el dedo de lado a lado para abrir la cortina.',pista:'',hk:'¡Función de estreno!',
 music:{bpm:92,pad:1,arp:1,bass:1,kick:.5,tipoArp:'triangle'},
 init(){this.o=0;this.dr=false},
 salir(){if(this.sw){this.sw.stop();this.sw=null}},
 frame(t,dt){const top=70,a=avail();g.fillStyle='#0a0506';g.fillRect(0,0,W,H);
  const fl=g.createLinearGradient(0,a*.7,0,H);fl.addColorStop(0,'#2a1a0e');fl.addColorStop(1,'#0c0704');g.fillStyle=fl;g.fillRect(0,a*.7,W,H);
  const sx=W/2+(dentro&&!RM?Math.sin((t-tEnt)*1.2)*W*.2:0);g.globalCompositeOperation='lighter';const sp=g.createRadialGradient(sx,a*.75,0,sx,a*.75,W*.55);sp.addColorStop(0,'rgba(255,240,200,.45)');sp.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=sp;g.beginPath();g.moveTo(sx-20,top);g.lineTo(sx+20,top);g.lineTo(sx+W*.45,a*.95);g.lineTo(sx-W*.45,a*.95);g.closePath();g.fill();g.globalCompositeOperation='source-over';
  logoRF(W/2,a*.5,Math.min(W*.3,140),'#fde68a','#ef4444');g.fillStyle='#fef3c7';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${Math.min(W*.05,20)}px Inter,sans-serif`;g.fillText('presenta',W/2,a*.5+Math.min(W*.3,140)*.42);
  if(!this.dr){const tg=dentro?1:0;this.o+=(tg-this.o)*Math.min(1,dt*(dentro?1.2:2.5))}
  const lw=W/2*(1-.88*this.o),N=14,swd=lw/N;for(const side of[0,1])for(let i=0;i<N;i++){const x=side?W-lw+i*swd:i*swd,gr=g.createLinearGradient(x,0,x+swd,0);gr.addColorStop(0,'#4c0519');gr.addColorStop(.5,'#be123c');gr.addColorStop(1,'#4c0519');g.fillStyle=gr;g.fillRect(x-.5,top,swd+1,H-top)}
  g.fillStyle='#881337';g.fillRect(0,top,W,34);g.fillStyle='#be123c';for(let x=0;x<W;x+=40){g.beginPath();g.arc(x+20,top+34,20,0,Math.PI);g.fill()}g.fillStyle='#eab308';g.fillRect(0,top+30,W,3);
  g.fillStyle='#111';g.fillRect(0,0,W,top);const tx=NM().toUpperCase();let fs=30;g.font=`800 ${fs}px "Space Grotesk",sans-serif`;const w=g.measureText(tx).width;if(w>W*.78){fs*=W*.78/w;g.font=`800 ${fs}px "Space Grotesk",sans-serif`}g.save();g.shadowColor='#facc15';g.shadowBlur=14;g.fillStyle='#fde68a';g.textAlign='center';g.fillText(tx,W/2,top/2+2);g.restore();
  const nb=Math.floor(W/18);for(let i=0;i<nb;i++){const on=(Math.floor(t*6)+i)%3===0;for(const by of[8,top-8]){g.fillStyle=on?'#fde047':'#713f12';g.beginPath();g.arc(9+i*18,by,3.5,0,7);g.fill()}}},
 down(x){this.dr=true;this.sx=x;this.o0=this.o;if(!this.sw)this.sw=ruidoLoop('lowpass',900,.5,0)},
 move(x){if(!this.dr)return;const o=cl(this.o0+Math.abs(x-this.sx)/(W*.6),0,dentro?1:.75);if(this.sw)this.sw.set(Math.min(.15,Math.abs(o-this.o)*8));this.o=o},
 up(){this.dr=false;if(this.sw)this.sw.set(0)},
 entrar(){if(au()){const c=A.c;for(let k=0;k<70;k++){const t=c.currentTime+.3+Math.random()*2.4,s=c.createBufferSource();s.buffer=A.ru;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=1500+Math.random()*1500;const gn=c.createGain();gn.gain.setValueAtTime(.12,t);gn.gain.exponentialRampToValueAtTime(.001,t+.05);s.connect(f);f.connect(gn);gn.connect(A.sfx);s.start(t,Math.random()*.5);s.stop(t+.06)}}return .5}
},
/* 9. Esfera de plasma */
{nom:'Plasma',ac:'#c084fc',bt:'#1e0b33',title:'Toca la esfera de energía',sub:'Los rayos siguen tu dedo.',pista:'Toca la esfera o mueve el dedo cerca de ella',hk:'Energía al máximo',
 music:{bpm:100,pad:.8,arp:2,kick:.8,hat:1,bass:1,tipoArp:'square',lp:1600},
 init(){this.b=Array.from({length:10},(_,i)=>({a:i/10*6.283+Math.random(),s:Math.random()*10}));this.fx=0},
 salir(){if(this.bz){this.bz.stop();this.bz=null}},
 geo(){const a=avail(),R=Math.min(W*.34,a*.33);return[W/2,a*.44,R]},
 rayo(cx,cy,ex,ey,amp,col,wd){const n=14,pts=[[cx,cy]],dx=ex-cx,dy=ey-cy,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;for(let i=1;i<n;i++){const u=i/n,o=(Math.random()-.5)*amp*Math.sin(u*Math.PI);pts.push([cx+dx*u+nx*o,cy+dy*u+ny*o])}pts.push([ex,ey]);
  for(const[lw,al]of[[wd*4,.12],[wd,.9]]){g.strokeStyle=col.replace('A',al);g.lineWidth=lw;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}},
 frame(t,dt){g.fillStyle='#05010f';g.fillRect(0,0,W,H);const[cx,cy,R]=this.geo();this.fx*=.94;
  const glow=g.createRadialGradient(cx,cy,0,cx,cy,R*1.8);glow.addColorStop(0,`rgba(168,85,247,${.25+this.fx*.3})`);glow.addColorStop(1,'rgba(168,85,247,0)');g.fillStyle=glow;g.fillRect(0,0,W,H);
  g.fillStyle='#111';g.beginPath();g.moveTo(cx-R*.55,cy+R*.9);g.lineTo(cx+R*.55,cy+R*.9);g.lineTo(cx+R*.8,cy+R*1.5);g.lineTo(cx-R*.8,cy+R*1.5);g.closePath();g.fill();
  logoRF(cx-R*.42,cy+R*1.22,R*.34,'#e9d5ff','#f472b6');
  const tx=NM();let fs=R*.15;g.font=`700 ${fs}px "Space Grotesk",sans-serif`;const w=g.measureText(tx).width;if(w>R*.8){fs*=R*.8/w;g.font=`700 ${fs}px "Space Grotesk",sans-serif`}g.save();g.shadowColor='#c084fc';g.shadowBlur=10;g.fillStyle='#f3e8ff';g.textAlign='center';g.textBaseline='middle';g.fillText(tx,cx+R*.18,cy+R*1.22);g.restore();
  g.fillStyle='rgba(30,10,50,.5)';g.beginPath();g.arc(cx,cy,R,0,7);g.fill();
  let ta=null;if(P.on&&Math.hypot(P.x-cx,P.y-cy)<R*2.2)ta=Math.atan2(P.y-cy,P.x-cx);
  g.globalCompositeOperation='lighter';g.lineCap='round';g.lineJoin='round';
  const amp=R*(.18+this.fx*.2)*(RM?.5:1),col=dentro?'rgba(125,211,252,A)':'rgba(244,114,182,A)';
  this.b.forEach((b,i)=>{b.s+=dt;let an=b.a+(RM?0:Math.sin(b.s*.7+i)*.6);const pull=ta!==null&&i<5;if(pull)an=ta+(i-2)*.05;this.rayo(cx,cy,cx+Math.cos(an)*R*.97,cy+Math.sin(an)*R*.97,amp,col,pull?2.4:1.5)});
  if(ta!==null){const ex=cx+Math.cos(ta)*R,ey=cy+Math.sin(ta)*R,sp=g.createRadialGradient(ex,ey,0,ex,ey,R*.25);sp.addColorStop(0,'rgba(255,255,255,.9)');sp.addColorStop(1,'rgba(244,114,182,0)');g.fillStyle=sp;g.fillRect(ex-R*.25,ey-R*.25,R*.5,R*.5)}
  const core=g.createRadialGradient(cx,cy,0,cx,cy,R*.16);core.addColorStop(0,'#fff');core.addColorStop(.5,dentro?'#7dd3fc':'#f0abfc');core.addColorStop(1,'rgba(168,85,247,0)');g.fillStyle=core;g.beginPath();g.arc(cx,cy,R*.16,0,7);g.fill();
  g.globalCompositeOperation='source-over';g.strokeStyle='rgba(233,213,255,.35)';g.lineWidth=2;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=R*.05;g.beginPath();g.arc(cx,cy,R*.86,-2.6,-1.9);g.stroke();
  if(this.bz)this.bz.set(70+Math.random()*30,P.down?.05:0)},
 down(){if(!this.bz)this.bz=oscLoop('sawtooth',80,600);this.fx=.6},
 entrar(){this.fx=1;golpe(4000,.3,.5,'highpass');return .3}
},
/* 10. Carta de invitación */
{nom:'Carta',ac:'#ef4444',bt:'#fff',title:'Tienes una invitación',sub:'Toca el sello o levanta la solapa con el dedo.',pista:'Toca el sello de cera',hk:'Invitación abierta',
 music:{bpm:74,pad:1,arp:1,tipoArp:'triangle'},
 init(){this.f=1;this.s=0;this.wb=0;this.rt=false;this.pz=[];this.dr=false},
 geo(){const a=avail(),ew=Math.min(W*.84,(a-20)/1.6*1.5),eh=ew/1.5,ey=(a-eh*1.6)/2+eh*.6+10;return[W/2,ew,eh,W/2-ew/2,ey]},
 frame(t,dt){const bg=g.createRadialGradient(W/2,H*.35,0,W/2,H*.35,Math.max(W,H)*.8);bg.addColorStop(0,'#134e4a');bg.addColorStop(1,'#042f2e');g.fillStyle=bg;g.fillRect(0,0,W,H);
  const[cx,ew,eh,ex,ey]=this.geo();
  if(dentro){if(t-tEnt>.3)this.f=Math.max(-.85,this.f-dt*2.2);if(this.f<=-.8)this.s=Math.min(1,this.s+dt*.9)}else if(!this.dr)this.f+=(1-this.f)*Math.min(1,dt*6);
  this.wb*=.9;const fy=ey+eh*.55*this.f;
  const solapa=()=>{g.fillStyle='#e7dcc4';g.beginPath();g.moveTo(ex,ey);g.lineTo(ex+ew,ey);g.lineTo(cx,fy);g.closePath();g.fill();g.strokeStyle='rgba(120,90,50,.35)';g.lineWidth=1;g.stroke()};
  g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=30;g.shadowOffsetY=12;g.fillStyle='#d9ccb0';g.fillRect(ex,ey,ew,eh);g.restore();
  if(this.f<0)solapa();
  const lw=ew*.9,lh=eh*.92,lx=cx-lw/2,ly=ey+eh*.05-this.s*eh*.7;g.fillStyle='#fffdf7';g.fillRect(lx,ly,lw,lh);
  logoRF(cx,ly+lh*.16,lh*.22,'#7f1d1d','#ef4444');
  const tx=nombre.trim()||'Visitante';let fs=eh*.15;g.font=`${fs}px Pacifico,cursive`;const w=g.measureText(tx).width;if(w>lw*.85)fs*=lw*.85/w;
  g.fillStyle='#1f2937';g.textAlign='center';g.textBaseline='middle';g.font=`500 ${eh*.055}px Inter,sans-serif`;g.fillText('Hola,',cx,ly+lh*.34);g.font=`${fs}px Pacifico,cursive`;g.fillText(tx,cx,ly+lh*.5);
  g.font=`500 ${eh*.05}px Inter,sans-serif`;g.fillText('te damos la bienvenida a RF Studio',cx,ly+lh*.68);
  g.fillStyle='#eadfc6';g.beginPath();g.moveTo(ex,ey);g.lineTo(cx,ey+eh*.55);g.lineTo(ex+ew,ey);g.lineTo(ex+ew,ey+eh);g.lineTo(ex,ey+eh);g.closePath();g.fill();g.strokeStyle='rgba(120,90,50,.3)';g.lineWidth=1;g.beginPath();g.moveTo(ex,ey+eh);g.lineTo(cx,ey+eh*.5);g.lineTo(ex+ew,ey+eh);g.stroke();
  g.fillStyle='#1e3a8a';g.textAlign='left';let f2=eh*.09;g.font=`${f2}px Pacifico,cursive`;const pt='Para: '+NM();const w2=g.measureText(pt).width;if(w2>ew*.5){f2*=ew*.5/w2;g.font=`${f2}px Pacifico,cursive`}g.fillText(pt,ex+ew*.45,ey+eh*.84);
  if(this.f>=0)solapa();
  if(!this.rt){const sr=eh*.11;g.save();g.translate(cx,fy);g.rotate(Math.sin(t*30)*this.wb*.25);const sg=g.createRadialGradient(-sr*.3,-sr*.3,0,0,0,sr);sg.addColorStop(0,'#ef4444');sg.addColorStop(1,'#7f1d1d');g.fillStyle=sg;g.beginPath();for(let i=0;i<=24;i++){const an=i/24*6.283,rr2=sr*(1+.07*Math.sin(i*2.7));i?g.lineTo(Math.cos(an)*rr2,Math.sin(an)*rr2):g.moveTo(rr2,0)}g.fill();logoRF(0,0,sr*1.35,'#fecaca','#fecaca');g.restore()}
  for(const q of this.pz){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=500*dt;q.l-=dt*.8;g.fillStyle='#991b1b';g.globalAlpha=Math.max(0,q.l);g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill();g.globalAlpha=1}this.pz=this.pz.filter(q=>q.l>0)},
 down(x,y){const[cx,,eh,,ey]=this.geo(),fy=ey+eh*.55*this.f;if(!this.rt&&Math.hypot(x-cx,y-fy)<eh*.16){this.wb=1;golpe(400,.08,.5);if(au())nota(180,A.c.currentTime,.1,'sine',.15,A.sfx)}this.dr=true;this.y0=y;this.f0=this.f},
 move(x,y){if(!this.dr||dentro)return;const[,,eh]=this.geo();this.f=cl(this.f0-(this.y0-y)/(eh*.5),.7,1)},
 up(){this.dr=false},
 entrar(){const[cx,,eh,,ey]=this.geo(),fy=ey+eh*.55*this.f;this.rt=true;for(let i=0;i<12;i++){const a=Math.random()*6.283,s=80+Math.random()*160;this.pz.push({x:cx,y:fy,vx:Math.cos(a)*s,vy:Math.sin(a)*s-120,r:2+Math.random()*4,l:1})}golpe(1500,.15,.6,'bandpass');pingM(PENX[12],'sine',.1,2,.8);pingM(PENX[14],'sine',.08,2,1);return 1.2}
}
];

/* ---------- Las propuestas anteriores ---------- */
const ESC=[
{nom:'Estudio',tag:'mejorada',ac:'#ef4444',title:'Hola.',sub:'Antes de pasar, ¿cómo te llamas?',pista:'Arrastra el dedo por los hilos: suenan como un arpa',hk:'Te damos la bienvenida',sinMarca:1,
 music:{bpm:72,pad:1,arp:1},
 extra:'<svg class="logo" viewBox="0 0 100 100" aria-hidden="true"><path d="M66 20H20v60h60V34"/><path class="r" d="M72 20h8v8"/><text x="50" y="61" text-anchor="middle">RF</text></svg>',
 init(){this.sx=W/2;this.sy=H*.5;this.last=-1;this.n=40},
 fila(y){return Math.floor((y-H*.2)/(H*.75/this.n))},
 frame(t){g.fillStyle='#0b0b0e';g.fillRect(0,0,W,H);
  const tx=P.on?P.x:W/2+(RM?0:Math.sin(t*.5)*W*.25),ty=P.on?P.y:H*.5+(RM?0:Math.cos(t*.37)*H*.08);
  this.sx+=(tx-this.sx)*.1;this.sy+=(ty-this.sy)*.1;
  const R=Math.max(W,H)*.55,gr=g.createRadialGradient(this.sx,this.sy,0,this.sx,this.sy,R);gr.addColorStop(0,'rgba(239,68,68,.26)');gr.addColorStop(1,'rgba(239,68,68,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  const n=this.n,top=H*.2,gap=H*.75/n,e=dentro?Math.min(1,(t-tEnt)/1.4):0;
  for(let i=0;i<n;i++){const y0=top+i*gap,dy=y0-this.sy,near=Math.exp(-dy*dy/6000);g.beginPath();
   for(let x=0;x<=W+8;x+=8){const dx=x-this.sx,f=Math.exp(-(dx*dx+dy*dy)/12000),y=y0+f*34*(dy<0?-1:1)+(RM?0:Math.sin(x*.013+t*1.3+i*.4)*(1.5+e*5));x?g.lineTo(x,y):g.moveTo(x,y)}
   const a=.14+.55*near,c=Math.round(228-160*e);g.strokeStyle=`rgba(${Math.round(228+11*e)},${c},${c},${a+.3*e})`;g.lineWidth=near>.5?1.4:1;g.stroke()}
  if(e>0&&e<1){const x=e*(W+120);const lg=g.createLinearGradient(x-120,0,x,0);lg.addColorStop(0,'rgba(239,68,68,0)');lg.addColorStop(1,'rgba(255,210,210,.45)');g.fillStyle=lg;g.fillRect(x-120,top,120,H*.75)}
 },
 down(x,y){this.last=this.fila(y)},
 move(x,y){const i=this.fila(y);if(P.down&&i!==this.last&&i>=0&&i<this.n&&this.last>=0)pingM(PENX[Math.round((this.n-1-i)/(this.n-1)*(PENX.length-1))],'triangle',.09,1.6);this.last=i},
 entrar(){for(let k=0;k<12;k++)pingM(PENX[k+4],'triangle',.07,1.8,k*.05);return .6}
},
{nom:'Constelación',tag:'mejorada',ac:'#fde68a',bt:'#1e1b4b',title:'Cada letra enciende una estrella',sub:'Escribe tu nombre y toca el cielo.',pista:'Toca el cielo: las estrellas se unen a tu dedo',hk:'Tu constelación',
 music:{bpm:92,pad:1,arp:2},
 init(){this.st=Array.from({length:180},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random()*.9+.1,f:Math.random()*6}));this.nm=[];this.fx=[];this.fug=[];this.nf=0;this.lay()},
 resize(){this.init()},
 lay(){const cs=nombre.replace(/\s+/g,'').toUpperCase().slice(0,14).split(''),n=cs.length,old=this.nm||[],a=avail();
  this.nm=cs.map((c,i)=>{const u=n>1?i/(n-1):.5;return{c,x:W*(n>1?.1+u*.8:.5),y:a*(.22+hash(c,i)*.42)-Math.sin(u*Math.PI)*a*.08,b:old[i]&&old[i].c===c?old[i].b:T}})},
 tipo(ch){this.lay();if(ch)pingM(PENX[8+ch.charCodeAt(0)%10],'sine',.1,2.2)},
 frame(t,dt){const gr=g.createRadialGradient(W/2,H*.3,0,W/2,H*.3,Math.max(W,H)*.9);gr.addColorStop(0,'#1e293b');gr.addColorStop(1,'#020617');g.fillStyle=gr;g.fillRect(0,0,W,H);
  const ox=P.on?P.x-W/2:0,oy=P.on?P.y-H/2:0;
  for(const s of this.st){if(!RM){s.x-=s.z*8*dt;if(s.x<-5)s.x=W+5}const x=s.x-ox*s.z*.04,y=s.y-oy*s.z*.04;let a=.35+.5*Math.abs(Math.sin(t*.8+s.f)),r=s.z*1.5;
   if(P.on){const d=Math.hypot(x-P.x,y-P.y);if(d<130){const k=1-d/130;g.strokeStyle=`rgba(253,230,138,${k*.45})`;g.lineWidth=.8;g.beginPath();g.moveTo(x,y);g.lineTo(P.x,P.y);g.stroke();a=Math.min(1,a+k);r+=k*1.5}}
   g.fillStyle=`rgba(226,232,240,${a})`;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  if(dentro&&!RM&&t>this.nf){this.nf=t+.5+Math.random()*.8;this.fug.push({x:Math.random()*W*1.2,y:Math.random()*H*.4,l:1})}
  for(const f of this.fug){f.x-=600*dt;f.y+=300*dt;f.l-=dt*1.2;const lg=g.createLinearGradient(f.x,f.y,f.x+90,f.y-45);lg.addColorStop(0,`rgba(255,255,255,${Math.max(0,f.l)})`);lg.addColorStop(1,'rgba(255,255,255,0)');g.strokeStyle=lg;g.lineWidth=2;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x+90,f.y-45);g.stroke()}
  this.fug=this.fug.filter(f=>f.l>0);
  for(const f of this.fx){f.l-=dt;g.strokeStyle=`rgba(253,230,138,${Math.max(0,f.l)})`;g.lineWidth=1.5;g.beginPath();g.arc(f.x,f.y,(1-f.l)*60,0,7);g.stroke()}
  this.fx=this.fx.filter(f=>f.l>0);
  const nm=this.nm,e=dentro?Math.min(1,(t-tEnt)/1.6):0;
  if(nm.length>1){g.save();g.setLineDash(dentro?[]:[4,6]);g.strokeStyle=`rgba(253,230,138,${.45+.5*e})`;g.lineWidth=1.2+e*1.3;g.beginPath();g.moveTo(nm[0].x,nm[0].y);const L=dentro?e*(nm.length-1):nm.length-1;
   for(let i=1;i<nm.length;i++){if(i<=L)g.lineTo(nm[i].x,nm[i].y);else{const u=L-(i-1);if(u>0)g.lineTo(nm[i-1].x+(nm[i].x-nm[i-1].x)*u,nm[i-1].y+(nm[i].y-nm[i-1].y)*u);break}}g.stroke();g.restore()}
  g.textAlign='center';g.textBaseline='middle';
  for(const s of nm){const a=Math.min(1,(t-s.b)*3),r=20*a*(1+.12*Math.sin(t*3+s.x))*(1+e*.3);if(r<=0)continue;const gg=g.createRadialGradient(s.x,s.y,0,s.x,s.y,r*1.8);gg.addColorStop(0,'rgba(255,248,220,.95)');gg.addColorStop(.35,'rgba(253,230,138,.55)');gg.addColorStop(1,'rgba(253,230,138,0)');g.fillStyle=gg;g.beginPath();g.arc(s.x,s.y,r*1.8,0,7);g.fill();if(a>.3){g.fillStyle='#1e1b4b';g.font='800 15px Inter,sans-serif';g.fillText(s.c,s.x,s.y+1)}}
 },
 down(x,y){this.fx.push({x,y,l:1});pingM(PENX[cl(Math.round((1-y/H)*(PENX.length-1)),0,PENX.length-1)],'sine',.1,2)},
 entrar(){this.nm.forEach((s,k)=>pingM(PENX[8+s.c.charCodeAt(0)%10],'sine',.08,2,k*.11));return .5}
},
{nom:'Ecualizador',tag:'mejorada',ac:'#ef4444',ft:'"Space Grotesk"',title:'Su nombre le da play a la página',sub:'Toque alrededor del círculo: cada punto es una nota.',pista:'Toque alrededor del círculo · cada letra es un golpe de batería',hk:'Sonando ahora',
 music:{bpm:104,pad:.7,arp:1,kick:1,hat:1,bass:1,tipoArp:'square',lp:2200},
 init(){this.v=new Float32Array(72);this.rp=[];this.pulse=0},
 geo(){const a=avail(),R=Math.min(W*.22,a*.2);return[W/2,a/2+12,R]},
 frame(t,dt){g.fillStyle='#09090b';g.fillRect(0,0,W,H);const[cx,cy,R]=this.geo(),n=72,v=this.v;
  const bg=g.createRadialGradient(cx,cy,0,cx,cy,R*3.4);bg.addColorStop(0,`rgba(127,29,29,${.45+this.pulse*.4})`);bg.addColorStop(1,'rgba(9,9,11,0)');g.fillStyle=bg;g.fillRect(0,0,W,H);
  let fd=null;if(M.on&&A.an){A.an.getByteFrequencyData(A.fd);fd=A.fd}
  for(let i=0;i<n;i++){const j=i<n/2?i:n-1-i,tg=fd?fd[Math.floor(j/(n/2)*70)+2]/255:.12+(RM?0:.08*Math.sin(t*2+i*.5));v[i]=Math.max(tg,v[i]*.92)}
  this.pulse*=.9;g.lineCap='round';g.lineWidth=Math.max(2,R*2*Math.PI/n*.55);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2-Math.PI/2,h=R*(.08+v[i]*1.1),c=Math.cos(a),s=Math.sin(a);g.strokeStyle=`hsl(${350+v[i]*30},90%,${55+v[i]*25}%)`;g.beginPath();g.moveTo(cx+c*(R+6),cy+s*(R+6));g.lineTo(cx+c*(R+6+h),cy+s*(R+6+h));g.stroke()}
  for(const r of this.rp){r.l-=dt*.9;g.strokeStyle=`rgba(252,165,165,${Math.max(0,r.l)})`;g.lineWidth=2;g.beginPath();g.arc(cx,cy,R+(1-r.l)*R*1.6,0,7);g.stroke()}
  this.rp=this.rp.filter(r=>r.l>0);
  let lv=0;if(fd){for(let i=0;i<16;i++)lv+=fd[i];lv/=16*255}
  const cr=R*(.92+lv*.12+this.pulse*.1);g.fillStyle='#18181b';g.beginPath();g.arc(cx,cy,cr,0,7);g.fill();g.strokeStyle='rgba(239,68,68,.7)';g.lineWidth=2;g.stroke();
  const tx=(nombre.trim()||'RF').toUpperCase();let fs=R*.5;g.font=`700 ${fs}px "Space Grotesk",sans-serif`;const w=g.measureText(tx).width;if(w>cr*1.6){fs*=cr*1.6/w;g.font=`700 ${fs}px "Space Grotesk",sans-serif`}g.fillStyle='#fafafa';g.textAlign='center';g.textBaseline='middle';g.fillText(tx,cx,cy);
 },
 down(x,y){const[cx,cy]=this.geo(),a=Math.atan2(y-cy,x-cx)+Math.PI/2,u=((a/(Math.PI*2))%1+1)%1,i=Math.floor(u*72);for(let k=-5;k<=5;k++){const j=(i+k+72)%72;this.v[j]=Math.max(this.v[j],.95-Math.abs(k)*.15)}this.rp.push({l:1});pingM(PENX[Math.floor(u*PENX.length)],'square',.045,.9)},
 tipo(ch){if(!ch||!au())return;bombo(A.c.currentTime,A.sfx);plat(A.c.currentTime,.06,A.sfx);this.pulse=1;for(let i=0;i<72;i++)this.v[i]=Math.max(this.v[i],.35+Math.random()*.3)},
 entrar(){this.pulse=1;this.rp.push({l:1});return 0}
},
{nom:'Vinilo',tag:'nueva',ac:'#f97316',ft:'"Space Grotesk"',title:'Pon a girar la página',sub:'Gira el disco con el dedo. Tu nombre va en la etiqueta.',pista:'Arrastra el disco en círculo para rayarlo como DJ',hk:'En el tornamesa',
 music:{bpm:98,pad:.6,arp:1,kick:1,hat:1,bass:1,tipoArp:'triangle'},
 init(){this.a=0;this.w=0;this.arm=0;this.drag=false},
 geo(){const a=avail(),R=Math.min(W*.36,a*.38);return[W/2-R*.12,Math.max(a/2+24,R+58),R]},
 frame(t,dt){g.fillStyle='#120c08';g.fillRect(0,0,W,H);const[cx,cy,R]=this.geo();
  const bg=g.createRadialGradient(cx,cy,R*.5,cx,cy,R*2.6);bg.addColorStop(0,'rgba(249,115,22,.2)');bg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=bg;g.fillRect(0,0,W,H);
  if(!this.drag){const tw=dentro&&this.arm>.9?3.49:0;this.w+=(tw-this.w)*Math.min(1,dt*1.5);this.a+=this.w*dt}
  this.arm+=((dentro?1:0)-this.arm)*Math.min(1,dt*2.2);
  g.fillStyle='#1c1917';g.beginPath();g.arc(cx,cy,R*1.06,0,7);g.fill();
  g.save();g.translate(cx,cy);g.rotate(this.a);
  g.fillStyle='#0a0a0a';g.beginPath();g.arc(0,0,R,0,7);g.fill();
  g.lineWidth=1;for(let r=R*.4;r<R*.98;r+=3){g.strokeStyle=`rgba(255,255,255,${.035+.03*Math.sin(r*.7)})`;g.beginPath();g.arc(0,0,r,0,7);g.stroke()}
  const L=R*.36;g.fillStyle='#ef4444';g.beginPath();g.arc(0,0,L,0,7);g.fill();
  logoRF(0,-L*.2,L*.95,'#fff','#fde047');g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';const tx=nombre.trim()||'Tu nombre';let fs=L*.2;g.font=`700 ${fs}px "Space Grotesk",sans-serif`;const w=g.measureText(tx).width;if(w>L*1.3){fs*=L*1.3/w;g.font=`700 ${fs}px "Space Grotesk",sans-serif`}g.fillText(tx,0,L*.5);
  g.restore();
  g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();const sh=g.createLinearGradient(cx-R,cy-R,cx+R,cy+R);sh.addColorStop(.3,'rgba(255,255,255,0)');sh.addColorStop(.5,'rgba(255,255,255,.09)');sh.addColorStop(.7,'rgba(255,255,255,0)');g.fillStyle=sh;g.fillRect(cx-R,cy-R,R*2,R*2);g.restore();
  const px=cx+R*1.03,py=cy-R*.95,an=Math.PI/2+this.arm*.4,len=R*1.35,hx=px+Math.cos(an)*len,hy=py+Math.sin(an)*len;
  g.strokeStyle='#d4d4d8';g.lineWidth=Math.max(4,R*.035);g.lineCap='round';g.beginPath();g.moveTo(px,py);g.lineTo(hx,hy);g.stroke();
  g.save();g.translate(hx,hy);g.rotate(an);g.fillStyle='#a1a1aa';g.fillRect(-R*.02,-R*.06,R*.14,R*.12);g.restore();
  g.fillStyle='#3f3f46';g.beginPath();g.arc(px,py,R*.11,0,7);g.fill();g.fillStyle='#d4d4d8';g.beginPath();g.arc(px,py,R*.04,0,7);g.fill();
 },
 ang(x,y){const[cx,cy]=this.geo();return Math.atan2(y-cy,x-cx)},
 down(x,y){this.drag=true;this.pa=this.ang(x,y);this.lt=performance.now();scratch(true)},
 move(x,y){if(!this.drag)return;const a=this.ang(x,y);let d=a-this.pa;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;this.pa=a;const now=performance.now(),dt=Math.max(.008,(now-this.lt)/1000);this.lt=now;this.a+=d;this.w=d/dt;scratchSet(this.w)},
 up(){if(this.drag){this.drag=false;scratch(false)}},
 entrar(){if(au()){const c=A.c,s=c.createBufferSource();s.buffer=A.ru;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=1200;const gn=c.createGain();gn.gain.setValueAtTime(.0001,c.currentTime);gn.gain.linearRampToValueAtTime(.12,c.currentTime+.9);gn.gain.exponentialRampToValueAtTime(.001,c.currentTime+2.2);s.connect(f);f.connect(gn);gn.connect(A.sfx);s.start();s.stop(c.currentTime+2.3)}return 1.1}
},
{nom:'Aurora',tag:'nueva',ac:'#34d399',bt:'#022c22',title:'Pinte el cielo con el dedo',sub:'Una aurora sobre el volcán. Cada letra lanza un destello.',pista:'Arrastre el dedo por el cielo',hk:'Bajo la aurora',
 music:{bpm:66,pad:1.2,arp:1},
 init(){this.st=Array.from({length:120},()=>({x:Math.random(),y:Math.random()*.6,r:Math.random()*1.3+.4}));this.tr=[];this.sp=[];this.gl=[];this.k=.55},
 col(){return['52,211,153','45,212,191','167,139,250','236,72,153','250,204,21'][Math.floor(Math.random()*5)]},
 frame(t,dt){const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#020617');bg.addColorStop(.6,'#0b1a2e');bg.addColorStop(1,'#1e1b4b');g.fillStyle=bg;g.fillRect(0,0,W,H);
  for(const s of this.st){g.fillStyle=`rgba(255,255,255,${.3+.4*Math.abs(Math.sin(t+s.x*40))})`;g.fillRect(s.x*W,s.y*H,s.r,s.r)}
  this.k+=((dentro?1:.55)-this.k)*dt;const m=RM?0:1;
  g.globalCompositeOperation='lighter';
  const B=[[H*.2,150,'52,211,153'],[H*.3,120,'45,212,191'],[H*.13,100,dentro?'236,72,153':'167,139,250']];
  B.forEach(([b,h,c],bi)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,`rgba(${c},0)`);gr.addColorStop(.6,`rgba(${c},.55)`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;
   for(let x=0;x<W;x+=4){let y=b+Math.sin(x*.008+t*.4*m+bi)*34+Math.sin(x*.021-t*.27*m+bi*2)*14,k=.35+.35*Math.sin(x*.03+t*.9*m+bi*3)+.2*Math.sin(x*.11-t*1.7*m);
    if(P.on){const dx=x-P.x,f=Math.exp(-dx*dx/9000);y+=(P.y-h*.6-y)*f*.7;k+=f*.8}
    k*=this.k;if(k<=.02)continue;g.globalAlpha=Math.min(1,k);g.save();g.translate(x,y);g.fillRect(0,0,4,h*(.7+.3*Math.sin(x*.05+t)));g.restore()}});
  g.globalAlpha=1;
  for(const p of this.tr){p.l-=dt*1.3;if(p.l<=0)continue;const r=18*p.l,gg=g.createRadialGradient(p.x,p.y,0,p.x,p.y,r);gg.addColorStop(0,`rgba(167,243,208,${p.l*.8})`);gg.addColorStop(1,'rgba(167,243,208,0)');g.fillStyle=gg;g.fillRect(p.x-r,p.y-r,r*2,r*2)}
  this.tr=this.tr.filter(p=>p.l>0);
  for(const s of this.sp){s.y+=s.vy*dt;s.vy+=70*dt;if(s.vy>-50){s.boom=1;for(let i=0;i<26;i++){const a=i/26*6.283;this.gl.push({x:s.x,y:s.y,vx:Math.cos(a)*95,vy:Math.sin(a)*95,l:1,c:s.c})}}else{g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(s.x,s.y,2.5,0,7);g.fill()}}
  this.sp=this.sp.filter(s=>!s.boom);
  for(const q of this.gl){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=40*dt;q.vx*=.98;q.l-=dt*.8;g.fillStyle=`rgba(${q.c},${Math.max(0,q.l)})`;g.fillRect(q.x-1.5,q.y-1.5,3,3)}
  this.gl=this.gl.filter(q=>q.l>0);
  g.globalCompositeOperation='source-over';
  const vy=Math.min(H*.56,avail()+20);g.fillStyle='#020617';g.beginPath();g.moveTo(0,H);g.lineTo(0,vy+H*.08);g.lineTo(W*.18,vy+H*.05);g.lineTo(W*.42,vy-H*.1);g.lineTo(W*.47,vy-H*.118);g.lineTo(W*.53,vy-H*.112);g.lineTo(W*.58,vy-H*.095);g.lineTo(W*.82,vy+H*.04);g.lineTo(W,vy+H*.06);g.lineTo(W,H);g.fill();
 },
 move(x,y){if(P.on)this.tr.push({x,y,l:1})},
 down(x,y){this.tr.push({x,y,l:1});pingM(PENX[cl(Math.round(x/W*(PENX.length-1)),0,PENX.length-1)],'sine',.09,2.4)},
 chispa(){this.sp.push({x:W*(.15+Math.random()*.7),y:Math.min(H*.55,avail()),vy:-280-Math.random()*90,c:this.col()})},
 tipo(ch){if(!ch)return;this.chispa();pingM(PENX[10+ch.charCodeAt(0)%8],'sine',.08,2)},
 entrar(){for(let i=0;i<6;i++)setTimeout(()=>{if(S===this&&dentro)this.chispa()},i*180);pingM(PENX[12],'sine',.1,3);return .3}
},
{nom:'Pase VIP',tag:'nueva',ac:'#e879f9',bt:'#2e1065',ft:'"Space Grotesk"',title:'Tu pase de acceso',sub:'Mueve el dedo por la pantalla para inclinar la tarjeta.',pista:'Mueve el dedo: la tarjeta brilla como un holograma',hk:'Acceso concedido',
 music:{bpm:112,pad:.7,arp:2,kick:1,hat:1,bass:1,tipoArp:'square',lp:1800},
 extra:'<div class="cardw"><div class="card" id="bv-card"><div class="cara"><div class="bri"></div><div class="c1"><b class="cb"><span class="cl"></span>RF STUDIO</b><i class="chip"></i></div><div><small>PASE DE ACCESO</small><div class="cn" id="bv-cn"></div></div><div class="c3"><span>Pase del día</span><span id="bv-cf"></span></div></div><div class="cara tras"><div class="bri"></div><span class="cl cl2"></span><small>ACCESO CONCEDIDO</small><div class="cn" id="bv-cn2"></div><span>Te damos la bienvenida a RF Studio</span></div></div></div>',
 init(){this.c=$('card');this.b=[...ex.querySelectorAll('.bri')];this.rx=0;this.ry=0;this.fl=0;this.pt=[];this.boom=0;$('cf').textContent=new Date().toLocaleDateString('es-CR',{day:'2-digit',month:'short',year:'numeric'});this.tipo('')},
 tipo(ch){$('cn').textContent=nombre.trim()||'Tu nombre';$('cn2').textContent=nombre.trim();if(ch)pingM(PENX[10+ch.charCodeAt(0)%8],'square',.035,.5)},
 frame(t,dt){g.fillStyle='#0a0612';g.fillRect(0,0,W,H);const m=RM?0:1;g.globalCompositeOperation='lighter';
  [[.2,.25,'168,85,247'],[.8,.35,'34,211,238'],[.5,.75,'236,72,153']].forEach(([x,y,c],i)=>{const X=W*(x+.08*m*Math.sin(t*.3+i*2)),Y=H*(y+.06*m*Math.cos(t*.25+i)),R=Math.max(W,H)*.45,gr=g.createRadialGradient(X,Y,0,X,Y,R);gr.addColorStop(0,`rgba(${c},.28)`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;g.fillRect(0,0,W,H)});
  g.globalCompositeOperation='source-over';g.strokeStyle='rgba(232,121,249,.12)';g.lineWidth=1;g.beginPath();for(let x=0;x<W;x+=32){g.moveTo(x,0);g.lineTo(x,H)}for(let y=(t*20*m)%32;y<H;y+=32){g.moveTo(0,y);g.lineTo(W,y)}g.stroke();
  const tx=P.on?(P.y/H-.35)*-40:m*Math.sin(t*.8)*6,ty=P.on?(P.x/W-.5)*50:m*Math.cos(t*.6)*10;
  this.rx+=(tx-this.rx)*.12;this.ry+=(ty-this.ry)*.12;this.fl+=((dentro?180:0)-this.fl)*Math.min(1,dt*4);
  this.c.style.transform=`rotateX(${this.rx.toFixed(2)}deg) rotateY(${(this.ry+this.fl).toFixed(2)}deg)`;
  const bp=`${50+this.ry*1.6}% ${50+this.rx*1.6}%`;this.b.forEach(b=>b.style.backgroundPosition=bp);
  if(this.boom){this.boom=0;const r=this.c.getBoundingClientRect(),q=cv.getBoundingClientRect(),cx=r.left-q.left+r.width/2,cy=r.top-q.top+r.height/2;for(let i=0;i<150;i++){const a=Math.random()*6.283,s=80+Math.random()*340;this.pt.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,h:Math.random()*360})}}
  for(const q of this.pt){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.97;q.vy=q.vy*.97+120*dt;q.l-=dt*.6;g.fillStyle=`hsla(${q.h},90%,70%,${Math.max(0,q.l)})`;g.fillRect(q.x-2,q.y-2,4,4)}
  this.pt=this.pt.filter(q=>q.l>0);
 },
 entrar(){this.boom=1;pingM(PENX[14],'sine',.12,2);pingM(PENX[17],'sine',.1,2,.12);return .2}
},
{nom:'Piano de luz',tag:'nueva',ac:'#f4f4f5',bt:'#0b0b0e',panel:'top',title:'Tu nombre también suena',sub:'Toca o desliza el dedo por las teclas. Cada letra que escribas es una nota.',pista:'',hk:'Esta es tu melodía',
 music:{bpm:88,pad:.8,arp:1,bass:1,tipoArp:'triangle'},
 init(){this.K=[];let w=0;const top=W<600?77:84;for(let m=60;m<top;m++){const n=m%12,neg=[1,3,6,8,10].includes(n);this.K.push({m,neg,w:neg?w-.5:w++,a:0})}this.NW=w;this.BL=this.K.filter(k=>!k.neg).map(k=>k.m);this.bm=[];this.last=-1;this.q=[]},
 resize(){this.init()},
 y0(){return Math.max(H*.5,Math.min(H-170,320))},
 geo(){const kw=W/this.NW,y0=this.y0(),h=H-y0-10;return[kw,y0,h]},
 key(x,y){const[kw,y0,h]=this.geo();if(y<y0-40)y=y0+h*.9;for(const k of this.K)if(k.neg&&y<y0+h*.62&&x>=(k.w+.5)*kw-kw*.31&&x<=(k.w+.5)*kw+kw*.31)return k;const i=cl(Math.floor(x/kw),0,this.NW-1);return this.K.find(k=>!k.neg&&k.w===i)},
 toca(k,c,v){if(!k)return;k.a=1;this.bm.push({k,l:1,c:c||''});pianoNota(k.m,v||.9)},
 ci(c){const L='abcdefghijklmnopqrstuvwxyz';let i=L.indexOf(c.toLowerCase().normalize('NFD')[0]);if(i<0)i=13;return this.BL[i%this.BL.length]},
 frame(t,dt){const[kw,y0,h]=this.geo();const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#09090b');bg.addColorStop(1,'#18181b');g.fillStyle=bg;g.fillRect(0,0,W,H);
  while(this.q.length&&this.q[0].t<=T){const n=this.q.shift();this.toca(this.K.find(k=>k.m===n.m),n.c,n.v)}
  g.globalCompositeOperation='lighter';g.textAlign='center';g.textBaseline='middle';
  for(const b of this.bm){b.l-=dt*.7;if(b.l<=0)continue;const cx=(b.k.w+.5)*kw,bw=b.k.neg?kw*.5:kw*.8,gr=g.createLinearGradient(0,y0,0,0);gr.addColorStop(0,`rgba(255,244,214,${b.l*.55})`);gr.addColorStop(1,'rgba(255,244,214,0)');g.fillStyle=gr;g.fillRect(cx-bw/2,0,bw,y0);
   if(b.c){g.fillStyle=`rgba(255,250,235,${b.l})`;g.font=`800 ${Math.min(32,kw*.9)}px Inter,sans-serif`;g.fillText(b.c,cx,y0-(1-b.l)*y0*.7-26)}}
  this.bm=this.bm.filter(b=>b.l>0);g.globalCompositeOperation='source-over';
  g.fillStyle='#7f1d1d';g.fillRect(0,y0-8,W,8);g.fillStyle='#ef4444';g.fillRect(0,y0-2,W,2);
  for(const k of this.K){k.a*=.9;if(k.neg)continue;const x=k.w*kw,d=k.a*3,gr=g.createLinearGradient(0,y0,0,y0+h);gr.addColorStop(0,k.a>.05?'#e7e5e4':'#f5f5f4');gr.addColorStop(1,k.a>.05?'#d6d3d1':'#fafaf9');g.fillStyle=gr;rr(x+1,y0+d,kw-2,h-d,6);g.fill();g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x+kw-1.5,y0,1.5,h);
   if(k.m%12===0){g.fillStyle='#a8a29e';g.font=`600 ${Math.min(12,kw*.4)}px Inter,sans-serif`;g.fillText('Do',x+kw/2,y0+h-18)}}
  for(const k of this.K){if(!k.neg)continue;const cx=(k.w+.5)*kw,bw=kw*.62,bh=h*.62,d=k.a*3,gr=g.createLinearGradient(0,y0,0,y0+bh);gr.addColorStop(0,'#27272a');gr.addColorStop(1,k.a>.05?'#3f3f46':'#09090b');g.fillStyle=gr;rr(cx-bw/2,y0-2+d,bw,bh-d,4);g.fill();g.fillStyle='rgba(255,255,255,.12)';g.fillRect(cx-bw/2+3,y0+bh-12,bw-6,4)}
  logoRF(W-34,y0-34,40,'#f4f4f5')},
 down(x,y){const k=this.key(x,y);this.last=k;this.toca(k)},
 move(x,y){if(!P.down)return;const k=this.key(x,y);if(k!==this.last){this.last=k;this.toca(k,'',.7)}},
 tipo(ch){if(ch&&/[a-zñáéíóú]/i.test(ch))this.toca(this.K.find(k=>k.m===this.ci(ch)),ch.toUpperCase())},
 entrar(){const cs=nombre.replace(/[^a-zñáéíóú]/gi,'').split('').slice(0,16);cs.forEach((c,k)=>this.q.push({t:T+.15+k*.28,m:this.ci(c),c:c.toUpperCase(),v:.85}));const te=T+.25+cs.length*.28;[60,64,67,72].forEach((m,i)=>this.q.push({t:te+i*.04,m,c:'',v:.7}));return .15+cs.length*.28+.6}
},
{nom:'Partículas',tag:'nueva',ac:'#a78bfa',bt:'#1e1b4b',ft:'"Space Grotesk"',title:'Su nombre, hecho de luz',sub:'Pase el dedo por las letras para deshacerlas.',pista:'Pase el dedo por las letras',hk:'Bienvenido',
 music:{bpm:96,pad:.8,arp:2,kick:.6,hat:1},
 init(){this.p=[];this.k=(this.k||0)+1;this.ret(nombre.trim()||'RF')},
 resize(){this.ret(dentro?'RF STUDIO':nombre.trim()||'RF')},
 ret(s){const oc=this.oc||(this.oc=document.createElement('canvas')),o=oc.getContext('2d'),w=oc.width=Math.max(1,Math.ceil(W)),h=oc.height=Math.max(1,Math.ceil(H)),a=avail();
  let fs=Math.min(a*.42,W*.5);o.font=`700 ${fs}px "Space Grotesk",sans-serif`;const tw=o.measureText(s).width;if(tw>W*.88){fs*=W*.88/tw;o.font=`700 ${fs}px "Space Grotesk",sans-serif`}
  o.fillStyle='#fff';o.textAlign='center';o.textBaseline='middle';o.fillText(s,W/2,a/2+10);
  const d=o.getImageData(0,0,w,h).data;let gap=Math.max(3,Math.round(fs/24)),pts;
  do{pts=[];for(let y=0;y<h;y+=gap)for(let x=0;x<w;x+=gap)if(d[(y*w+x)*4+3]>128)pts.push([x,y]);gap++}while(pts.length>1600);
  for(let i=pts.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pts[i],pts[j]]=[pts[j],pts[i]]}
  this.sz=Math.max(1.6,gap*.55);
  pts.forEach(([x,y],i)=>{let q=this.p[i];if(!q)q=this.p[i]={x:Math.random()*W,y:Math.random()*H,vx:0,vy:0};q.tx=x;q.ty=y});this.p.length=pts.length},
 tipo(){clearTimeout(this.tm);this.tm=setTimeout(()=>{if(S===this&&!dentro)this.ret(nombre.trim()||'RF')},120)},
 frame(t){g.fillStyle='rgba(8,6,20,.35)';g.fillRect(0,0,W,H);
  for(const q of this.p){q.vx+=(q.tx-q.x)*.05;q.vy+=(q.ty-q.y)*.05;if(P.on){const ex=q.x-P.x,ey=q.y-P.y,d2=ex*ex+ey*ey;if(d2<5000){const d=Math.sqrt(d2)||1,f=(5000-d2)/5000*4;q.vx+=ex/d*f;q.vy+=ey/d*f}}q.vx*=.84;q.vy*=.84;q.x+=q.vx;q.y+=q.vy}
  const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#a78bfa');gr.addColorStop(.5,'#f0abfc');gr.addColorStop(1,'#fdba74');g.fillStyle=gr;g.globalCompositeOperation='lighter';const s=this.sz;
  for(const q of this.p)g.fillRect(q.x-s/2,q.y-s/2,s,s);g.globalCompositeOperation='source-over'},
 down(x){pingM(PENX[cl(Math.round(x/W*(PENX.length-1)),0,PENX.length-1)],'sine',.07,1.2)},
 entrar(){for(const q of this.p){const a=Math.random()*6.283,s=10+Math.random()*28;q.vx+=Math.cos(a)*s;q.vy+=Math.sin(a)*s}const k=this.k;setTimeout(()=>{if(this.k===k&&dentro&&S===this)this.ret('RF STUDIO')},900);if(au())bombo(A.c.currentTime,A.sfx);return .9}
}
];

[7,4,2].forEach(i=>ESC.splice(i,1)); /* quedan: Estudio, Constelación, Vinilo, Pase VIP, Piano de luz */
ESC.forEach(e=>e.tag='elegida');NUEVAS.forEach(e=>e.tag='nueva');NUEVAS.splice(3,6); /* sin Caja fuerte, Globos, Casete, Péndulo, Telón, Plasma */
ESC.unshift(...NUEVAS);
/* ---------- Control general ---------- */
const css=document.getElementById('bv').style;
const SVGRF='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M66 20H20v60h60V34" fill="none" stroke="currentColor" stroke-width="4"/><path d="M72 20h8v8" fill="none" stroke="#ef4444" stroke-width="4"/><text x="50" y="61" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="26" fill="currentColor">RF</text></svg>';
document.querySelectorAll('.marca .lg').forEach(e=>e.innerHTML=SVGRF);
function activar(i){parar();scratch(false);if(S&&S.up)S.up();if(S&&S.salir)S.salir();idx=(i+ESC.length)%ESC.length;S=ESC[idx];dentro=false;
 css.setProperty('--ac',S.ac);css.setProperty('--bt',S.bt||'#fff');css.setProperty('--ft',S.ft||'Inter');
 $('t1').textContent=S.title;$('t2').textContent=S.sub;$('pista').textContent=S.pista||'';
 pan.className='panel'+(S.panel==='top'?' top':'');pan.hidden=false;hola.hidden=true;hola.className='hola'+(S.panel==='top'?' top':'');
 ex.innerHTML=S.extra||'';ex.querySelectorAll('.cl').forEach(e=>e.innerHTML=SVGRF);$('marca').hidden=!!S.sinMarca;$('pista').hidden=false;
 S.init();if(S.tipo)S.tipo('');guardar()}
inp.addEventListener('input',()=>{const prev=nombre;nombre=inp.value;let ch=nombre.length>prev.length?nombre[nombre.length-1]:'';if(ch===' ')ch='';if(S.tipo)S.tipo(ch);if(nombre.trim())$('t2').textContent=S.sub;guardar()});
$('fm').addEventListener('submit',e=>{e.preventDefault();
 if(!nombre.trim()){inp.classList.remove('sac');void inp.offsetWidth;inp.classList.add('sac');$('t2').textContent='Escribe tu nombre primero.';inp.focus();return}
 au();dentro=true;tEnt=T;$('pista').hidden=true;inp.blur();pan.hidden=true;$('hk').textContent=S.hk;$('hn').textContent=nombre.trim();hola.hidden=false;
 const d=S.entrar?S.entrar()||0:0;bvEntro(nombre.trim(),S.nom,d)});
$('pasar').onclick=()=>bvCerrar();

const xy=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener('pointerdown',e=>{au();const[x,y]=xy(e);P.x=x;P.y=y;P.on=true;P.down=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}if(S.down)S.down(x,y);if(S.move)S.move(x,y)});
cv.addEventListener('pointermove',e=>{const[x,y]=xy(e);P.x=x;P.y=y;P.on=P.down||e.pointerType==='mouse';if(S.move)S.move(x,y)});
const fin=e=>{P.down=false;if(e.pointerType!=='mouse')P.on=false;if(S.up)S.up()};
cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
cv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!P.down)P.on=false});

function tam(){const r=cv.getBoundingClientRect();DPR=Math.min(2,devicePixelRatio||1);W=Math.max(1,r.width);H=Math.max(1,r.height);cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);g.setTransform(DPR,0,0,DPR,0,0);if(S&&S.resize)S.resize()}
const ro=new ResizeObserver(tam);ro.observe($('main'));
function guardar(){}
let last=performance.now(),vivo=true;
function loop(now){if(!vivo)return;const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;g.setTransform(DPR,0,0,DPR,0,0);try{S.frame(T,dt)}catch(err){console.error(err)}requestAnimationFrame(loop)}
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
/* Registro de visitas */
const BV={TOPIC:'rfstudio-visitas-k7q2m9x4',FORM:'',ENTRY:''};
function registrar(n,esc,vuelve){const disp=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?'celular':'computadora';
 try{fetch('https://ntfy.sh/'+BV.TOPIC,{method:'POST',mode:'no-cors',keepalive:true,body:(vuelve?'Volvió: ':'Entró: ')+n+' · '+disp+' · pantalla '+esc}).catch(()=>{})}catch(e){}
 if(BV.FORM&&BV.ENTRY){try{const f=new URLSearchParams();f.set(BV.ENTRY,n);fetch(BV.FORM,{method:'POST',mode:'no-cors',keepalive:true,body:f}).catch(()=>{})}catch(e){}}}
let cerrando=false,tCierre=0;
function bvEntro(n,esc,d){const vuelve=ls.get('rf-bv-n')===n;ls.set('rf-bv-n',n);
 try{if(window.Musica&&Musica.encender)Musica.encender();else if(typeof Musica!=='undefined')Musica.encender()}catch(e){}
 registrar(n,esc,vuelve);tCierre=setTimeout(bvCerrar,(d+2.6)*1000)}
function bvCerrar(){if(cerrando)return;cerrando=true;clearTimeout(tCierre);const el=document.getElementById('bv');el.classList.add('bv-out');
 setTimeout(()=>{vivo=false;if(S&&S.salir)S.salir();document.documentElement.classList.remove('bv-on');el.remove();setTimeout(()=>{try{A.c&&A.c.close()}catch(e){}},2500)},700)}
function start(){const k=parseInt(ls.get('rf-bv-i'),10),i=isNaN(k)?Math.floor(Math.random()*ESC.length):(k+1)%ESC.length;ls.set('rf-bv-i',i);
 nombre=inp.value=ls.get('rf-bv-n')||'';try{Musica.precargar()}catch(e){}tam();activar(i);
 if(nombre){$('fm').classList.add('conocido');$('vn').textContent=nombre;$('vuelta').hidden=false;if(/llamas|Escribe tu nombre/.test(S.sub))$('t2').textContent=S.sub.replace(/Antes de pasar, ¿cómo te llamas\?/,'Toca ENTRAR para pasar.').replace(/Escribe tu nombre y toca el cielo\./,'Toca el cielo y luego ENTRAR.');
  $('otro').onclick=()=>{$('fm').classList.remove('conocido');$('vuelta').hidden=true;nombre=inp.value='';if(S.tipo)S.tipo('');if(S.init)S.init();inp.focus()}}requestAnimationFrame(loop);
 if(document.fonts)Promise.all(['20px Pacifico','20px "Special Elite"','700 20px "Space Grotesk"'].map(f=>document.fonts.load(f).catch(()=>{}))).then(()=>{if(S.resize)S.resize()})}
if(document.documentElement.classList.contains('bv-on'))start();else{const el=document.getElementById('bv');if(el)el.remove()}

}
