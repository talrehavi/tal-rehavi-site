/* Portfolio page (/portfolio): sideways navigation, video demos, banner wall and the automation demo.
   Kept in its own file because the site CSP does not allow inline scripts. */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const brow=(u,img,alt,t)=>`<div class="brow"><div class="bar"><b></b><b></b><b></b><span>${u}</span></div><div class="win ${t?'pan':''}"><img src="img/${img}.jpg" alt="${alt}" loading="lazy"></div></div>`;
const card=(href,inner,name,what)=>`<a href="https://${href}">${inner}<p>${name}<small>${what}</small></p></a>`;
const ph=(u,img,alt)=>`<div class="phone"><div class="bar"><span>${u}</span></div><div class="win pan"><img src="img/${img}.jpg" alt="${alt}" loading="lazy"></div></div>`;
$('#more').innerHTML=`<div class="col">${card('olielgroup.co.il',brow('olielgroup.co.il','oliel-d','אתר Oliel Group',1),'Oliel Group','נדל״ן בקפריסין')}${card('mash4u.co.il/etai-nisimi',brow('mash4u.co.il','mash4u','דף הנחיתה של איתי ניסימי'),'איתי ניסימי','ייעוץ משכנתאות')}</div>
<div class="col tall">${card('hummuscm.com',brow('hummuscm.com','hummus-d','אתר Hummus Garden',1),'Hummus Garden','מסעדה בצ׳יאנג מאי')}</div>
<div class="col">${card('buyandgo.co.il',ph('buyandgo.co.il','buyandgo-m','אתר Buy&Go'),'Buy&amp;Go','מכירת רכבים')}</div><div class="col">${card('roeychapell.com',ph('roeychapell.com','roey-m','אתר עמותת רועי צ׳אפל'),'רועי צ׳אפל','עמותה')}</div>`;

const AI=[['cam2','היא לוחצת על הכפתור העליון, הפלאש יורה הבזק לבן אחד, ואז היא מורידה את המצלמה לגובה הסנטר ופורצת בצחוק אמיתי.','מצלמה'],
['engrave','חוד היהלום חורט לאט קו מעוקל וחלק במשטח הכסף. סלסולים זעירים ומבריקים של כסף מתרוממים ונושרים.','חריטה על כסף'],
['layers','המצלמה מתקרבת לאט וסובבת בעדינות, השכבות נפרדות זו מזו עם קווי מתאר זהובים וחלקיקים עדינים מרחפים.','הדמיית שכבות'],
['cam1','חוף זהוב, הים מנצנץ מאחוריה. היא מצלמת לכיוון שלנו, הפלאש יורה פעם אחת, היא מורידה את המצלמה וצוחקת באמת.','יום טיול']];
$('#pick').innerHTML=AI.map((a,i)=>`<button data-i="${i}" aria-label="${a[2]}"><img src="vid/${a[0]}.jpg" alt=""></button>`).join('');
let ty,cur=0;
const pick=i=>{cur=i;const [f,t]=AI[i],p=$('#prompt'),v=$('#aiv'),s=$('#show');
 $$('#pick button').forEach((b,j)=>b.setAttribute('aria-pressed',j==i));
 clearInterval(ty);v.poster=`vid/${f}.jpg`;v.src=`vid/${f}.mp4`;if(S[now]?.id=='ai')v.play().catch(()=>{});
 s.classList.remove('new');void s.offsetWidth;s.classList.add('new');
 if(calm){p.textContent=t;return}
 let n=0;p.classList.add('t');ty=setInterval(()=>{n+=2;p.textContent=t.slice(0,n);if(n>=t.length){clearInterval(ty);p.classList.remove('t')}},28)};
$('#pick').onclick=e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i)};

const W={5:600,12:510,13:451,16:479,17:511,33:720},H={5:602,12:640,13:640,16:640,17:640,33:720};
const cell=(n,dup)=>`<button data-b="${n}" ${dup?'tabindex="-1" aria-hidden="true"':`aria-label="הגדלת באנר ${n}"`}><img src="img/b${n}.jpg" alt="" loading="lazy" width="${W[n]||720}" height="${H[n]||900}"></button>`;
const line=(a,c)=>`<div class="row ${c}">${a.map(n=>cell(n)).join('')}${a.map(n=>cell(n,1)).join('')}</div>`;
$('#wall').innerHTML=line([25,18,29,28,24,27,22,26,30,16],'')+line([23,32,19,34,13,21,33,17,31,12,5],'r');
const big=$('#big');
$('#wall').onclick=e=>{const b=e.target.closest('button');if(b){big.querySelector('img').src=`img/b${b.dataset.b}.jpg`;big.showModal()}};
big.onclick=()=>big.close();

