'use strict';
/* Данные продавца: телефон, чат и цены меняются только здесь */
const SHOP={
 tel:null,      // '+7XXXXXXXXXX' — кнопки «Связаться на Авито» станут «Позвонить»
 max:null,      // ссылка на чат в MAX — заявка пойдёт туда вместо Авито
 avito:'https://www.avito.ru/brands/spectechnalichii2',
 prices:{907:420000,928:null,940:null,988:null}
};
const NB='\u00a0',rub=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,NB)+NB+'₽',price=m=>SHOP.prices[m]?rub(SHOP.prices[m]):null;
const plural=(n,a,b,c)=>{const d=n%10,h=n%100;return d==1&&h!=11?a:d>1&&d<5&&(h<12||h>14)?b:c};
const near=(el,f,o={threshold:.35})=>{const i=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){i.disconnect();f()}},o);i.observe(el)};
const inView=(el,f,o={threshold:.2})=>new IntersectionObserver(e=>f(e[e.length-1].isIntersecting),o).observe(el);
const mark=(el,on)=>on?el.setAttribute('aria-current','true'):el.removeAttribute('aria-current');
const redo=(el,c)=>{el.classList.remove(c);void el.offsetWidth;el.classList.add(c)};

/* связь: всё ведёт в магазин на Авито, пока не вписаны номер или чат */
const toast=$('#toast');let tst=0;const tell=s=>{toast.textContent=s;toast.classList.add('on');clearTimeout(tst);tst=setTimeout(()=>toast.classList.remove('on'),3200)};
const CHAT=SHOP.max||SHOP.avito,CN=SHOP.max?'MAX':'Авито';
$$('.go').forEach(a=>{if(SHOP.tel&&!a.classList.contains('keep')){a.href='tel:'+SHOP.tel;a.removeAttribute('target');a.textContent='Позвонить'}else a.href=CHAT});
$('#cp').href=CHAT;$('#cp').textContent=`Скопировать и открыть ${CN}`;if(SHOP.max)$('.hint').textContent='Вставьте текст в чат и отправьте. Ответим там же.';
$$('[data-a=p907]').forEach(e=>e.textContent=price(907));$$('#all [data-p]').forEach(e=>{const m=e.dataset.p,v=price(m);if(v){e.replaceWith(v);return}
 e.addEventListener('click',()=>{st8.load=st8.job='';need(m);redo($('#tk'),'sw2')})});

/* заголовки поднимаются из-за строки, как груз */
if(!calm)$$('main h2').forEach(h=>{if(h.closest('.scene'))return;let i=0;for(const n of[...h.childNodes])if(n.nodeType==3){const f=document.createDocumentFragment();
  n.textContent.split(/( )/).forEach(w=>{if(!w||w==' '){f.append(w);return}const o=document.createElement('span'),b=document.createElement('span');o.className='wd';b.style.transitionDelay=i++*60+'ms';b.textContent=w;o.append(b);f.append(o)});n.replaceWith(f)}
 near(h,()=>h.classList.add('up'),{threshold:.35})});

/* копируем сразу, внутри нажатия: так срабатывает и там, где следом открывается другая вкладка */
function copy(text){const a=document.createElement('textarea');a.value=text;a.readOnly=true;a.style.cssText='position:fixed;top:0;opacity:0;font-size:16px';document.body.append(a);a.select();a.setSelectionRange(0,text.length);let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();if(!ok&&navigator.clipboard){navigator.clipboard.writeText(text).catch(()=>{});ok=true}return ok}

/* шапка */
const hd=$('#hd'),hdr=()=>hd.classList.toggle('on',scene.getBoundingClientRect().bottom<innerHeight-24);addEventListener('scroll',hdr,{passive:true});hdr();

/* видео: крутятся, только пока их видно */
let lastS=0;addEventListener('scroll',()=>{lastS=performance.now()},{passive:true});
const rest=f=>{const t=setInterval(()=>{if(performance.now()-lastS>150){clearInterval(t);f()}},60);return t}; // включаем, когда прокрутка замерла: старт видео не дёргает страницу
const coal=$('#vCoal');if(calm)coal.controls=true;else{let t=0;inView(coal,v=>{clearInterval(t);if(v)t=rest(()=>coal.play().catch(()=>{}));else coal.pause()})}
const ph=$('#ph'),vc=$('#vCall'),tm=$('#tm');let sec=0,tick=0,auto1=0;
function answer(){clearTimeout(auto1);clearInterval(auto1);ph.dataset.s='talk';sec=0;tm.textContent='0:00';clearInterval(tick);tick=setInterval(()=>{sec++;tm.textContent=`${sec/60|0}:${String(sec%60).padStart(2,'0')}`},1000);vc.play().catch(()=>{})}
function hang(){clearTimeout(auto1);clearInterval(auto1);clearInterval(tick);ph.classList.remove('go');ph.dataset.s='ring';vc.pause();tm.textContent=sec?'звонок завершён':'пропущенный видеозвонок'}
$('#yes').onclick=answer;$('#no').onclick=hang;
near(ph,()=>{vc.preload='auto';if(calm)return;ph.classList.add('go');auto1=setTimeout(()=>{auto1=rest(answer)},2400)},{threshold:.5});
inView(ph,v=>{if(ph.dataset.s=='talk')v?vc.play().catch(()=>{}):vc.pause()});

