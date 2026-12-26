'use strict';
/* 907 в объёме. Контуры с чертежа выдавлены в толщину, рисует видеокарта, библиотек нет.
   x вдоль машины (вперёд вправо), y вниз (земля 799), z поперёк: плюс это правый борт. 249 единиц = 1 метр */
/* собирается короткими шагами: между ними страница успевает рисовать кадры, прокрутка не дёргается */
async function Model907(cv){const nap=()=>new Promise(r=>setTimeout(r,0));
 const gl=cv.getContext('webgl',{antialias:true,alpha:true,stencil:true,premultipliedAlpha:true});if(!gl)return null;await nap();
 const G={};let g;const grp=n=>g=G[n]||(G[n]={v:[],e:[]});
 const O=[245,122,28],DK=[58,67,78],BK=[40,45,52],SV=[208,214,220],RD=[196,40,44],AU=[206,160,62],WH=[250,249,240],SE=[84,93,104],RU=[33,37,43],PT=[30,36,42];
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
 /* контур: M L H V Q, как в чертеже */
 const pth=(s,n=5)=>{const o=[];let x=0,y=0;s.replace(/([MLHVQ])([^MLHVQZ]*)/g,(_,c,a)=>{a=a.trim().split(/[ ,]+/).map(Number);if(c=='H')o.push([x=a[0],y]);else if(c=='V')o.push([x,y=a[0]]);
   else if(c=='Q')for(let i=0;i<a.length;i+=4){const[p,q,r,t]=a.slice(i,i+4);for(let k=1;k<=n;k++){const e=k/n,u=1-e;o.push([u*u*x+2*u*e*p+e*e*r,u*u*y+2*u*e*q+e*e*t])}x=r;y=t}else for(let i=0;i<a.length;i+=2)o.push([x=a[i],y=a[i+1]])});return o};
 const X=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const ear=p=>{const ix=[...p.keys()],o=[];let guard=0;while(ix.length>3&&guard++<900){let hit=0;for(let i=0;i<ix.length;i++){const m=ix.length,ia=ix[(i+m-1)%m],ib=ix[i],ic=ix[(i+1)%m],a=p[ia],b=p[ib],c=p[ic];if(X(a,b,c)<=1e-7)continue;
    if(ix.some(j=>j!=ia&&j!=ib&&j!=ic&&X(a,b,p[j])>=0&&X(b,c,p[j])>=0&&X(c,a,p[j])>=0))continue;o.push(ia,ib,ic);ix.splice(i,1);hit=1;break}if(!hit)break}o.push(...ix.slice(0,3));return o};
 const V=(p,n,c)=>g.v.push([p,n,c]),E=(a,b,n1,n2,cr)=>g.e.push([a,b,n1,n2,cr]);
 const Z=(u,v,w)=>[u,v,w],Y=(u,v,w)=>[u,w,v]; // куда выдавливать: поперёк машины или вниз
 function ex(p,w0,w1,c,m=Z){if(typeof p=='string')p=pth(p);p=p.filter((a,i)=>{const b=p[(i+1)%p.length];return Math.hypot(a[0]-b[0],a[1]-b[1])>.05});let s=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]});if(s<0)p=p.slice().reverse();
  const n=p.length,N=p.map((a,i)=>{const b=p[(i+1)%n],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return m((b[1]-a[1])/d,-(b[0]-a[0])/d,0)}),t=ear(p),dn=m(0,0,-1),up=m(0,0,1);
  for(const i of t){V(m(...p[i],w0),dn,c)}for(const i of t){V(m(...p[i],w1),up,c)}
  p.forEach((a,i)=>{const b=p[(i+1)%n],q=N[i],A=m(...a,w0),B=m(...b,w0),A1=m(...a,w1),B1=m(...b,w1);V(A,q,c);V(B,q,c);V(B1,q,c);V(A,q,c);V(B1,q,c);V(A1,q,c);E(A,B,q,dn,1);E(A1,B1,q,up,1);const r=N[(i+n-1)%n];E(A,A1,r,q,dot(r,q)<.86?1:0)})}
 const both=(p,a,b,c)=>{ex(p,a,b,c);ex(p,-b,-a,c)};
 const box=(x,y,z,x1,y1,z1,c)=>ex([[x,y],[x1,y],[x1,y1],[x,y1]],z,z1,c),box2=(x,y,z,x1,y1,z1,c)=>{box(x,y,z,x1,y1,z1,c);box(x,y,-z1,x1,y1,-z,c)};
 const basis=d=>{const u=nrm(crs(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0]));return[u,crs(d,u)]};
 function cyl(a,b,r,c,n=14,r2=r,cap=1){const d=nrm(sub(b,a)),[u,w]=basis(d),P=(o,R,i)=>{const t=i/n*6.283185,k=Math.cos(t)*R,s=Math.sin(t)*R;return[o[0]+u[0]*k+w[0]*s,o[1]+u[1]*k+w[1]*s,o[2]+u[2]*k+w[2]*s]},Q=i=>{const t=i/n*6.283185,k=Math.cos(t),s=Math.sin(t);return[u[0]*k+w[0]*s,u[1]*k+w[1]*s,u[2]*k+w[2]*s]},m=d.map(v=>-v);
  for(let i=0;i<n;i++){const A=P(a,r,i),B=P(a,r,i+1),A1=P(b,r2,i),B1=P(b,r2,i+1),q=Q(i),q1=Q(i+1),f=Q(i+.5),f0=Q(i-.5);V(A,q,c);V(B,q1,c);V(B1,q1,c);V(A,q,c);V(B1,q1,c);V(A1,q,c);if(cap){V(a,m,c);V(A,m,c);V(B,m,c);V(b,d,c);V(A1,d,c);V(B1,d,c);E(A,B,f,m,1);E(A1,B1,f,d,1)}E(A,A1,f0,f,0)}}
 const cz=(x,y,z,z1,r,c,n)=>cyl([x,y,z],[x,y,z1],r,c,n),tube=(p,r,c,n=8)=>{for(let i=1;i<p.length;i++)cyl(p[i-1],p[i],r,c,n,r,0)};
 /* тело вращения вокруг поперечной оси: колесо, диск, шар моста. pr: [радиус, z, цвет] */
 function lathe(cx,cy,pr,n=36){const m=pr.length-1,fn=[];for(let j=0;j<m;j++){const[r,z]=pr[j],[r1,z1]=pr[j+1],l=Math.hypot(r1-r,z1-z)||1;fn.push([(z1-z)/l,-(r1-r)/l])}
  const P=(j,i)=>{const t=i/n*6.283185;return[cx+Math.cos(t)*pr[j][0],cy+Math.sin(t)*pr[j][0],pr[j][1]]},Q=(j,i)=>{const t=i/n*6.283185;return[Math.cos(t)*fn[j][0],Math.sin(t)*fn[j][0],fn[j][1]]};
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const A=P(j,i),B=P(j,i+1),A1=P(j+1,i),B1=P(j+1,i+1),q=Q(j,i),q1=Q(j,i+1),c=pr[j][2];V(A,q,c);V(B,q1,c);V(B1,q1,c);V(A,q,c);V(B1,q1,c);V(A1,q,c);const f=Q(j,i+.5);E(A,A1,Q(j,i-.5),f,0);if(j){const f0=Q(j-1,i+.5);E(A,B,f0,f,dot(f0,f)<.8?1:0)}}}
 function torus(o,ax,R,r,c,n=32,m=7){const d=nrm(ax),[u,w]=basis(d),P=(i,j)=>{const t=i/n*6.283185,s=j/m*6.283185,k=R+Math.cos(s)*r,a=Math.cos(t)*k,b=Math.sin(t)*k,h=Math.sin(s)*r;return[0,1,2].map(q=>o[q]+u[q]*a+w[q]*b+d[q]*h)},N=(i,j)=>{const t=i/n*6.283185,s=j/m*6.283185,k=Math.cos(s),a=Math.cos(t)*k,b=Math.sin(t)*k,h=Math.sin(s);return[0,1,2].map(q=>u[q]*a+w[q]*b+d[q]*h)};
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const A=P(i,j),B=P(i+1,j),C=P(i+1,j+1),D=P(i,j+1),a=N(i,j),b=N(i+1,j),q=N(i+1,j+1),e=N(i,j+1);V(A,a,c);V(B,b,c);V(C,q,c);V(A,a,c);V(C,q,c);V(D,e,c);E(A,B,N(i+.5,j-.5),N(i+.5,j+.5),0);E(A,D,N(i-.5,j+.5),N(i+.5,j+.5),0)}}
 const cap2=(x,y,x1,y1,r)=>{const d=Math.hypot(x1-x,y1-y),a=(x1-x)/d*r,b=(y1-y)/d*r;return[[x-b,y+a],[x-a*.8,y-b*.8],[x+b,y-a],[x1+b,y1-a],[x1+a*.8,y1+b*.8],[x1-b,y1+a]]};

 /* ── корпус ── */
 grp('body');
 ex([[-3,-44],[-3,44],[34,84],[86,84],[86,-84],[34,-84]],598,682,DK,Y);ex([[-13,-13],[-13,13],[-3,13],[-3,-13]],634,650,BK,Y);
 box2(84,604,52,472,646,72,DK);box(84,610,-52,472,622,52,DK);
 for(const x of[122,583]){cz(x,714,-94,94,12,BK,10);lathe(x,714,[[4,-34,BK],[20,-30,BK],[29,-14,BK],[31,0,BK],[29,14,BK],[20,30,BK],[4,34,BK]],16);both([[x-20,646],[x+20,646],[x+15,706],[x-15,706]],38,48,DK)}
 cyl([148,712,0],[556,712,0],7,SV,10);box(330,646,-30,400,694,30,BK);
 await nap();/* мотор: картер, цилиндр, красный бак, шкив, стартёр справа, фильтр и глушитель слева */
 ex('M100 520H196L204 604H112L100 566Z',-44,44,BK);ex('M94 480Q94 464 108 464H196V518H100Z',-50,50,RD);box(140,456,-10,160,464,10,BK);
 ex('M170 520H206V572H170Z',44,56,BK);cyl([112,548,58],[168,548,58],12,AU,12);cyl([168,548,58],[182,548,58],9,SV,10);cyl([118,574,56],[176,574,56],9,SV,10);lathe(150,572,[[2,-62,BK],[26,-62,BK],[26,-52,BK],[30,-52,BK]],20);
 cyl([80,470,-76],[80,488,-76],31,SV,18);cyl([80,488,-76],[80,519,-76],28,SV,18);cyl([80,464,-76],[80,470,-76],8,SV,10);tube([[80,519,-76],[84,546,-74],[108,556,-60]],11,BK,10);
 cyl([186,476,-74],[186,552,-74],20,BK,14);tube([[186,476,-74],[187,440,-74],[184,418,-74],[174,398,-74]],8,BK,10);
 await nap();/* капот: бока с прорезями и вырезом, крыша, решётка с фарами */
 both('M38 448L42 437L120 421L216 426V466H108Q92 466 88 484L90 603H41L46 488L38 478Z',77,82,O);ex('M36 446L40 435L120 418L217 423V429L120 425L44 441L41 448Z',-82,82,O);ex('M36 446L43 446L49 487L46 603H39L43 487Z',-77,77,O);
 for(const s of[-1,1]){for(const[x,y]of[[56,520],[56,545],[56,570],[74,512],[74,537],[74,562]])ex(cap2(x-4,y+5,x+5,y-3,3.4),s>0?82:-82.7,s>0?82.7:-82,PT);
  const f=(q,ox)=>ex(q.map(([x,y])=>[s>0?ox+x:ox+18-x,y]),s>0?82:-82.7,s>0?82.7:-82,PT);for(const ox of s>0?[128,176]:[128,176]){f([[11,434],[15,434],[4,450],[0,450]],ox);f([[0,448],[17,448],[17,451.5],[0,451.5]],ox);f([[11,441],[14.5,441],[14.5,458],[11,458]],ox)}f([[0,436],[4,436],[17,457],[13,457]],152);f([[13,436],[17,436],[4,457],[0,457]],152)}
 for(const s of[-1,1])ex([[455,s*30],[455,s*66],[492,s*66],[492,s*30]],-1,1,WH,(u,v,w)=>[37+(u-446)*.13-3+w*2.4,u,v]);
 for(const y of[512,532,556,576])for(let i=-3;i<=3;i++)ex(cap2(y-5,i*18-4,y+5,i*18+4,3.6),-.5,.5,PT,(u,v,w)=>[42.4-(u-487)*.0345+w*.9,u,v]);
 await nap();/* короб сиденья, сиденье, подлокотники */
 box(206,500,-78,336,604,78,O);ex('M203 428L217 426L220 500H206Z',-80,80,O);
 {const pet='M5 -13Q0 -30 16 -48Q22 -32 9 -12Z';for(let i=0;i<8;i++){const a=(i*45+8)*Math.PI/180,p=pth(pet).map(([x,y])=>[263+(x*Math.cos(a)-y*Math.sin(a))*.62,555+(x*Math.sin(a)+y*Math.cos(a))*.62]);ex(p,-78.8,-78,PT)}}
 ex('M226 484L208 394Q207 384 216 383L226 382Q234 382 236 392L254 480Z',-54,54,SE);ex('M224 500V480Q226 470 238 469L326 465Q342 466 343 480L340 500Z',-56,56,SE);
 both('M232 501V458Q232 451 240 451H292Q304 451 309 462L322 500H311L299 472Q296 461 284 461H246Q240 461 240 468V501Z',64,73,BK);both('M233 456Q233 446 242 446H293Q306 446 312 458L323 487L318 489L308 464Q303 452 292 452H242Z',62,75,RD);
 await nap();/* рычаги справа у сиденья */
 box(284,478,78,338,548,104,O);box(300,470,84,326,480,100,BK);cyl([312,474,92],[320,428,92],3.4,SV,8);cyl([320,430,92],[323,404,92],6,[126,34,34],10,8.5);cyl([292,482,96],[280,452,96],3.2,SV,8);cyl([280,453,96],[272,434,96],5.5,BK,8);
 cyl([350,604,-20],[366,578,-20],3,AU,8);box(358,572,-32,380,577,-10,AU);cyl([350,604,24],[366,578,24],3,AU,8);box(358,572,14,380,577,36,AU);
 await nap();/* площадка, подножки, баки по бокам */
 box(336,603,-76,474,611,76,DK);both('M178 588H246L286 640L280 646L242 595H178Z',78,142,O);
 box(300,630,74,440,700,134,O);box(294,623,72,447,630,138,O);cyl([330,623,106],[330,612,106],8,BK,10);box(292,630,-136,452,702,-74,O);box(286,623,-140,458,630,-72,O);
 await nap();/* стойка руля */
 both('M420 466L446 447H490L486 520L478 560L464 572L462 650L457 712H445V634L441 612V514Q437 502 422 496Z',50,56,DK);ex('M419 465L446 446H491V453L448 453L424 470Z',-56,56,DK);ex('M484 453H491L487 520L480 560L474 556L480 518Z',-50,50,DK);box(452,498,-50,478,506,50,DK);
 cyl([440,458,0],[425,404,0],6,BK,10);torus([424,401,0],[-.27,-.96,0],45,4.6,BK);for(const t of[.5,2.6,4.7]){const c=Math.cos(t)*42,s=Math.sin(t)*42;cyl([424,403,0],[424+c*.96,401-c*.27,s],3,BK,6)}lathe(0,0,[[0,0,BK],[0,0,BK]],3);cyl([424,404,0],[422,395,0],9,BK,12);
 await nap();/* башня: две щеки, кожух спереди, пальцы */
 both('M530 389L561 391L577 456L590 457L613 550V642H521L523 585L526 520Z',63,71,O);ex('M563 432L590 457L613 550L606 552L584 464L558 440Z',-63,63,O);ex('M-63 549H63V642H40Q34 604 0 602Q-34 604 -40 642H-63Z',606,613,O,(u,v,w)=>[w,v,u]);for(const z of[-50,50]){cyl([612,566,z],[617,566,z],5,AU,6);cyl([612,626,z],[617,626,z],5,AU,6)}cyl([601,500,-46],[606,499,-46],5,AU,6);cyl([601,500,46],[606,499,46],5,AU,6);ex([[-24,470],[24,470],[34,545],[-34,545]],0,3,O,(u,v,w)=>[591.5+(v-464)*.255+w,v,u]);box(521,480,-63,529,640,63,DK);box(521,634,-71,613,642,71,O);
 both('M486 634L498 607L524 588H570V596H527L505 612L494 637Z',71,106,O);cz(545,405,-76,76,9,SV,12);cz(544,459,-78,78,8,SV,12);both([[534,398],[556,398],[553,428],[537,428]],71,73,SV);
 tube([[548,560,20],[520,520,30],[506,470,30],[520,430,26],[556,424,22]],4.4,BK);tube([[548,560,-20],[516,524,-30],[500,470,-30],[518,424,-26],[556,418,-22]],4.4,BK);
 await nap();/* ── стрела ── */
 grp('arm');
 both('M530 402Q531 391 541 388L560 381Q590 350 652 325Q690 308 722 303Q770 292 830 295Q870 298 912 304Q934 304 952 287L961 281Q968 276 976 279Q985 283 984 292Q978 308 962 318Q930 338 880 343Q830 350 795 361L786 358L742 362L738 372L724 370L718 356Q660 368 600 400L572 418Q560 424 552 420Q530 418 530 402Z',44,55,O);
 cz(690,330,-44,44,14,O,14);cz(872,322,-44,44,9,O,12);ex('M648 283Q690 273 716 294L762 305L826 303Q842 305 842 317Q840 330 826 330L752 331L706 346Q680 344 672 312L650 301Q642 292 648 283Z',-8,8,O);
 cz(730.2,357.3,-72,72,7,SV,10);cz(658.3,291.3,-15,15,6,AU,10);cz(828,316,-15,15,6,AU,10);cz(972.1,287.1,-60,60,8,SV,12);
 tube([[600,392,30],[640,338,34],[700,300,30],[770,282,26],[850,284,24],[920,290,22],[960,262,20],[1000,232,20]],4.2,BK);tube([[600,392,-30],[644,344,-34],[704,306,-30],[774,288,-26],[852,290,-24],[922,296,-22],[962,268,-20],[1000,240,-20]],4.2,BK);
 await nap();/* ── цилиндры: гильза от нижнего пальца, шток от верхнего ── */
 grp('lb');for(const z of[-60,60]){cyl([-8,0,z],[146,0,z],12,SV,14);cz(0,0,z-9,z+9,13,RD,14)}grp('lr');for(const z of[-60,60]){cyl([-108,0,z],[0,0,z],5,WH,10);cz(0,0,z-8,z+8,11,RD,12)}
 grp('tb');cyl([-6,0,0],[122,0,0],11,SV,14);cz(0,0,-9,9,12,RD,14);grp('tr');cyl([-92,0,0],[0,0,0],4.6,WH,10);cz(0,0,-8,8,10,RD,12);
 grp('lk');ex([[0,-8],[144.8,-8],[152,-5],[153,0],[152,5],[144.8,8],[0,8],[-7,5],[-8,0],[-7,-5]],-5,5,DK);
 await nap();/* ── ковш ── */
 grp('bk');
 both('M938 236Q940 224 953 226L1004 178H1034L1026 302L1004 308L978 304Q960 302 960 286Q960 262 944 250Q936 244 938 236Z',30,40,DK);cz(950.3,238.6,-42,42,7,SV,10);
 both('M1003 160H1032L1034 176L1026 304H1000Z',98,108,DK);box(1004,176,-108,1030,192,108,DK);box(1001,286,-108,1026,304,108,DK);box(1026,196,-30,1046,290,30,DK);
 ex('M1108 121L1048 226L1034 243V273L1042 289L1069 328L1212 333V326L1074 321L1049 283L1041 269V246L1056 230L1116 126Z',-146,146,DK);both('M1111 122L1052 227L1037 244V271L1045 287L1071 327L1210 332V314Q1204 284 1192 268Q1146 232 1128 196L1118 172Q1112 152 1121 126Z',146,152,DK);
 ex('M1176 325H1228L1230 331L1176 334Z',-152,152,SV);
 for(const z of[-112,112]){cyl([1013,292,z],[1018,214,z],9,SV,12);cyl([1018,214,z],[1022,164,z],4.4,WH,8);cz(1013,294,z-8,z+8,10,RD,12)}cz(1049,148,-138,138,7,DK,12);both('M1026 178L1040 140L1056 136L1066 150L1052 182Z',108,116,DK);
 await nap();/* челюсти: четыре зуба на двух трубах */
 grp('gr');for(const z of[-130,-44,44,130])ex(pth('M1040 150Q1075 117 1125 116Q1190 117 1236 156Q1254 176 1257 190Q1254 196 1249 191Q1236 172 1215 158Q1190 140 1160 139Q1100 140 1062 168L1046 166Q1036 160 1040 150Z',6),z-4.5,z+4.5,DK);
 cz(1112,128,-134,134,5.5,SV,10);cz(1192,140,-134,134,5.5,SV,10);for(const z of[-112,112]){ex('M1012 158L1044 140L1056 150L1046 166L1018 172Z',z-5,z+5,DK);cz(1022,163,z-8,z+8,9,RD,12)}
 await nap();/* ── колесо одно, рисуется четыре раза ── */
 grp('wh');lathe(0,0,[[54,-27,RU],[76,-29,RU],[84,-21,RU],[84,21,RU],[76,29,RU],[54,27,RU],[51,24,SV],[46,21,SV],[44,2,SV],[24,0,SV],[22,8,SV],[14,10,SV],[14,18,BK],[0,18,BK]],36);lathe(0,0,[[54,-27,BK],[0,-22,BK]],20);
 for(let i=0;i<5;i++){const a=i*1.2566;cz(Math.cos(a)*33,Math.sin(a)*33,1,7,3.4,AU,6)}
 for(let s=-1;s<2;s+=2)for(let i=0;i<17;i++){const a=(i+(s>0?.5:0))*6.283185/17,q=(r,t,z)=>[Math.cos(a+t)*r,Math.sin(a+t)*r,z],h=.074,k=.2,z0=-2*s,z1=31*s,r0=82,r1=91,A=[q(r0,-h,z0),q(r0,h,z0),q(r0-4,h+k,z1),q(r0-4,-h+k,z1)],B=[q(r1,-h*.8,z0),q(r1,h*.8,z0),q(r1-4,h*.8+k,z1),q(r1-4,-h*.8+k,z1)],F=[B,[A[0],A[1],B[1],B[0]],[A[1],A[2],B[2],B[1]],[A[2],A[3],B[3],B[2]],[A[3],A[0],B[0],B[3]]],m=q(86,k/2,15*s),N=F.map(f=>{let n=nrm(crs(sub(f[1],f[0]),sub(f[2],f[0])));const c=[0,1,2].map(j=>(f[0][j]+f[2][j])/2-m[j]);return dot(n,c)<0?n.map(v=>-v):n});
  F.forEach((f,j)=>{for(const t of[0,1,2,0,2,3])V(f[t],N[j],RU)});for(let j=0;j<4;j++){E(B[j],B[(j+1)%4],N[0],N[j+1],1);E(A[j],B[j],N[(j+3)%4+1],N[j+1],1)}}
 await nap();/* поворотный круг на земле */
 grp('fl');{const R=520,n=96;for(let i=0;i<n;i++){const a=i/n*6.283185,b=(i+1)/n*6.283185,p=(r,t)=>[Math.cos(t)*r,0,Math.sin(t)*r],u=[0,-1,0];E(p(R,a),p(R,b),u,u,1);if(i%2==0)E(p(R,a),p(i%8?R+14:R+30,a),u,u,1)}}

 /* ── видеокарта ── */
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},prog=(v,f,at)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));at.forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);return{p,u:{}}};await nap();
 const PR='#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n',HD=`precision highp float;uniform vec4 T;uniform vec2 S;uniform vec4 Q;uniform vec3 C;uniform vec4 K;uniform vec2 F;
vec3 W(vec3 p){return vec3(p.x*T.x-p.y*T.y+T.z,p.x*T.y+p.y*T.x+T.w,p.z*S.x+S.y);}
vec3 R(vec3 n){return vec3(n.x*T.x-n.y*T.y,n.x*T.y+n.y*T.x,n.z*S.x);}
vec3 A(vec3 v){float x=v.x*Q.x+v.z*Q.y,z=v.z*Q.x-v.x*Q.y,y=-v.y;return vec3(x,y*Q.z-z*Q.w,y*Q.w+z*Q.z);}
vec4 J(vec3 w){vec3 v=A(w-C);float e=1.-v.z*K.z;return vec4(v.xy*K.xy+F*e,-v.z/1100.+K.z*1100.,e);}
`;
 const pf=prog(HD+`attribute vec3 p;attribute vec3 n;attribute vec3 c;varying vec3 N;varying vec3 B;varying float D;uniform float H;void main(){vec3 w=W(p);if(H>.5){float h=799.-w.y;w=vec3(w.x-h*.16,799.,w.z-h*.30);}N=A(R(n));B=c;D=w.x-(799.-w.y)*.27;gl_Position=J(w);}`,
  PR+`varying vec3 N;varying vec3 B;varying float D;uniform float H;uniform float P;uniform float X;uniform vec3 G;void main(){if(D>X)discard;if(H>.5){gl_FragColor=vec4(G*H*.1,H*.1);return;}
vec3 n=normalize(N);float l=dot(n,vec3(-.38,.76,.53)),a=smoothstep(-.45,.9,l);vec3 paper=mix(vec3(.835,.892,.888),vec3(1.,.996,.98),a);vec3 v=B*mix(.5,1.06,a)+vec3(.10,.13,.15)*pow(max(0.,dot(n,normalize(vec3(-.3,.6,1.2)))),18.);
float d=P-D,k=step(0.,d);vec3 o=mix(paper,v,k);o=mix(o,vec3(1.,.76,.1),step(0.,d)*(1.-smoothstep(9.,11.,d)));gl_FragColor=vec4(o,1.);}`,['p','n','c']);
 const pl=prog(HD+`attribute vec3 p;attribute vec3 q;attribute vec4 n;attribute vec4 m;uniform vec3 V;uniform float U;varying float D;void main(){vec3 a=W(p),b=W(q);vec4 c=J(a),d=J(b);D=(m.w<.5?a.x-(799.-a.y)*.27:b.x-(799.-b.y)*.27);
float f=mod(m.w*3.+.1,2.)<1.?0.:1.;float en=m.w*3.>1.5?1.:0.;vec4 o=en>.5?d:c;
if(n.w<.5){vec3 e=mix(vec3(0.,0.,1.),vec3(0.,0.,1./max(K.z,1e-5)),step(1e-5,K.z));vec3 va=A(a-C),vd=K.z>1e-5?e-va:e;if(dot(A(R(n.xyz)),vd)*dot(A(R(m.xyz)),vd)>=0.){gl_Position=vec4(2.,2.,2.,1.);return;}}
vec2 s=(d.xy/d.w-c.xy/c.w)*V.xy;float L=length(s);s=L>1e-4?s/L:vec2(1.,0.);vec2 t=vec2(-s.y,s.x)*(f*2.-1.)+s*(en*2.-1.)*.6;o.xy+=t*V.z/V.xy*o.w;o.z-=U*o.w;gl_Position=o;}`,
  PR+`varying float D;uniform float P;uniform float X;uniform vec4 I;uniform vec4 I2;void main(){if(D>X)discard;gl_FragColor=P>D?I2:I;}`,['p','q','n','m']);
 await nap();
 let nv=0,ne=0;for(const k in G){await nap();const o=G[k],a=new ArrayBuffer(o.v.length*20),f=new Float32Array(a),b=new Int8Array(a),c=new Uint8Array(a);o.v.forEach(([p,n,q],i)=>{f.set(p,i*5);b.set(n.map(v=>Math.round(v*127)),i*20+12);c.set(q,i*20+16)});
  const a2=new ArrayBuffer(o.e.length*4*32),f2=new Float32Array(a2),b2=new Int8Array(a2),ix=new Uint16Array(o.e.length*6);o.e.forEach(([p,q,n,m,cr],i)=>{for(let j=0;j<4;j++){const t=i*4+j;f2.set(p,t*8);f2.set(q,t*8+3);b2.set(n.map(v=>Math.round(v*127)),t*32+24);b2[t*32+27]=cr*127;b2.set(m.map(v=>Math.round(v*127)),t*32+28);b2[t*32+31]=Math.round(j/3*127)}ix.set([0,1,2,1,3,2].map(v=>v+i*4),i*6)});
  const mk=(t,d)=>{const h=gl.createBuffer();gl.bindBuffer(t,h);gl.bufferData(t,d,gl.STATIC_DRAW);return h};nv+=o.v.length;ne+=o.e.length;G[k]={nv:o.v.length,ne:ix.length,vb:o.v.length?mk(gl.ARRAY_BUFFER,a):0,eb:mk(gl.ARRAY_BUFFER,a2),ib:mk(gl.ELEMENT_ARRAY_BUFFER,ix),t:[1,0,0,0],s:[1,0]}}
 /* видеокарта готовит шейдеры сама, спрашиваем результат, только когда он есть */
 const lk=gl.getExtension('KHR_parallel_shader_compile');for(let i=0;lk&&i<90&&![pf,pl].every(o=>gl.getProgramParameter(o.p,lk.COMPLETION_STATUS_KHR));i++)await new Promise(r=>setTimeout(r,16));
 for(const o of[pf,pl]){await nap();if(!gl.getProgramParameter(o.p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(o.p));for(let i=0;i<gl.getProgramParameter(o.p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(o.p,i).name;o.u[n]=gl.getUniformLocation(o.p,n)}}
 /* части двигаются так же, как на первом экране */
 const R2=Math.PI/180,rt=(p,o,a)=>{const c=Math.cos(a),s=Math.sin(a),x=p[0]-o[0],y=p[1]-o[1];return[o[0]+x*c-y*s,o[1]+x*s+y*c]},PO=[545,405],HO=[972.1,287.1],CO=[544,459],LO1=[730.2,357.3],TO=[550,452],RO=[658.3,291.3],BO=[828,316],AO=[950.3,238.6],HG=[1049,148];
 const about=(o,a,t=[0,0])=>{const c=Math.cos(a),s=Math.sin(a);return[c,s,o[0]-(o[0]*c-o[1]*s)+t[0],o[1]-(o[0]*s+o[1]*c)+t[1]]},ang=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]),at=(p,a)=>[Math.cos(a),Math.sin(a),p[0],p[1]];
 const M={pin:[0,0],nv,ne,yaw:0,pitch:0,k:0,cx:0,cy:0,cz:0,scale:1,ox:0,oy:0,paint:-900,show:3000,floor:0,shadow:0,line:1.3,spin:0,gone:false};
 M.pose=(th,tau=0,op=0)=>{const a=-th*R2,b=-(th<0?15*(th/60)**2+3:3+9*(th/48))*R2-tau*R2,h=rt(HO,PO,a),t=[h[0]-HO[0],h[1]-HO[1]];G.arm.t=about(PO,a);G.bk.t=about(HO,b,t);const g1=rt(HG,HO,b),hg=[g1[0]+t[0],g1[1]+t[1]],c=b-op*R2;G.gr.t=about(HG,c,[hg[0]-HG[0],hg[1]-HG[1]]);
  const l=rt(LO1,PO,a),r=rt(RO,PO,a),q=rt(BO,PO,a),a1=rt(AO,HO,b),z=[a1[0]+t[0],a1[1]+t[1]];G.lb.t=at(CO,ang(CO,l));G.lr.t=at(l,ang(CO,l));G.tb.t=at(TO,ang(TO,r));G.tr.t=at(r,ang(TO,r));G.lk.t=at(q,ang(q,z));M.pin=h;M.bk=p=>{const v=rt(p,HO,b);return[v[0]+t[0],v[1]+t[1]]};M.arm=p=>rt(p,PO,a)};
 G.fl.t=[1,0,560,799];M.pose(0);
 const at3=(n,l)=>{for(let i=0;i<4;i++)i<n?gl.enableVertexAttribArray(i):gl.disableVertexAttribArray(i);l()},WL=[[122,1],[583,1],[122,-1],[583,-1]];
 M.size=(w,h,d)=>{cv.width=Math.round(w*d);cv.height=Math.round(h*d);M.w=w;M.h=h;M.d=d};
 const cam=()=>({q:[Math.cos(M.yaw),Math.sin(M.yaw),Math.cos(M.pitch),Math.sin(M.pitch)],k:[2*M.scale/M.w,2*M.scale/M.h,M.k*.00042],f:[2*M.ox/M.w-1,1-2*M.oy/M.h]});
 M.xy=(x,y,z)=>{const c=cam(),X=x-M.cx,Y1=-(y-M.cy),Z1=z-M.cz,a=X*c.q[0]+Z1*c.q[1],b=Z1*c.q[0]-X*c.q[1],e=Y1*c.q[2]-b*c.q[3],d=Y1*c.q[3]+b*c.q[2],w=1-d*c.k[2];return[M.ox+a*M.scale/w,M.oy-e*M.scale/w,d]};
 M.draw=()=>{const c=cam();gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  const com=u=>{gl.uniform4fv(u.Q,c.q);gl.uniform3f(u.C,M.cx,M.cy,M.cz);gl.uniform4f(u.K,c.k[0],c.k[1],c.k[2],0);gl.uniform2fv(u.F,c.f);gl.uniform1f(u.P,M.paint);gl.uniform1f(u.X,M.show)};
  const parts=f=>{for(const k in G)if(k!='wh'&&k!='fl')f(G[k],G[k].t,G[k].s);for(const[x,s]of WL)f(G.wh,[Math.cos(M.spin),Math.sin(M.spin),x,714],[s,s*121])};
  const faces=(o,t,s)=>{gl.bindBuffer(gl.ARRAY_BUFFER,o.vb);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.vertexAttribPointer(1,3,gl.BYTE,true,20,12);gl.vertexAttribPointer(2,3,gl.UNSIGNED_BYTE,true,20,16);gl.uniform4fv(pf.u.T,t);gl.uniform2fv(pf.u.S,s);gl.drawArrays(gl.TRIANGLES,0,o.nv)};
  const lines=(o,t,s)=>{gl.bindBuffer(gl.ARRAY_BUFFER,o.eb);gl.vertexAttribPointer(0,3,gl.FLOAT,false,32,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,32,12);gl.vertexAttribPointer(2,4,gl.BYTE,true,32,24);gl.vertexAttribPointer(3,4,gl.BYTE,true,32,28);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,o.ib);gl.uniform4fv(pl.u.T,t);gl.uniform2fv(pl.u.S,s);gl.drawElements(gl.TRIANGLES,o.ne,gl.UNSIGNED_SHORT,0)};
  if(M.floor>.01){at3(4,()=>{});gl.useProgram(pl.p);com(pl.u);gl.uniform3f(pl.u.V,cv.width,cv.height,M.line*M.d);gl.uniform1f(pl.u.U,0);const a=.3*M.floor;gl.uniform4f(pl.u.I,.008*a,.294*a,.329*a,a);gl.uniform4f(pl.u.I2,.008*a,.294*a,.329*a,a);gl.depthMask(false);lines(G.fl,G.fl.t,G.fl.s);gl.depthMask(true)}
  at3(3,()=>{});gl.useProgram(pf.p);com(pf.u);
  if(M.shadow>.01){gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);gl.depthMask(false);gl.uniform1f(pf.u.H,1+M.shadow*.9);gl.uniform3f(pf.u.G,.008,.2,.23);parts(faces);gl.depthMask(true);gl.disable(gl.STENCIL_TEST)}
  gl.uniform1f(pf.u.H,0);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,1);parts(faces);gl.disable(gl.POLYGON_OFFSET_FILL);
  at3(4,()=>{});gl.useProgram(pl.p);com(pl.u);gl.uniform3f(pl.u.V,cv.width,cv.height,M.line*M.d);gl.uniform1f(pl.u.U,.0019);gl.uniform4f(pl.u.I,.008,.294,.329,1);gl.uniform4f(pl.u.I2,.02,.13,.16,1);parts(lines)};
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();M.gone=true});
 return M}

