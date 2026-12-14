(()=>{'use strict';
const path=location.pathname.split('/').pop()||'index.html';
const routes={
 'calculator.html':['#top .topnav','#top'],
 'info.html':['.topbar .topnav','.topbar'],
 '5-info_arc2.html':['.topbar .topnav','.topbar'],
 '6-info_law2.html':['.topbar .topnav','.topbar'],
 '1-arch_new6.html':['.topbar .navrow','.topbar'],
 'scan.html':['body>header>a[href="archive.html"]','body>header'],
 'forms.html':['.topbar .topnav','.topbar'],
 'summer-leave.html':['body>header.nav a','body>header.nav']
};
const links=[['index.html','الرئيسية'],['calculator.html#/','حاسبة مكافأة نهاية الخدمة'],['calculator.html#/recs','السجلات المحفوظة'],['info.html','ابحث عن معلومة'],['archive.html','الأرشيف'],['forms.html','النماذج'],['scan.html','ماسح المستندات']];
function start(){
 if(!Object.hasOwn(routes,path)||document.getElementById('eos-outer-nav'))return;
 const [oldSel,headSel]=routes[path], old=document.querySelector(oldSel), head=document.querySelector(headSel);if(!head||!old)return;
 const style=document.createElement('style');style.textContent=`
 #eos-outer-nav,#eos-outer-trigger,#eos-outer-drawer{display:none}
 @media screen{
 body.eos-outer-active{--eos-side-width:clamp(204px,19vw,262px);--eos-side-gap:clamp(10px,1.4vw,20px);--eos-side-ink:#162a48}
 body.eos-outer-active .eos-old-site-nav{display:none!important}
 #eos-outer-nav,#eos-outer-drawer{box-sizing:border-box;color:var(--eos-side-ink,#162a48);border:1px solid #d8e1eb;border-radius:17px;background:#fff;font-family:inherit;padding:12px;box-shadow:0 5px 18px #162a4816;direction:rtl}
 .eos-outer-title{display:block;margin:0 2px 5px;padding:4px 4px 11px;color:var(--eos-side-accent,#153d7c);font-size:17px;font-weight:800;border-bottom:1px solid #d8e1eb}
 .eos-outer-links{display:grid;gap:3px;padding-top:3px}
 .eos-outer-links a{box-sizing:border-box;display:flex;align-items:center;min-height:44px;padding:7px 11px;border-radius:8px;color:#162a48;text-decoration:none;text-align:start;font-size:14px;font-weight:700;line-height:1.4}
 .eos-outer-links a:hover,.eos-outer-links a[aria-current]{background:color-mix(in srgb,var(--eos-side-accent,#153d7c) 12%,white);color:#162a48}
 .eos-outer-links a[aria-current]{border-inline-start:3px solid var(--eos-side-accent,#153d7c)}
 #eos-outer-nav a:focus-visible,#eos-outer-trigger:focus-visible,#eos-outer-drawer :is(a,button):focus-visible{outline:3px solid #96601b;outline-offset:2px}
 @media(min-width:1024px) and (any-pointer:none), (min-width:1024px) and (pointer:fine){
 body.eos-outer-active{box-sizing:border-box;padding-right:calc(var(--eos-side-width) + 2 * var(--eos-side-gap));}
 body.eos-outer-active #eos-outer-nav{display:block;position:fixed;z-index:19;right:var(--eos-side-gap);top:var(--eos-side-top,16px);width:var(--eos-side-width);max-height:calc(100vh - var(--eos-side-top,16px) - 12px);overflow:auto}
 }
 @media(max-width:1023px),(pointer:coarse){
 body.eos-outer-active #eos-outer-trigger{display:flex;align-items:center;justify-content:space-between;gap:8px;width:calc(100% - 24px);margin:10px 12px;padding:7px 13px;min-height:44px;border:1px solid #d8e1eb;border-radius:10px;background:#fff;color:#162a48;cursor:pointer;font:inherit;font-weight:700;text-align:right}
 #eos-outer-trigger::after{content:'☰';font-size:19px}
 body.eos-outer-active #eos-outer-drawer[open]{display:block;position:fixed;inset:0 0 0 auto;width:min(85vw,320px);max-width:none;height:100dvh;max-height:none;margin:0;padding:15px 12px;border-radius:0;overflow:auto}
 #eos-outer-drawer::backdrop{background:#14264480}
 #eos-outer-close{display:block;margin:0 0 12px auto;background:#edf2f9;color:#162a48;min-height:44px;min-width:44px;border:0;border-radius:8px;padding:5px 10px;font:inherit;font-weight:700;cursor:pointer}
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
 function sync(){const h=location.hash, outer=path==='calculator.html'?!h||h==='#'||h==='#/'||h==='#/recs':path==='forms.html'?h!=='#/khulu':true;
 document.body.classList.toggle('eos-outer-active',outer);if(!outer&&dlg.open)dlg.close();
 if(path==='calculator.html'){const duplicate=head.querySelector('button[onclick="APP.go(\'\')"]:not(#navback)');if(duplicate)duplicate.style.display=outer?"none":""}
 let accent='';try{accent=localStorage.getItem('eos_ui_accent_v1')||''}catch{}document.body.style.setProperty('--eos-side-accent',/^#[0-9a-f]{6}$/i.test(accent)?accent:'#153d7c');
 const key=path==='calculator.html'?`calculator.html${h==='#/recs'?h:'#/'}`:path==='1-arch_new6.html'?'archive.html':path==='summer-leave.html'?'forms.html':path==='5-info_arc2.html'||path==='6-info_law2.html'?'info.html':path;
 for(const a of [nav,dlg].flatMap(n=>Array.from(n.querySelectorAll('a'))))a.getAttribute('href')===key?a.setAttribute('aria-current',path==='summer-leave.html'||path==='5-info_arc2.html'||path==='6-info_law2.html'?'location':'page'):a.removeAttribute('aria-current');
 const r=head.getBoundingClientRect();document.body.style.setProperty('--eos-side-top',`${Math.min(Math.max(r.bottom+12,12),Math.max(12,innerHeight-350))}px`);
 }
 window.addEventListener('hashchange',sync);window.addEventListener('pageshow',sync);window.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',()=>{if(matchMedia('(min-width:1024px) and (any-pointer:none), (min-width:1024px) and (pointer:fine)').matches&&dlg.open)dlg.close();sync()});document.addEventListener('change',e=>{if(e.target.id==='eos-look-accent')setTimeout(sync,0)});new ResizeObserver(sync).observe(head);sync();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