/* чертёж: стрела поднимается, размер растёт. Точки те же, что у машины на первом экране, только машина смотрит вправо */
{const m=p=>[1280-p[0],p[1]],O=m(P),h0=m(H),q=id=>document.getElementById(id),n1=v=>v.toFixed(1),rods={dC:[$('#dC path'),.68],dT:[$('#dT path'),.62]};
 const L0={dC:212.2,dT:193.8},low=-50;
 const place=(th,arm,bk)=>{const a=-th*D,b=-base(th),h=rot(h0,O,a);arm.setAttribute('transform',`rotate(${n1(-th)} ${O})`);bk.setAttribute('transform',`translate(${n1(h[0]-h0[0])} ${n1(h[1]-h0[1])}) rotate(${n1(b)} ${h0})`);return{a,b:b*D,h}};
 const strut=(id,a,b)=>{const e=q(id),d=Math.hypot(b[0]-a[0],b[1]-a[1]);e.setAttribute('transform',`translate(${n1(a[0])} ${n1(a[1])}) rotate(${n1(Math.atan2(b[1]-a[1],b[0]-a[0])/D)})`);const r=rods[id];if(r){const x=n1(L0[id]*r[1]);r[0].setAttribute('d',`M${x} -4.5H${n1(d)}V4.5H${x}Z`)}return d};
 const draw907=th=>{const{a,b,h}=place(th,q('dAr'),q('dBk'));strut('dC',m(C),rot(m(L),O,a));strut('dT',m(T),rot(m(Rt),O,a));
  const A1=rot(m(A),h0,b),a1=[A1[0]+h[0]-h0[0],A1[1]+h[1]-h0[1]],b1=rot(m(B),O,a);strut('dLk',b1,a1);
  const X=1312,y=h[1],k=clamp((799-y)/790*3,0,3),cb=rot([1110,220],h0,b),c=[cb[0]+h[0]-h0[0],cb[1]+h[1]-h0[1]];
  q('bV').setAttribute('d',`M${n1(h[0]+16)} ${n1(y)}H${X+14}M${X} 799V${n1(y)}`);q('bA').setAttribute('d',`M${X} ${n1(y)}l6 30h-12zM${X} 799l6 -30h-12z`);
  const t=q('bT');t.textContent=k>2.96?'3 м':k.toFixed(1).replace('.',',')+' м';t.setAttribute('transform',`translate(${X-14} ${n1((y+799)/2)}) rotate(-90)`);
  q('ldB').setAttribute('cx',n1(c[0]));q('ldB').setAttribute('cy',n1(c[1]));q('ldP').setAttribute('d',`M${n1(c[0])} ${n1(c[1])}L560 -210H40`)};
 const gh=q('gh'),ga=q('dAr').cloneNode(true),gb=q('dBk').cloneNode(true);ga.removeAttribute('id');gb.removeAttribute('id');gh.append(gb,ga);place(low,ga,gb);
 draw907(calm?HI:low);
 if(!calm)near($('#bp'),()=>{const t1=performance.now()+350;requestAnimationFrame(function f(t){const k=clamp((t-t1)/3000),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;draw907(low+(HI-low)*e);if(k<1)requestAnimationFrame(f)})},{threshold:.55});}

/* табличка завода: строка перевода подсвечивает место на табличке */
{const rows=$$('#tr button'),hl=$('#hl');let i=0,run=0;const on=b=>{rows.forEach(r=>mark(r,r==b));const[x,y,w,h]=b.dataset.r.split(' ').map(Number),px=(v,s)=>`calc(14px + (100% - 28px)*${v/s})`;
  Object.assign(hl.style,{left:px(x-6,960),top:px(y-5,630),width:`calc((100% - 28px)*${(w+12)/960})`,height:`calc((100% - 28px)*${(h+10)/630})`})};
 rows.forEach(b=>{for(const e of['pointerenter','focus','click'])b.addEventListener(e,()=>{clearInterval(run);on(b)})});on(rows[0]);
 if(!calm)near($('.pt'),()=>{run=setInterval(()=>{if(++i>=rows.length){clearInterval(run);on(rows[0])}else on(rows[i])},1500)},{threshold:.6})}

