// المرحلة ٢ — المحرك: الرئيسية اليومية، اختبار التثبيت، ورشة الإصلاح، المهام، النقاط، الوحوش، الاستكرات
(function(){
const {S,PASS,DAYS,gen}=P2D;
const LV=['🌱 بذرة','🌷 زهرة','🦋 فراشة','⭐ نجمة','👑 أميرة','🦄 أسطورة'];
const STK=['💖','⭐','🌸','🎀','🦄','🧁','🍓','🌈','🦋','🐱','🍭','👑','🐰','🌻','🎈'];
const BADGE={lock1:'🔒 أول اختبار تثبيت',mon1:'👾 أول وحش انهزم',day3:'🔥 ٣ أيام',day7:'🏅 أسبوع كامل',wpm30:'📖 ٣٠ كلمة بالدقيقة',pts500:'💎 ٥٠٠ نقطة'};
const IV=[1,1,2,4,7];
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dnum=(s)=>Math.floor(new Date((s||today())+'T12:00:00').getTime()/864e5);

let Z=ls.get('leen-p2')||null;
const fresh=()=>({day:1,date:null,lock:null,tasks:{},pts:0,M:{},W:{},SR:{},mon:{},stk:[],badges:[],wpm:[],upd:0,start:today()});
if(!Z)Z=fresh();
let PRIZE={text:'جائزة يحددها بابا 🎁',target:600};
let saveT2=null;
function save2(){Z.upd=Date.now();ls.set('leen-p2',Z);clearTimeout(saveT2);saveT2=setTimeout(()=>{if(TOK)rpc('leen_state_set',{tok:TOK,k:'p2',v:Z}).catch(()=>{})},700)}
async function sync2(){if(!TOK)return;try{const s=await rpc('leen_state_get',{tok:TOK,k:'p2'});if(s&&(s.upd||0)>(Z.upd||0)){Z=s;ls.set('leen-p2',Z);if(view==='p2home')home()}}catch(e){}
 try{const p=await rpc('leen_state_get',{tok:TOK,k:'prize'});if(p&&p.text){PRIZE=p;if(view==='p2home')home()}}catch(e){}}
function submit(kind,subject,payload){const q=ls.get(PEND)||[];q.push(Object.assign({_kind:kind},payload,{subject}));ls.set(PEND,q);flush()}

// ---------- اليوم ----------
const dayTasks=()=>DAYS[Math.min(Z.day,10)-1];
const dayDone=()=>{const t=Z.tasks[Z.day]||{};return dayTasks().every((_,i)=>t[i]&&t[i].done)};
const learned=()=>Object.keys(Z.SR).filter(k=>S[k]&&!S[k].read&&!S[k].mix);
function rollDay(){const t=today();if(Z.date===t)return;
 if(Z.date&&dayDone()){if(Z.day<10)Z.day++;else Z.tasks[10]={}}
 Z.date=t;Z.lock=learned().length?{passed:false,att:0,mult:1,pct:null}:{passed:true,att:0,mult:1,pct:null,free:1};
 const days=new Set(Object.values(Z.tasks).flatMap(x=>Object.values(x||{}).map(y=>y.date)).filter(Boolean));
 if(days.size>=3)badge('day3');if(days.size>=7)badge('day7');save2()}
function badge(k){if(!Z.badges.includes(k)){Z.badges.push(k);toast('وسام جديد! '+BADGE[k])}}
const lvl=()=>Math.min(LV.length-1,Math.floor(Z.pts/150));
function addPts(n){if(n<=0)return;Z.pts+=n;if(Z.pts>=500)badge('pts500')}
function weight(sk){const m=Z.M[sk]==null?.5:Z.M[sk];return m<.6?10:m<.85?5:0}
function learn(sk,ok){Z.M[sk]=Z.M[sk]==null?(ok?.65:.3):Z.M[sk]*.7+(ok?.3:0);
 if(!ok){Z.W[sk]=(Z.W[sk]||0)+1;if(Z.W[sk]>=2&&!Z.mon[sk]&&S[sk]){Z.mon[sk]={h:3,last:'',born:today()};toast('ظهر وحش 👾 '+S[sk].t+'! اهزميه بالإجابات الصح')}}
 else{const m=Z.mon[sk];if(m&&m.h>0&&m.last!==today()){m.h--;m.last=today();addPts(8);toast(m.h?'ضربتي الوحش 👾💥 +٨':'هزمتي الوحش! 🎉 +٣٠');if(!m.h){addPts(30);badge('mon1')}}}}

// ---------- عناصر الواجهة ----------
function toast(t){const d=document.createElement('div');d.className='toast2';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
const top=(pct)=>`<div class="top"><button class="home" id="h">🏠 الرئيسية</button>${pct!=null?`<div class="pbar"><i style="width:${pct}%"></i><span class="pg" style="right:${pct}%">${GIRL(Z.day,'')}</span></div>`:''}<span class="ptag">⭐ ${ar(Z.pts)}</span></div>`;
function bindHome(){const h=$('#h');if(h)h.onclick=()=>{speechSynthesis.cancel();home()}}

let FLOW=0;
function home(){FLOW++;view='p2home';rollDay();const t=Z.tasks[Z.day]||{};const L=Z.lock;
 const pct=Math.min(100,Z.pts/PRIZE.target*100);
 const mons=Object.entries(Z.mon).filter(([k,m])=>S[k]);
 app.innerHTML=`<div class="card center"><div class="hero">${GIRL(lvl(),'💖','up')}</div><h1>أهلًا لين 🌸🎀</h1>
 <p class="sub">اليوم ${ar(Z.day)} من ١٠ · ${LV[lvl()]}</p>
 <div class="prize"><div>🎁 ${esc2(PRIZE.text)}</div><div class="pbar2"><i style="width:${pct}%"></i></div><small>${ar(Z.pts)} من ${ar(PRIZE.target)} نقطة</small></div></div>
 <div class="card" style="margin-top:14px">
 ${L.free?'':`<button class="srow lockrow ${L.passed?'ok':''}" id="lock"><span class="em">${L.passed?'✅':'🔒'}</span><span>اختبار التثبيت<br><small class="small">${L.passed?'نجحتي '+(L.pct!=null?ar(L.pct)+'٪':'')+(L.mult<1?' · المهام بنص النقاط':''):'أول شي كل يوم! إذا نجحتي تنفتح المهام'}</small></span><span class="st">${L.passed?'⭐':'▶'}</span></button>`}
 <div class="sess">${dayTasks().map((k,i)=>{const s=S[k.sk];const d=t[i]&&t[i].done;const lock=!L.passed;
  return `<button class="srow task ${s.s}" data-i="${i}" ${lock?'disabled':''}><span class="gs">${GIRL(i+Z.day,s.e)}</span><span>${k.sk==='read'?'👆 القراءة بالإصبع':s.t}<br><small class="small">${s.s=='ma'?'📐 رياضيات':'📖 لغتي'} · ${lock?'🔒 بعد اختبار التثبيت':d?'خلصتيها ⭐ +'+ar(t[i].pts||0)+' · تقدرين تعيدينها تدريب':'جديدة ✨'}</small></span><span class="st">${d?'⭐':lock?'🔒':'▶'}</span></button>`}).join('')}</div></div>
 ${mons.length?`<div class="card" style="margin-top:14px"><h2 style="margin:0 0 8px">الوحوش 👾</h2><div class="mons">${mons.map(([k,m])=>`<div class="mon ${m.h?'':'dead'}"><span class="mi">${m.h?'👾':'💥'}</span><b>${S[k].t}</b><span>${m.h?'❤️'.repeat(m.h)+'🤍'.repeat(3-m.h):'انهزم 🎉'}</span></div>`).join('')}</div><p class="small center">كل يوم تقدرين تضربين الوحش ضربة وحدة لما تجاوبين صح على مهارته</p></div>`:''}
 <div class="row2"><button class="home" id="alb">📒 ألبومي (${ar(Z.stk.length)})</button>${Z.badges.length?`<span class="badges">${Z.badges.map(b=>BADGE[b].split(' ')[0]).join(' ')}</span>`:''}</div>
 <div class="foot"><button id="tts">🔊 تجربة الصوت (لبابا)</button></div>`;
 const lk=$('#lock');if(lk)lk.onclick=()=>{if(!L.passed)lockTest()};
 app.querySelectorAll('.task').forEach(b=>b.onclick=()=>startTask(+b.dataset.i));
 $('#alb').onclick=album;$('#tts').onclick=ttsTest}
const esc2=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function album(){FLOW++;app.innerHTML=top()+`<div class="card center"><h1>📒 ألبوم لين</h1><p class="sub">كل مهمة تخلصينها تعطيك استكر جديد</p>
 <div class="album">${Z.stk.length?Z.stk.map(s=>`<div>${GIRL(s.v,s.e,s.up?'up':'')}</div>`).join(''):'<p>للحين فاضي، خلصي أول مهمة 🌸</p>'}</div>
 ${Z.badges.length?'<h2>أوسمتي</h2><div class="blist">'+Z.badges.map(b=>'<span>'+BADGE[b]+'</span>').join('')+'</div>':''}</div>`;bindHome()}

// ---------- اختبار التثبيت ----------
function lockItems(){const dn=dnum();let due=learned().filter(k=>Z.SR[k].due<=dn).sort((a,b)=>Z.SR[a].box-Z.SR[b].box);
 if(!due.length)due=P2D.shuf(learned()).slice(0,4);
 const items=[];let i=0;while(items.length<8&&due.length){items.push(gen(due[i%due.length],0));i++;if(i>=due.length*2)break}
 return P2D.shuf(items)}
function lockTest(){const L=Z.lock;const items=lockItems();
 intro('🔒','اختبار التثبيت',L.att?'محاولة جديدة بأسئلة جديدة. أنتِ قدها! 💪':'أسئلة على اللي تعلمتيه قبل. إذا جبتي ٨٠٪ تنفتح مهام اليوم!',()=>run(items,'lock',res=>{
  const ok=res.filter(r=>r.ok).length,pct=Math.round(ok/res.length*100);L.att++;
  res.forEach(r=>{const sr=Z.SR[r.sk];if(!sr)return;if(r.ok){sr.box=Math.min(4,sr.box+1)}else sr.box=0;sr.due=dnum()+IV[sr.box]});
  const passed=pct>=80;submit('lock','mix',{day:Z.day,date:today(),attempt:L.att,pct,passed,items:res});
  if(passed){L.passed=true;L.pct=pct;badge('lock1');save2();
   finale('نجحتي في اختبار التثبيت! 🎉',`${ar(ok)} من ${ar(res.length)} · مهام اليوم انفتحت`,'بطلة! نجحتي. يلا نبدأ مهام اليوم',home);return}
  if(L.att>=3){L.passed=true;L.mult=.5;L.pct=pct;save2();
   finale('المهام انفتحت 🌸',`حاولتي ٣ مرات، وهذا شي يفرّح! المهام اليوم بنص النقاط`,'حاولتي ثلاث مرات، شطورة! المهام انفتحت',home);return}
  save2();workshop(res.filter(r=>!r.ok))}))}

// ---------- ورشة الإصلاح ----------
function workshop(wrong){let i=0;
 const next=()=>{if(i>=wrong.length){intro('🔒','نعيد اختبار التثبيت','صلّحنا الأخطاء، يلا نجرب مرة ثانية بأسئلة جديدة!',lockTest);return}
  const w=wrong[i++];const s=S[w.sk];
  app.innerHTML=top()+`<div class="card"><h2 class="center">🔧 ورشة الإصلاح</h2>
  <div class="fix"><p class="small">السؤال:</p><div class="center">${w.q||''}</div>
  <p>إجابتك: <b class="bad2">${w.dk?'ما أعرف':esc2(w.a==null?'':typeof w.a=='number'?ar(w.a):w.a)}</b> &nbsp; الصح: <b class="ok2">${esc2(typeof w.c=='number'?ar(w.c):w.c)}</b></p></div>
  <div class="tip">💡 <b>ليش؟</b> ${s.tip}</div>${s.show?'<div>'+s.show+'</div>':''}
  <button class="big2" id="go">فهمت، نتدرب ✏️</button></div>`;bindHome();
  speak('ليش؟ '+s.tip);
  $('#go').onclick=()=>run([gen(w.sk,0),gen(w.sk,0)],'learn',res=>{save2();next()},{title:'🔧 تمرين'})};
 next()}

// ---------- المهام ----------
function startTask(i){const k=dayTasks()[i];const s=S[k.sk];const t=(Z.tasks[Z.day]=Z.tasks[Z.day]||{});const rep=!!(t[i]&&t[i].done);
 if(k.sk==='read')return readTask(i,k,rep);
 intro(s.e,s.t+(rep?' (تدريب)':''),s.tip,()=>{
  const items=Array.from({length:k.n},(_,j)=>gen(k.sk,k.g&&j<k.n-1?1:0));
  run(items,'learn',res=>{const pts=rep?0:Math.round(res.reduce((a,r)=>a+(r.ok&&!r.rush?weight(r.sk):0),0)*Z.lock.mult);
   (s.mix||[k.sk]).forEach(x=>{if(!Z.SR[x])Z.SR[x]={box:1,due:dnum()+1}});
   addPts(pts);let st=null;if(!rep){t[i]={done:true,pts,date:today()};st=newSticker()}
   save2();submit('task',s.s,{day:Z.day,date:today(),sk:k.sk,title:s.t,items:res,pts,repeat:rep});
   const ok=res.filter(r=>r.ok).length;
   finale(rep?'خلصتي التدريب 🌸':'خلصتي المهمة يا بطلة! 🎉',`${ar(ok)} من ${ar(res.length)} صح${rep?'':' · +'+ar(pts)+' نقطة'}`,'بطلة يا لين!',()=>st?showSticker(st):home())},{title:s.t})},s.show)}
function newSticker(){const st={v:Math.floor(Math.random()*5),e:P2D.pick(STK),up:Math.random()<.5};Z.stk.push(st);return st}
function showSticker(st){app.innerHTML=`<div class="card center"><h1>مفاجأة! 🎁</h1><p class="sub">استكر جديد لألبومك</p><div class="hero big">${GIRL(st.v,st.e,st.up?'up':'')}</div><button class="big2" id="b">🏠 الرئيسية</button></div>`;speak('مفاجأة! استكر جديد');$('#b').onclick=home}

// ---------- القراءة بالإصبع ----------
function readTask(i,k,rep){const P=PASS[k.p%PASS.length];let si=0;const res=[];let my;
 intro('👆','القراءة بالإصبع','نسمع الجملة وأنتِ تتابعين بإصبعك، وبعدين تقرئينها لبابا. وفي الآخر تقرئين القصة كاملة.',()=>{
  const sent=()=>{if(my!==FLOW)return;if(si>=P.length)return whole();const s=P[si];const words=s.split(' ');
   app.innerHTML=top(si/(P.length+1)*100)+`<div class="card"><p class="q center"><b class="stp">١</b> اسمعي وتابعي بإصبعك 👆</p><div class="word sent rd">${words.map((w,j)=>`<span data-w="${j}">${w}</span>`).join(' ')}</div>
   <button class="say" id="say">🔊 اسمعي مرة ثانية</button>
   <div class="parent" id="par" style="display:none"><p><b class="stp">٢</b> لين تقرأ الجملة · 👨 بابا يقيّم</p><div class="rate"><button data-r="ok">✅ صح</button><button data-r="slow">🐢 صح بتهجي</button><button data-r="no">❌ خطأ</button></div></div></div>`;bindHome();
   let tm=null;const play=()=>{clearInterval(tm);const sp=app.querySelectorAll('[data-w]');sp.forEach(x=>x.classList.remove('on'));let j=0;const per=Math.max(450,s.length*95/words.length);
    tm=setInterval(()=>{if(my!==FLOW){clearInterval(tm);return}if(j>0&&sp[j-1])sp[j-1].classList.remove('on');if(j>=sp.length){clearInterval(tm);$('#par')&&($('#par').style.display='block');T0=Date.now();return}sp[j].classList.add('on');j++},per);
    speak(s)};
   play();$('#say').onclick=play;
   app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{res.push({id:'rd'+si,sk:'read',rate:b.dataset.r,ok:b.dataset.r!=='no',ms:Date.now()-T0,q:s});si++;sent()})};
  const whole=()=>{const all=P.join(' ');const n=all.split(' ').length;
   app.innerHTML=top(P.length/(P.length+1)*100)+`<div class="card"><p class="q center">⏱️ اقرئي القصة كاملة لبابا</p><div class="word pass">${P.join(' ')}</div>
   <div class="parent"><p>👨 بابا: الوقت بدأ. اضغط لما تخلص</p><div class="rate"><button data-r="ok">✅ خلصت</button><button data-r="slow">🐢 خلصت بتهجي</button><button data-r="no">❌ صعبة</button></div></div></div>`;bindHome();
   speak('اقرئي القصةَ كاملةً لبابا');const t0=Date.now();
   app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const sec=(Date.now()-t0)/1000;const wpm=sec<n*.4?null:Math.round(n/(sec/60));
    res.push({id:'rdall',sk:'read',rate:b.dataset.r,ok:b.dataset.r!=='no',ms:Date.now()-t0,wpm,words:n,q:'القصة كاملة'});
    const prev=(Z.wpm.filter(w=>w.wpm).slice(-1)[0]||{}).wpm||null;if(wpm)Z.wpm.push({d:today(),p:k.p,wpm,rate:b.dataset.r});if(wpm>=30&&b.dataset.r!=='no')badge('wpm30');
    const t=(Z.tasks[Z.day]=Z.tasks[Z.day]||{});let pts=0,st=null;
    if(!rep){pts=Math.round((res.filter(r=>r.ok).length*5+(wpm&&prev!=null&&wpm>prev?20:0))*Z.lock.mult);addPts(pts);t[i]={done:true,pts,date:today()};st=newSticker()}
    if(!Z.SR.read)Z.SR.read={box:1,due:dnum()+1,noLock:1};
    save2();submit('task','ar',{day:Z.day,date:today(),sk:'read',title:'القراءة بالإصبع',items:res,pts,repeat:rep,wpm,words:n,sec:Math.round(sec)});
    finale('قرأتي القصة! 📖🎉',`${wpm?ar(wpm)+' كلمة في الدقيقة':''}${wpm&&prev!=null&&wpm>prev?' · أسرع من قبل 🚀':''}${rep?'':' · +'+ar(pts)+' نقطة'}`,'شطورة يا لين! قرأتي القصة',()=>st?showSticker(st):home())})};
  my=++FLOW;sent()})}

