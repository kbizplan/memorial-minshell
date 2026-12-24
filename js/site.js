// 故 민덕기 선생 추모 홈페이지
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const src={K:['data/korea.js?v=7','KOREA'],W:['data/world.js?v=6','WORLD'],N:['data/names.js','NAMES']},PDF='data/korea-2002.pdf';
const load=k=>src[k][2]||(src[k][2]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src[k][0];s.onload=()=>ok(window[src[k][1]]);s.onerror=e=>{src[k][2]=null;no(e)};document.head.append(s)}));
const label=(b,t)=>{b.setAttribute('aria-label',t);b.title=t};

/* 눈: 눈송이마다 소장목록의 조개 이름을 하나씩 지닌다 */
{
const c=$('snow'),x=c.getContext('2d'),say=$('say');let W,H,D,F=[],names=[],run=!still,held=null,until=0,next=5000,last=0;
const dot=[0,.35,.7].map(b=>{const s=document.createElement('canvas');s.width=s.height=64;const g=s.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.55-b*.5,'#ffffffe0');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64);return s});
const born=(f,y)=>{const z=f.ring?.62:Math.random()**2.2;f.z=f.ring?.62:z;f.x=Math.random()*W;f.y=y;f.r=1.1+z*(W<700?4:5.5);f.v=14+z*44;f.p=Math.random()*7;f.w=6+z*22;f.s=dot[z>.72?2:z>.3?1:0];f.o=z>.72?.42:.45+Math.random()*.5;return f};
const size=()=>{D=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;const n=W<700?95:210;F=Array.from({length:n},(_,i)=>born({ring:i<(W<700?2:5)},Math.random()*H));rest();if(!run)paint(0,0)};
// 존함과 안내 글 위에는 물결을 그리지 않는다
let quiet=[];const rest=()=>{const R=s=>document.querySelector(s).getBoundingClientRect(),a=R('.por'),b=R('.han'),h=R('h1'),t=R('#tip'),m=document.body.classList.contains('float')&&W>860?R('#nv'):{left:-99,top:-99,right:-99,bottom:-99};quiet=[[m.left-24,m.top-24,m.right+24,m.bottom+24],[Math.min(h.left,b.left)-34,a.top-40,Math.max(h.right,b.right)+34,b.bottom+30],[t.left-10,t.top-20,t.right+10,t.bottom+20]].map(q=>[q[0],q[1]+scrollY,q[2],q[3]+scrollY])};
const X=(f,t)=>f.x+Math.sin(t*.00045+f.p)*f.w;
function paint(t,dt){x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
 const ripple=$('v-home').classList.contains('on')&&scrollY<H;
 // 밝은 바탕 위에서는 눈을 그리지 않는다
 const cut=[...document.querySelectorAll('.view.on .light')].map(e=>e.getBoundingClientRect()).filter(r=>r.bottom>0&&r.top<H);
 if(cut.length){x.save();x.beginPath();x.rect(0,0,W,H);cut.forEach(r=>x.rect(0,r.top,W,r.height));x.clip('evenodd')}
 for(const f of F){if(f!==held){f.y+=f.v*dt;if(f.y>H+10)born(f,-10)}x.globalAlpha=f===held?1:f.o;const r=f===held?f.r+5:f.r;const X0=X(f,held===f?f.t:t);x.drawImage(f.s,X0-r,f.y-r,r*2,r*2);
  // 누를 수 있음을 알리는 물결
  if((f===held||f.ring)&&ripple&&!quiet.some(q=>X0>q[0]&&X0<q[2]&&f.y>q[1]-scrollY&&f.y<q[3]-scrollY)){for(const o of[0,.5]){const q=(t/2800+f.p+o)%1;x.globalAlpha=(1-q)*(f===held?.9:.6);x.beginPath();x.arc(X0,f.y,r+2+q*24,0,7);x.lineWidth=1.3;x.strokeStyle='#fff';x.stroke()}}}
 if(cut.length)x.restore();x.globalAlpha=1}
const tell=(f,t,guide)=>{if(!names.length)return;const n=names[Math.random()*names.length|0];held=f;f.t=t;until=t+4600;say.replaceChildren(n[0]);const i=document.createElement('i');i.textContent=n[1];say.append(i);
 if(W<=860||guide){const r=$('tip').lastElementChild.getBoundingClientRect();say.style.transform=`translate(${r.left+r.width/2}px,${r.top-4}px) translateX(-50%)`;say.style.textAlign='center';$('tip').classList.add('off');say.classList.add('on');return}
 const l=X(f,t),flip=l>W-Math.min(260,W*.55);say.style.transform=`translate(${flip?l-16:l+16}px,${Math.min(H-70,Math.max(70,f.y-12))}px)`+(flip?' translateX(-100%)':'');say.style.textAlign=flip?'right':'left';say.classList.add('on')};