/* что поднять → какая машина подходит */
{const M=[907,928,940,988],by=[0,0,0,1,2,3],F0=[
  [['Поднимает','400 кг'],['Высота подъёма','3 м'],['Мотор','дизель, 32 л. с.'],['Ковш','0,5 м³'],['Ширина','1,2 м'],['В комплекте','ковш и вилы']],
  [['Поднимает','1 000 кг'],['Высота подъёма','3,2 м'],['Мотор','Weichai, 78 л. с.'],['Ковш','0,8 м³'],['Ширина','1,6 м'],['Коробка','автомат']],
  [['Поднимает','1 500 кг'],['Высота разгрузки','3,4 м'],['Мотор','106 л. с.'],['Ширина ковша','1,8 м'],['Привод','полный'],['Масса','3 000 кг']],
  [['Поднимает','2 500 кг'],['Высота подъёма','4,2 м'],['Мотор','Cummins, 130 л. с.'],['Ковш','1,8 м³'],['Коробка','автомат'],['Масса','4 700 кг']]];
 const hangs=$('#hang'),cargo=$('#cargo'),use=cargo.firstElementChild,imgs=$$('#mc img');let cur=0;
 const facts=k=>$('#facts').innerHTML=F0[k].map(([a,b])=>`<div><dt>${a}</dt><dd>${b.replace(/ /g,NB)}</dd></div>`).join('');
 const pick=v=>{const k=by[v],m=M[k];use.setAttribute('href','#l'+(+v+1));redo(cargo,'d');if(k==cur)return;cur=k;imgs.forEach((im,i)=>{im.loading='eager';im.classList.toggle('in',i==k)});
  $('#tN').textContent='Погрузчик '+m;$('#tP').textContent=price(m)||'По запросу';$('#tS').textContent=k<2?'ковш и вилы в комплекте':'назовём по заявке';redo(hangs,'sw');facts(k);need(m)};
 $('#loads').addEventListener('change',e=>{const l=e.target.closest('label');st8.job='';st8.load=l.querySelector('span').textContent+' '+l.querySelector('b').textContent.replace(/\u00a0/g,' ');pick(e.target.value);need(String(M[cur]))});facts(0);$('#tP').textContent=price(907);
 near($('#pit'),()=>{redo(hangs,'sw');imgs.forEach(i=>i.loading='eager')});}

/* все модели: машины въезжают в ряд, под каждой растёт стопка мешков, которую она поднимает */
$$('.pile').forEach(s=>{const n=+s.dataset.n,R=Math.ceil(n/5),H=R*21+5;s.setAttribute('viewBox',`0 0 206 ${H}`);s.setAttribute('width',206);s.setAttribute('height',H);
 s.innerHTML=Array.from({length:R},(_,r)=>`<g style="--i:${r}">`+Array.from({length:Math.min(5,n-r*5)},(_,k)=>`<use href="#bag" x="${k*40+(r%2?5:1)}" y="${H-25-r*21}" width="40" height="24.4"/>`).join('')+'</g>').join('')});
if(!calm){near($('.ln'),()=>$('#all').classList.add('go'),{threshold:.35});near($('.pls'),()=>$('.pls').classList.add('go'),{threshold:.45})}

/* погрузчик или грузчики */
{const R=[1,2,3].map(i=>$('#r'+i)),out=R.map(r=>r.previousElementSibling),mon=$('#mon');let ax=0;
 const calc=()=>{const[n,r,d]=R.map(x=>+x.value),C0=SHOP.prices[907],save=(n-1)*r*d,mth=Math.ceil(C0/save),year=n*r*d*12,own=C0+r*d*12,top=Math.max(year,own);
  R.forEach(x=>x.style.setProperty('--v',(x.value-x.min)/(x.max-x.min)*100+'%'));out[0].textContent=n;out[1].textContent=rub(r);out[2].textContent=d;
  const far=mth>24,A=far?24:mth>12?24:12;if(A!=ax){ax=A;mon.innerHTML=Array.from({length:12},(_,i)=>`<li>${(i+1)*A/12}</li>`).join('')}
  $('#ans').textContent=far?`Пока дешевле нанимать: погрузчик окупится за ${Math.round(mth/12)}${NB}${plural(Math.round(mth/12),'год','года','лет')}`:`Погрузчик окупится за${NB}${mth}${NB}${plural(mth,'месяц','месяца','месяцев')}`;
  const x=Math.min(100,C0/save/A*100),rd=$('#road');rd.style.setProperty('--x',x+'%');rd.classList.toggle('l',x>76);rd.classList.toggle('far',far);
  const w=v=>`calc((100% - 132px)*${v/top})`;$('#b1').style.width=w(year);$('#b2').style.width=w(C0);$('#b3').style.width=w(r*d*12);$('#v1').textContent=rub(year);$('#v2').textContent=rub(own);
  $('#b1').title=`${n} × ${rub(r)} × ${d} дн. × 12 мес.`;$('#b2').title='Погрузчик 907: '+rub(C0);$('#b3').title=`Один рабочий: ${rub(r*d*12)}`};
 R.forEach(r=>r.addEventListener('input',calc));calc()}