// ---------- مقدمة ونهاية ----------
function intro(e,title,tip,go,show){const my=++FLOW;app.innerHTML=top()+`<div class="card center"><div class="hero">${GIRL(Z.day+title.length,e,'up')}</div><h1>${title}</h1><div class="tip">${tip}</div>${show||''}<button class="say" id="say">🔊 اسمعي</button><button class="big2" id="go">يلا نبدأ 🚀</button></div>`;
 bindHome();speak(tip);$('#say').onclick=()=>speak(tip);$('#go').onclick=()=>{if(my!==FLOW)return;speechSynthesis.cancel();go()}}
function finale(h,sub,say,cb){app.innerHTML=`<div class="card center"><div class="hero">${GIRL(0,'🏆','up')}${GIRL(1,'⭐','up')}${GIRL(2,'💖','up')}</div><div class="stars">⭐⭐⭐</div><h1>${h}</h1><p class="sub">${sub}</p><button class="big2" id="b">يلا 🌸</button></div>`;speak(say);$('#b').onclick=cb}

// ---------- مشغّل الأسئلة ----------
function run(items,mode,done,opt){let i=0;const res=[];opt=opt||{};const my=++FLOW;
 const nx=()=>{if(my!==FLOW)return;if(i>=items.length)return done(res);const it=items[i];
  showItem(it,i/items.length*100,mode,r=>{r.sk=it.sk;r.id=it.id;r.q=qtxt(it);res.push(r);
   if(mode==='learn'||mode==='lock')learn(it.sk,r.ok);
   save2();i++;
   if(r.rush){toastBig('تمهّلي يا لين 🌸 اقرئي السؤال زين',nx);return}
   if(mode==='learn'&&!r.ok&&it.ty!=='guided'){reveal(it,r,nx);return}
   cheer(r.ok,nx)})};nx()}
