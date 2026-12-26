'use strict';
/* Первый экран: машина 907 собрана из вырезанных деталей и управляется рычагом.
   При прокрутке камера подъезжает, и вокруг машины проявляется фотография двора, с которой вырезаны детали. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],D=Math.PI/180,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)},mix=(a,b,k)=>a+(b-a)*k;
document.documentElement.classList.add('js');if(self!==top)document.documentElement.classList.add('fr');
$('#petals').innerHTML=Array.from({length:8},(_,i)=>`<path d="M5-13C1-27 5-41 16-48c6 10 3 25-7 36Z" transform="rotate(${i*45})"/>`).join('');

/* точки машины в координатах исходной фотографии (машина смотрит влево, на экране зеркально) */
const P=[735,405],H=[307.9,287.1],C=[736,459],L=[549.8,357.3],A=[329.7,238.6],B=[452,316],Rt=[621.75,291.25],T=[730,452],
 RW=[1158.2,713.75],FW=[697,717],FAR=[692,652],GY=799,
 hull=[[381.5,304],[352.5,336],[116,340],[71.5,328.5],[24.5,188],[52.5,155],[100,124],[127.5,117],[150.5,116.5],[194,125],[324.5,182.5],[358,206.5],[375,246]],
 LO=-56,HI=48;
const rot=(p,o,a)=>{const c=Math.cos(a),s=Math.sin(a),x=p[0]-o[0],y=p[1]-o[1];return[o[0]+x*c-y*s,o[1]+x*s+y*c]};
const base=t=>t<0?15*(t/60)**2+3:3+9*(t/48);
function pose(th,tau){const a=th*D,b=(base(th)+tau)*D,H1=rot(H,P,a);return{a,b,H1,bk:p=>{const q=rot(p,H,b);return[q[0]+H1[0]-H[0],q[1]+H1[1]-H[1]]}}}
const topY=th=>{const q=pose(th,0);return Math.min(...hull.map(p=>q.bk(p)[1]))},TOP=GY-topY(HI),PIN=GY-pose(HI,0).H1[1];

/* детали I уже качаются: их запускает короткий скрипт в начале страницы */
const load=Promise.all(names.map(n=>new Promise(r=>{const i=I[n],d=()=>i.decode().then(r,r);if(i.complete)d();else{i.onload=d;i.onerror=r}})));
/* всё, что ниже первого экрана, ждёт погрузчик */
load.then(()=>setTimeout(()=>{document.documentElement.classList.add('late');for(const e of document.querySelectorAll('[data-late]')){const d=e.dataset;if(d.poster)e.poster=d.poster;if(d.srcset)e.srcset=d.srcset;if(d.src)e.src=d.src}},30));
const scene=$('.scene'),stage=$('#stage'),cv=$('#c'),g=cv.getContext('2d'),lc=$('#land'),shot=$('#shot'),bw=$('#bw'),col=$('#col'),cp1=$('#cp1'),cp2=$('#cp2'),dim=$('#dim');
const sh=document.createElement('canvas');sh.width=210;sh.height=158;const sg=sh.getContext('2d');
let W,HH,dpr,s,ox,gy,bodyM,phone,tall,K0,K1,hi1=HI,PW,skyH=0,mx=0,mt=0,beam=0;const sky=$('#sky'),rf=document.createElement('canvas');rf.width=525;rf.height=395;const rg=rf.getContext('2d');

/* корпус без грунтозацепов заднего колеса: нужен, пока колесо крутится */
function prep(){bodyM=document.createElement('canvas');bodyM.width=I.body.width;bodyM.height=I.body.height;const b=bodyM.getContext('2d');b.drawImage(I.body,0,0);
 b.globalCompositeOperation='destination-out';b.scale(I.body.width/620,I.body.width/620);b.translate(RW[0]-660,RW[1]-368);b.scale(1,.935);b.beginPath();b.arc(0,0,130,.12,Math.PI-.42);b.arc(0,0,75,Math.PI-.42,.12,true);b.fill();
 I.ringd=document.createElement('canvas');I.ringd.width=I.ringd.height=400;const r=I.ringd.getContext('2d');r.drawImage(I.ring,0,0,400,400);r.globalCompositeOperation='source-atop';r.fillStyle='rgba(6,7,9,.62)';r.fillRect(0,0,400,400)}