/* проверка: пункт и место на снимке */
{const rows=$$('#ck button'),mk=$$('.mk i');let run=0;const on=i=>{rows.forEach((r,j)=>mark(r,i==j));mk.forEach((m,j)=>m.classList.toggle('on',i==j));rows[i].classList.add('on')};
 rows.forEach((r,i)=>{for(const e of['pointerenter','focus','click'])r.addEventListener(e,()=>{clearInterval(run);on(i)})});
 if(calm)rows.forEach(r=>r.classList.add('on'));else near($('#ck'),()=>{let i=0;on(0);run=setInterval(()=>{if(++i>=rows.length)clearInterval(run);else on(i)},850)},{threshold:.4})}

/* доставка: печатаете город, грузовик едет; закончили печатать, впереди вырастает табличка с этим городом */
const city=$('#city'),city2=$('#city2');
/* заявка: одна на всю страницу, её собирают груз, модель, город и карточки */
const st8={need:'907',load:'',job:'',ext:[]};
const words=()=>{const n=st8.need,c=city.value.trim();return`Здравствуйте! ${n=='другая машина'?'Помогите подобрать машину':'Нужен '+(/^\d/.test(n)?'погрузчик '+n:n)}.${st8.job?` Работа: ${st8.job}.`:''}${st8.load?` Поднимать: ${st8.load}.`:''}${st8.ext.length?` Ещё интересуют: ${st8.ext.join(', ')}.`:''}${c?` Доставка: ${c}.`:''} Сколько выйдет всего, с доставкой и утильсбором, и за сколько дней привезёте?`};
function bill(){$('#msg').textContent=words()}
function need(v){st8.need=v;const a=$(`#nd input[value="${v}"]`),b=$(`#mdl input[value="${v}"]`);if(a)a.checked=true;if(b){b.checked=true;$('#tk img').src=`img/m${v}.webp`;$('#tk').dataset.m=v}bill()}
$('#mdl').addEventListener('change',e=>{redo($('#tk'),'sw2');need(e.target.value)});
$('#nd').addEventListener('change',e=>{st8.job=st8.load='';need(e.target.value)});
$('#ext').addEventListener('change',()=>{st8.ext=$$('#ext :checked').map(i=>i.value);bill()});
$$('.dir').forEach(b=>b.addEventListener('click',()=>{st8.load='';st8.job=b.dataset.j;need(b.dataset.n);$('#ask').scrollIntoView({behavior:calm?'auto':'smooth'})}));
bill();
$('#cp').onclick=()=>{copy(words());tell('Текст заявки скопирован. Вставьте его в чат')};
$('#cpt').onclick=e=>{const b=e.currentTarget;b.textContent=copy(words())?'Скопировано':'Не вышло';clearTimeout(b.tm);b.tm=setTimeout(()=>b.textContent='Только текст',2200)};
{const rd=$('#rd'),tk=$('#tk'),sg=$('#sg'),sgn=$('#sgn'),ly=$$('#rd .ly');let X=0,v=0,to=null,run=0,sx=0,on=0,last=0,pit=0,vp=0,tm=0,name='Ваш город';
 const put=()=>{for(const l of ly)l.style.transform=`translate3d(${-((X*l.dataset.k)%(l.w||=parseFloat(getComputedStyle(l).backgroundSize)||+l.dataset.w))}px,0,0)`;sg.style.transform=`translate3d(${sx-X}px,0,0)`;tk.style.setProperty('--a',X/(tk.offsetWidth*31/640)+'rad');tk.style.setProperty('--p',pit.toFixed(2)+'deg')};
 const stop=()=>{run=0;name=city.value.trim()||'Ваш город';sgn.textContent=name;const w=rd.offsetWidth;sx=to=X+Math.max(w*1.15,v*.75)};
 function step(t){if(!on){last=0;return}requestAnimationFrame(step);const dt=Math.min(.04,(t-(last||t))/1000);last=t;const w=rd.offsetWidth,vm=clamp(w*1.15,520,1500),v0=v;
  if(to!==null){v+=(Math.min(vm,(to-X)*2.1)-v)*(1-Math.exp(-dt*7));if(to-X<.6){X=to;to=null;v=0}}else if(run)v+=(vm-v)*(1-Math.exp(-dt*2.2));else v=0;
  X+=v*dt;vp+=((v-v0)/Math.max(dt,.008)*-.010-150*pit-11*vp)*dt;pit=clamp(pit+vp*dt,-1.6,1.6);if(X||v||Math.abs(pit)>.01)put()}
 const wake=()=>{if(on)return;on=1;last=0;requestAnimationFrame(step)};
 city.addEventListener('input',()=>{city2.value=city.value;bill();if(calm){sgn.textContent=city.value.trim()||'Ваш город';return}clearTimeout(tm);if(to!==null&&to-X>rd.offsetWidth*.8)to=null;run=1;tm=setTimeout(()=>{if((city.value.trim()||'Ваш город')!=name||to===null)stop()},750)});
 city2.addEventListener('input',()=>{city.value=city2.value;sgn.textContent=city.value.trim()||'Ваш город';bill()});
 city.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();city.blur()}});
 if(!calm){inView(rd,s=>{if(s)wake();else on=0},{threshold:0});near(rd,()=>{rd.classList.add('go');sx=1e5;run=1;setTimeout(()=>{if(run&&!city.value)stop()},900)},{threshold:.3})}}