function qtxt(it){const strip=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
 if(it.ty==='dict')return 'إملاء: '+it.word;if(it.va||it.a!=null&&it.b!=null){const a=it.va?it.va[0]:it.a,b=it.va?it.va[1]:it.b;return ar(a)+(it.vop==='-'||it.op==='-'?' − ':' + ')+ar(b)}
 return strip(it.text)+(it.word?' ('+it.word+')':'')+(it.ty==='mc'&&/اسمعي/.test(it.text||'')?' 🔊'+strip(it.say).split(':').pop():'')}
function toastBig(t,cb){const c=$('#cheer');c.className='cheer soft';c.innerHTML='<div>'+GIRL(3,'⏳')+t+'</div>';speak(t.replace(/[^\u0600-\u06FF ،!]/g,''),()=>{c.innerHTML='';cb()})}
function reveal(it,r,cb){const c=it.ty==='mc'?it.opts[it.ans]:it.ty==='num'?ar(it.ans):it.target;
 const box=document.createElement('div');box.className='reveal';box.innerHTML=`<div>${GIRL(2,'💡')}<p>الصح: <b>${c}</b></p><p class="small">${S[it.sk]?S[it.sk].tip:''}</p><button class="big2">فهمت 👍</button></div>`;
 document.body.appendChild(box);speak('الصح: '+(it.ty==='dict'?it.word:String(c).replace(/[^\u0600-\u06FF٠-٩ ]/g,'')));box.querySelector('button').onclick=()=>{box.remove();speechSynthesis.cancel();cb()}}

