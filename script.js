const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const B=document.body;$('#y').textContent=new Date().getFullYear();

/* Split headings into words that slide up */
const split=(el,step)=>{el.innerHTML=el.textContent.split(' ').map((w,i)=>`<span class="wd"><span class="wi" style="transition-delay:${i*step}ms">${w.replace(/&/g,'&amp;')}</span></span>`).join(' ')};
split($('#h1'),90);$$('h2').forEach(h=>split(h,55));

/* Welcome preloader (slow, smooth loading) */
(()=>{let i=0;const mk=(t,cl)=>[...t].map(ch=>`<span class="c ${cl}" style="--i:${i++}">${ch===' '?'&nbsp;':ch}</span>`).join('');
$('#wt').innerHTML=mk('Welcome to ','')+mk('Portfolio','hl');
const D=3300;let t0;(function f(t){t0=t0||t;const p=Math.min((t-t0)/D,1),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
$('#lbi').style.width=e*100+'%';$('#pc').textContent=Math.round(e*100)+'%';
if(p<1)requestAnimationFrame(f);else setTimeout(ready,400)})(performance.now())})();
function ready(){$('#pre').classList.add('out');B.classList.remove('load');B.classList.add('rdy');$('#h1').classList.add('in');counters()}

/* Typing */
const roles=['modern websites','C++ & Java programs','Python tools','Assembly code'];let ri=0,ci=0,dl=false;
(function type(){const w=roles[ri];$('#typed').textContent=w.slice(0,ci+=dl?-1:1);let t=dl?35:75;
if(!dl&&ci===w.length){dl=true;t=1500}else if(dl&&!ci){dl=false;ri=(ri+1)%roles.length;t=300}setTimeout(type,t)})();