/* две камеры: K0 плоский мир, K1 фотография двора */
function size(){const b=stage.getBoundingClientRect(),rel=e=>e.getBoundingClientRect(),cps=[cp1,cp2];cps.forEach(e=>{e.style.transition='none';e.style.translate='none'});
 W=b.width;HH=b.height;phone=W<=760;tall=phone||W/HH<1.02;dpr=Math.min(devicePixelRatio||1,2,Math.sqrt(7e6/(W*HH)));cv.width=Math.round(W*dpr);cv.height=Math.round(HH*dpr);
 const pad=clamp(W*.05,16,80),ctl=rel($('#ctl')).top-b.top;
 {const bot=tall?HH-ctl+14:Math.max(112,HH*.145),y=HH-bot,head=tall?rel(cp1).bottom-b.top+4:86;let k,x;
  if(tall){k=Math.min((W-pad-54)/1262,(y-head)/(TOP*(phone?.84:1)));const w=1262*k;x=(W-54-pad-w)/2+pad+1280*k}
  else{k=Math.min((y-head)/TOP,(W*(W<1120?.55:.6))/1262);const q=rel(cp1),r=Math.max(...[...$('#cp1 .buy').children].map(e=>rel(e).right))-b.left+22,x0=W-74-Math.max(0,(W-1500)*.12);if(x0-1262*k<r&&y-381*k<q.bottom-b.top)k=Math.max(.3,(x0-r)/1262);x=x0+18*k} // машина не заходит на кнопки
  K0={s:k,ox:x,gy:y}}
 {const br=phone?7:12;if(tall){const y0=rel(cp2).bottom-b.top+16,y1=ctl+(phone?26:6);PW=Math.min(W-2*br-(phone?10:pad*2),(y1-y0)*4/3);K1={s:PW/1280,ox:(W+PW)/2,gy:y1-161*PW/1280}}
  else{PW=Math.min(W*.555,(HH-168)*4/3,1240);K1={s:PW/1280,ox:W-pad-br,gy:HH-56-161*PW/1280};cp2.style.setProperty('--cw',W-2*pad-PW-2*br-30+'px')}
  shot.style.width=PW+'px';shot.style.setProperty('--br',br+'px');
  const lim=tall?Math.max(66,rel(cp2).bottom-b.top-26):64;hi1=HI;while(hi1>6&&K1.gy+(topY(hi1)-GY)*K1.s<lim)hi1--}
 /* земля рисуется один раз */
 const lh=HH-Math.min(K0.gy,K1.gy)+60;lc.width=Math.round(W*dpr);lc.height=Math.round(lh*dpr);lc.style.height=lh+'px';const l=lc.getContext('2d');l.scale(dpr,dpr);
 const gr=l.createLinearGradient(0,0,0,lh);gr.addColorStop(0,'#dbe7e5');gr.addColorStop(.45,'#edf3f1');gr.addColorStop(1,'#f9faf6');l.fillStyle=gr;l.fillRect(0,0,W,lh);l.fillStyle='#bfd1d3';l.fillRect(0,0,W,2);let q=7;const rnd=()=>(q=q*16807%2147483647)/2147483647;
 for(let i=0;i<W/15;i++){const k=rnd()**1.3,y=6+k*(lh-20),w=(26+rnd()*150)*(.35+k*1.3);l.fillStyle=rnd()<.62?'rgba(255,255,255,.5)':'rgba(120,164,170,.1)';l.beginPath();l.ellipse(rnd()*W,y,w,1+k*5*rnd(),0,0,7);l.fill()} // глянцевый пол: мягкие блики
 skyH=sky.offsetHeight;
 dim.setAttribute('viewBox',`0 0 ${W} ${HH}`);lay();cps.forEach(e=>e.style.translate='');scene.offsetWidth;cps.forEach(e=>e.style.transition='')}
const px=(x,y)=>[ox-x*s,gy+(y-GY)*s];

/* прокрутка: p от 0 (плоский мир) до 1 (двор) */
let p=0,want=0;
function goal(){const r=scene.getBoundingClientRect(),n=r.height-HH;want=clamp(-r.top/Math.max(1,n));if(calm)want=want>.4?1:0}
function lay(){const e=ss(.08,.56,p);s=Math.exp(mix(Math.log(K0.s),Math.log(K1.s),e));ox=mix(K0.ox,K1.ox,e);gy=mix(K0.gy,K1.gy,e);
 lc.style.transform=`translateY(${gy-30}px)`;sky.style.transform=`translate(${mx}px,${gy-skyH+1}px) scale(${1+.16*e})`;sky.style.opacity=1-.5*ss(.3,.6,p);const a=ss(.14,.3,p);
 shot.style.opacity=a;shot.style.visibility=a?'visible':'hidden';shot.style.transform=`translate(${ox-1280*s}px,${gy-GY*s}px) scale(${1280*s/PW}) rotate(${(1-ss(.14,.4,p))*-2.2}deg)`;
 bw.style.opacity=ss(.15,.29,p);col.style.opacity=ss(.36,.56,p);
 const two=p>.17;cp1.classList.toggle('off',two);cp2.classList.toggle('on',two);dim.style.opacity=1-ss(.02,.09,p)}