const inHero=()=>$('v-home').classList.contains('on')&&scrollY<innerHeight*.35;
const loop=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;if(run)paint(t,dt);
 if(held&&(t>until||!inHero())){say.classList.remove('on');$('tip').classList.remove('off');held=null;next=t+5200}
 if(run&&!held&&t>next&&inHero()){const a=F.filter(f=>f.y>H*.14&&f.y<H*.6&&(W<=860||X(f,t)>W*.74&&f.y<H*.3)&&f.z<.72);if(a.length)tell(a[Math.random()*a.length|0],t);else next=t+3000}
 requestAnimationFrame(loop)};
$('tip').onclick=()=>{const a=F.filter(f=>f.y>90&&f.y<H*.5);tell(a[Math.random()*a.length|0]||F[0],last,true);if(!run)paint(last,0)};
$('hero').addEventListener('click',e=>{if(e.target.closest('button'))return;let b=null,m=1e9;const t=last;for(const f of F){const d=Math.hypot(X(f,t)-e.clientX,f.y-e.clientY);if(d<m){m=d;b=f}}if(b){tell(b,t);if(!run)paint(t,0)}});
const flake=()=>{label($('stop'),run?'눈 멈추기':'눈 내리기');$('stop').classList.toggle('off',!run)};$('stop').onclick=()=>{run=!run;flake()};flake();
addEventListener('resize',()=>{if(innerWidth!==W||Math.abs(innerHeight-H)>120)size()});size();requestAnimationFrame(loop);
addEventListener('load',()=>rest());addEventListener('view',()=>rest());if(document.fonts)document.fonts.ready.then(()=>rest());
addEventListener('load',()=>load('N').then(d=>names=d).catch(()=>{}));
}

/* 생애 나선: 한 해에 한 칸, 모두 아흔네 칸 */
{
const N=94,TURN=3.15*2*Math.PI,B=Math.log(3)/(2*Math.PI),R=285*Math.exp(-B*TURN),off=.9,pt=(a,k=1)=>{const r=R*Math.exp(B*a)*k;return[r*Math.cos(a+off),r*Math.sin(a+off)]},P=p=>p.map(v=>v.toFixed(1)).join(' ');
const at=i=>TURN*(i/N)**.86;let h='';
for(let i=0;i<N;i++){const a=at(i),b=at(i+1),m=(a+b)/2,q=1/3,mid=v=>{const o=pt(v),n=pt(v,q),s=pt(v-.16,.64);return[o,n,s]};const[A0,A1,As]=mid(a),[B0,B1,Bs]=mid(b),ctl=k=>pt(m,k*1.004);
h+=`<path data-y="${1932+i}" d="M${P(A0)}Q${P(ctl(1))} ${P(B0)}Q${P(Bs)} ${P(B1)}Q${P(ctl(q))} ${P(A1)}Q${P(As)} ${P(A0)}Z"/>`}
$('spiral').innerHTML=h;const ps=[...$('spiral').children],li=[...$('years').children];
const mark=y=>ps.forEach(p=>{const v=+p.dataset.y,on=v<y||y===2026||v===y;p.setAttribute('class',on?(v>=1992?'b':'a'):'')});mark(1932);
const see=()=>{if(!$('v-life').classList.contains('on'))return;const c=innerHeight*(innerWidth<=860?.72:.55);let b=li[0];for(const l of li)if(l.getBoundingClientRect().top<c)b=l;if(!b.classList.contains('on')){li.forEach(l=>l.classList.toggle('on',l===b));mark(+b.dataset.y)}};
addEventListener('scroll',see,{passive:true});addEventListener('view',see);
}