$('#reels').innerHTML=[['sayla','SAYLA'],['noble','noble'],['salinka','SALINKA']].map(r=>`<button class="reel" aria-label="סאונד לסרטון ${r[1]}"><video src="vid/${r[0]}.mp4" poster="vid/${r[0]}.jpg" muted loop playsinline preload="metadata"></video><span><b class="lat">${r[1]}</b><b class="snd">סאונד</b></span></button>`).join('');
$('#shoots').innerHTML=[['skyday','Skymedic Day','lat'],['mpforum','כנס MP GROUP',''],['course','קורס טריקולוגיה','']].map(r=>`<button class="reel" aria-label="סאונד לסרטון ${r[1]}"><video src="vid/${r[0]}.mp4" poster="vid/${r[0]}.jpg" muted loop playsinline preload="none"></video><span><b class="${r[2]}">${r[1]}</b><b class="snd">סאונד</b></span></button>`).join('');
const mute=()=>$$('.reel').forEach(r=>{r.querySelector('video').muted=true;r.querySelector('.snd').textContent='סאונד'});
$('#rail').addEventListener('click',e=>{const r=e.target.closest('.reel');if(!r)return;const v=r.querySelector('video'),was=v.muted;mute();if(was){v.muted=false;v.currentTime=0;v.play().catch(()=>{});r.querySelector('.snd').textContent='השתקה'}});

// automation demo: fill the form, then light up each result in turn
let run=0;
const demo=async()=>{const id=++run,f=$('#flow'),wait=ms=>new Promise(k=>setTimeout(k,ms)),T=$$('#flow [data-t]');
 f.className=f.className.replace(/ ?s\d/g,'');
 if(calm){T.forEach(b=>b.textContent=b.dataset.t);f.classList.add('s1','s2','s3','s4','s5');return}
 T.forEach(b=>b.textContent='');await wait(700);
 for(const b of T)for(let n=1;n<=b.dataset.t.length;n++){if(id!=run)return;b.textContent=b.dataset.t.slice(0,n);await wait(45)}
 for(let s=1;s<6;s++){await wait(s<3?450:650);if(id!=run)return;f.classList.add('s'+s)}};

const rail=$('#rail'),S=$$('#track section'),N=S.length;let now=-1;
let d='M12000 520',w=12000;for(let i=0;i<24;i++){const y=i%2?860:170;d+=` C${w-170} ${y} ${w-330} ${y} ${w-500} 520`;w-=500}
for(const [id,c,sw] of [['#p1','rgba(255,255,255,.5)',30]]){const p=$(id);p.setAttribute('d',d);p.style.stroke=c;p.style.strokeWidth=sw}
const go=i=>rail.scrollTo({left:-Math.max(0,Math.min(N-1,i))*rail.clientWidth,behavior:calm?'auto':'smooth'});
$('#dots').innerHTML=S.map((s,i)=>`<button data-i="${i}">${s.dataset.n}</button>`).join('');
$('#dots').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)};
$('#next').onclick=()=>go(now+1);$('#prev').onclick=()=>go(now-1);$('#start').onclick=()=>go(1);
$('#jump').onclick=e=>{const b=e.target.closest('button');if(b)go(S.findIndex(s=>s.id==b.dataset.to))};
$('#run').onclick=()=>demo();
const size=()=>$$('.pan').forEach(p=>p.style.setProperty('--h',p.clientHeight+'px'));
const set=i=>{if(i==now)return;now=i;mute();
 S.forEach((s,j)=>{s.classList.toggle('on',j==i);s.querySelectorAll('video').forEach(v=>j==i&&!calm?v.play().catch(()=>{}):v.pause())});
 $$('#dots button').forEach((b,j)=>b.setAttribute('aria-current',j==i));
 $('#prev').disabled=i==0;$('#next').classList.toggle('hint',i==0);$('#next').disabled=i==N-1;if(S[i].id=='ai')pick(cur);$('#cta').hidden=i==N-1;if(S[i].id=='auto')demo()};
const read=()=>set(Math.round(Math.abs(rail.scrollLeft)/rail.clientWidth));
rail.addEventListener('scroll',read,{passive:true});
// a screen only scrolls down; undo any sideways offset a browser leaves on it
const level=()=>S.forEach(s=>{if(s.scrollLeft)s.scrollLeft=0});
S.forEach(s=>s.addEventListener('scroll',level,{passive:true}));addEventListener('pageshow',level);setTimeout(level,1300);
addEventListener('resize',()=>{size();rail.scrollTo({left:-now*rail.clientWidth,behavior:'auto'})});
addEventListener('keydown',e=>{if(big.open)return;const k={ArrowLeft:1,PageDown:1,ArrowRight:-1,PageUp:-1}[e.key];if(k){e.preventDefault();go(now+k)}});
let lock=0;
rail.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.ctrlKey)return;const s=S[now],dn=e.deltaY>0;
 if(dn?s.scrollTop+s.clientHeight<s.scrollHeight-2:s.scrollTop>1)return;e.preventDefault();
 const t=Date.now();if(t-lock<750||Math.abs(e.deltaY)<8)return;lock=t;go(now+(dn?1:-1))},{passive:false});
const st=$('#stage');
if(!calm)$('#s0').addEventListener('pointermove',e=>{st.style.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3));st.style.setProperty('--py',(e.clientY/innerHeight-.5).toFixed(3))});
pick(0);size();read();document.fonts?.ready.then(size);
}