/* глобус СТН: меридианы медленно поворачиваются. full: целый круг, иначе купол на горизонте */
function globe(c,cx,cy,R,t,fill,line,lw,full){const E=Math.PI/2;c.save();c.beginPath();c.arc(cx,cy,R,full?0:-2*E,full?4*E:0);c.closePath();if(fill){c.fillStyle=fill;c.fill()}c.clip();c.strokeStyle=line;c.lineWidth=lw;
 for(let k=0;k<6;k++){const x=R*Math.sin(((k/6+t*.0000105)%1)*2*E-E);c.beginPath();c.ellipse(cx,cy,Math.abs(x),R,0,x<0?(full?E:2*E):-E,x<0?3*E:full?E:0);c.stroke()}
 for(const l of full?[-1.05,-.52,0,.52,1.05]:[.4,.76,1.12]){const w=R*Math.cos(l);c.beginPath();c.ellipse(cx,cy-R*Math.sin(l)+w*.15,w,w*.15,0,2*E,4*E);c.stroke()}c.restore()}
/* три жёлтые косые за машиной, как на плакате: вырастают, когда погрузчик встал */
function beams(a){if(!beam)return;g.save();for(let i=0;i<3;i++){const h=(i<2?600:430)*s,k=ss(i*.16,.68+i*.16,beam),y=gy-h*k,x=ox+(-1262+i*338)*s,w=226*s,d=h*k*.86,q=g.createLinearGradient(0,gy,0,gy-h);q.addColorStop(0,'rgba(255,194,26,0)');q.addColorStop(.3,'rgba(255,194,26,1)');g.globalAlpha=a;g.fillStyle=q;g.beginPath();g.moveTo(x,gy);g.lineTo(x+w,gy);g.lineTo(x+w+d,y);g.lineTo(x+d,y);g.fill()}g.restore()}
function cyl(c,a,b,k){const d=Math.hypot(b[0]-a[0],b[1]-a[1]);c.save();c.translate(a[0],a[1]);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));
 c.fillStyle='#6f767d';c.fillRect(110*k,-4.4,d-110*k,8.8);c.fillStyle='#aeb4ba';c.fillRect(110*k,-4.4,d-110*k,6.4);c.fillStyle='#eef1f4';c.fillRect(110*k,-3,d-110*k,2.4);
 c.fillStyle='#24282d';c.beginPath();c.arc(d,0,9*k,0,7);c.fill();c.drawImage(I.barrel,0,-30*k,167.5*k,60*k);c.restore()}
function spin(c,o,an,sp,img){const n=Math.min(5,1+Math.round(sp*26)),al=c.globalAlpha;c.save();c.translate(o[0],o[1]);
 c.save();c.scale(1,.935);for(let i=0;i<n;i++){c.save();c.globalAlpha=al/(i+1);c.rotate(an+sp*i/n);c.drawImage(img,-100,-100,200,200);c.restore()}c.restore();
 if(img===I.ring){c.save();c.translate(-14.7,-9.25);c.rotate(an);c.drawImage(I.hub,-36,-36,72,72);c.restore();c.save();c.translate(-8.7,-5.45);c.rotate(an);c.drawImage(I.axle,-13,-13,26,26);c.restore()}c.restore()}
