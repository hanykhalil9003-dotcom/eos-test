/* Bank display, navigation and metadata grouping. No data or account effects. */
(()=>{function start(){const top=document.querySelector('.topbar'),back=document.querySelector('.wrap>.xlink');if(!top||!back)return;
const group=document.createElement('div');group.className='bank-head';top.before(group);group.append(top,back);
const style=document.createElement('style');style.textContent="@media screen{\n.bank-head{position:sticky;top:0;z-index:80;background:#eef3fb;box-shadow:0 2px 8px #0d3b8e20}\n.bank-head .topbar{position:static;padding:10px 12px 8px;border-radius:0;box-shadow:none}\n.bank-head .topnav{margin-top:5px;gap:5px}.bank-head .navbtn{padding:3px 10px}\n.bank-head .xlink{margin:0;padding:3px 8px 5px}.bank-head .xlink a{font-size:12px;padding:3px 14px;margin:0}\n.wrap{max-width:none;margin:0 auto;padding-inline:clamp(8px,2vw,36px)}\n.searchhero .chips{gap:4px;padding-block:3px}.searchhero .chip{padding:2px 8px;font-size:12px}\n.searchhero{position:static;margin:8px 0;max-width:100%;box-sizing:border-box}.searchhero .rescount:empty{display:none}\nsection.topic{scroll-margin-top:144px}\n@media(max-width:700px){.bank-head .topbar{padding:5px 8px}.bank-head .topnav{gap:4px}.bank-head .navbtn{font-size:11px;padding:2px 7px}.bank-head h1{font-size:15px}.bank-head .sub{font-size:11px}.bank-head .xlink a{font-size:11px}.searchhero .chip{min-height:28px}.searchhero .chips{gap:4px}section.topic{scroll-margin-top:165px}}\nbody:is([data-view=\"split\"],[data-view=\"compact\"]) .tscroll tr[data-nat] td:first-child{white-space:normal;overflow-wrap:anywhere;text-overflow:clip;min-width:0}\nbody:is([data-view=\"split\"],[data-view=\"compact\"]) .tscroll tr[data-nat] td:first-child .bank-title-meta{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px;min-width:0}\nbody:is([data-view=\"split\"],[data-view=\"compact\"]) .tscroll tr[data-nat] td:first-child .bank-title-meta>*{margin:0;max-width:100%;white-space:normal;overflow-wrap:anywhere}\nbody:is([data-view=\"split\"],[data-view=\"compact\"]) .tscroll table tr[data-nat]:has(.bank-title-meta) td:nth-child(4):not(.fhide),body:is([data-view=\"split\"],[data-view=\"compact\"]) .tscroll table tr[data-nat]:has(.bank-title-meta) td:nth-child(5):not(.fhide){display:none}\n\nbody:is([data-view=\"split\"],[data-view=\"compact\"]) .tscroll table{display:block;min-width:0}\nbody:is([data-view=\"split\"],[data-view=\"compact\"]) .tscroll table tbody{display:block}\nbody:is([data-view=\"split\"],[data-view=\"compact\"]) .tscroll table tr[data-nat]:not(.fhide){display:flex;flex-wrap:wrap;box-sizing:border-box}\nbody:is([data-view=\"split\"],[data-view=\"compact\"]) .tscroll table tr[data-nat]:not(.fhide)>td:nth-child(-n+2){display:block;width:100%;box-sizing:border-box}\nbody[data-view=\"compact\"] .tscroll table tr[data-nat]:not(.fhide){border:1px solid #d4ddef;margin-bottom:5px;background:#fff;border-radius:6px}\n\n}\n@media print{.bank-head{display:contents}.bank-title-meta{display:contents}}\n";document.head.appendChild(style);
function reset(){if(typeof window.__rstF==='function'){window.__rstF();return;} for(const id of ['ftchips','fnatchips','fjcatchips']){const a=document.querySelector('#'+id+' .chip[data-v="all"]');if(a&&!a.classList.contains('on'))a.click()} const q=document.getElementById('fq');if(q&&q.value){q.value='';document.getElementById('fqGo')?.click()}const yr=document.getElementById('yrSel');if(yr&&yr.value!=='all'){yr.value='all';yr.dispatchEvent(new Event('change'))}const old=document.getElementById('hideold');if(old?.checked){old.checked=false;old.dispatchEvent(new Event('change'))}}
function badges(){for(const tr of document.querySelectorAll('.tscroll tr[data-nat]')){const c=tr.cells[0];if(!c||c.querySelector('.bank-title-meta')||!c.querySelector('.dt'))continue;const parent=document.createElement('span');parent.className='bank-title-meta';const date=c.querySelector('.dt'),org=c.querySelector('.jha');if(tr.cells.length>=5){if(tr.cells[3].textContent.trim())date.textContent=tr.cells[3].textContent.trim();if(org&&tr.cells[4].textContent.trim())org.textContent='الجهة: '+tr.cells[4].textContent.trim()}for(const badge of c.querySelectorAll('.dt,.jha,.qrr'))parent.append(badge); c.insertBefore(parent,c.querySelector('.supctl'));
const lead=Array.from(c.childNodes).find(n=>n.nodeType===3&&n.textContent.trim()==='سؤال عما');if(lead&&tr.cells[1]?.textContent.startsWith('سؤال الجامعة عما إذا'))lead.textContent=tr.cells[1].textContent.trim();}}
badges();reset();window.addEventListener('pageshow',e=>{if(e.persisted){reset();requestAnimationFrame(reset)}});
for(const id of ['acSave','fqGo'])document.getElementById(id)?.addEventListener('click',()=>requestAnimationFrame(badges));
}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start()})();