/* Counters */
function counters(){$$('[data-n]').forEach(el=>{const N=+el.dataset.n,t0=performance.now()+900;(function f(t){const p=Math.min(Math.max((t-t0)/1400,0),1);el.textContent=Math.round(N*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(performance.now())})}

/* Skill bars */
const sk=[['HTML',90,'#ff7a45'],['CSS',85,'#4f8cff'],['JavaScript',80,'#f4d03f'],['C++',85,'#6ea0ff'],['Java',75,'#ff6b6b'],['Python',75,'#4fd1a5'],['Assembly',70,'#b48cff']];
$('#bars').innerHTML=sk.map(([a,v,c])=>`<div class="bar-r" data-v="${v}" style="--c:${c}"><span>${a}</span><div><i></i></div><em>0%</em></div>`).join('');

/* Projects */
const ln=a=>a.map((l,i)=>`<div class="ln" style="--i:${i}">${l}</div>`).join('');
const V={
calc:()=>`<div class="disp">3.14 × 2 = <b>6.28</b></div><div class="keys">`+['7','8','9','÷','4','5','6','×','1','2','3','−','0','.','=','+'].map((k,i)=>`<i style="--i:${i}">${k}</i>`).join('')+`</div>`,
pos:()=>[['Sugar 1 kg','PKR 180'],['Tea pack','PKR 420'],['Cooking oil','PKR 640'],['Total','PKR 1,240']].map(([a,b],i)=>`<div class="row${i==3?' tot':''}" style="--i:${i}"><span>${a}</span><b>${b}</b></div>`).join('')+`<div class="stamp">PAID ✓</div>`,
asm:()=>`<div class="stt">running</div>`+ln(['.code','mov ax, @data','mov ds, ax','mov dx, offset msg','mov ah, 09h','int 21h'])+`<div class="regs"><span>AX 0900</span><span>DS 0710</span></div>`,
py:()=>`<div class="stt">running</div>`+ln(['$ python clean.py','Reading 1,284 rows...','Removing duplicates...','Saved cleaned.csv','Done in 0.4s'])+`<div class="pgb"><i></i></div>`,
oop:()=>`<div class="nodes">`+[12,7,25,3].map((n,i)=>`<span class="nd" style="--i:${i}">${n}</span>`).join('<em>→</em>')+`<em>→ null</em></div><div class="cap">linked list traversal</div>`,
todo:()=>['Design the layout','Write the JavaScript','Add delete button','Deploy online'].map((t,i)=>`<div class="td" style="--i:${i}"><s></s><span>${t}</span></div>`).join('')+`<div class="pgb t"><i></i></div>`};
const P=[
['Al-Madina General Store','A point-of-sale website for a general store with fast billing, PKR pricing and a clean checkout flow.',['HTML','CSS','JavaScript'],'pos','index.html','web','#ffb74d'],
['Smart Calculator','A fully working calculator with a clean keypad, instant results and a responsive layout.',['HTML','CSS','JavaScript'],'calc','calculator.html','web','#4f8cff'],
['MASM Assembly Programs','8086 programs covering arithmetic, loops, strings and interrupts, debugged register by register.',['Assembly','MASM','8086'],'asm','main.asm','sys','#b48cff'],
['C++ &amp; Java Coursework','Object-oriented programs and data structures: classes, inheritance, linked lists, stacks and queues.',['C++','Java','OOP'],'oop','LinkedList.cpp','sys','#5eead4'],
['Python Automation','Small Python scripts that automate repetitive tasks and clean data quickly.',['Python','Scripting'],'py','clean.py','script','#ffd84d'],
['Task Manager App','A to-do web app to add, complete and delete tasks with plain JavaScript.',['HTML','CSS','JavaScript'],'todo','tasks.html','web','#ff7eb6']];
const CT={web:'Web',sys:'Systems',script:'Scripting'};
$('#pg').innerHTML=P.map(([t,d,g,k,f,c,col])=>`<article class="pc spot rv" data-c="${c}" style="--pc:${col}"><div class="win"><div class="wb"><i></i><i></i><i></i><span>${f}</span><em class="cat">${CT[c]}</em></div><div class="v">${V[k]()}</div></div><h3>${t}</h3><p>${d}</p><div class="tags">${g.map(x=>`<span>${x}</span>`).join('')}</div></article>`).join('');
$('#flt').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#flt button').forEach(x=>x.classList.toggle('on',x===b));filt(b.dataset.f)};
function filt(f){
  const cs=$$('.pc'),first=new Map(cs.filter(c=>!c.classList.contains('gone')).map(c=>[c,c.getBoundingClientRect()]));
  cs.forEach(c=>c.classList.toggle('gone',!(f==='all'||c.dataset.c===f)));
  cs.filter(c=>!c.classList.contains('gone')).forEach((c,i)=>{
    const l=c.getBoundingClientRect(),o=first.get(c);c.style.transition='none';
    if(o)c.style.transform=`translate(${o.left-l.left}px,${o.top-l.top}px)`;else{c.style.transform='scale(.9)';c.style.opacity=0}
    requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.transition=`transform .6s cubic-bezier(.2,.9,.2,1) ${i*50}ms,opacity .5s ${i*50}ms`;c.style.transform='';c.style.opacity='';setTimeout(()=>c.style.transition='',900)}))
  });
}

/* Scroll reveal with stagger */
$$('[data-st],#pg').forEach(p=>[...p.children].forEach((c,i)=>c.style.transitionDelay=i*90+'ms'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');
if(t.id==='bars')$$('.bar-r',t).forEach((r,i)=>setTimeout(()=>{$('i',r).style.width=r.dataset.v+'%';const em=$('em',r),V2=+r.dataset.v,s0=performance.now();(function f(n){const p=Math.min((n-s0)/1400,1);em.textContent=Math.round(V2*p)+'%';if(p<1)requestAnimationFrame(f)})(s0)},i*110));
if(t.dataset.p){setTimeout(()=>$('.rb i',t).style.width=t.dataset.p+'%',300)}setTimeout(()=>{t.style.transitionDelay='0ms';t.classList.add('done')},1600);io.unobserve(t)}),{threshold:.15});
$$('.rv').forEach(e=>io.observe(e));