/* сообщение печатается само, когда до него доехали */
if(!calm)near($('.chat'),()=>{const m=$('#msg'),s=m.textContent;let i=0;m.style.minHeight=m.offsetHeight+'px';m.classList.add('ty');const f=()=>{if(m.textContent!==s.slice(0,i)&&i){m.classList.remove('ty');return}i+=2;m.textContent=s.slice(0,i);if(i<s.length)setTimeout(f,22);else{bill();m.classList.remove('ty')}};m.textContent='';f()},{threshold:.5});

/* большая техника: тягач идёт за прокруткой, колёса крутятся ровно на пройденный путь */
{const hl=$('#haul'),rg=$('#rig');let on=0,run=0,x=null,last=0;
 const goal=()=>{const b=hl.getBoundingClientRect(),w=rg.offsetWidth,ph=innerWidth<=760,k=clamp((innerHeight-b.top)/(ph?innerHeight*.86+b.height:innerHeight*.62+b.height*.5)),a=-(w+(ph?0:(innerWidth-w)/2)),z=ph?-.3*innerWidth:0;return a+(z-a)*(1-Math.pow(1-k,1.7))};
 const put=(v,w)=>{rg.style.setProperty('--x',x.toFixed(1)+'px');rg.style.setProperty('--a',(x/(w*52/1764)).toFixed(3)+'rad')};
 const step=t=>{if(!on){run=0;return}requestAnimationFrame(step);const dt=Math.min(.05,(t-last)/1000||.016);last=t;const g=goal();if(x===null)x=g;if(Math.abs(g-x)<.2)return;x+=(g-x)*(1-Math.exp(-dt*7));put(0,rg.offsetWidth)};
 if(!calm)inView(hl,v=>{on=v;if(v&&!run){run=1;last=performance.now();requestAnimationFrame(step)}},{threshold:0});else if(innerWidth<=760){x=-.3*innerWidth;put(0,rg.offsetWidth)}
 near($('#lo'),()=>$('#lo').classList.add('go'),{threshold:.3})}

/* учёт: документы ложатся на стол, договор подписывается, паспорт машины становится действующим */
near($('#eq'),()=>$('#eq').classList.add('go'),{threshold:.3});

/* ворота: ширина 907 и рисунка одна и та же, 1,2 м */
{const gt=$('#gate'),gw=$('#gw'),f=v=>(v/100).toFixed(2).replace(/0$/,'').replace('.',',')+NB+'м';const go=()=>{const v=+gw.value,a=200-v/2,b=200+v/2,z=(v-120)/2;
 $('#gl').setAttribute('transform',`translate(${a} 0)`);$('#gr').setAttribute('transform',`translate(${b} 0)`);$('#gp').setAttribute('d',`M${a} 22V13M${b} 22V13M${a} 18H${b}`);$('#ga').setAttribute('d',`M${a} 18l10 -2.600v5.200zM${b} 18l-10 -2.600v5.200z`);$('#gt').textContent=f(v);
 gw.style.setProperty('--v',(v-100)/2+'%');$('#go').textContent=z<0?`Не пройдёт: машина шире на${NB}${120-v}${NB}см`:z<5?'Впритык: заезжать придётся по сантиметру':`Пройдёт, по${NB}${String(z).replace('.',',')}${NB}см с${NB}каждой стороны`;gt.classList.toggle('no',z<0)};gw.addEventListener('input',go);go()}

