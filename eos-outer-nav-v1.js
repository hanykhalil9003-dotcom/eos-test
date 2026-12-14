(()=>{'use strict';
const path=location.pathname.split('/').pop()||'index.html';
const routes={
 'calculator.html':['#top .topnav','#top'],
 'info.html':['.topbar .topnav','.topbar']
};
const links=[['index.html','الرئيسية'],['calculator.html#/','حاسبة مكافأة نهاية الخدمة'],['calculator.html#/recs','السجلات المحفوظة'],['info.html','ابحث عن معلومة'],['archive.html','الأرشيف'],['forms-directory.html','النماذج'],['scan.html','ماسح المستندات']];
function start(){
 if(!Object.hasOwn(routes,path)||document.getElementById('eos-outer-nav'))return;
 const [oldSel,headSel]=routes[path], old=document.querySelector(oldSel), head=document.querySelector(headSel);if(!head||!old)return;
 // Route the original menu (including calculator subpages) to the same Forms directory as the outer menu.
 for(const link of old.querySelectorAll('a[href="forms.html"]'))link.setAttribute('href','forms-directory.html');
 const style=document.createElement('style');style.textContent=`
 #eos-outer-nav,#eos-outer-trigger,#eos-outer-drawer{display:none}
 @media screen{
 body.eos-outer-active{--eos-side-width:clamp(232px,18.5vw,278px);--eos-side-gap:var(--site-gutter,clamp(12px,2vw,28px));--eos-side-ink:#162a48;--eos-side-edge:color-mix(in srgb,var(--eos-side-accent,#153d7c) 20%,white);--eos-side-wash:color-mix(in srgb,var(--eos-side-accent,#153d7c) 7%,white)}
 body.eos-outer-active .eos-old-site-nav{display:none!important}
 #eos-outer-nav,#eos-outer-drawer{box-sizing:border-box;color:var(--eos-side-ink,#162a48);border:1px solid var(--eos-side-edge);border-radius:16px;background:#fff;font-family:inherit;padding:12px;box-shadow:0 6px 20px #162a4816;direction:rtl}
 .eos-outer-title{display:block;margin:0 2px 6px;padding:4px 8px 10px;color:var(--eos-side-accent,#153d7c);font-size:17px;font-weight:800;border-bottom:1px solid var(--eos-side-edge)}
 .eos-outer-links{display:grid;gap:3px;padding-top:2px}
 .eos-outer-links a{box-sizing:border-box;display:flex;align-items:center;min-height:44px;padding:7px 11px;border-radius:9px;color:#162a48;text-decoration:none;text-align:start;font-size:15px;font-weight:700;line-height:1.45;overflow-wrap:anywhere}
 .eos-outer-links a:hover,.eos-outer-links a[aria-current]{background:var(--eos-side-wash);color:var(--eos-side-accent,#153d7c)}
 .eos-outer-links a[aria-current]{box-shadow:inset -3px 0 var(--eos-side-accent,#153d7c)}
 #eos-outer-nav a:focus-visible,#eos-outer-trigger:focus-visible,#eos-outer-drawer :is(a,button):focus-visible{outline:3px solid #96601b;outline-offset:2px}
 @media(min-width:1024px) and (any-pointer:none), (min-width:1024px) and (pointer:fine){
 html body.eos-outer-active #home:has(>.cards),html body.eos-outer-active .topbar~.wrap:has(>.cards){max-width:none;width:calc(100% - var(--eos-side-width) - var(--eos-side-gap));box-sizing:border-box;margin-left:0;margin-right:auto;padding-inline:var(--eos-side-gap)}
 body.eos-outer-active #eos-outer-nav{display:block;position:fixed;z-index:19;right:var(--eos-side-gap);top:var(--eos-side-top,16px);width:var(--eos-side-width);max-height:calc(100dvh - var(--eos-side-top,16px) - var(--eos-side-gap));overflow:auto}
 }
 @media(max-width:1023px),(pointer:coarse){
 body.eos-outer-active #eos-outer-trigger{display:flex;align-items:center;justify-content:space-between;gap:8px;width:calc(100% - 2 * var(--eos-side-gap));margin:10px var(--eos-side-gap) 0;padding:7px 13px;min-height:46px;border:1px solid var(--eos-side-edge);border-radius:10px;background:#fff;color:var(--eos-side-accent,#153d7c);cursor:pointer;font:inherit;font-weight:700;text-align:right}
 #eos-outer-trigger::after{content:'☰';font-size:19px}
 body.eos-outer-active #eos-outer-drawer[open]{display:block;position:fixed;inset:0 0 0 auto;width:min(86vw,330px);max-width:none;height:100dvh;max-height:none;margin:0;padding:15px 12px;border-radius:16px 0 0 16px;overflow:auto}
 #eos-outer-drawer::backdrop{background:#14264480}
 #eos-outer-close{display:block;margin:0 0 12px auto;background:var(--eos-side-wash);color:var(--eos-side-accent,#153d7c);min-height:44px;min-width:44px;border:1px solid var(--eos-side-edge);border-radius:8px;padding:5px 10px;font:inherit;font-weight:700;cursor:pointer}
 }
 }
 @media print{#eos-outer-nav,#eos-outer-trigger,#eos-outer-drawer{display:none!important}}`;
 document.head.append(style);old.classList.add('eos-old-site-nav');
 const make=(tag,cls,text)=>{const el=document.createElement(tag);el.className=cls;if(text)el.textContent=text;return el};
 const nav=make('nav','');nav.id='eos-outer-nav';nav.setAttribute('aria-label','أقسام الموقع');
 const trigger=make('button','','أقسام الموقع');trigger.id='eos-outer-trigger';trigger.type='button';trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-controls','eos-outer-drawer');trigger.setAttribute('aria-expanded','false');
 const dlg=make('dialog','');dlg.id='eos-outer-drawer';dlg.setAttribute('aria-labelledby','eos-outer-mobile-title');
 const close=make('button','','إغلاق القائمة');close.id='eos-outer-close';close.type='button';close.autofocus=true;
 function content(panel){const t=make('strong','eos-outer-title','أقسام الموقع');if(panel===dlg)t.id='eos-outer-mobile-title';const wrap=make('div','eos-outer-links');panel.append(t,wrap);for(const [href,label] of links){const a=make('a','',label);a.setAttribute('href',href);wrap.append(a);if(panel===dlg)a.addEventListener('click',()=>dlg.close());}}
 content(nav);dlg.append(close);content(dlg);
 document.body.append(nav,dlg);head.insertAdjacentElement('afterend',trigger);
 trigger.addEventListener('click',()=>{dlg.showModal();trigger.setAttribute('aria-expanded','true')});close.addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}});
 dlg.addEventListener('close',()=>{trigger.setAttribute('aria-expanded','false');if(trigger.getClientRects().length)trigger.focus()});
 function sync(){const h=location.hash, outer=path!=='calculator.html'||!h||h==='#'||h==='#/';
 document.body.classList.toggle('eos-outer-active',outer);if(!outer&&dlg.open)dlg.close();
 if(path==='calculator.html'){const duplicate=head.querySelector('button[onclick="APP.go(\'\')"]:not(#navback)');if(duplicate)duplicate.style.display=outer?"none":""}
 let accent='';try{accent=localStorage.getItem('eos_ui_accent_v1')||''}catch{}document.body.style.setProperty('--eos-side-accent',/^#[0-9a-f]{6}$/i.test(accent)?accent:'#153d7c');
 const key=path==='calculator.html'?'calculator.html#/':path;
 for(const a of [nav,dlg].flatMap(n=>Array.from(n.querySelectorAll('a'))))a.getAttribute('href')===key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
 const r=head.getBoundingClientRect(), lead=document.querySelector(path==='calculator.html'?'#home > .hhero':'.topbar ~ .wrap > .cards');const top=lead?.getBoundingClientRect().top??r.bottom+16;if(outer)document.body.style.setProperty('--eos-side-top',`${Math.max(top,r.bottom+8)}px`);
 }
 window.addEventListener('hashchange',sync);window.addEventListener('pageshow',sync);window.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',()=>{if(matchMedia('(min-width:1024px) and (any-pointer:none), (min-width:1024px) and (pointer:fine)').matches&&dlg.open)dlg.close();sync()});document.addEventListener('change',e=>{if(e.target.id==='eos-look-accent')setTimeout(sync,0)});new ResizeObserver(sync).observe(head);sync();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
