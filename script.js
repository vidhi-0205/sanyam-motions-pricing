{
const EMAIL='sanyamjain5276@gmail.com',PHONE='+91 97529 94772'; // contact details shown to visitors
// Christmas offer: halves every price on the page. It ends by itself after 31 December 2026.
// To stop it early, change the next line to: const SALE=false;
const SALE=Date.now()<new Date(2027,0,1).getTime();
const half=t=>t.replace(/([$₹])([\d,]*\d(?:\.\d+)?)/g,(m,c,n)=>{const v=n.replace(/,/g,'')/2;return c+(c=='₹'?Math.round(v).toLocaleString('en-US'):Number.isInteger(v)?v:v.toFixed(2))});
// Write normal prices below and in the page text. The offer is worked out from them.
const P=[['First reel','$40','one reel','The easiest way to try me. Delivered in 48 hours.','a first reel for $40 (₹3,700)',0,'₹3,700'],
['10 reels','$350','$35 or ₹3,250 a reel','A steady set of reels in one matching style.','the 10-reel pack for $350 (₹32,500)',1,'₹32,500'],
['20 reels a month','$650','$32.50 or ₹3,025 a reel','For creators who post most weekdays.','20 reels a month for $650 (₹60,500)',0,'₹60,500'],
['Heavy motion','$60','one reel','Custom scenes that act out your words, like the samples above.','a heavy motion reel for $60 (₹5,600)',0,'₹5,600'],
['Long videos','','','','a long video edited at $10 (₹930) per finished minute'],
['Carousels','','','','a carousel for $3 (₹280)']];
let gift=false; // turns true when the visitor opens the gift box
const $=i=>document.getElementById(i),say=t=>$('msg').textContent=gift&&t==P[0][4]?'Hi Sanyam, I opened the Christmas gift and I\'d like my free first reel. Here is my video: ':`Hi Sanyam, I'd like ${SALE?half(t)+' with the Christmas week offer':t}. Here is my ${t.startsWith('a carousel')?'topic':'video'}: `;
$('plans').innerHTML=P.slice(0,4).map((p,i)=>`<div class="c${p[5]?' x':''}"><h3>${p[0]}</h3><strong>${p[1]}</strong><em>${p[6]}</em><small>${p[2]}</small><p>${p[3]}</p><a class="b" href="#contact" data-i="${i}">Choose this</a></div>`).join('');
if(SALE){document.documentElement.classList.add('on');
for(const e of document.querySelectorAll('#prices .c strong')){const o=document.createElement('s');o.textContent=e.textContent;o.setAttribute('aria-label','Normal price '+e.textContent);e.before(o)}
for(const id of ['prices','carousels']){const w=document.createTreeWalker($(id),NodeFilter.SHOW_TEXT);for(let n;n=w.nextNode();)if(!n.parentElement.closest('s')&&!n.data.includes('to $1'))n.data=half(n.data)}}
$('prices').onclick=e=>{const a=e.target.closest('[data-i]');if(a)say(P[a.dataset.i][4])};say(P[0][4]);
$('ca').innerHTML=[1,2,3,4,5,6,7].map(n=>`<img src="slide-${n}.jpg" alt="Carousel slide ${n} of 7" loading="lazy">`).join('');
$('copy').onclick=async()=>{const b=$('copy');try{await navigator.clipboard.writeText($('msg').textContent);b.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents($('msg'));const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selected, now copy it'}setTimeout(()=>b.textContent='Copy message',2500)};
const way=(l,h,t)=>{const s=document.createElement('span'),a=document.createElement('a');a.href=h;a.textContent=t;s.append(l,a);$('ways').append(s)};
if(EMAIL)way('Email: ','mailto:'+EMAIL,EMAIL);if(PHONE)way('Call or WhatsApp: ','tel:'+PHONE.replace(/[^+\d]/g,''),PHONE);

// Christmas gift: opening the box makes the first reel free for this visitor.
if(SALE){
const free=()=>{gift=true;document.documentElement.classList.add('gifted');
const c=$('plans').firstElementChild;c.querySelector('strong').textContent='Free';c.querySelector('em').textContent='Your Christmas gift';
$('gift').setAttribute('aria-label','See your Christmas gift again');$('gift').querySelector('.tag').textContent='1 free reel';say(P[0][4]);
try{localStorage.setItem('gift','1')}catch{}};
try{if(localStorage.getItem('gift'))free()}catch{}
$('gift').onclick=()=>{free();$('pop').showModal();dispatchEvent(new Event('giftopen'))};
$('later').onclick=()=>$('pop').close();
$('pop').onclick=e=>{if(e.target==$('pop'))$('pop').close()};
$('claim').onclick=()=>{say(P[0][4]);$('pop').close();setTimeout(()=>$('contact').scrollIntoView({behavior:'instant'}),80)};
}
}