// عرض سؤال واحد
function showItem(it,pct,mode,cb){let body='';const sayBtn=`<button class="say" id="say">🔊 اسمعي</button>`;let locked2=false;
 const fin=r=>{if(locked2)return;locked2=true;clearInterval(dkT);const ms=Date.now()-t0;r.ms=ms;
  if(!r.ok&&!r.dk&&ms<2500&&it.ty!=='guided'&&!it.flu)r.rush=1;cb(r)};
 window.__it=it;if(it.ty==='guided')return guided(it,pct,mode,cb);
 body+=`${it.ty!=='dict'?`<p class="q center">${it.text||''}</p>`:''}${it.big&&typeof it.big==='string'?it.big:''}`;
 if(it.ty==='mc')body+=sayBtn+`<div class="opts">${it.opts.map((o,i)=>`<button class="opt ${it.big?'big':''}" data-i="${i}">${it.speakOpts?'<span class="os" data-s="'+i+'">🔊</span>':''}${it.ltr?'<bdo dir="ltr">'+o+'</bdo>':'<span>'+o+'</span>'}</button>`).join('')}</div>`;
 if(it.ty==='num')body+=sayBtn+`<div class="disp" id="disp"></div><div class="pad">${[7,8,9,4,5,6,1,2,3].map(d=>`<button data-d="${d}">${ar(d)}</button>`).join('')}<button data-d="del">⌫</button><button data-d="0">${ar(0)}</button><button class="ok" data-d="ok">✓</button></div>`;
 if(it.ty==='dict')body+=`<p class="q center">اسمعي ${it.sk==='dict_sent'?'الجملة':'الكلمة'} واكتبيها ✍️</p><button class="say" id="say">🔊 اسمعي مرة ثانية</button><div class="typed" id="typed"></div><div class="kb">${'ض ص ث ق ف غ ع هـ خ ح ج د ش س ي ب ل ا ت ن م ك ط ئ ء ؤ ر ى ة و ز ظ ذ أ إ آ'.split(' ').map(c=>`<button data-c="${c=='هـ'?'ه':c}">${c}</button>`).join('')}<button class="w2" data-c=" ">مسافة</button><button class="w2" data-c="del">⌫ امسحي</button><button class="w2 ok" data-c="ok">✓ خلصت</button></div>`;
 body+=`<p class="dkmsg">لين، أنتِ أقوى من هذا الزر 💪 لا تضغطينه إلا إذا متأكدة إنك ما تعرفين</p><button class="dk" id="dk" disabled>ما أعرف (<span id="dkn">٤</span>)</button>`;
 app.innerHTML=top(pct)+`<div class="card">${body}</div>`;bindHome();
 const sayTxt=it.ty==='dict'?it.word:it.say;
 if(it.ty==='dict')speak(it.word,()=>setTimeout(()=>speak(it.word),600));else speak(sayTxt);
 $('#say').onclick=()=>speak(sayTxt);
 let t0=Date.now();let n=4;var dkT=setInterval(()=>{n--;const e=$('#dkn');if(e)e.textContent=ar(n);if(n<=0){clearInterval(dkT);const d=$('#dk');if(d){d.disabled=false;d.textContent='ما أعرف'}}},1000);
 $('#dk').onclick=()=>fin({dk:1,ok:false,c:it.ty==='mc'?it.opts[it.ans]:it.ty==='num'?it.ans:it.target});
 if(it.ty==='mc'){app.querySelectorAll('.os').forEach(o=>o.onclick=e=>{e.stopPropagation();speak(it.opts[+o.dataset.s])});
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;fin({a:it.opts[i],c:it.opts[it.ans],ok:i===it.ans})})}
 if(it.ty==='num'){let v='';const d=$('#disp');app.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const k=b.dataset.d;
  if(k==='del')v=v.slice(0,-1);else if(k==='ok'){if(!v)return;const x=+v;fin({a:x,c:it.ans,ok:x===it.ans,err:numErr(it,x)});return}else if(v.length<3)v+=k;d.textContent=ar(v)})}
 if(it.ty==='dict'){let v='';const d=$('#typed');app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const k=b.dataset.c;
  if(k==='del')v=v.slice(0,-1);else if(k==='ok'){if(!v.trim())return;const r=dictCheck2(it,v);fin({a:v,c:it.target,ok:r.ok,err:r.err});return}else if(v.length<30)v+=k;d.textContent=v})}}