let ba=1;
function machine(c,S,bl=bags,al=ba){const q=pose(S.th,S.tau),mv=Math.abs(S.dx)>.5,an=S.dx/86;
 c.drawImage(I.wheelfar,FAR[0]-122.2*.95,FAR[1]-107.75*.95,209,188);if(mv){c.save();c.translate(FAR[0],FAR[1]);c.scale(.95,.95);spin(c,[0,0],an,S.sp,I.ringd);c.restore()}
 cyl(c,T,rot(Rt,P,q.a),.84);
 const a=q.bk(A),b=rot(B,P,q.a),d=Math.hypot(b[0]-a[0],b[1]-a[1]);c.save();c.translate(a[0],a[1]);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));c.scale(Math.max(1,d/140),1);c.drawImage(I.link,-13,-13,146,26);c.restore();
 if(S.mid)S.mid(c,q);
 if(al>.01){c.save();c.globalAlpha=al;for(const b of bl)if(b.st==0){const p=q.bk([b.lx,b.ly]);bag(c,p[0],p[1],b.lr+q.b/D)}else if(b.st==1||(b.st==3&&b.age<.2))bag(c,b.x,b.y,b.r);c.restore()}
 c.save();c.translate(q.H1[0],q.H1[1]);c.rotate(q.b);c.drawImage(I.bucket,18-H[0],112-H[1],366,232);c.restore();
 c.save();c.translate(P[0],P[1]);c.rotate(q.a);c.drawImage(I.arm,290-P[0],268-P[1],478,168);c.restore();
 cyl(c,C,rot(L,P,q.a),1);
 c.drawImage(mv?bodyM:I.body,660,368,620,436);if(mv)spin(c,RW,an,S.sp,I.ring);
 c.drawImage(I.wheel,FW[0]-122.2,FW[1]-107.75,220,198);if(mv)spin(c,FW,an,S.sp,I.ring);return q}

/* груз: 8 мешков. st 0 в ковше, 1 летит в ковш, 2 на земле, 3 падает */
const BG=new Path2D('M5 4C3 3 4 1 7 2C17 5 29 5 39 2C42 1 43 3 41 4C39 11 39 17 41 24C43 25 42 27 39 26C29 23 17 23 7 26C4 27 3 25 5 24C7 17 7 11 5 4Z'),BB=new Path2D('M17 4.2C21 4.5 25 4.5 29 4.2V23.8C25 23.5 21 23.5 17 23.8Z');
const bags=[[190,300,2],[134,303,-3],[186,264,-4],[124,264,3],[178,226,5],[126,226,-2],[132,190,4],[178,188,-5]].map(([x,y,r])=>({lx:x,ly:y,lr:r,st:0,x:0,y:0,r:0,vx:0,vy:0,vr:0,k:0}));
function bag(c,x,y,r){c.save();c.translate(x,y);c.rotate(r*D);c.scale(2.35,1.8);c.translate(-23,-14);c.fillStyle='#fffdf7';c.fill(BG);c.fillStyle='#ffc21a';c.fill(BB);c.lineWidth=1.5;c.strokeStyle='#024b54';c.stroke(BG);c.restore()}
const SL=[[-166,0],[-55,0],[56,0],[165,0],[-108,1],[2,1],[112,1],[4,2]];let gap=0,told=false,peak=false,thud=null,X0=300; // thud: удар мешка о землю, подключает звук
function load8(dt){if(ba<.02){for(const b of bags)b.st=0;return}const q=pose(S.th,S.tau),deg=q.b/D;gap-=dt;
 if(deg<-20&&gap<0){const b=[...bags].reverse().find(b=>b.st==0);if(b){const p=q.bk([b.lx,b.ly]),used=bags.filter(o=>o.st==2||o.st==3).map(o=>o.n);if(!used.length)X0=Math.max(248,Math.min(400,p[0]-110));b.n=SL.findIndex((_,i)=>!used.includes(i));b.st=3;b.x=p[0];b.y=p[1];b.r=b.lr+deg;const a=q.b-.12;b.vx=-Math.cos(a)*150+Math.random()*30;b.vy=-Math.sin(a)*90;b.vr=-40+Math.random()*60;b.age=0;b.dep=14+Math.random()*5;gap=.075}}
 if(joy[0]<-.3&&deg>-12&&gap<0){const b=[...bags].filter(b=>b.st==2).sort((a,c)=>c.n-a.n)[0];if(b){b.st=1;b.k=0;b.fx=b.x;b.fy=b.y;b.fr=b.r;gap=.07}}
 for(const b of bags){
  if(b.st==1){b.k+=dt/.42;const p=q.bk([b.lx,b.ly]),k=Math.min(1,b.k),e=k*k*(3-2*k);b.x=b.fx+(p[0]-b.fx)*e;b.y=b.fy+(p[1]-b.fy)*e-Math.sin(k*Math.PI)*90;b.r=b.fr+(b.lr+deg-b.fr)*e;if(k==1)b.st=0}
  if(b.st==3){b.age+=dt;b.vy+=2300*dt;b.x+=(X0+SL[b.n][0]-b.x)*(1-Math.exp(-dt*(1.2+b.age*6)))+b.vx*dt*Math.max(0,1-b.age*2.4);b.y+=b.vy*dt;b.r+=b.vr*dt;
   const f=GY+b.dep-22-SL[b.n][1]*44;if(b.y>f){b.y=f;if(b.vy>420&&!b.hit){b.hit=1;b.vy*=-.16;b.vr*=.3}else{b.st=2;if(thud)thud();b.lv=SL[b.n][1];b.hit=0;b.tr=(Math.random()-.5)*9}}}
  if(b.st==2){b.x+=(X0+SL[b.n][0]-b.x)*(1-Math.exp(-dt*9));if(Math.abs(b.r-b.tr)>.2)b.r+=(b.tr-b.r)*(1-Math.exp(-dt*18))}}
 if(user&&!peak&&S.th>HI-1&&p<.05&&bags.every(b=>b.st==0)){peak=true;say('400\u00a0кг на высоте 3\u00a0м')}
 if(user&&!told&&bags.every(b=>b.st==2)){told=true;say('8 мешков по 50\u00a0кг. Рычаг влево наберёт снова')}}