/* 추모곡(배경음악): audio/memorial.mp3 파일이 있을 때만 작동한다.
   페이지를 열고 2초 뒤 시작한다. 브라우저가 막으면 방문객이 처음 누른 뒤 2초에 시작하고, 끈 선택은 기억한다 */
{
const a=$('song'),b=$('play'),VOL=.4,WAIT=2000;let off=false,tm=0,tw=0,ready=false,begun=false;try{off=localStorage.getItem('music')==='off'}catch{}
const say=()=>{const on=!a.paused||!!tw;label(b,on?'음악 끄기':'음악 켜기');b.classList.toggle('off',!on);b.classList.toggle('playing',!a.paused)},keep=()=>{try{localStorage.setItem('music',off?'off':'on')}catch{}};
const fade=to=>{clearInterval(tm);const d=(to-a.volume)/40;let n=0;tm=setInterval(()=>{a.volume=Math.min(1,Math.max(0,a.volume+d));if(++n>=40){clearInterval(tm);a.volume=to}},60)};
const start=()=>{if(a.paused)a.volume=0;return a.play().then(()=>{if(off){a.pause();return}begun=true;unwait();fade(VOL)}).catch(()=>{if(!begun&&!off)wait()}).finally(say)};
const later=()=>{clearTimeout(tw);tw=setTimeout(()=>{tw=0;if(!off)start()},WAIT);say()};
// 누르는 순간 재생 허가를 받아 두고 2초 뒤에 들려준다. 스크롤처럼 허가되지 않는 동작이면 다음 누름을 기다린다
let busy=false;const unlock=()=>{if(busy)return Promise.resolve(false);busy=true;a.volume=0;return a.play().then(()=>{a.pause();a.currentTime=0;return true},()=>false).finally(()=>busy=false)};
const first=e=>{if(off||begun||tw||(e.target.closest&&e.target.closest('#play')))return;unlock().then(ok=>{if(ok&&!off&&!begun){unwait();later()}})},ev=['click','touchend','keydown'];
const wait=()=>ev.forEach(k=>addEventListener(k,first)),unwait=()=>ev.forEach(k=>removeEventListener(k,first));
const init=()=>{if(ready)return;ready=true;b.hidden=false;if(!off){wait();setTimeout(()=>{if(!tw&&!off&&!begun)start()},WAIT)}say()};
if(a.readyState)init();a.addEventListener('loadedmetadata',init);a.addEventListener('play',say);a.addEventListener('pause',say);
b.onclick=()=>{if(a.paused&&!tw){off=false;unwait();if(begun)start();else unlock().then(ok=>ok&&later())}else{off=true;unwait();clearTimeout(tw);tw=0;clearInterval(tm);a.pause();say()}keep()};
let hid=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){hid=!a.paused;if(hid)a.pause()}else if(hid&&!off)start()});

/* 가사: 노래에 맞춰 한 글자씩 눈처럼 내려앉는다 */
const box=$('lyric'),L=window.LYRICS||[];let cur=-1;
const put=n=>{cur=n;const o=box.querySelector('p:not(.out)');if(o){o.classList.add('out');setTimeout(()=>o.remove(),1500)}box.classList.toggle('on',n>=0);if(n<0)return;
const[s,e,t,sub]=L[n],p=document.createElement('p'),step=Math.min(.26,(e-s)*.5/t.length);let k=0;
t.split(' ').forEach((w,i)=>{if(i)p.append(' ');const v=document.createElement('span');for(const c of w){const x=document.createElement('i');x.textContent=c;x.style.animationDelay=(k++*step).toFixed(2)+'s';v.append(x)}k+=.6;p.append(v)});
if(sub){const m=document.createElement('small');m.textContent=sub;p.append(m)}box.append(p)};
const tick=()=>{const t=a.currentTime,n=a.paused||busy?-1:L.findIndex(l=>t>=l[0]-.15&&t<l[1]);if(n!==cur)put(n);
if(cur>=0){const y=innerHeight-50,hit=e=>{const r=e.getBoundingClientRect();return r.height&&r.top<y&&r.bottom>y},d=hit(document.querySelector('.drift'));box.classList.toggle('ink',d||[...document.querySelectorAll('.view.on .light')].some(hit));box.classList.toggle('bare',d)}};
setInterval(tick,120);
}

/* 화면 전환 */
{
const go=()=>{const id=location.hash.slice(1),v=$('v-'+id)?id:'home';document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));document.querySelectorAll('#nv a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
$('hd').classList.remove('open');$('menu').setAttribute('aria-expanded','false');$('menu').textContent='메뉴';scrollTo(0,0);if(v==='catalog'&&!window.started){window.started=1;pick('K')}bar();dispatchEvent(new Event('view'))};
const bar=()=>{$('hd').classList.toggle('solid',scrollY>40);document.body.classList.toggle('float',$('v-home').classList.contains('on')&&scrollY<innerHeight*.3)};
addEventListener('scroll',bar,{passive:true});addEventListener('hashchange',go);
$('menu').onclick=()=>{const o=$('hd').classList.toggle('open');$('menu').setAttribute('aria-expanded',o);$('menu').textContent=o?'닫기':'메뉴'};
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('hd').classList.contains('open'))$('menu').click()});
$('gal').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=b.querySelector('img');$('dimg').src=i.src;$('dimg').alt=i.alt;$('dcap').textContent=i.alt;$('dlg').showModal()};
$('dx').onclick=()=>$('dlg').close();$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
addEventListener('DOMContentLoaded',go);
}