/* прогулка вдоль забора: вниз по странице = вперёд по двору, 907 едет рядом */
{const sec=$('#walk'),rail=$('#rail'),wt=$('#wt'),wm=$('#wm'),c=wm.getContext('2d'),M={th:-46,tau:0,dx:0,sp:0};let pin=0,run=0,far=0,ks=0,on=0,old=1e9,w=0,h=0,r=1;
 const fit=()=>{pin=!calm&&innerWidth>760&&innerHeight>520;sec.classList.toggle('pin',!!pin);rail.style.transform=wt.style.transform='';far=Math.max(0,rail.scrollWidth-(pin?innerWidth:rail.clientWidth));
  sec.style.height=pin?`calc(100svh + ${Math.round(far/1.45)}px)`:'';w=wm.clientWidth;h=wm.clientHeight;r=Math.min(devicePixelRatio||1,2);wm.width=w*r;wm.height=h*r;old=1e9};
 const k0=()=>{if(!pin)return far?clamp(rail.scrollLeft/far):0;const b=sec.getBoundingClientRect();return clamp(-b.top/Math.max(1,b.height-innerHeight))};
 function step(){if(!on){run=0;return}requestAnimationFrame(step);const k=k0();ks+=(k-ks)*(pin?.16:.3);if(Math.abs(k-ks)<.0004)ks=k;if(ks===old&&M.sp===0)return;
  if(pin){const x=`translate3d(${-ks*far}px,0,0)`;rail.style.transform=x;wt.style.transform=x}
  if(!bodyM)return;const s=(pin?clamp(w*.25,270,Math.max(430,h*.9)):w*.62)/1280,x=mix(pin?w*.05:w*.02,pin?w*.66:w*.42,ks),d=-(ks*far+x)/s;M.sp=old===1e9?0:Math.min(.4,Math.abs(d-M.dx)/86);if(M.sp<.002)M.sp=0;M.dx=d;old=ks;
  M.th=-46+66*ss(.12,.42,ks)-52*ss(.62,.92,ks);M.tau=10-26*ss(.2,.4,ks)+18*ss(.66,.9,ks);const gy=h-(pin?30:20);
  c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,w,h);c.setTransform(-s*r,0,0,s*r,(x+1280*s)*r,(gy-GY*s)*r);
  c.fillStyle='rgba(2,36,42,.34)';for(const[a,b]of[[RW[0]-120,330],[FW[0]-60,270]]){c.beginPath();c.ellipse(a,GY-2,b,15,0,0,7);c.fill()}machine(c,M,[],0)}
 inView(sec,v=>{on=v;if(v&&!run){run=1;requestAnimationFrame(step)}},{threshold:0});
 let z;const re=()=>{clearTimeout(z);z=setTimeout(fit,120)};addEventListener('resize',()=>{if(innerWidth!==re.w||!pin&&innerWidth>760)re();re.w=innerWidth});re.w=innerWidth;fit();addEventListener('load',fit);document.fonts.addEventListener('loadingdone',fit);load.then(()=>{old=1e9});
 /* фото крупно */
 const dl=$('#zoom'),zi=dl.querySelector('img'),zc=dl.querySelector('figcaption');let from=null;
 const swap=(a,b,f)=>{if(!document.startViewTransition||calm){f();return}a.style.viewTransitionName='ph';document.startViewTransition(()=>{a.style.viewTransitionName='';b.style.viewTransitionName='ph';f()}).finished.finally(()=>b.style.viewTransitionName='')};
 rail.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;from=b.firstElementChild;zi.src=from.currentSrc||from.src;zi.alt=from.alt;zi.width=from.width;zi.setAttribute('width',from.getAttribute('width'));zi.setAttribute('height',from.getAttribute('height'));zc.textContent=b.parentNode.querySelector('figcaption').textContent;swap(from,zi,()=>dl.showModal())});
 dl.addEventListener('click',()=>{if(from)swap(zi,from,()=>dl.close());else dl.close()})}