function dictCheck2(it,v){const r=dictCheck(it,v);if(!r.ok&&it.tags.includes('no_noon')){const h=norm(v);if(/ن$/.test(h)&&!/ن$/.test(norm(it.target)))r.err=['كتبت التنوين نون'].concat(r.err.filter(e=>e!=='خطأ في الحروف'));if(h.split(' ').some(w=>/و$/.test(w))&&!norm(it.target).split(' ').some(w=>/و$/.test(w)))r.err=['كتبت الضمة واو'].concat(r.err.filter(e=>e!=='خطأ في الحروف'))}return r}

// سؤال موجّه خطوة بخطوة (جمع بالحمل / طرح بالاستلاف)
function guided(it,pct,mode,cb){const my=FLOW;let si=0;const steps=it.steps;const st={};let allOk=true;const t0=Date.now();const log=[];
 const draw=()=>{if(my!==FLOW)return;const s=steps[si];window.__it={ty:'gstep',s};
  app.innerHTML=top(pct)+`<div class="card"><p class="q center">${s.text}</p>${gvert(it,st)}<button class="say" id="say">🔊 اسمعي</button>
  ${s.ty==='mc'?`<div class="opts one">${s.opts.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join('')}</div>`:`<div class="disp" id="disp"></div><div class="pad">${[7,8,9,4,5,6,1,2,3].map(d=>`<button data-d="${d}">${ar(d)}</button>`).join('')}<button data-d="del">⌫</button><button data-d="0">${ar(0)}</button><button class="ok" data-d="ok">✓</button></div>`}</div>`;
  bindHome();speak(s.say);$('#say').onclick=()=>speak(s.say);
  const step=(ok,a)=>{log.push({step:si+1,a,ok});if(!ok)allOk=false;
   const after=()=>{if(it.op==='+'){if(si===1){st.o=s.ans;st.carry=1}if(si===2)st.t=s.ans}else{if(si===1){st.o=s.ans;st.borrow=1}if(si===2)st.nt=s.ans;if(si===3)st.t=s.ans}
    si++;if(si>=steps.length){const r={ok:allOk,a:it.ans,c:it.ans,steps:log,ms:Date.now()-t0};cheer(allOk,()=>finishG(r));return}draw()};
   if(ok){cheer(true,after)}else{const c=$('#cheer');c.className='cheer soft';c.innerHTML='<div>'+GIRL(2,'💡')+'الصح: '+(s.ty==='mc'?s.opts[s.ans]:ar(s.ans))+'</div>';speak('الصح '+(s.ty==='mc'?'لا':ar(s.ans)),()=>setTimeout(()=>{c.innerHTML='';after()},700))}};
  if(s.ty==='mc')app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>step(+b.dataset.i===s.ans,s.opts[+b.dataset.i]));
  else{let v='';const d=$('#disp');app.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const k=b.dataset.d;if(k==='del')v=v.slice(0,-1);else if(k==='ok'){if(!v)return;step(+v===s.ans,+v);return}else if(v.length<2)v+=k;d.textContent=ar(v)})}};
 const finishG=r=>{if(my!==FLOW)return;app.innerHTML=top(pct)+`<div class="card center"><p class="q">الجواب النهائي 🎉</p>${gvert(it,Object.assign({},st,{done:1}))}</div>`;setTimeout(()=>{if(my===FLOW)cb(r)},1400)};
 draw()}