const S={th:-44,tau:12,vth:0,vta:0,dx:0,sp:0,pit:0,vp:0,jx:0,jy:0},joy=[0,0];let user=false,auto=null,t0=0,last=0,smoke=[],shown=false,seen=true,at=0;
function draw(t){
 g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,HH);const flat=1-ss(.13,.28,p),M=[-s*dpr,0,0,s*dpr,(ox-S.dx*s)*dpr,(gy-GY*s)*dpr];
 if(flat>0){const R=tall?W*.5:Math.min(W*.29,(gy-84)*.97);g.globalAlpha=flat;globe(g,tall?W*.6:W*.715+mx*.5,gy,R,t,'rgba(196,222,226,.62)','rgba(246,250,248,.95)',R*.036);g.globalAlpha=1;beams(flat);
  /* отражение в глянцевом полу */
  if(!calm||p<.05){const sv=S.sp;S.sp=0;rg.setTransform(1,0,0,1,0,0);rg.globalCompositeOperation='source-over';rg.clearRect(0,0,525,395);rg.setTransform(.375,0,0,.375,22.5,93.75);machine(rg,S);S.sp=sv;rg.setTransform(1,0,0,1,0,0);rg.globalCompositeOperation='destination-in';const q=rg.createLinearGradient(0,393,0,250);q.addColorStop(0,'rgba(0,0,0,.34)');q.addColorStop(1,'rgba(0,0,0,0)');rg.fillStyle=q;rg.fillRect(0,0,525,395);g.setTransform(...M);g.save();g.globalAlpha=flat;g.transform(1,0,0,-1,0,2*GY-4);g.drawImage(rf,-60,-250,1400,1053);g.restore()}
  /* тень: силуэт машины, сплющенный на землю. На фотографии тень своя */
  sg.setTransform(1,0,0,1,0,0);sg.globalCompositeOperation='source-over';sg.clearRect(0,0,210,158);sg.setTransform(.15,0,0,.15,9,37.5);const sv=S.sp;S.sp=0;machine(sg,S);S.sp=sv;
  sg.setTransform(1,0,0,1,0,0);sg.globalCompositeOperation='source-in';sg.fillStyle='#0c3a41';sg.fillRect(0,0,210,158);
  g.setTransform(...M);g.save();g.globalAlpha=.3*flat;g.transform(1,0,.1,-.085,-79.9,GY*1.085-4);g.drawImage(sh,-60,-250,1400,1053);g.restore();
  g.fillStyle=`rgba(2,36,42,${.5*flat})`;for(const[x,w]of[[RW[0],74],[FW[0],74],[FAR[0]+4,58]]){g.beginPath();g.ellipse(x,x==FAR[0]+4?GY-58:GY-2,w,9,0,0,7);g.fill()}}
 g.setTransform(...M);
 g.save();g.translate(930,GY);g.rotate(S.pit*D);g.translate(-930,-GY+(calm?0:(Math.sin(t*.071)*.45+Math.sin(t*.113)*.3)*(p>.4?.5:1)));const q=machine(g,S);g.restore();
 if(ba>.01){g.globalAlpha=ba;for(const b of bags)if(b.st==2&&!b.lv){g.fillStyle='rgba(2,36,42,.34)';g.beginPath();g.ellipse(b.x-6,b.y+21,56,8,0,0,7);g.fill()}
  for(const b of[...bags].sort((a,c)=>(a.n||0)-(c.n||0)))if(b.st==2||(b.st==3&&b.age>=.2))bag(g,b.x,b.y,b.r);g.globalAlpha=1}
 for(const p of smoke){g.fillStyle=`rgba(40,72,78,${.26*(1-p.a)})`;g.beginPath();g.arc(p.x,p.y,5+p.a*25,0,7);g.fill()}
 if(p<.1)marks(q)}