/* ── блок «907 со всех сторон» ── */
(async()=>{const box=$('#m3b'),cv=$('#m3'),sv=$('#m3s'),st=$('#stamp'),btn=$$('#vw [data-v]'),ink=$('#m3c'),hint=$('#turn');let M=null;try{M=await Model907(cv)}catch{}if(!M){box.classList.add('flat');return}
 const N=2.16,small=()=>box.clientWidth<=700;
 /* вид: поворот, наклон, стрела, челюсти, куда смотрим и сколько единиц влезает в кадр; на телефоне свой поворот */
 const VW={
  size:{y:-.62,p:.17,my:-.86,th:48,op:0,c:[600,322,0],f:[1230,1130],mf:[1060,1190],
   dim:[[[0,799,172],[697,799,172],'2,8 м',1],[[735,799,-150],[735,799,150],'1,2 м',1],[()=>[M.pin[0]+345,799,0],()=>[M.pin[0]+345,M.pin[1],0],'3 м',-1,()=>[M.pin[0],M.pin[1],60]]]},
  motor:{y:.72,p:.2,th:-40,op:0,c:[185,556,10],f:[840,660],mf:[480,500],note:[[[140,548,71],.09,-.43,'дизель, 32 л. с.',-.42,-.36]]},
  lever:{y:.26,p:.46,th:-46,op:0,c:[330,496,10],f:[900,700],mf:[480,500],note:[[[323,404,92],.12,-.30,'стрела и ковш',-.24,-.32]]},
  bucket:{y:-.86,p:.12,th:14,op:46,c:()=>{const b=M.bk([1090,250]);return[b[0]-150,b[1]+40,0]},f:[960,760],mf:[620,660],note:[[()=>[...M.bk([1130,300]),60],-.02,.26,'ковш 0,5 м³',-.34,.22],[()=>{const b=M.bk([1049,148]),q=M.bk([1150,40]);return[(b[0]+q[0])/2,(b[1]+q[1])/2,130]},.27,-.075,'держат груз',-.45,-.19]]},
  drive:{y:-.66,p:.13,th:-28,op:0,c:[405,545,0],f:[1100,800],mf:[760,700],note:[[[583,714,140],.16,.10,'крутят все четыре',.10,.13],[[122,700,140],-.08,.17,'шины «ёлочка»',-.10,-.42]]}};
 const FC={size:[['Длина','2,8 м'],['Ширина','1,2 м'],['Подъём','3 м'],['Масса','900 кг']],motor:[['Топливо','дизель'],['Мощность','32 л. с.'],['Цилиндр','один'],['Охлаждение','водяное']],lever:[['Рычаг','один: стрела и ковш'],['Руль','с гидравликой'],['Коробка','механическая'],['Привод','полный 4×4']],bucket:[['Объём','0,5 м³'],['Груз','400 кг'],['Подъём','3 м'],['В комплекте','ковш и вилы']],drive:[['Привод','полный 4×4'],['Шины','12 размер'],['Рисунок','«ёлочка»'],['Масса','900 кг']]};
 let v='size',w=0,h=0,on=0,run=0,last=0,t0=0,intro=calm?0:1,own=0,dy=0,dp=0,vy=0,pt=2300,inkOn=0,dirty=1,lab=0;
 const S={y:0,p:0,th:-50,op:0,x:470,q:560,s:1,k:0,fl:0,sh:0},A={...S},T={...S}; // S сейчас, A сглаженная цель, T цель
 const aim=()=>{const q=VW[v],c=typeof q.c=='function'?q.c():q.c,m=small(),f=m&&q.mf||q.f;T.y=(m&&q.my||q.y)+dy;T.p=q.p+dp;T.th=q.th;T.op=q.op;T.x=c[0];T.q=c[1];T.s=Math.log(Math.min(w/f[0],h/f[1]));T.k=1;T.fl=1;T.sh=1};
 const fit=()=>{const W=box.clientWidth,H=cv.clientHeight;if(!W||W==w&&H==h)return;w=W;h=H;M.size(w,h,Math.min(devicePixelRatio||1,2,Math.sqrt(4.6e6/(w*h))));M.line=small()?1.05:1.25;sv.setAttribute('viewBox',`0 0 ${w} ${h}`);
  if(intro==1){Object.assign(S,{x:630,s:Math.log(Math.min(w/1480,h/900))});Object.assign(A,S);Object.assign(T,S)}else{aim();if(calm||!on){Object.assign(S,T);Object.assign(A,T)}}dirty=1};
 /* подписи поверх модели: размеры и выноски */
 const NS='http://www.w3.org/2000/svg',el=(n,p)=>{const e=document.createElementNS(NS,n);p.append(e);return e};let items=[];
 const label=()=>{sv.innerHTML='';items=[];const q=VW[v];for(const d of q.dim||[]){const g=el('g',sv);g.setAttribute('class','dm');const l=el('path',g),a=el('path',g),x=el('path',g),t=el('text',g);a.setAttribute('class','ar');x.setAttribute('class','ds');t.textContent=d[2];items.push({d,l,a,x,t})}for(const n of q.note||[]){const g=el('g',sv),l=el('path',g),c=el('circle',g),t=el('text',g);c.setAttribute('r',small()?4:5.5);t.textContent=n[3];items.push({n,l,c,t})}};
 const val=p=>typeof p=='function'?p():p,f1=x=>x.toFixed(1);
 const place=()=>{for(const i of items){if(i.d){const a=M.xy(...val(i.d[0])),b=M.xy(...val(i.d[1])),L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-u[1],u[0]],k=small()?9:14,e=k*.24,A2=(o,s)=>`M${f1(o[0])} ${f1(o[1])}L${f1(o[0]+u[0]*k*s+n[0]*e)} ${f1(o[1]+u[1]*k*s+n[1]*e)}L${f1(o[0]+u[0]*k*s-n[0]*e)} ${f1(o[1]+u[1]*k*s-n[1]*e)}Z`,q=8;
   i.l.setAttribute('d',`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}M${f1(a[0]-n[0]*q)} ${f1(a[1]-n[1]*q)}L${f1(a[0]+n[0]*q)} ${f1(a[1]+n[1]*q)}M${f1(b[0]-n[0]*q)} ${f1(b[1]-n[1]*q)}L${f1(b[0]+n[0]*q)} ${f1(b[1]+n[1]*q)}`);i.a.setAttribute('d',L>k*3?A2(a,1)+A2(b,-1):'');
   let r=Math.atan2(u[1],u[0])*57.2958;if(r>90)r-=180;if(r<-90)r+=180;if(Math.abs(r)>80)r=-90;const o=(small()?13:20)*i.d[3],rr=r/57.2958,ox=-Math.sin(rr)*o,oy=Math.cos(rr)*o;i.t.setAttribute('transform',`translate(${f1((a[0]+b[0])/2+ox)} ${f1((a[1]+b[1])/2+oy)}) rotate(${f1(r)})`);i.t.style.opacity=L>46?1:0;if(i.d[4]){const c=M.xy(...i.d[4]());i.x.setAttribute('d',`M${f1(c[0])} ${f1(c[1])}L${f1(b[0])} ${f1(b[1])}`)}}
  else{const p=M.xy(...val(i.n[0])),tw=i.t.getComputedTextLength(),m=small()&&i.n.length>4?4:1,x=clamp(p[0]+i.n[m]*Math.min(w,900),12,w-tw-12),y=clamp(p[1]+i.n[m+(m>1?1:1)]*h,small()?30:44,h-14),l=x+tw/2<p[0],e=l?x+tw:x;i.c.setAttribute('cx',p[0]);i.c.setAttribute('cy',p[1]);i.l.setAttribute('d',`M${f1(p[0])} ${f1(p[1])}L${f1(e)} ${f1(y+7)}H${f1(l?x:x+tw)}`);i.t.setAttribute('x',f1(x));i.t.setAttribute('y',f1(y))}}};
 const show=(n,user)=>{if(user){own=1;intro=0}v=n;box.dataset.v=n;dy=dp=vy=0;btn.forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==n));st.innerHTML=FC[n].map(([a,b],i)=>`<tr><th scope="row">${a}</th><td>${b.replace(/ /g,'\u00a0')}</td>${i?'':'<td rowspan="4" class="nm">Погрузчик 907</td>'}</tr>`).join('');if(user)redo(st,'nw');lab=0;sv.classList.remove('on');aim();dirty=1};
 const step=t=>{if(!on||M.gone){run=0;return}requestAnimationFrame(step);const dt=Math.min(.04,(t-last)/1000||.016);last=t;
  if(intro){const e=(t-t0)/1000;M.show=mix(-260,1500,ss(0,1.05,e));M.paint=mix(-420,1700,clamp((e-2.35)/1.35));if(e>1.0)aim();if(e>3.75){intro=0;M.show=3000;M.paint=pt}dirty=1}
  else if(M.paint!=pt){const d=pt-M.paint;M.paint=Math.abs(d)<2600*dt?pt:M.paint+Math.sign(d)*2600*dt;if(pt<0&&M.paint>1700)M.paint=1700;if(pt>0&&M.paint<-420)M.paint=-420;dirty=1}
  if(!intro){if(Math.abs(vy)>.0002&&!hold){dy+=vy;vy*=Math.exp(-dt*3.2);dirty=1}if(!own){T.y=VW[v].y+(small()&&VW[v].my?VW[v].my-VW[v].y:0)+Math.sin((t-t0-3750)*.00055)*.13;dirty=1}else aim()}
  let mv=0;const k=1-Math.exp(-dt*(hold?22:6.5));for(const i in S){A[i]+=(T[i]-A[i])*k;const d=(A[i]-S[i])*k;S[i]+=d;mv=Math.max(mv,Math.abs(d)*(i=='x'||i=='q'?.01:1),Math.abs(T[i]-S[i])*(i=='x'||i=='q'?.002:.2))}
  if(!lab&&(!intro||(t-t0)>3100)&&Math.abs(T.y-S.y)<.16&&Math.abs(T.s-S.s)<.05){lab=1;label();sv.classList.add('on');dirty=1}
  if(mv>.0002||dirty)paint()};
 const paint=()=>{dirty=0;M.pose(S.th,0,S.op);Object.assign(M,{yaw:S.y,pitch:S.p,k:S.k,cx:S.x,cy:S.q,scale:Math.exp(S.s),ox:w/2,oy:h/2,floor:S.fl,shadow:S.sh});M.draw();if(lab)place()};
 let hold=0,px=0,py=0;cv.addEventListener('pointerdown',e=>{if(intro)return;hold=1;own=1;vy=0;px=e.clientX;py=e.clientY;try{cv.setPointerCapture(e.pointerId)}catch{}cv.classList.add('gr');hint.classList.add('off')});
 cv.addEventListener('pointermove',e=>{if(!hold)return;const a=(e.clientX-px)*(small()?.0095:.0072),b=e.pointerType=='touch'?0:(e.clientY-py)*.004;px=e.clientX;py=e.clientY;dy+=a;vy=vy*.5+a*.5;dp=clamp(dp+b,-VW[v].p-.05,.75-VW[v].p);aim();dirty=1});
 for(const n of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(n,()=>{hold=0;cv.classList.remove('gr')});
 cv.addEventListener('keydown',e=>{const d={ArrowLeft:-.25,ArrowRight:.25}[e.key];if(d){e.preventDefault();own=1;dy+=d;hint.classList.add('off');aim()}});
 btn.forEach(b=>b.addEventListener('click',()=>show(b.dataset.v,1)));$$('#tr [data-v]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.v,1)));
 ink.addEventListener('click',()=>{inkOn^=1;pt=inkOn?-420:2300;if(calm)M.paint=pt;if(!inkOn)M.paint=-420;else M.paint=1700;ink.textContent=inkOn?'В цвете':'Чертёж';intro=0;M.show=3000;dirty=1;if(calm)paint()});
 cv.addEventListener('webglcontextlost',()=>box.classList.add('flat'));
 box.classList.add('on');new ResizeObserver(()=>{fit();if(calm){aim();Object.assign(S,T);label();lab=1;sv.classList.add('on');paint()}}).observe(box);fit();show('size');
 if(calm){M.paint=pt;Object.assign(S,T);lab=1;label();sv.classList.add('on');paint();const again=()=>{aim();Object.assign(S,T);lab=1;label();sv.classList.add('on');paint()};btn.forEach(b=>b.addEventListener('click',again));$$('#tr [data-v]').forEach(b=>b.addEventListener('click',again));cv.addEventListener('pointermove',()=>{if(hold)again()});cv.addEventListener('keydown',again);return}
 M.show=-300;Object.assign(T,S);inView(box,q=>{on=q;if(q&&!run){run=1;last=performance.now();if(!t0)t0=last;requestAnimationFrame(step)}},{threshold:.38});new IntersectionObserver(e=>{if(!e[0].isIntersecting)on=0;else if(t0&&!run){on=1;run=1;last=performance.now();requestAnimationFrame(step)}else if(t0)on=1},{threshold:0}).observe(box)})();