/* Scroll: progress, scrollspy, timeline, parallax */
const secs=$$('#about,#services,#skills,#projects,#journey,#contact'),links=$$('#nav a'),ti=$$('.ti'),tl=$('#tl');
function sc(){
  const h=document.documentElement,vh=innerHeight,st=h.scrollTop;
  $('#bar').style.width=st/(h.scrollHeight-vh)*100+'%';
  let cur='';secs.forEach(s=>{if(s.getBoundingClientRect().top<vh*.4)cur=s.id});
  links.forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+cur));
  const t=tl.getBoundingClientRect();tl.style.setProperty('--p',Math.min(Math.max((vh*.75-t.top)/t.height,0),1));
  ti.forEach(e=>e.classList.toggle('on',e.getBoundingClientRect().top<vh*.75));
  $('.hp').style.setProperty('--py',-Math.min(st,600)*.06+'px');
}
addEventListener('scroll',sc,{passive:true});sc();

/* Cursor glow, spotlight, magnet, tilt */
let mx=innerWidth/2,my=300,gx=mx,gy=my;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});
(function lp(){gx+=(mx-gx)*.1;gy+=(my-gy)*.1;$('#cg').style.transform=`translate(${gx}px,${gy}px)`;requestAnimationFrame(lp)})();
$$('.spot').forEach(e=>e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect();e.style.setProperty('--mx',v.clientX-r.left+'px');e.style.setProperty('--my',v.clientY-r.top+'px')}));
$$('.mag').forEach(e=>{e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect();e.style.transform=`translate(${(v.clientX-r.left-r.width/2)*.2}px,${(v.clientY-r.top-r.height/2)*.3}px)`});e.addEventListener('pointerleave',()=>e.style.transform='')});
const pic=$('#pic');addEventListener('pointermove',e=>{const r=pic.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;pic.style.transform=Math.abs(x)<1&&Math.abs(y)<1?`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg)`:''});

/* Menu + contact form */
$('#burger').onclick=()=>$('#nav').classList.toggle('open');
links.forEach(a=>a.addEventListener('click',()=>$('#nav').classList.remove('open')));

/* Calculator display cycles through calculations */
const ex=[['3.14 × 2 =','6.28'],['12 + 30 =','42'],['99 ÷ 3 =','33'],['7 × 8 =','56']];let xi=0;
setInterval(()=>{xi=(xi+1)%ex.length;$$('.disp').forEach(d=>{d.innerHTML=`${ex[xi][0]} <b>${ex[xi][1]}</b>`;d.classList.remove('fl');void d.offsetWidth;d.classList.add('fl')})},2200);