/* размеры на первом экране: высота до пальца ковша */
const F=n=>n.toFixed(1).replace('.',','),op=(id,v)=>{$(id).style.opacity=v?1:0};
function marks(q){const ok=Math.abs(S.dx)<4;op('#gH',ok);if(!ok)return;
 const x=W-(phone?24:44),bx=Math.max(...hull.map(p=>px(...q.bk(p))[0])),[hx,y]=px(...q.H1),h=clamp((GY-q.H1[1])/PIN*3,0,3),a=phone?11:16,w=phone?2.2:3,lo=y>gy-46;
 $('#dH').setAttribute('d',`M${x} ${gy}V${y}M${Math.min(bx+8,x-20)} ${y}H${x+7}M${x-12} ${gy}H${x+7}`);$('#dP').setAttribute('d',`M${hx} ${y}H${Math.min(bx+8,x-20)}`);
 $('#aH').setAttribute('d',lo?'':`M${x} ${y}l${w} ${a}h${-2*w}zM${x} ${gy}l${w} ${-a}h${-2*w}z`);
 const tx=$('#tH');tx.textContent=(h>2.96?'3,0':F(h))+' м';tx.setAttribute('transform',`translate(${x-8} ${Math.min((y+gy)/2,gy-34)}) rotate(-90)`);tx.style.fontSize=phone?'18px':'27px';
 if(tall||W<1100){op('#gB');op('#gE');op('#gW');return}
 const lb=$('#cp1 .buy').lastElementChild.getBoundingClientRect(),hb=stage.getBoundingClientRect(),inb=bags.filter(b=>b.st<2).length,rest=bags.filter(b=>b.st==2);let c=null;
 if(inb>4)c=px(...q.bk([118,262]));else if(rest.length>4)c=px(rest.reduce((a,b)=>a+b.x,0)/rest.length,GY-10);op('#gB',shown&&c);
 if(c){const rt=c[0]>W-300,x1=c[0],y1=gy+(rt&&x1-226<px(RW[0]-10,0)[0]+240?90:58);$('#dB').setAttribute('d',`M${x1} ${c[1]}V${y1}h${rt?-214:214}`);const t=$('#tB');t.setAttribute('x',rt?x1-6:x1+6);t.setAttribute('text-anchor',rt?'end':'start');t.setAttribute('y',y1-7)}
 const e=px(1178,560),ey=e[1]+34;op('#gE',shown&&(e[0]-216>lb.right-hb.left||ey-34>lb.bottom-hb.top));$('#dE').setAttribute('d',`M${e}L${e[0]-62} ${ey}h-150`);$('#tE').setAttribute('x',e[0]-208);$('#tE').setAttribute('y',ey-7);
 const w1=px(RW[0]-10,GY-26);op('#gW',shown);$('#dW').setAttribute('d',`M${w1}L${w1[0]+34} ${gy+58}h196`);$('#tW').setAttribute('x',w1[0]+40);$('#tW').setAttribute('y',gy+51)}

/* рычаг: мышь, палец, стрелки клавиатуры */
const boot=$('#boot'),knob=$('#knob');boot.innerHTML=[50,45,40,35,31].map((r,i)=>`<circle r="${r}" fill="${i%2?'#0b525b':'#011f24'}"/>`).join('');const rings=[...boot.children];
function stick(){const x=S.jx*36,y=-S.jy*36;rings.forEach((c,i)=>{const k=(i/5)**1.5;c.setAttribute('cx',x*k);c.setAttribute('cy',y*k-i)});knob.setAttribute('transform',`translate(${x} ${y-5}) rotate(${x*.5})`)}
const st=$('#stick'),free=()=>p<.05||p>.66;
function grab(e){const b=st.getBoundingClientRect();let x=(e.clientX-b.left-b.width/2)/(b.width*.3),y=-(e.clientY-b.top-b.height/2)/(b.height*.3);const r=Math.hypot(x,y);if(r>1){x/=r;y/=r}if(Math.abs(x)<.22)x=0;if(Math.abs(y)<.22)y=0;joy[0]=x;joy[1]=y}
function take(){user=true;told=false;auto=null;S.dx=0;S.sp=0;shown=true;say('')}
function say(t){const el=$('#say');if(t){el.textContent=t;el.style.opacity=1}else el.style.opacity=0}
st.addEventListener('pointerdown',e=>{e.preventDefault();st.focus({preventScroll:true});st.setPointerCapture(e.pointerId);take();grab(e)});
st.addEventListener('pointermove',e=>{if(st.hasPointerCapture(e.pointerId))grab(e)});
for(const n of['pointerup','pointercancel','lostpointercapture'])st.addEventListener(n,()=>{joy[0]=joy[1]=0});
const KEY={ArrowUp:[1,1],ArrowDown:[1,-1],ArrowLeft:[0,-1],ArrowRight:[0,1]};
st.addEventListener('keydown',e=>{const k=KEY[e.key];if(k){e.preventDefault();if(!user)take();joy[k[0]]=k[1]}});
st.addEventListener('keyup',e=>{const k=KEY[e.key];if(k)joy[k[0]]=0});st.addEventListener('blur',()=>{joy[0]=joy[1]=0});

