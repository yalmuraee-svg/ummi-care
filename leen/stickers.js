// استكرات بنات أصلية (SVG) — لين 🎀
(function(){
const SK={'peach':'#ffe1cf','tan':'#f3c9a8'};
const V=[
 {hair:'#5b3a29',bow:'#ff6fae',dress:'#ffb3d1',acc:'',skin:'peach',style:'pig'},
 {hair:'#2f2230',bow:'#b98cff',dress:'#d9c6ff',acc:'',skin:'tan',style:'bun'},
 {hair:'#7a4a2a',bow:'#ff8fab',dress:'#bff0dc',acc:'',skin:'peach',style:'long'},
 {hair:'#3b2620',bow:'#ffc94d',dress:'#ffd6e8',acc:'',skin:'tan',style:'pig'},
 {hair:'#5b3a29',bow:'#7fd1ff',dress:'#ffc2dd',acc:'',skin:'peach',style:'bun'},
];
function girl(i,acc,pose){const v=V[i%V.length];const sk=SK[v.skin];const h=v.hair,b=v.bow;
 let back='',front='';
 if(v.style==='pig'){back=`<circle cx="22" cy="58" r="16" fill="${h}"/><circle cx="98" cy="58" r="16" fill="${h}"/>`;front=bow(14,44,b)+bow(106,44,b)}
 if(v.style==='bun'){back=`<circle cx="60" cy="18" r="15" fill="${h}"/>`;front=bow(60,10,b)}
 if(v.style==='long'){back=`<path d="M22 50 Q18 104 34 112 L86 112 Q102 104 98 50 Z" fill="${h}"/>`;front=bow(88,30,b)}
 const arms=pose==='up'?`<path d="M38 104 L20 80" stroke="${sk}" stroke-width="9" stroke-linecap="round"/><path d="M82 104 L100 80" stroke="${sk}" stroke-width="9" stroke-linecap="round"/>`
  :`<path d="M38 106 L28 124" stroke="${sk}" stroke-width="9" stroke-linecap="round"/><path d="M82 106 L94 96" stroke="${sk}" stroke-width="9" stroke-linecap="round"/>`;
 return `<svg viewBox="0 0 120 150" class="girl" aria-hidden="true">
 <ellipse cx="60" cy="146" rx="34" ry="4" fill="#000" opacity=".07"/>
 ${back}
 ${arms}
 <path d="M38 98 Q60 90 82 98 L92 140 Q60 148 28 140 Z" fill="${v.dress}"/>
 <path d="M44 100 Q60 108 76 100" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
 <circle cx="60" cy="60" r="36" fill="${h}"/>
 <circle cx="60" cy="64" r="31" fill="${sk}"/>
 <path d="M29 58 Q34 26 60 26 Q86 26 91 58 Q80 44 66 42 Q62 50 52 46 Q40 44 29 58 Z" fill="${h}"/>
 <ellipse cx="47" cy="66" rx="6" ry="7.5" fill="#2b2233"/><ellipse cx="73" cy="66" rx="6" ry="7.5" fill="#2b2233"/>
 <circle cx="49" cy="63" r="2.4" fill="#fff"/><circle cx="75" cy="63" r="2.4" fill="#fff"/>
 <circle cx="45.5" cy="69" r="1.2" fill="#fff"/><circle cx="71.5" cy="69" r="1.2" fill="#fff"/>
 <ellipse cx="38" cy="77" rx="6" ry="3.5" fill="#ff8fb3" opacity=".55"/><ellipse cx="82" cy="77" rx="6" ry="3.5" fill="#ff8fb3" opacity=".55"/>
 <path d="M53 80 Q60 87 67 80" stroke="#c2456f" stroke-width="2.6" fill="none" stroke-linecap="round"/>
 ${front}
 ${acc?`<text x="${pose==='up'?16:100}" y="${pose==='up'?80:100}" font-size="26" text-anchor="middle">${acc}</text>`:''}
 </svg>`}
function bow(x,y,c){return `<g transform="translate(${x} ${y})"><path d="M0 0 L-12 -8 Q-15 0 -12 8 Z" fill="${c}"/><path d="M0 0 L12 -8 Q15 0 12 8 Z" fill="${c}"/><circle r="4" fill="${c}" stroke="#fff" stroke-width="1.5"/></g>`}
window.GIRL=girl;
})();