/* Project card tilt */
$$('.pc').forEach(c=>{c.addEventListener('pointermove',e=>{if(!c.classList.contains('done'))return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-6px)`});c.addEventListener('pointerleave',()=>{if(c.classList.contains('done'))c.style.transform=''})});

/* FAQ accordion */
$$('.fq button').forEach(b=>b.onclick=()=>{const q=b.parentElement,o=q.classList.contains('open');$$('.fq').forEach(x=>x.classList.remove('open'));if(!o)q.classList.add('open')});
$('.fq').classList.add('open');

/* Code samples */
const KW={js:'function return const let for if else new class'.split(' '),cpp:'class public private int void while return if else for new cout'.split(' '),py:'import def return for in if else print from'.split(' '),asm:'mov int add sub cmp jmp loop call ret push pop db dw'.split(' ')};
const CM={js:'\\/\\/.*',cpp:'\\/\\/.*',py:'#.*',asm:';.*'};
const CODE={
js:['cart.js',['function total(items) {','  return items.reduce((sum, i) => sum + i.price, 0);','}','','const cart = [{ price: 180 }, { price: 420 }, { price: 640 }];','console.log(total(cart)); // PKR 1240'],'<b>JavaScript:</b> adds up the prices in a shopping cart, the same idea behind my general store billing page.'],
cpp:['list.cpp',['struct Node {','  int data;','  Node* next;','};','','void print(Node* head) {','  while (head != nullptr) {','    cout << head->data << " ";','    head = head->next;','  }','}'],'<b>C++:</b> walks through a linked list node by node using pointers.'],
py:['clean.py',['import csv','','rows = list(csv.reader(open("data.csv")))','clean = [r for r in rows if r]  # drop empty rows','','print(f"Saved {len(clean)} clean rows")'],'<b>Python:</b> reads a CSV file and removes empty rows in just a few lines.'],
asm:['hello.asm',['.model small','.stack 100h','.data','  msg db "Hello$"','.code','  mov ax, @data','  mov ds, ax','  mov dx, offset msg','  mov ah, 09h','  int 21h      ; print the string'],'<b>Assembly (MASM):</b> prints a message by talking to DOS through interrupt 21h.']};
function hl(s,l){const re=new RegExp('('+CM[l]+')|("[^"]*"|\'[^\']*\')|\\b(\\d+)\\b|\\b([A-Za-z_]+)\\b','g');
return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(re,(m,c,st,nu,w)=>c?`<span class="tk-c">${m}</span>`:st?`<span class="tk-s">${m}</span>`:nu?`<span class="tk-n">${m}</span>`:(w&&KW[l].includes(w))?`<span class="tk-k">${m}</span>`:m)}
function showCode(l){const [f,ls,cap]=CODE[l];$('#cfile').textContent=f;$('#ccap').innerHTML=cap;$('#code').innerHTML=ls.map((x,i)=>`<span class="cl" style="--i:${i}"><b>${i+1}</b>${hl(x,l)}</span>`).join('')}
$('#ctabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#ctabs button').forEach(x=>x.classList.toggle('on',x===b));showCode(b.dataset.l)};
showCode('js');

/* Email -> Gmail compose, Phone -> dialer */
const TO='shafaynadeem1108@gmail.com',ua=navigator.userAgent,ios=/iPhone|iPad|iPod/i.test(ua),mob=/Android|iPhone|iPad|iPod|Mobile/i.test(ua);
const q=encodeURIComponent;
const gmail=(s,b)=>`https://mail.google.com/mail/?view=cm&fs=1&to=${TO}&su=${q(s||'Hello from your portfolio')}&body=${q(b||'')}`;
function openMail(s,b){s=s||'Hello from your portfolio';b=b||'';
  if(ios){location.href=`googlegmail:///co?to=${TO}&subject=${q(s)}&body=${q(b)}`;setTimeout(()=>{if(!document.hidden)location.href=`mailto:${TO}?subject=${q(s)}&body=${q(b)}`},900)}
  else if(mob)location.href=`mailto:${TO}?subject=${q(s)}&body=${q(b)}`;
  else window.open(gmail(s,b),'_blank','noopener')}
$$('[data-mail]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openMail()}));
$('#f').onsubmit=e=>{e.preventDefault();openMail('Portfolio message from '+$('#fn').value,$('#fm').value+'\n\nFrom: '+$('#fn').value+' ('+$('#fe').value+')')};
const dlg=$('#dlg');
$$('[data-tel]').forEach(a=>a.addEventListener('click',e=>{if(mob)return;e.preventDefault();dlg.classList.add('on')}));
$('#dcl').onclick=()=>dlg.classList.remove('on');dlg.onclick=e=>{if(e.target===dlg)dlg.classList.remove('on')};
addEventListener('keydown',e=>{if(e.key==='Escape')dlg.classList.remove('on')});
$('#dcp').onclick=async()=>{try{await navigator.clipboard.writeText('03016438961')}catch(_){}$('#dcp').textContent='Copied ✓';setTimeout(()=>$('#dcp').textContent='Copy number',1800)};

/* Floating contact button */
const fab=$('#fab');$('#fbtn').onclick=()=>fab.classList.toggle('open');
addEventListener('scroll',()=>{fab.classList.toggle('show',scrollY>500);if(scrollY<500)fab.classList.remove('open')},{passive:true});

/* Auto-number section labels */
$$('.eb span').forEach((s,i)=>s.textContent=String(i+1).padStart(2,'0'));

/* Highlight band counters (count when visible) */
const bo=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;$$('[data-c]',e.target).forEach(el=>{const N=+el.dataset.c,s=el.dataset.s||'',t0=performance.now();(function f(t){const p=Math.min((t-t0)/1500,1);el.textContent=Math.round(N*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)})(t0)});bo.unobserve(e.target)}),{threshold:.4});bo.observe($('#band'));