/* сценарий: приехал, показал подъём, отдал рычаг. На фотографии двора поднимает ковш ещё раз сам */
const DR=2600;let yard=0;
function script(t){if(!auto)return;const e=t-t0;
 if(auto.y){joy[0]=0;joy[1]=e<1500?.9:e>2100&&e<3300?-.9:0;if(e>3500){auto=null;joy[1]=0;say('Рычаг работает и на фото')}return}
 if(e<DR){const k=1-Math.pow(1-e/DR,2.6),d=auto.D*(1-k);S.sp=Math.abs(S.dx-d)/86;S.dx=d;if(S.dx<.5)S.dx=0;return}if(cold){cold=false;if(p<.02)warmUp()}
 if(!auto.stop){auto.stop=true;S.dx=0;S.sp=0;S.vp-=9;shown=true;stage.classList.remove('wait')}
 const u=e-DR;joy[0]=joy[1]=0;
 if(u>350&&u<3250)joy[1]=1;else if(u>3400&&u<4500)joy[0]=1;else if(u>5300&&u<6500)joy[1]=-.9;
 if(u>5500&&u<7000)joy[0]=-1;
 if(u>7300){auto=null;say('Теперь вы: потяните рычаг')}}
function step(dt,t){
 if(shown&&beam<1)beam=calm?1:Math.min(1,beam+dt*1.25);if(Math.abs(mt-mx)>.05&&p<.6){mx+=(mt-mx)*(1-Math.exp(-dt*5));sky.style.transform=`translate(${mx}px,${gy-skyH+1}px) scale(${1+.16*ss(.08,.56,p)})`}
 const was=p;p+=(want-p)*(1-Math.exp(-dt*11));if(Math.abs(want-p)<.0006)p=want;if(p!==was)lay();ba=1-ss(.05,.2,p);
 if(p>.05&&S.dx){const d=Math.min(S.dx*(1-Math.min(1,dt*(3+p*9))),3e3*(1-ss(.05,.33,p)));S.sp=Math.min(.4,(S.dx-d)/86);S.dx=d<.5?0:d;if(!S.dx)S.sp=0} /* к проявлению фото машина уже стоит на месте */
 if(!free()){ /* едем к кадру: машина встаёт ровно как на снимке */
  if(auto){auto=null;stage.classList.remove('wait');shown=true}joy[0]=joy[1]=0;say('');const k=1-Math.exp(-dt*(3+p*9));S.th-=S.th*k;S.tau+=(-3-S.tau)*k;S.vth=S.vta=0;if(p>.36&&p<.66){S.th=mix(S.th,0,.3);S.tau=mix(S.tau,-3,.3)}
 }else{if(!yard&&p>.8&&want>.8&&!calm&&!user){yard=1;auto={y:1};t0=t}else if(p>.8&&!auto&&!user&&yard<2){yard=2;say('Рычаг работает и на фото')}
  if(p<.05&&yard){yard=yard>1?2:yard}
  script(t)}
 load8(dt);const hi=p>.5?hi1:HI;
 S.jx+=(joy[0]-S.jx)*(1-Math.exp(-dt*16));S.jy+=(joy[1]-S.jy)*(1-Math.exp(-dt*16));
 const v0=S.vth;S.vth+=(joy[1]*40-S.vth)*(1-Math.exp(-dt*8));S.th+=S.vth*dt;
 if(S.th>hi){S.th=hi;if(S.vth>6)S.vp+=5;S.vth=0}if(S.th<LO){S.th=LO;if(S.vth<-6)S.vp-=6;S.vth=0}
 S.vta+=(-joy[0]*78-S.vta)*(1-Math.exp(-dt*9));S.tau+=S.vta*dt;if(S.tau>26){S.tau=26;S.vta=0}if(S.tau<-60){S.tau=-60;if(S.vta<-20)S.vp-=3;S.vta=0}
 S.vp+=(S.vth-v0)*-.09;S.vp+=(-190*S.pit-9*S.vp)*dt;S.pit+=S.vp*dt;if(p>.3)S.pit*=.8;
 if(!calm){const w=Math.min(1,(Math.abs(S.vth)+Math.abs(S.vta)*.5)/40+(S.sp>.002?.7:0));if(Math.random()<dt*(3+w*16))smoke.push({x:1093,y:396,a:0,v:62+w*70,d:14+Math.random()*26});
  smoke.forEach(p=>{p.a+=dt*.85;p.y-=p.v*dt*(1-p.a*.4);p.x+=p.d*dt+(S.sp?S.sp*300*dt*4:0)});smoke=smoke.filter(p=>p.a<1)}
 stick()}