/* Appearance for the bank, archive and scanner. Only screen styles and local preferences. */
(()=>{
'use strict';
const hdr=document.querySelector('.topbar,body>header');
if(!hdr||document.getElementById('uigear'))return;
const accentKey='eos_ui_accent_v1', colorKey='eos_ui_colors';
const accents=[['','الأصلي (افتراضي)'],['#8e315b','وردي داكن'],['#60448b','بنفسجي'],['#145e5b','أخضر بترولي'],['#2c4058','كحلي']];
const backgrounds=[['','الأصلية (افتراضي)'],['#fff0f5','وردي فاتح'],['#f3edfb','لافندر'],['#e8f6ee','أخضر نعناعي'],['#fff4e7','خوخي فاتح'],['#eaf4ff','أزرق سماوي']];
const fonts=[['','الخط الأصلي (افتراضي)'],["'Cairo',Tahoma,sans-serif",'Cairo'],["'Tajawal',Tahoma,sans-serif",'Tajawal'],["'Almarai',Tahoma,sans-serif",'Almarai'],['Arial,Tahoma,sans-serif','Arial']];
const read=k=>{try{return localStorage.getItem(k)||''}catch{return ''}};
const write=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}};
const hex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
function state(){try{const p=JSON.parse(read(colorKey));return p&&typeof p==='object'&&!Array.isArray(p)?p:{}}catch{return{}}}
function update(k,v){const p=state();if(v==='')delete p[k];else p[k]=v;write(colorKey,JSON.stringify(p));apply()}
const button=(title,id)=>{const b=document.createElement('button');b.type='button';b.textContent=title;b.id=id;return b};
const gear=button('⚙ إعدادات','uigear');gear.setAttribute('aria-controls','uipanel');gear.setAttribute('aria-expanded','false');
const panel=document.createElement('section');panel.hidden=true;panel.id='uipanel';panel.setAttribute('aria-labelledby','eos-more-title');
const sticky=document.createElement('div');sticky.className='eos-more-head';
const title=document.createElement('h2');title.id='eos-more-title';title.textContent='إعدادات المظهر';
const close=button('إغلاق','eos-more-close');sticky.append(title,close);panel.append(sticky);
const note=document.createElement('p');note.textContent='تتحفظ على هذا المتصفح وتطبق على الواجهة فقط.';panel.append(note);
function field(id,name,items){const label=document.createElement('label');label.textContent=name;const s=document.createElement('select');s.id=id;for(const [v,n] of items)s.add(new Option(n,v));label.append(s);panel.append(label);return s}
const accent=field('eos-look-accent','لون واجهة الموقع',accents);
const bg=field('eos-look-bg','لون خلفية الصفحة',backgrounds);
const font=field('uifont','خط الواجهة',fonts);
const cLabel=document.createElement('label');cLabel.textContent='لون خلفية مخصص';const custom=document.createElement('input');custom.type='color';custom.id='eos-more-custom';cLabel.append(custom);panel.append(cLabel);
const size=document.createElement('div');size.className='eos-more-size';
const sizeLabel=document.createElement('b');sizeLabel.textContent='حجم الخط';const minus=button('A−','fsm'),plus=button('A+','fsp');minus.setAttribute('aria-label','تصغير الخط');plus.setAttribute('aria-label','تكبير الخط');const value=document.createElement('output');value.id='fsv';size.append(sizeLabel,minus,value,plus);panel.append(size);
const reset=button('استعادة المظهر الأصلي','uireset');panel.append(reset);
document.body.append(gear,panel);
const staticStyle=document.createElement('style');staticStyle.textContent=`@media screen{
#uigear{position:fixed;inset:auto auto max(12px,env(safe-area-inset-bottom)) 12px;z-index:121;color:white;background:#153d7c;border:1px solid #fff7;border-radius:999px;padding:8px 14px;font:600 14px Tahoma,sans-serif;cursor:pointer;box-shadow:0 4px 16px #122f5840}
#uipanel:not([hidden]){display:block;position:fixed;inset:auto auto max(56px,calc(env(safe-area-inset-bottom) + 48px)) 12px;z-index:122;box-sizing:border-box;width:min(350px,calc(100vw - 24px));max-height:calc(100dvh - 70px);overflow:auto;overscroll-behavior:contain;background:white;border:1px solid #bbccdf;border-radius:14px;padding:0 13px 13px;box-shadow:0 6px 30px #122f5850;color:#142b4c;font:14px/1.5 Tahoma,sans-serif}
#uipanel .eos-more-head{display:flex;position:sticky;top:0;z-index:1;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;background:white;padding:9px 0;border-bottom:1px solid #dfebf7}#uipanel h2{margin:0;font:700 17px Tahoma,sans-serif}#uipanel p{margin:7px 0 12px;color:#415877}#uipanel label,#uipanel .eos-more-size{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:8px;font-weight:600}#uipanel :is(input,select,button){max-width:100%;width:auto;font:inherit;padding:6px;border:1px solid #b1c4da;background:#eff5fc;color:#142b4c;border-radius:7px}#uipanel input[type=color]{width:45px;height:33px;padding:2px;cursor:pointer}#uipanel button{cursor:pointer}#uipanel button:focus-visible,#uipanel select:focus-visible,#uigear:focus-visible{outline:2px solid #1565c0;outline-offset:2px}
}@media print{#uigear,#uipanel{display:none!important}}`;
const style=document.createElement('style');document.head.append(staticStyle,style);
const headSel=hdr.matches('header')?'body>header':'.topbar';
const ui=`${headSel} h1,${headSel} .sub,${headSel} a,.searchhero :is(input,button,select),.chips .chip,.tgroup>h3,section.topic h2,.rescount,.stats :is(.num,.lbl),#grid .card :is(h3,.ttl),body:has(>header) :is(#home,#work) :is(button,input,select,textarea,label),.cards .ct,.cards .cd`;
const bases=new Map();const baseSize=el=>{if(!bases.has(el))bases.set(el,parseFloat(getComputedStyle(el).fontSize)||14);return bases.get(el)};
let lastSize, lastFont;
function apply(){const p=state(), a=read(accentKey);const family=fonts.some(o=>o[0]===p.uf)?p.uf:'';const n=typeof p.fs==='number'?Math.max(.7,Math.min(2,p.fs)):1;accent.value=a;bg.value=backgrounds.some(o=>o[0]===p.pg)?p.pg||'':'';font.value=family;custom.value=hex(p.pg)?p.pg:'#f5f7fb';value.textContent=Math.round(n*100)+'%';
let c='';if(hex(p.pg))c+=`html body{background:${p.pg}!important}`;if(hex(a))c+=`${headSel},#uigear{background:${a}!important;color:white!important}`;
if(family){if(!document.querySelector('#eos-more-fonts')&&family!=='Arial,Tahoma,sans-serif'){const link=document.createElement('link');link.id='eos-more-fonts';link.rel='stylesheet';link.media='screen';link.href='https://fonts.googleapis.com/css2?family=Almarai:wght@400;700&family=Cairo:wght@400;600;700;800&family=Tajawal:wght@400;500;700&display=swap';document.head.append(link)}c+=`body,${ui}{font-family:${family}!important}`}
if(n!==1){const sizes=new Set();for(const node of document.querySelectorAll(ui)){const px=baseSize(node);node.setAttribute('data-eos-fs',String(px));sizes.add(px)}for(const px of sizes)c+=`[data-eos-fs="${px}"]{font-size:${Math.round(px*n*100)/100}px!important}`}
style.textContent=c?'@media screen{'+c+'}':'';lastSize=n;lastFont=family;
}
function remeasure(){style.textContent='';bases.clear();apply()}
let debounce;window.addEventListener('resize',()=>{clearTimeout(debounce);debounce=setTimeout(remeasure,120)});window.addEventListener('pageshow',apply);window.addEventListener('storage',e=>{if(!e.key||e.key===colorKey||e.key===accentKey)apply()});
accent.onchange=()=>{write(accentKey,accent.value);apply()};bg.onchange=()=>update('pg',bg.value);font.onchange=()=>update('uf',font.value);custom.oninput=()=>update('pg',custom.value);const step=d=>update('fs',Math.round(Math.max(.7,Math.min(2,(lastSize||1)+d))*10)/10);minus.onclick=()=>step(-.1);plus.onclick=()=>step(.1);
reset.onclick=()=>{write(accentKey,'');write(colorKey,'');apply()};
function toggle(open){panel.hidden=!open;gear.setAttribute('aria-expanded',String(open));if(open){panel.scrollTop=0;close.focus()}else gear.focus()}
gear.onclick=()=>toggle(panel.hidden);close.onclick=()=>toggle(false);panel.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
apply();
})();

(()=>{const local=document.currentScript;if(!local)return;const s=document.createElement("script");s.src=new URL("eos-outer-nav-v1.js",local.src).href;document.head.append(s)})();