/* 소장목록 */
const about={K:'출처: 이준상·민덕기 (2002), 「한국산 연체동물 목록」, 한국패류학회지 18(2): 93–217에 실린 1,560종입니다. 1,560건을 논문 원문과 한 줄씩 대조했습니다. 학명, 명명자, 국명, 과명은 2002년 논문에 인쇄된 표기를 고치지 않고 그대로 옮겼으므로 지금 쓰는 학명이나 분류와 다를 수 있습니다. 이름 뒤의 표시도 논문에 인쇄된 그대로입니다. 신칭은 이 논문에서 새로 지은 이름, 국명 신칭은 이미 기록된 종에 새로 붙인 우리말 이름, 개칭은 바꾼 이름입니다.'+(PDF?' 번호를 누르면 논문 원문이 열립니다.':''),W:'출처: 민덕기 선생의 2011년 소장목록 7,186건. 목록의 행 수이며 종의 수나 개체 수와는 다릅니다. 학명과 국명은 원자료의 표기를 그대로 두었습니다.'};
// 학명만 기울여 쓰고 명명자와 연도는 바로 쓴다
const LATIN=/^[A-Z][a-z]+(?: \([A-Z][a-z]+\))?(?: [A-Z][a-z]+(?= [a-z]{3,} \())?(?: (?!(?:de|von|van|da|du|la|le|di|den|der|in|var|and|et|al|ex|sp|cf|aff|ssp|subsp)\b)[a-z][a-z-]+(?![\w.']))*/;
let cur='K',page=0,hit=[],all=[];const N=20;
function draw(){const n=Math.max(1,Math.ceil(hit.length/N));$('rows').replaceChildren(...hit.slice(page*N,page*N+N).map(r=>{const tr=document.createElement('tr');[r[1],r[4]||(cur==='K'?'(판독 보류)':'–'),r[3],r[2]].forEach((v,i)=>{const td=document.createElement('td');if(!i&&cur==='K'&&PDF&&r[5]){const a=document.createElement('a');a.href=PDF+'#page='+r[5];a.target='_blank';a.rel='noopener';a.textContent=v;td.append(a)}else if(i===2){const m=v.match(LATIN),k=m?m[0].length:0,e=document.createElement('i');e.textContent=v.slice(0,k);td.append(e,v.slice(k))}else td.textContent=v;if(i===1&&r[6]){const s=document.createElement('small');s.textContent='('+r[6]+')';td.append(s)}tr.append(td)});return tr}));
$('count').textContent=hit.length?hit.length.toLocaleString()+'건':'찾는 이름이 목록에 없습니다. 다른 이름이나 학명으로 찾아보세요.';$('pg').textContent=(page+1)+' / '+n;$('pv').disabled=!page;$('nx').disabled=page+1>=n}
function find(){const q=$('q').value.trim().toLowerCase().replace(/\s/g,''),g=$('g').value,m=cur==='K'?$('mk').value:'';page=0;hit=all.filter(r=>(!g||r[0]===g)&&(!m||r[6]===m)&&(!q||(r[1]+'|'+r[2]+'|'+r[3]+'|'+r[4]).toLowerCase().replace(/\s/g,'').includes(q)));draw()}
async function pick(k){cur=k;$('tK').setAttribute('aria-pressed',k==='K');$('tW').setAttribute('aria-pressed',k==='W');$('about').textContent=about[k];try{const d=await load(k);if(cur!==k)return;all=d;const w=k==='W';$('mk').hidden=w;$('mk').parentNode.classList.toggle('w',w);$('mk').replaceChildren(new Option('모든 이름',''),...['신칭','국명 신칭','개칭'].map(v=>new Option(v,v)));$('g').replaceChildren(new Option('전체 분류군',''),...[...new Set(d.map(r=>r[0]))].map(v=>new Option(v,v)));find()}catch{$('count').textContent='목록을 불러오지 못했습니다. 페이지를 새로 고쳐 주세요.'}}
$('tK').onclick=()=>pick('K');$('tW').onclick=()=>pick('W');$('q').oninput=find;$('g').onchange=$('mk').onchange=find;$('pv').onclick=()=>{page--;draw()};$('nx').onclick=()=>{page++;draw()};