function loop(t){requestAnimationFrame(loop);if(!seen)return;const dt=Math.min(.04,(t-last)/1000||0);last=t;step(dt,t);draw(t)}
new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(scene);
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(Math.abs(stage.clientWidth-W)>1||!phone||Math.abs(stage.clientHeight-HH)>120){size();goal()}},80)});
addEventListener('scroll',goal,{passive:true});if(!calm&&matchMedia('(pointer:fine)').matches)stage.addEventListener('pointermove',e=>{mt=(.5-e.clientX/W)*26});
const fonts=Promise.race([Promise.all(['400 60px STN','500 18px Txt','600 20px Lab'].map(f=>new Promise(r=>{const go=n=>document.fonts.load(f,'Аб1').then(a=>a.length||n>40?r():setTimeout(go,50,n+1),r);go(0)}))),new Promise(r=>setTimeout(r,1600))]);
document.fonts.addEventListener('loadingdone',()=>{if(bodyM){size();goal()}});
/* видеокарта заранее готовит забор, телефон и чертёж, пока первая сцена ещё грузится: потом прокрутка к ним не дёргается */
const frames=n=>new Promise(r=>{(function f(k){k?requestAnimationFrame(()=>f(k-1)):r()})(n)});
const painted=new Promise(r=>{try{new PerformanceObserver((l,o)=>{if(l.getEntriesByName('first-contentful-paint').length){o.disconnect();r()}}).observe({type:'paint',buffered:true})}catch{r()}});
const slow=performance.now()>1500; // медленный телефон или сеть: погрузчик не ждёт, прогрев после того, как он въехал и встал
const warmUp=()=>painted.then(()=>frames(1)).then(()=>{const box=document.createElement('div');box.inert=true;box.setAttribute('aria-hidden','true');box.style.cssText='position:fixed;inset:0;overflow:hidden;z-index:99;opacity:.004;pointer-events:none';
 for(const q of['.fence','.sheet']){const o=document.querySelector(q),f=o.cloneNode(true);f.removeAttribute('id');f.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));f.querySelectorAll('video,.m3').forEach(e=>e.remove());
  f.style.cssText=`position:absolute;left:0;top:0;width:100%;transform-origin:0 0;transform:scale(${Math.min(1,innerHeight/o.offsetHeight)})`;box.append(f)}
 document.body.append(box);return frames(5).then(()=>box.remove())});
let cold=slow&&!calm;const warm=calm||slow?0:Promise.race([new Promise(r=>setTimeout(r,1200)),warmUp()]);
size();goal();p=want;lay(); // земля и фото двора видны сразу, машина приедет после загрузки
Promise.all([load,fonts,warm]).then(()=>{prep();size();goal();p=want;lay();
 if(calm||p>.05){stage.classList.remove('wait');S.th=p>.5?0:26;S.tau=p>.5?-3:0;shown=true;stick()}else{auto={D:(ox+60)/s};S.dx=auto.D;say('');stage.classList.add('wait')}
 let go=0,late=0;requestAnimationFrame(t=>{go=1;last=t;t0=late?t-DR:t;loop(t)});
 /* вкладка открыта в фоне и кадры не идут: машина сразу стоит на месте */
 setTimeout(()=>{if(go)return;late=1;if(auto){auto.stop=true;auto.D=0;S.dx=0;S.th=26;S.tau=0;shown=true;stage.classList.remove('wait')}stick();draw(0)},700)});