function gvert(it,st){const a=it.a,b=it.b;const aT=Math.floor(a/10),aO=a%10,bT=Math.floor(b/10),bO=b%10;
 const cell=(x,cls)=>`<td class="${cls||''}">${x==null||x===''?'':ar(x)}</td>`;
 let top1=it.op==='+'?[st.carry?'١':'','']:[st.nt!=null?st.nt:'',st.borrow?'١٠+':''];
 const rT=st.done?Math.floor(it.ans/10):st.t,rO=st.o;
 return `<table class="gv" dir="ltr"><tr class="aux">${cell(top1[0],'cy')}${cell(top1[1],'cy sm')}<td></td></tr>
 <tr>${cell(aT,st.borrow&&it.op==='-'?'strike':'')}${cell(aO)}<td></td></tr>
 <tr class="bl">${cell(bT||'')}${cell(bO)}<td class="op">${it.op==='+'?'+':'−'}</td></tr>
 <tr class="res">${cell(rT===0&&it.ans<10?'':rT,'rv')}${cell(rO,'rv')}<td></td></tr></table>`}

window.P2={dbg:{get:()=>Z,set:f=>{f(Z);save2()}},home,sync2,isOn:()=>SESS.every(s=>P.done[s.id]),reset:()=>{Z=fresh();save2()}};
})();