/* финал: пока листаете, проходит день. 907 приезжает, поднимает указатель с кнопками, солнце садится */
{const sec=$('#end'),es=$('#es'),cv2=$('#ec'),c=cv2.getContext('2d'),et=$('#et'),sign=$('#sign'),bar=$('.bar'),M={th:-50,tau:0,dx:0,sp:0},BL=[[190,300,2],[134,303,-3],[186,264,-4],[124,264,3],[156,228,3]].map(([lx,ly,lr])=>({lx,ly,lr,st:0}));
 const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),cm=(st,k)=>{let i=0;while(i<st.length-2&&k>st[i+1][0])i++;const[a,x]=st[i],[b,y]=st[i+1],t=clamp((k-a)/(b-a)),p=hx(x),q=hx(y);return`rgb(${p.map((v,j)=>Math.round(mix(v,q[j],t)))})`};
 const SKY=[[0,'#fdfaf3'],[.2,'#e6f1ef'],[.44,'#a9d2d5'],[.72,'#1c7078'],[1,'#02303a']],R1=[[0,'#fdfaf3'],[.2,'#fff1c4'],[.44,'#ffe08a'],[.72,'#ffc83f'],[1,'#ffb81a']],R2=[[0,'#fdfaf3'],[.2,'#f8f2d6'],[.44,'#d8e7d0'],[.72,'#3d8f8f'],[1,'#146069']],R3=[[0,'#fdfaf3'],[.2,'#eff3e6'],[.44,'#c0dedb'],[.72,'#2a8086'],[1,'#0a4750']],SUN=[[0,'#fffdf4'],[.5,'#fff0bd'],[1,'#ffe08a']],GR=[[0,'#e1eae8'],[.45,'#d3e1de'],[1,'#03272d']],GL=[[0,'#c3d4d5'],[.45,'#ffe9a8'],[1,'#ffb81a']];
 const cty=new Image;cty.src='img/city.webp';const nc=document.createElement('canvas');nc.width=1200;nc.height=310;cty.onload=()=>{const n=nc.getContext('2d');n.drawImage(cty,0,0,1200,310);n.drawImage(cty,0,0,1200,310);n.globalCompositeOperation='source-in';n.fillStyle='#02232a';n.fillRect(0,0,1200,310)};
 let q0=7;const rn=()=>(q0=q0*16807%2147483647)/2147483647,ST=Array.from({length:44},()=>[rn(),rn()*.62,.7+rn()*1.3]),PB=Array.from({length:90},()=>[rn(),rn()**1.4,.5+rn()]);
 const fl=document.createElement('canvas');fl.width=600;fl.height=450;const fc=fl.getContext('2d'),mk=document.createElement('canvas'),mc=mk.getContext('2d');
 let w=0,h=0,r=1,s=1,ox=0,gy=0,sh2=0,small=0,on=0,run=0,last=0,kk=0,puff=[],post=0,sw=0;
 const BP=[158,262];
 const fit=()=>{w=es.clientWidth;h=es.clientHeight;r=Math.min(devicePixelRatio||1,2,Math.sqrt(5e6/(w*h)));cv2.width=mk.width=w*r;cv2.height=mk.height=h*r;small=w<=760||w/h<1.02;sh2=sign.offsetHeight;const q=pose(HI,-base(HI)),b=q.bk(BP),head=et.offsetTop+et.offsetHeight;
  gy=h-(small?Math.max(84,h*.13):Math.max(104,h*.15));const top=small?head+14:84;s=Math.min((gy-top-sh2)/(GY-b[1]),small?(w*1.02)/1262:w*.5/1262);ox=small?(w-1262*s)/2+w*.01:w-1262*s-Math.max(26,w*.05);post=sh2/s-10;sw=sign.offsetWidth};
 M.mid=(c,q)=>{const a=q.bk(BP),b=q.bk([BP[0],BP[1]-post]);c.lineCap='butt';c.strokeStyle='#024b54';c.lineWidth=17/ (s/.5>1?1:1);c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke();c.strokeStyle='#ffc21a';c.lineWidth=9;c.stroke()};
 function paint(t,k){const day=k,horizon=gy-3,cx=ox+640*s,Rm=Math.min(660*s,w*.56),R=mix(Rm*.34,Rm,ss(0,.85,k)),cy=mix(-R*.2+h*.12,gy-Rm*.42,ss(0,.9,k)),op=ss(.12,.85,k);
  c.setTransform(r,0,0,r,0,0);c.fillStyle=cm(SKY,day);c.fillRect(0,0,w,h);
  const st=ss(.74,1,k);if(st){c.fillStyle='#fdfaf3';for(const[x,y,a]of ST){c.globalAlpha=st*(.45+.4*Math.sin(t*.0012*a+x*40));c.beginPath();c.arc(x*w,y*gy,a,0,7);c.fill()}c.globalAlpha=1}
  c.save();c.beginPath();c.rect(0,0,w,horizon+2);c.clip();for(const[f,col]of[[2.15,R3],[1.68,R2],[1.29,R1]]){c.fillStyle=cm(col,day);c.beginPath();c.arc(cx,cy,R*mix(1,f,op),0,7);c.fill()}c.fillStyle=cm(SUN,day);c.beginPath();c.arc(cx,cy,R,0,7);c.fill();c.globalAlpha=ss(.16,.6,k)*.8;globe(c,cx,cy,R,t,'',cm(R1,day),R*.03,1);
   {const H=h*(small?.3:.46),w0=H*2400/620,x0=-k*46-w0*.1;for(let x=x0;x<w;x+=w0){c.globalAlpha=1-ss(.3,.75,k);if(cty.width)c.drawImage(cty,x,horizon-H+2,w0,H);c.globalAlpha=ss(.42,.9,k)*.9;c.drawImage(nc,x,horizon-H+2,w0,H)}c.globalAlpha=1}c.restore();
  c.fillStyle=cm(GR,day);c.fillRect(0,horizon,w,h-horizon);c.fillStyle=cm(GL,day);c.fillRect(0,horizon,w,3);
  c.globalAlpha=.35;for(const[x,y,a]of PB){c.fillStyle=a>1?'#fff':'#0b4a52';const rr=(1+y*3)*a;c.globalAlpha=.16*(1-k*.6);c.beginPath();c.ellipse(x*w,horizon+7+y*(h-horizon-12),rr*18,rr*.5,0,0,7);c.fill()}c.globalAlpha=1;
  /* тень тянется к зрителю: солнце позади машины */
  const X=ox+M.dx*s,sv=M.sp;fc.setTransform(1,0,0,1,0,0);fc.globalCompositeOperation='source-over';fc.clearRect(0,0,600,450);fc.setTransform(.4,0,0,.4,20,116);M.sp=0;machine(fc,M,BL,1);M.sp=sv;fc.setTransform(1,0,0,1,0,0);fc.globalCompositeOperation='source-in';fc.fillStyle='#021c22';fc.fillRect(0,0,600,450);
  const ln=mix(.1,.34,ss(.2,.9,k));c.save();c.beginPath();c.rect(0,horizon,w,h);c.clip();c.globalAlpha=mix(.4,.5,k);c.setTransform(s*r,0,mix(-.1,0,k)*s*r,-ln*s*r,X*r,(gy+GY*ln*s-3)*r);c.drawImage(fl,-50,-290,1500,1125);c.restore();
  mc.setTransform(1,0,0,1,0,0);mc.globalCompositeOperation='source-over';mc.clearRect(0,0,mk.width,mk.height);mc.setTransform(s*r,0,0,s*r,X*r,(gy-GY*s)*r);mc.save();if(!calm)mc.translate(0,Math.sin(t*.071)*.5+Math.sin(t*.113)*.35);const q=machine(mc,M,BL,1);mc.restore();
  /* вечерний свет на машине */
  mc.setTransform(1,0,0,1,0,0);mc.globalCompositeOperation='source-atop';const e=ss(.35,1,k);if(e){const g2=mc.createLinearGradient(0,(gy-600*s)*r,0,gy*r);g2.addColorStop(0,`rgba(4,60,68,${.10*e})`);g2.addColorStop(1,`rgba(1,28,34,${.46*e})`);mc.fillStyle=g2;mc.fillRect(0,0,mk.width,mk.height)}
  c.setTransform(1,0,0,1,0,0);c.drawImage(mk,0,0);c.setTransform(s*r,0,0,s*r,X*r,(gy-GY*s)*r);for(const p of puff){c.fillStyle=`rgba(${k>.6?'214,238,240':'40,72,78'},${.2*(1-p.a)})`;c.beginPath();c.arc(p.x,p.y,6+p.a*28,0,7);c.fill()}
  const a=q.bk(BP),z=calm?0:Math.sin(t*.0016)*.35;sign.style.transform=`translate(${X+a[0]*s}px,${gy+(a[1]-GY)*s}px) translate(-50%,-100%) rotate(${q.b/D+z}deg)`;sign.style.setProperty('--lit',ss(.7,.95,k));et.classList.toggle('lt',k>.6)}
 const goal2=()=>{const b=sec.getBoundingClientRect();return calm?1:clamp(-b.top/Math.max(1,b.height-h))};
 function set(k){const d=(w-ox)/s+260,e=1-Math.pow(1-clamp(k/.46),2.2),x=d*(1-e);const l=ss(.42,.9,k);M.th=mix(-50,HI,l);M.tau=mix(-6,-base(M.th),ss(.3,.55,k));
  const q=pose(M.th,M.tau),a=q.bk(BP)[0],lean=Math.abs(Math.sin(q.b))*sh2,y=Math.max(x<.6?0:x,(sw/2+lean+14-ox)/s-a);M.sp=Math.min(.4,Math.abs(M.dx-y)/86);if(M.sp<.002)M.sp=0;M.dx=y}
 function step(t){if(!on){run=0;return}requestAnimationFrame(step);const dt=Math.min(.04,(t-last)/1000||0);last=t;if(!bodyM)return;const g=goal2();kk+=(g-kk)*(1-Math.exp(-dt*9));if(Math.abs(g-kk)<.0005)kk=g;set(kk);
  if(!calm){if(Math.random()<dt*(5+(M.sp?14:0)))puff.push({x:1093,y:396,a:0,d:16+Math.random()*24,v:60+Math.random()*30});puff.forEach(p=>{p.a+=dt*.8;p.y-=p.v*dt;p.x+=p.d*dt+(M.sp?M.sp*240*dt:0)});puff=puff.filter(p=>p.a<1)}
  paint(t,kk);bar.classList.toggle('off',kk>.6)}
 inView(sec,v=>{on=v;if(!v)bar.classList.remove('off');if(v&&!run){run=1;last=performance.now();requestAnimationFrame(step)}},{threshold:0});
 let z;addEventListener('resize',()=>{clearTimeout(z);z=setTimeout(()=>{if(Math.abs(es.clientWidth-w)>1||Math.abs(es.clientHeight-h)>90)fit()},90)});fit();document.fonts.addEventListener('loadingdone',fit);
 /* вкладка в фоне: один кадр без анимации */
 load.then(()=>setTimeout(()=>{if(!run&&bodyM){kk=goal2();set(kk);paint(0,kk)}},900))}
