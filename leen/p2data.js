// المرحلة ٢ — المحتوى: مهارات، مولّدات أسئلة، نصوص قراءة، جدول ١٠ أيام
(function(){
const {ar,H}=LEEN;
const R=n=>Math.floor(Math.random()*n);
const pick=a=>a[R(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const mcq=(o,correct)=>{const opts=shuf(o);return{opts,ans:opts.indexOf(correct)}};
const strip=s=>s.replace(/[\u064B-\u0652]/g,'');

// لوحة المنازل وإطار العشرة
const PV=(t,o,hide)=>`<div class="pvc" dir="ltr"><div class="pvh"><span class="pt">عشرات</span><span class="po">آحاد 👉</span></div><div class="pvd"><span class="pt">${hide==='t'?'؟':ar(t)}</span><span class="po">${hide==='o'?'؟':ar(o)}</span></div></div>`;
const TF=(n,m)=>{let s='<div class="tf" dir="ltr">';for(let i=0;i<10;i++)s+=`<i class="${i<n?'a':i<n+(m||0)?'b':''}"></i>`;return s+'</div>'};
const CROC='<span style="font-size:34px">🐊</span>';

// ============ المهارات ============
const S={
// ---------- لغتي ----------
tanw:{s:'ar',t:'التنوين ما ينكتب نون',e:'🔤',hard:1,
 tip:'التنوين نسمعه نون، بس ما نكتبه نون! نكتبه حركتين على آخر الحرف. ومع تنوين الفتح نزيد ألف، مثل: كِتابًا.',
 show:'<div class="word sent">قَمْحٌ ✅ &nbsp; قَمْحُن ❌</div>',
 gen(){const W=[['قَمْحٌ','قَمْحُن'],['قَلَمٌ','قَلَمُن'],['وَلَدٌ','وَلَدُن'],['بَيْتٌ','بَيْتُن'],['كِتابًا','كِتابَن'],['بابًا','بابَن'],['عَطُوفٌ','عَطُوفُن'],['شَجَرَةٌ','شَجَرَتُن'],['قَمَرًا','قَمَرَن'],['جَمَلٌ','جَمَلُن']];
  const[w,x]=pick(W);const y=w.endsWith('ًا')?w.replace('ًا','َ'):w.replace(/ٌ$/,'ُو');
  return Object.assign({ty:'mc',sk:'tanw',say:'اسمعي واختاري الكتابةَ الصحيحة: '+w,text:'اسمعي 🔊 واختاري الكتابة الصحيحة',big:1},mcq([w,x,y],w))}},
short_madd:{s:'ar',t:'الحركة القصيرة والمد',e:'🎵',hard:1,
 tip:'الضمة صوت قصير، ما نكتبها واو. نكتب الواو بس لما الصوت يطول: نُووور. ونفس الشي الفتحة والألف، والكسرة والياء. اسمعي: الصوت قصير ولا طويل؟',
 show:'<div class="word sent">مُعَلِّم ✅ &nbsp; مُعَلِّمُو ❌</div>',
 gen(){const W=[['مُعَلِّم','مُعَلِّمُو'],['عَطُوف','عَطُف'],['كِتاب','كِتَب'],['نُور','نُر'],['فِيل','فِل'],['صَدِيق','صَدِق'],['طُيُور','طُيُر'],['سَمَك','سامَك'],['قَلَم','قَلامَ'],['جَمَل','جامَل'],['كُتُب','كُوتُب'],['سُور','سُر']];
  const[w,x]=pick(W);return Object.assign({ty:'mc',sk:'short_madd',say:'اسمعي واختاري: '+w,text:'اسمعي 🔊 واختاري الكلمة',big:1},mcq([w,x],w))}},
madd:{s:'ar',t:'إملاء كلمات فيها مد',e:'✍️',hard:1,
 tip:'المد صوت طويل: آآآ بالألف، أُووو بالواو، إِييي بالياء. لما تسمعين الصوت طويل اكتبي حرف المد.',
 gen(){const W=[['نُورٌ','نور'],['فِيلٌ','فيل'],['بابٌ','باب'],['كِتابٌ','كتاب'],['صَدِيقٌ','صديق'],['طُيُورٌ','طيور'],['سُورٌ','سور'],['رِيشٌ','ريش'],['كَبِيرٌ','كبير'],['عَطُوفٌ','عطوف'],['دارٌ','دار'],['تُوتٌ','توت']];
  const[w,t]=pick(W);return{ty:'dict',sk:'madd',word:w,target:t,tags:['madd']}}},
tanw_dict:{s:'ar',t:'إملاء كلمات فيها تنوين',e:'✍️',hard:1,
 tip:'اكتبي الكلمة بدون نون في آخرها. وإذا كان تنوين فتح نزيد ألف: بابًا.',
 gen(){const W=[['قَمْحٌ','قمح',[]],['قَلَمٌ','قلم',[]],['وَلَدٌ','ولد',[]],['بابًا','بابا',['tanween_f']],['كِتابًا','كتابا',['tanween_f']],['جَمَلٌ','جمل',[]],['مُعَلِّمٌ','معلم',['shadda']],['شَمْسٌ','شمس',[]]];
  const[w,t,tg]=pick(W);return{ty:'dict',sk:'tanw_dict',word:w,target:t,tags:tg.concat(['no_noon'])}}},
taa:{s:'ar',t:'التاء المربوطة والمفتوحة',e:'🎀',hard:1,
 tip:'قفي على آخر الكلمة: إذا نطقتيها هاء فهي تاء مربوطة ة، مثل: شَجَرَهْ. وإذا نطقتيها تاء فهي مفتوحة ت، مثل: بِنْت.',
 show:'<div class="word sent">شَجَرَة &nbsp;·&nbsp; بِنْت</div>',
 gen(){const M=[['حَدِيقَةٌ','حديقة'],['شَجَرَةٌ','شجرة'],['وَرْدَةٌ','وردة'],['مَدْرَسَةٌ','مدرسة'],['سَيّارَةٌ','سيارة'],['بَقَرَةٌ','بقرة']],F=[['بِنْتٌ','بنت'],['بَيْتٌ','بيت'],['زَيْتٌ','زيت'],['صَوْتٌ','صوت'],['وَقْتٌ','وقت']];
  if(Math.random()<.5){const isM=Math.random()<.6;const[w,t]=pick(isM?M:F);return{ty:'dict',sk:'taa',word:w,target:t,tags:[isM?'taa_m':'taa_f']}}
  const isM=Math.random()<.5;const[w,t]=pick(isM?M:F);const base=t.slice(0,-1);
  return Object.assign({ty:'mc',sk:'taa',say:'كيف نكتب آخر كلمة: '+w,text:'كيف نكتب آخر كلمة <b class="hl">'+strip(w).slice(0,-1)+'..</b>؟ 🔊',big:1},mcq([base+'ة',base+'ه',base+'ت'],t))}},
dual:{s:'ar',t:'المفرد والمثنى والجمع',e:'👭',hard:1,
 tip:'المثنى يعني اثنين: نزيد على الكلمة (ان) أو (ين). طالِب ← طالِبانِ. والجمع يعني ثلاثة أو أكثر: طُلّاب.',
 show:'<div class="word sent">🧒 طالِب &nbsp; 🧒🧒 طالِبانِ &nbsp; 🧒🧒🧒 طُلّاب</div>',
 gen(){const W=[['طالِب','طالِبانِ','طُلّاب'],['وَلَد','وَلَدانِ','أَوْلاد'],['شَجَرَة','شَجَرَتانِ','أَشْجار'],['كِتاب','كِتابانِ','كُتُب'],['قَلَم','قَلَمانِ','أَقْلام'],['بِنْت','بِنْتانِ','بَنات'],['صَدِيق','صَدِيقانِ','أَصْدِقاء'],['وَرْدَة','وَرْدَتانِ','وُرُود']];
  const[a,b,c]=pick(W);const k=R(3);
  if(k===0)return Object.assign({ty:'mc',sk:'dual',say:'كلمة '+b+': مفرد أم مثنى أم جمع؟',text:'كلمة <b class="hl">'+b+'</b>:',speakOpts:1,opts:['مفرد','مثنى','جمع'],ans:1});
  if(k===1)return Object.assign({ty:'mc',sk:'dual',say:'كلمة '+c+': مفرد أم مثنى أم جمع؟',text:'كلمة <b class="hl">'+c+'</b>:',speakOpts:1,opts:['مفرد','مثنى','جمع'],ans:2});
  return Object.assign({ty:'mc',sk:'dual',say:'واحد: '+a+'. اثنان: ؟',text:'واحد: <b>'+a+'</b> &nbsp; اثنان: <b class="hl">؟</b>',big:1},mcq([b,c,a],b))}},
verb:{s:'ar',t:'الفعل مع المثنى والجمع',e:'🏃‍♀️',hard:1,
 tip:'مع الاثنين نقول: يَلْعَبانِ. ومع الجماعة نقول: يَلْعَبُونَ.',
 show:'<div class="word sent">هُما يَلْعَبانِ &nbsp;·&nbsp; هُمْ يَلْعَبُونَ</div>',
 gen(){const V=[['يَلْعَب'],['يَرْسُم'],['يَقْرَأ'],['يَكْتُب'],['يَنْظُر'],['يَجْلِس']];const[v]=pick(V);
  const two=Math.random()<.5;const subj=two?pick(['الطالِبانِ','الوَلَدانِ','فَوّازٌ وَسامِي','هُما']):pick(['التَّلامِيذُ','الأَوْلادُ','الطُّلّابُ','هُمْ']);
  const d=v+'انِ',p=v+'ونَ';return Object.assign({ty:'mc',sk:'verb',say:subj+' ......',text:subj+' ......',speakOpts:1,big:1},mcq([d,p],two?d:p))}},
dict_sent:{s:'ar',t:'إملاء جملة',e:'📝',hard:1,
 tip:'اكتبي كلمة كلمة، وحطي مسافة بين الكلمتين. وتذكري: التنوين ما ينكتب نون، والتاء المربوطة ة.',
 gen(){const S=[['البَيْتُ كَبِيرٌ','البيت كبير'],['القَمْحُ فِي الحَقْلِ','القمح في الحقل'],['الوَرْدَةُ جَمِيلَةٌ','الوردة جميلة'],['المُعَلِّمُ صَدِيقٌ','المعلم صديق'],['الشَّجَرَةُ عالِيَةٌ','الشجرة عالية'],['البِنْتُ تَقْرَأُ','البنت تقرا'],['الجَدُّ عَطُوفٌ','الجد عطوف'],['أُحِبُّ بِلادِي','احب بلادي']];
  const[w,t]=pick(S);return{ty:'dict',sk:'dict_sent',word:w,target:t,tags:['no_noon']}}},
read:{s:'ar',t:'القراءة بالإصبع',e:'👆',read:1,tip:'اسمعي الجملة وتابعي بإصبعك، وبعدين اقرئيها أنتِ لبابا.'},

// ---------- رياضيات ----------
pv:{s:'ma',t:'الآحاد والعشرات',e:'🧱',hard:1,
 tip:'العدد له منزلتين: الآحاد دايم على اليمين، والعشرات على اليسار. في العدد ستة وثلاثين: الستة آحاد، والثلاثة عشرات يعني ثلاثين.',
 show:PV(3,6),
 gen(){const t=1+R(9),o=1+R(9);const n=t*10+o;const k=R(4);
  if(k===0)return{ty:'num',sk:'pv',say:'كم العدد؟',text:'كم العدد؟',big:H.blocks(t,o),ans:n};
  if(k===1)return{ty:'num',sk:'pv',say:'في العدد '+ar(n)+'، كم رقم الآحاد؟',text:'في العدد <b>'+ar(n)+'</b>: رقم <b class="hl">الآحاد</b>؟',big:PV(t,o,'o').replace('؟','؟'),ans:o,pvhide:1};
  if(k===2)return Object.assign({ty:'mc',sk:'pv',say:'ما قيمةُ الرقم '+ar(t)+' في العدد '+ar(n)+'؟',text:'ما قيمة الرقم <b class="hl">'+ar(t)+'</b> في العدد '+ar(n)+'؟',big:1},mcq([ar(t),ar(t*10),ar(o)].filter((x,i,a)=>a.indexOf(x)===i),ar(t*10)));
  return{ty:'num',sk:'pv',say:ar(t)+' عشرات و'+ar(o)+' آحاد. كم العدد؟',text:'<b>'+ar(t)+'</b> عشرات و <b>'+ar(o)+'</b> آحاد = ؟',ans:n}}},
make10:{s:'ma',t:'تكوين العشرة',e:'🔟',hard:1,
 tip:'العشرة صديقتنا! ثمانية تحتاج اثنين عشان تصير عشرة. سبعة تحتاج ثلاثة.',
 show:TF(8,2)+'<div class="word sent">٨ + ٢ = ١٠</div>',
 gen(){const a=1+R(9);return{ty:'num',sk:'make10',say:ar(a)+' زائد كم يساوي عشرة؟',text:'<span class="fact">'+ar(a)+' + ☐ = ١٠</span>',big:TF(a),ans:10-a}}},
bridge:{s:'ma',t:'الجمع فوق العشرة',e:'🌉',hard:1,
 tip:'ثمانية زائد خمسة: نكسر الخمسة إلى اثنين وثلاثة. ثمانية زائد اثنين يساوي عشرة، وعشرة زائد ثلاثة يساوي ثلاثة عشر.',
 show:TF(8,2)+'<div class="word sent">٨ + ٥ = ٨ + ٢ + ٣ = ١٣</div>',
 gen(){const a=6+R(4),b=11-a+R(a-1);const s=a+b;return{ty:'num',sk:'bridge',say:ar(a)+' زائد '+ar(b),text:'<span class="fact">'+ar(a)+' + '+ar(b)+' = ؟</span>',big:TF(a,10-a)+'<p class="small center">كمّلي العشرة أول 💡</p>',ans:s,hint:1}}},
facts:{s:'ma',t:'حقائق سريعة',e:'⚡',hard:1,flu:1,
 tip:'حاولي تتذكرين الجواب بدون ما تعدين على أصابعك.',
 gen(){if(Math.random()<.5){const a=2+R(8),b=2+R(8);return{ty:'num',sk:'facts',say:ar(a)+' زائد '+ar(b),text:'<span class="fact">'+ar(a)+' + '+ar(b)+' = ؟</span>',ans:a+b,flu:1}}
  const b=2+R(8),c=1+R(9),a=b+c;return{ty:'num',sk:'facts',say:ar(a)+' ناقص '+ar(b),text:'<span class="fact">'+ar(a)+' − '+ar(b)+' = ؟</span>',ans:c,flu:1}}},
add_r:{s:'ma',t:'الجمع مع الحمل',e:'➕',hard:1,
 tip:'نبدأ بالآحاد دايمًا. إذا صار المجموع عشرة أو أكثر، نكتب الآحاد تحت، ونحمل واحد فوق العشرات.',
 show:H.vert(47,25,'+'),
 gen(guided){let a,b;do{a=10+R(80);b=10+R(80)}while((a%10)+(b%10)<10||a+b>99);
  const o=(a%10)+(b%10),T=Math.floor(a/10)+Math.floor(b/10)+1;
  if(!guided)return{ty:'num',sk:'add_r',say:'اجمعي',text:'اجمعي:',big:H.vert(a,b,'+'),ans:a+b,va:[a,b],vop:'+'};
  return{ty:'guided',sk:'add_r',a,b,op:'+',ans:a+b,steps:[
   {say:'اجمعي الآحاد: '+ar(a%10)+' زائد '+ar(b%10),text:'<b class="stp">١</b> اجمعي <b class="hl">الآحاد</b>: '+ar(a%10)+' + '+ar(b%10)+' = ؟',ans:o},
   {say:''+ar(o)+' يعني عشرة و'+ar(o-10)+'. نكتب '+ar(o-10)+' في الآحاد ونحمل واحد. كم نكتب في الآحاد؟',text:'<b class="stp">٢</b> '+ar(o)+' = عشرة و '+ar(o-10)+'. وش نكتب في <b class="hl">الآحاد</b>؟',ans:o-10,carry:1},
   {say:'اجمعي العشرات مع الواحد اللي حملناه',text:'<b class="stp">٣</b> اجمعي <b class="hl">العشرات</b> مع الـ١ اللي حملناه: ١ + '+ar(Math.floor(a/10))+' + '+ar(Math.floor(b/10))+' = ؟',ans:T}]}}},
sub_b:{s:'ma',t:'الطرح مع الاستلاف',e:'➖',hard:1,
 tip:'نبدأ بالآحاد. إذا الرقم اللي فوق أصغر من اللي تحت، نستلف عشرة من العشرات، والعشرات تنقص واحد.',
 show:H.vert(52,17,'−'),
 gen(guided){let a,b;do{a=20+R(79);b=5+R(a-5)}while((a%10)>=(b%10)||b>=a);
  const ao=a%10,bo=b%10,at=Math.floor(a/10),bt=Math.floor(b/10);
  if(!guided)return{ty:'num',sk:'sub_b',say:'اطرحي',text:'اطرحي:',big:H.vert(a,b,'−'),ans:a-b,va:[a,b],vop:'-'};
  return{ty:'guided',sk:'sub_b',a,b,op:'-',ans:a-b,steps:[
   {ty:'mc',say:'هل نقدر ناخذ '+ar(bo)+' من '+ar(ao)+'؟',text:'<b class="stp">١</b> في الآحاد: نقدر ناخذ '+ar(bo)+' من '+ar(ao)+'؟',opts:['لا، '+ar(ao)+' أصغر 🙅‍♀️','نعم'],ans:0},
   {say:'نستلف عشرة. '+ar(ao+10)+' ناقص '+ar(bo),text:'<b class="stp">٢</b> نستلف عشرة: <b class="hl">'+ar(ao+10)+' − '+ar(bo)+'</b> = ؟',ans:ao+10-bo,borrow:1},
   {say:'العشرات كانت '+ar(at)+' واستلفنا واحد. كم صارت؟',text:'<b class="stp">٣</b> العشرات كانت '+ar(at)+' واستلفنا ١. كم صارت؟',ans:at-1},
   {say:'اطرحي العشرات: '+ar(at-1)+' ناقص '+ar(bt),text:'<b class="stp">٤</b> اطرحي <b class="hl">العشرات</b>: '+ar(at-1)+' − '+ar(bt)+' = ؟',ans:at-1-bt}]}}},
add_nr:{s:'ma',t:'الجمع بدون حمل',e:'➕',
 tip:'نجمع الآحاد مع الآحاد، والعشرات مع العشرات.',
 gen(){let a,b;do{a=11+R(80);b=10+R(80)}while((a%10)+(b%10)>=10||a+b>99);return{ty:'num',sk:'add_nr',say:'اجمعي',text:'اجمعي:',big:H.vert(a,b,'+'),ans:a+b}}},
patterns:{s:'ma',t:'الأنماط',e:'🐸',hard:1,
 tip:'شوفي كم يزيد كل مرة، وبعدين زيدي نفس الشي على آخر عدد. والجواب هو العدد اللي بعده، مو مقدار الزيادة!',
 show:'<div class="word sent">٤٠ ، ٥٠ ، ٦٠ ، <b class="hl">٧٠</b></div><p class="center">🐸 يقفز ١٠ كل مرة</p>',
 gen(){const st=pick([2,5,10]);const s0=st*(1+R(st==10?5:st==5?8:10));const seq=[0,1,2].map(i=>s0+i*st);
  return{ty:'num',sk:'patterns',say:'وش العدد اللي بعده؟',text:'<span class="fact">'+seq.map(ar).join(' ، ')+' ، ؟</span><p class="small center">وش العدد اللي بعده؟</p>',ans:s0+3*st}}},
compare:{s:'ma',t:'إشارات أكبر وأصغر',e:'🐊',hard:1,
 tip:'فم التمساح مفتوح دايمًا على العدد الأكبر، لأنه يحب ياكل الكثير!',
 show:'<div class="word sent" dir="ltr"><bdo dir="ltr">٣٠ &lt; ٣١</bdo> 🐊</div>',
 gen(){let a=10+R(89),b=10+R(89);if(Math.random()<.15)b=a;const c=a>b?'>':a<b?'<':'=';
  return{ty:'mc',sk:'compare',say:'اختاري الإشارة. تذكري التمساح',text:'<bdo dir="ltr" class="fact">'+ar(a)+' ◯ '+ar(b)+'</bdo>',opts:['>','<','='],ans:['>','<','='].indexOf(c),big:1,ltr:1}}},
tally:{s:'ma',t:'جدول الإشارات',e:'📊',hard:1,
 tip:'كل حزمة فيها خط مائل تساوي خمسة. عدّي الحزم بالخمسات: خمسة، عشرة، وبعدين زيدي الخطوط الباقية.',
 show:'<div class="center" style="font-size:30px">'+H.tally(7)+' = ٧</div>',
 gen(){const n=5+R(11);return{ty:'num',sk:'tally',say:'كم تمثل هذه الإشارات؟',text:'كم تمثل الإشارات؟',big:'<div class="center" style="font-size:36px;margin:10px 0">'+H.tally(n)+'</div>',ans:n}}},
word:{s:'ma',t:'المسائل اللفظية',e:'📖',hard:1,
 tip:'اسمعي القصة: إذا زاد الشي نجمع، وإذا نقص أو أعطينا منه نطرح.',
 gen(){const names=['سارة','نورة','لين','ريم','هند'];const n=pick(names);
  if(Math.random()<.5){const a=10+R(40),b=5+R(30);const it=pick([['قلمًا','✏️','اشترت'],['وردة','🌷','قطفت'],['نجمة','⭐','أخذت']]);
   return{ty:'num',sk:'word',say:'عند '+n+' '+ar(a)+' '+it[0]+'، و'+it[2]+' '+ar(b)+' أيضًا. كم صار عندها؟',text:'عند '+n+' '+ar(a)+' '+it[1]+'، و'+it[2]+' '+ar(b)+' كمان. كم صار عندها؟',ans:a+b}}
  const a=20+R(60),b=5+R(a-10);const it=pick([['حلوى','🍬','أكلت'],['ريالًا','💰','صرفت'],['بالونًا','🎈','أعطت أختها']]);
  return{ty:'num',sk:'word',say:'عند '+n+' '+ar(a)+' '+it[0]+'، '+it[2]+' '+ar(b)+'. كم بقي معها؟',text:'عند '+n+' '+ar(a)+' '+it[1]+'، '+it[2]+' '+ar(b)+'. كم بقي معها؟',ans:a-b}}},
};

// ============ نصوص القراءة ============
const PASS=[
 ['ذَهَبَ فَوّازٌ إِلَى السُّوقِ مَعَ أَبِيهِ.','اشْتَرَى تَمْرًا وَخُبْزًا.','شَكَرَ فَوّازٌ أَباهُ.'],
 ['لِلْجارِ حَقٌّ عَلَيْنا.','نَزُورُ جارَنا إِذا مَرِضَ.','وَنُهْدِي لَهُ مِنْ طَعامِنا.'],
 ['فِي حَدِيقَةِ بَيْتِنا شَجَرَةٌ كَبِيرَةٌ.','تَقِفُ عَلَيْها الطُّيُورُ.','وَتُغَرِّدُ فِي الصَّباحِ.'],
 ['عَلَمُ بِلادِي أَخْضَرُ.','عَلَيْهِ كَلِمَةُ التَّوْحِيدِ وَسَيْفٌ.','أُحِبُّ عَلَمَ بِلادِي.'],
 ['زَرَعَ الفَلّاحُ القَمْحَ فِي الحَقْلِ.','سَقاهُ بِالماءِ.','فَنَبَتَ القَمْحُ وَكَبِرَ.'],
 ['مَكَّةُ المُكَرَّمَةُ مَدِينَةٌ مُقَدَّسَةٌ.','فِيها الكَعْبَةُ المُشَرَّفَةُ.','يَزُورُها المُسْلِمُونَ مِنْ كُلِّ مَكانٍ.'],
 ['لِي صَدِيقَةٌ اسْمُها نُورَةُ.','نَلْعَبُ مَعًا فِي الفُسْحَةِ.','وَنَتَعاوَنُ فِي الدَّرْسِ.'],
 ['زارَتْ لِينُ جَدَّتَها.','قَبَّلَتْ رَأْسَها وَجَلَسَتْ مَعَها.','فَرِحَتِ الجَدَّةُ وَدَعَتْ لَها.'],
 ['فِي الصَّباحِ نَذْهَبُ إِلَى المَدْرَسَةِ.','نُسَلِّمُ عَلَى المُعَلِّمَةِ.','ثُمَّ نَجْلِسُ فِي الصَّفِّ.'],
 ['الماءُ نِعْمَةٌ مِنَ اللهِ.','نَشْرَبُ مِنْهُ وَنَسْقِي الزَّرْعَ.','لا نُسْرِفُ فِي الماءِ.'],
];

// ============ جدول الأيام (كل يوم: مهمتين لغتي + مهمتين رياضيات) ============
// المهمة: {sk, n: عدد الأسئلة, g: موجّه خطوة بخطوة, p: رقم نص القراءة}
const DAYS=[
 [{sk:'tanw',n:8},{sk:'read',p:0},{sk:'pv',n:8},{sk:'make10',n:8}],
 [{sk:'short_madd',n:8},{sk:'read',p:1},{sk:'pv',n:6},{sk:'bridge',n:8}],
 [{sk:'madd',n:6},{sk:'taa',n:8},{sk:'add_r',n:4,g:1},{sk:'facts',n:10}],
 [{sk:'dual',n:8},{sk:'read',p:2},{sk:'add_r',n:5,g:1},{sk:'patterns',n:8}],
 [{sk:'tanw_dict',n:6},{sk:'read',p:3},{sk:'sub_b',n:4,g:1},{sk:'compare',n:8}],
 [{sk:'verb',n:8},{sk:'read',p:4},{sk:'sub_b',n:5,g:1},{sk:'tally',n:6}],
 [{sk:'dict_sent',n:4},{sk:'read',p:5},{sk:'word',n:6},{sk:'add_r',n:6}],
 [{sk:'taa',n:8},{sk:'read',p:6},{sk:'sub_b',n:6},{sk:'facts',n:10}],
 [{sk:'dict_sent',n:5},{sk:'read',p:7},{sk:'word',n:6},{sk:'pv',n:8}],
 [{sk:'mix_ar',n:10},{sk:'read',p:8},{sk:'mix_ma',n:10},{sk:'read',p:9}],
];
S.mix_ar={s:'ar',t:'مراجعة لغتي',e:'🌈',tip:'مراجعة على كل اللي تعلمتيه. ركزي وخذي وقتك.',mix:['tanw','short_madd','madd','taa','dual','verb','dict_sent','tanw_dict']};
S.mix_ma={s:'ma',t:'مراجعة رياضيات',e:'🌈',tip:'مراجعة على كل اللي تعلمتيه. ركزي وخذي وقتك.',mix:['pv','bridge','facts','add_r','sub_b','patterns','compare','tally','word']};
// المهارة في التشخيص اللي تقابلها (للبداية)
const DIAG_MAP={tanw:['dict'],short_madd:['harakat','madd'],madd:['madd','dict'],tanw_dict:['dict'],taa:['taa'],dual:['number'],verb:['verb_agree'],dict_sent:['dict_sent'],pv:['pv_value','pv_tens'],make10:['add_facts'],bridge:['add_facts'],facts:['add_facts','sub_facts'],add_r:['add2_r'],sub_b:['sub2_r'],add_nr:['add2_nr'],patterns:['patterns'],compare:['compare'],tally:['data_tally'],word:['word_prob']};
const gen=(sk,guided)=>{const s=S[sk];if(s.mix)return gen(pick(s.mix));const it=s.gen(guided);it.sk=it.sk||sk;it.id=sk+'_'+Math.random().toString(36).slice(2,7);return it};

window.P2D={S,PASS,DAYS,DIAG_MAP,gen,PV,TF,shuf,pick};
})();
