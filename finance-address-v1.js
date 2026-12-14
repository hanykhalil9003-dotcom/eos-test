/* Finance letter: address styles and optional browser-local defaults. */
(()=>{
'use strict';
const $=id=>document.getElementById(id), panel=$('faddr_b'), fin=window.FIN, paper=$('fpaper');if(!panel||!fin||!paper)return;
const key='eos_fin_address_default_v1';
const st=document.createElement('style');st.textContent=`
#faddr_b .faddr-new{background:#f2f7fd;border:1px solid #c3d8ef;border-radius:8px;padding:8px;margin:8px 0}
#faddr_b .faddr-new label{margin:0;display:inline-flex;gap:6px;align-items:center}
#faddr_b .faddr-new select{width:auto;max-width:100%}
#fpaper .fto .fa-group{display:grid;grid-template-columns:max-content minmax(0,1fr);align-items:start;column-gap:.45em}
#fpaper .fto .fa-prefix{grid-column:1;grid-row:1}#fpaper .fto .fa-name{grid-column:2;grid-row:1;min-width:0}
#fpaper .fto .fa-title{grid-column:2;grid-row:2;box-sizing:border-box;min-width:0;overflow-wrap:anywhere}
#fpaper .fto .fa-title[data-align=page]{grid-column:1/-1}
#fpaper .fto .fa-respect{float:left;margin-left:35mm;margin-inline-start:8px}
#fpaper .fto .fa-group+.fa-group,#fpaper .fto .fa-via{margin-top:2mm}
#fpaper .fto[data-fa-ready="1"],#fpaper .fto[data-fa-ready="1"] *{font-style:normal!important}
#fpaper .fto.fa-italic :is(.fa-prefix,.fa-name,.fa-title,.fa-via,.fa-via-title),#fpaper .fto :is(.fa-title,.fa-via-title)[data-fa-slant="1"]{transform:skewX(-12deg);transform-origin:right top}
#fpaper .fto[data-fa-ready="1"],#fpaper .fto[data-fa-ready="1"] *{font-family:var(--fa-family,inherit)!important}
`;document.head.append(st);
const box=document.createElement('div');box.className='faddr-new';box.innerHTML='<div class="row"><label><input id="faAll" type="checkbox" style="width:auto"> إمالة كل المخاطب والموقّع</label></div><div class="row"><label>محاذاة مسمى المخاطب <select id="faTo"></select></label><label>محاذاة مسمى الموقّع <select id="faFrom"></select></label></div><div class="row"><button type="button" id="faSave">حفظ كافتراضي للكتب التالية</button><button type="button" id="faUse">استعادة آخر وضع افتراضي</button></div><div class="note" id="faStatus" role="status">التعديل للكتاب الحالي ما لم تحفظه كافتراضي على هذا المتصفح.</div>';panel.prepend(box);
const choices=[['page','تحت إلى / من (بداية السطر)'],['right','تحت السيد / السيدة مباشرة (بدون بادئة إضافية)'],['center','توسيط'],['left','يسار']];for(const id of ['faTo','faFrom'])for(const [v,t] of choices)$(id).add(new Option(t,v));
const styleIds=['faAll','faTo','faFrom'];
const addrIds=['fdf','fdfg','fda','fdag','fdfj','fdfjb','fdfji','fdfjp','fdaj','fdajb','fdaji','fdajp','fviac','fvian','fviat','fviatb','fviati','fviatp',...styleIds];
const initial=Object.fromEntries(addrIds.map(i=>[i,$(i)?.type==='checkbox'?$(i).checked:$(i)?.value]));
function saved(){try{const data=JSON.parse(localStorage.getItem(key)||'null');return data&&typeof data==='object'&&!Array.isArray(data)?data:null}catch{return null}}
function applyDefault(){const data=saved()||initial;for(const i of addrIds){const e=$(i);if(!e||data[i]==null)continue;if(e.type==='checkbox')e.checked=data[i]===true;else if(e.tagName!=='SELECT'||[...e.options].some(o=>o.value===data[i]))e.value=String(data[i]);}}
function place(){const to=paper.querySelector('.fto');if(!to||to.dataset.faReady)return;const original=Array.from(to.children);if(original.length<4)return;const children=[];
function group(prefix,honor,name,title,align,id,respect){const g=document.createElement('div');g.className='fa-group';const lead=document.createElement('span');lead.className='fa-prefix';lead.textContent=prefix+' :';const n=document.createElement('div');n.className='fa-name';const h=document.createElement('span');h.className='fa-honor';h.textContent=honor;n.append(h,document.createTextNode(' / '+(name||'......')));if(respect){const r=document.createElement('span');r.className='fa-respect';r.textContent=respect;n.append(r)}title.classList.add('fa-title');title.dataset.faSlant=$(id+'i')?.checked?'1':'0';title.dataset.align=align;title.style.textAlign=align==='page'?'right':align;const mm=Math.min(80,Math.max(0,Number($(id+'p')?.value)||0));title.style.paddingRight=mm&&align!=='right'?mm+'mm':'';g.append(lead,n,title);return g}
const fem=$( 'fdfg').value==='f',femFrom=$('fdag').value==='f';children.push(group('إلى',fem?'السيدة':'السيد',$('fdf').value.trim(),original[1],$('faTo').value,'fdfj',fem?'المحترمة':'المحترم'));
if($('fviac').checked&&original.length===6){original[2].classList.add('fa-via');original[3].classList.add('fa-via-title');original[3].dataset.faSlant=$('fviati').checked?'1':'0';children.push(original[2],original[3])}
children.push(group('من',femFrom?'السيدة':'السيد',$('fda').value.trim(),original.at(-1),$('faFrom').value,'fdaj',''));const font=$('ffont');const family=font?.value||'';to.style.setProperty('--fa-family',family?family+', Arial, sans-serif':'Arial, Tahoma, sans-serif');to.replaceChildren(...children);to.classList.toggle('fa-italic',$('faAll').checked);to.dataset.faReady='1';
}
function borders(){const old=$('fmtTbCss');if(!old)return;const _ti=$('fftbi');if(_ti&&_ti.value){const _e=$('faBorders');if(_e&&_e.textContent)_e.textContent='';return}const kind=$('fftb')?.value;const rule=kind==='bold'?'border-width:2.5px':kind==='double'?'border-style:double;border-width:3px':kind==='thickdouble'?'border-style:double;border-width:4.5px':'';let el=$('faBorders');if(!el){el=document.createElement('style');el.id='faBorders';document.head.append(el)}const value=rule?'#fpaper table.c th{'+rule.split(';').join(' !important;')+' !important}':'';if(el.textContent!==value)el.textContent=value;}
function render(){fin.r();place();borders()}
new MutationObserver(()=>{place();borders()}).observe(paper,{childList:true});
for(const id of styleIds)$(id).addEventListener('change',render);
$('faSave').onclick=()=>{try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(addrIds.map(i=>[i,$(i)?.type==='checkbox'?$(i).checked:$(i)?.value]))));$('faStatus').textContent='تم حفظ المخاطب والموقّع وتنسيقهما كافتراضي في هذا المتصفح.'}catch{$('faStatus').textContent='لم يتم الحفظ: هذا المتصفح لا يسمح بالتخزين.'}};
$('faUse').onclick=()=>{applyDefault();render();$('faStatus').textContent=saved()?'تمت استعادة الوضع الافتراضي المحفوظ.':'تمت استعادة الوضع الأصلي.'};
// Keep imported older defaults, but don't turn edits to the current letter into new defaults.
fin.sd=function(){};
// A new visit to the finance menu starts from that default. The app can then
// restore a saved letter or active draft, preserving its per-letter controls.
const oldShow=fin.show;fin.show=function(){if(saved())applyDefault();const r=oldShow.apply(this,arguments);place();borders();return r};
const oldLoad=fin.load;fin.load=function(){if(saved())applyDefault();const r=oldLoad.apply(this,arguments);place();borders();return r};
if(saved())applyDefault();render();
})();

/* Separate outer frame / inner grid borders for the finance table */
(function(){
function install(){
 const outer=$('fftb');if(!outer||$('fftbi'))return;
 const row=outer.closest('.row');if(!row)return;
 row.querySelector('span').textContent='الحد الخارجي للجدول';
 row.insertAdjacentHTML('afterend','<div class="row"><span>الحدود الداخلية</span><select id="fftbi" onchange="fmtSet()"><option value="">نفس الخارجي (افتراضي)</option><option value="none">بدون خطوط داخلية</option><option value="light">رفيع</option><option value="bold">عريض</option><option value="double">خط مزدوج</option><option value="thickdouble">عريض مزدوج</option></select></div>');
 const _set=window.fmtSet;
 window.fmtSet=function(){_set&&_set.apply(this,arguments);try{const d=JSON.parse(localStorage.getItem('eos_fmt')||'{}');const t=$('fftbi');if(t){d.tbi=t.value;localStorage.setItem('eos_fmt',JSON.stringify(d))}}catch(e){}};
 const _init=window.fmtInit;
 window.fmtInit=function(){_init&&_init.apply(this,arguments);try{const d=JSON.parse(localStorage.getItem('eos_fmt')||'{}');const t=$('fftbi');if(t&&d.tbi)t.value=d.tbi}catch(e){}};
 const _apply=window.fmtApply;
 window.fmtApply=function(){
  _apply&&_apply.apply(this,arguments);
  const d=(()=>{try{return JSON.parse(localStorage.getItem('eos_fmt')||'{}')}catch(e){return{}}})();
  const ti=$('fftbi');const tv=(ti&&ti.value)||d.tbi||'';if(!tv)return;
  const OB={'':'1.5px solid','bold':'2.5px solid','double':'3px double','thickdouble':'4.5px double'};
  const IB={'none':'0','light':'1px solid','bold':'2.5px solid','double':'3px double','thickdouble':'4.5px double'};
  const ob=OB[d.tb]||OB[''];const ib=IB[tv]||IB['none'];
  let se=document.getElementById('fmtTbCss');if(!se){se=document.createElement('style');se.id='fmtTbCss';document.head.appendChild(se)}
  let css='#fpaper table.c{border:'+ob+' #000 !important}';
  css+=ib=='0'?'#fpaper table.c th,#fpaper table.c td{border:0 !important}':'#fpaper table.c th,#fpaper table.c td{border:'+ib+' #000 !important}#fpaper table.c tr.t td{border-top:'+ib+' #000 !important;border-bottom:'+ib+' #000 !important}';
  css+='#fpaper table.c tr>:first-child{border-right:0 !important}#fpaper table.c tr>:last-child{border-left:0 !important}#fpaper table.c>*>tr:first-child>*{border-top:0 !important}#fpaper table.c>*>tr:last-child>*{border-bottom:0 !important}';
  se.textContent=css;
 };
 try{const d=JSON.parse(localStorage.getItem('eos_fmt')||'{}');const t=$('fftbi');if(t&&d.tbi)t.value=d.tbi}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
})();

/* Shared optional appearance controls for the homepage and calculator. */
(()=>{
'use strict';
const gear=document.getElementById('uigear'), panel=document.getElementById('uipanel');
if(!gear||!panel||document.getElementById('eos-look-controls'))return;
const key='eos_ui_colors', accentKey='eos_ui_accent_v1', scope=document.getElementById('uigear-wrap')?'calculator':'home';
const read=k=>{try{return localStorage.getItem(k)||''}catch{return ''}};
const save=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}};
const hex=v=>typeof v==='string'&&/^#[\da-f]{6}$/i.test(v);
let accent=read(accentKey);
const cont=document.createElement('div');cont.id='eos-look-controls';
const label=document.createElement('label');label.textContent='لون واجهة الموقع';
const select=document.createElement('select');select.id='eos-look-accent';label.append(select);cont.append(label);
for(const [value,name] of [['','أزرق أصلي (افتراضي)'],['#8e315b','وردي داكن'],['#60448b','بنفسجي'],['#145e5b','أخضر بترولي'],['#2c4058','كحلي']])select.add(new Option(name,value));select.value=accent;
const bgLabel=document.createElement('label');bgLabel.textContent='خلفيات هادئة';
const bg=document.createElement('select');bg.id='eos-look-bg';bgLabel.append(bg);cont.append(bgLabel);
for(const [value,name] of [['','اختر خلفية'],['#fff0f5','وردي فاتح'],['#f3edfb','لافندر'],['#e8f6ee','أخضر نعناعي'],['#fff4e7','خوخي فاتح'],['#eaf4ff','أزرق سماوي']])bg.add(new Option(name,value));
const heading=panel.querySelector('#uisecs');heading.before(cont);
const style=document.createElement('style');style.id='eos-look-style';document.head.append(style);
const base=`@media screen{#eos-look-controls{display:grid;align-items:start;gap:6px;margin:10px 0}#eos-look-controls label{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;font-weight:700}#eos-look-controls select{width:auto;max-width:100%;font:inherit;padding:5px 8px}#uipanel{box-sizing:border-box;max-height:min(70vh,calc(100dvh - 75px));overflow:auto}#sidenav{font-size:calc(14px*var(--ufs,1))}#sidenav>b{font-size:calc(15px*var(--ufs,1))}}
@media print{#uigear,#uipanel{display:none!important}}`;
function apply(){let st={};try{st=JSON.parse(read(key))||{}}catch{}bg.value=[...bg.options].some(o=>o.value===st.pg)?st.pg:'';select.value=accent;const e=document.getElementById('uiset');if(e?.sheet)e.media='screen';const row=[...heading.children].find(el=>el.querySelector('h4')?.textContent==='لون خلفية الصفحة');const preview=row?.querySelector('.pv');if(preview&&hex(st.pg)){const v=st.pg.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);preview.style.color=.2126*v[0]+.7152*v[1]+.0722*v[2]>.179?'#111':'#fff';}else if(preview)preview.style.color='';style.textContent=base+(hex(accent)?`@media screen{html body :is(.topbar,#top,.hhero){background:${accent}!important;box-shadow:none!important}html body #uigear{background:${accent}!important;color:white!important}#uipanel{border-color:${accent}}#uipanel h4,#sidenav>b,#sidenav summary::before{color:${accent}}}`:'');}
select.onchange=()=>{accent=select.value;save(accentKey,accent);apply()};
bg.onchange=()=>{if(!hex(bg.value))return;const row=[...heading.children].find(e=>e.querySelector('h4')?.textContent==='لون خلفية الصفحة');const input=row?.querySelector('input[type=color]');if(!input)return;input.value=bg.value;input.dispatchEvent(new Event('input',{bubbles:true}));apply()};
heading.addEventListener('click',()=>queueMicrotask(apply));heading.addEventListener('input',()=>queueMicrotask(apply));
document.getElementById('uireset')?.addEventListener('click',()=>{accent='';save(accentKey,'');apply()});
const sync=()=>gear.setAttribute('aria-expanded',String(getComputedStyle(panel).display!=='none'));
gear.setAttribute('aria-controls','uipanel');gear.addEventListener('click',()=>queueMicrotask(sync));
const note=panel.querySelector(':scope > b');if(note)note.textContent='إعدادات المظهر';
if(scope==='calculator'){const title=panel.querySelector('.fsr b');if(title)title.textContent='حجم خط الواجهة والأزرار';}
apply();sync();
})();

/* Finance letter: optional row heights, stored in this browser only. */
(()=>{
'use strict';
const anchor=document.getElementById('ffcw_t')?.closest('.row');
if(!anchor||!window.FIN||document.getElementById('ffrh_h'))return;
const key='eos_fin_row_heights_v1';
const defs=[['h','ارتفاع صف العناوين','#fpaper table.c th'],['b','ارتفاع صفوف البنود','#fpaper table.c tr:not(.t) > td'],['t','ارتفاع صف المجموع','#fpaper table.c tr.t > td']];
let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
const clean=x=>/^(?:[1-9]|[12][0-9]|30)$/.test(String(x??''))?String(x):'';
const css=document.createElement('style');css.id='finance-row-height-css';document.head.append(css);
const fields=defs.map(([id,title])=>{
 const row=document.createElement('label');row.className='row';row.style.margin='0';
 const label=document.createElement('span');label.textContent=title+' (مم، فارغ = تلقائي)';
 const input=document.createElement('input');input.id='ffrh_'+id;input.type='number';input.step='1';input.min='1';input.max='30';input.value=clean(saved[id]);
 row.append(label,input);return row;
});
anchor.after(...fields);
function apply(){
 const values=Object.fromEntries(defs.map(([id],i)=>[id,clean(fields[i].lastElementChild.value)]));
 css.textContent=defs.filter(([id])=>values[id]).map(([id,,selector])=>selector+'{height:'+values[id]+'mm}').join('\n');
 return values;
}
for(const row of fields)row.lastElementChild.addEventListener('input',e=>{
 if(e.target.validity.badInput||!e.target.validity.valid)return;
 const values=apply();try{localStorage.setItem(key,JSON.stringify(values))}catch{}window.FIN.r();
});
apply();window.FIN.r();
})();

/* Finance letter: independent paper margins, separate from existing body indents. */
(()=>{
'use strict';
const a=document.getElementById('ffindl')?.closest('.row');if(!a||!window.FIN||document.getElementById('ffpaper_r'))return;
const key='eos_fin_paper_margins_v1';let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
const valid=v=>/^([0-9]|[1-5][0-9]|60)$/.test(String(v??''));
const controls=[['r','يمين','right'],['l','يسار','left']].map(([id,word,side])=>{
 const label=document.createElement('label');label.className='row';label.style.margin='0';const text=document.createElement('span');text.textContent='هامش الورقة '+word+' (مم، فارغ = 14)';
 const input=document.createElement('input');input.type='number';input.step='1';input.min='0';input.max='60';input.id='ffpaper_'+id;input.value=valid(saved[id])?saved[id]:'';
 label.append(text,input);return {label,input,id,side};
});
const note=document.createElement('p');note.className='note';note.textContent='هوامش الورقة تُطبّق في المعاينة والطباعة. مسافة نص الكتاب (الخانتان أعلاه) مستقلة عنها.';
a.after(...controls.map(c=>c.label),note);
const css=document.createElement('style');css.id='finance-paper-margins-css';document.head.append(css);
function apply(store){const out={};const rules=controls.map(({input,id,side})=>{const v=input.value;if(!valid(v))return '';out[id]=v;return 'padding-'+side+':'+v+'mm;'}).join('');css.textContent=rules?'#fpaper{'+rules+'}':'';if(store){try{localStorage.setItem(key,JSON.stringify(out))}catch{}window.FIN.r()}}
for(const c of controls)c.input.addEventListener('input',()=>{if(c.input.validity.valid&&!c.input.validity.badInput)apply(true)});
apply(false);if(css.textContent)window.FIN.r();
})();

/* Load the saved records view after the calculator's existing record actions. */
(()=>{
'use strict';
const own=document.currentScript;if(!own||!document.getElementById('hlist'))return;
const s=document.createElement('script');s.src=new URL('eos-records-groups-v1.js',own.src).href;document.head.append(s);
})();

/* Preserve the lines in the original bold layout when the frame changes. */
(()=>{
'use strict';
const inner=document.getElementById('fftbi');if(!inner||!window.fmtApply)return;
const original=window.fmtApply, set=window.fmtSet;
window.fmtSet=function(){
 // The older formatter reads storage during the render before its own write.
 // Reapply once both selectors have been written, so selecting the default is immediate.
 const r=set.apply(this,arguments);window.fmtApply();return r;
};
window.fmtApply=function(){
 const r=original.apply(this,arguments);if(inner.value!=='bold')return r;
 const css=document.getElementById('fmtTbCss');if(!css)return r;
 const t='#fpaper table.c', thick='2.5px solid #000';
 css.textContent+=`${t} tr:not(.t) > td{border-block:0!important}${t} tr.t > td{border-top:${thick}!important}${t} tr.t:last-child > td{border-bottom:0!important}`;
 return r;
};
if(inner.value==='bold')window.FIN.r();
})();

/* Explicit browser-local defaults for Finance page formatting only. */
(()=>{
'use strict';
const $=x=>document.getElementById(x), panel=$('ffmt_b');if(!panel||!window.FIN||$('fin-layout-save'))return;
const key='eos_fin_layout_default_v1';
const ids=['ffont','ffsize','ffindr','ffindl','ffcw_b','ffcw_t','fftb','fftbi','ffhh','fffh','ffrh_h','ffrh_b','ffrh_t','ffpaper_r','ffpaper_l'];
const read=(storage,k)=>{try{return JSON.parse(storage.getItem(k)||'null')}catch{return null}};
const values=()=>Object.fromEntries(ids.map(id=>[id,$(id)?.value||'']));
const settings=Object.fromEntries(ids.map(id=>[id,'']));
function valid(id,v){const e=$(id);if(!e||typeof v!=='string'||v==='')return '';if(e.tagName==='SELECT')return [...e.options].some(o=>o.value===v)?v:'';const x=Number(v), lo=Number(e.min), hi=Number(e.max);return /^\d+(?:\.\d+)?$/.test(v)&&x>=lo&&x<=hi?v:''}
function notify(msg){status.textContent=msg}
function emit(id){const e=$(id);if(e)e.dispatchEvent(new Event('input',{bubbles:true}))}
function apply(data){for(const id of ids){const e=$(id);if(e)e.value=valid(id,data[id])}window.fmtSet();for(const id of ['ffrh_h','ffpaper_r'])emit(id);window.FIN.r()}
const bar=document.createElement('div');bar.className='noprint';bar.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 12px;padding:10px;background:#edf5ff;border:1px solid #cfdef3;border-radius:9px';
function button(id,title){const b=document.createElement('button');b.type='button';b.id=id;b.textContent=title;b.style.margin='0';return b}
const save=button('fin-layout-save','حفظ التنسيق كافتراضي'), reset=button('fin-layout-reset','الرجوع للتنسيق الأصلي');
const status=document.createElement('div');status.setAttribute('role','status');status.style.cssText='flex-basis:100%;color:#244569;font-size:13px';
bar.append(save,reset,status);panel.prepend(bar);
const hint='الافتراضي للمعاملات الجديدة على هذا المتصفح فقط. لا يغيّر بيانات الموظف أو نص الكتاب أو السجلات المحفوظة.';
notify(hint);
save.onclick=()=>{const d=values();for(const id of ids)d[id]=valid(id,d[id]);try{localStorage.setItem(key,JSON.stringify(d));notify('تم حفظ التنسيق كافتراضي للمعاملات الجديدة في هذا المتصفح.')}catch{notify('لم يتم الحفظ. هذا المتصفح لا يتيح التخزين.')}};
reset.onclick=()=>{try{localStorage.removeItem(key)}catch{notify('تعذّر حذف الافتراضي المحفوظ. لم يتغيّر التنسيق.');return}apply(settings);notify('تم الرجوع للتنسيق الأصلي وإلغاء الافتراضي المحفوظ. السجلات لم تتغيّر.')};
const originalLoad=FIN.loadData;FIN.loadData=function(d){const r=originalLoad.apply(this,arguments);const c=d?.full?.ctl;if(c){const f=read(localStorage,'eos_fmt');if(f&&Object.hasOwn(f,'tbi')&&$('fftbi')&&!Object.hasOwn(c,'fftbi'))$('fftbi').value=f.tbi||'';for(const [id,group] of [['ffrh_h',['ffrh_h','ffrh_b','ffrh_t']],['ffpaper_r',['ffpaper_r','ffpaper_l']]])if(group.every(i=>Object.hasOwn(c,i)))emit(id);window.fmtApply();window.FIN.r()}return r};
const initial=read(localStorage,key), draft=read(localStorage,'app_draft_v1');
if(initial&&(!draft||draft.kind!=='fin'||!draft.fin))apply(initial);
})();

/* Finance letter: optional Word-style Justify for the body paragraphs. */
(()=>{
'use strict';
const $=x=>document.getElementById(x), size=$('ffsize');if(!size||!window.FIN||$('ffjust'))return;
const row=size.closest('.row');if(!row)return;
row.insertAdjacentHTML('afterend','<label class="row" style="flex-wrap:wrap"><span>ضبط سطور الفقرات</span><select id="ffjust"><option value="">بدون ضبط (أصلي)</option><option value="justify">Justify - ضبط من الجانبين</option></select></label>');
const css=document.createElement('style');css.id='finance-justify-css';document.head.append(css);
const sel=$('ffjust');
// The final two children of the letter are its closing lines; preserve them.
const SEL='#fpaper #fbody > :is(p.fb,div.fb):not(:nth-last-child(-n+2),.fwords,[style*="text-align"])';
const RULES={'':'','justify':SEL+'{text-align:justify;text-align-last:right;text-justify:inter-word}'};
function sync(){css.textContent=RULES[sel.value]||''}
sel.addEventListener('change',()=>{sync();window.FIN.r()});
const apply0=window.fmtApply;window.fmtApply=function(){const r=apply0&&apply0.apply(this,arguments);sync();return r};
const key='eos_fin_layout_default_v1';
const read=()=>{try{return JSON.parse(localStorage.getItem(key)||'null')}catch(e){return null}};
const okVal=v=>Object.prototype.hasOwnProperty.call(RULES,v)?v:'';
const saveB=$('fin-layout-save'),resetB=$('fin-layout-reset');
if(saveB){const old=saveB.onclick;saveB.onclick=function(){const r=old&&old.apply(this,arguments);try{const d=read()||{};d.ffjust=sel.value;localStorage.setItem(key,JSON.stringify(d))}catch(e){}return r}}
if(resetB){const old=resetB.onclick;resetB.onclick=function(){const r=old&&old.apply(this,arguments);sel.value='';sync();window.FIN.r();return r}}
const draft=(()=>{try{return JSON.parse(localStorage.getItem('app_draft_v1')||'null')}catch(e){return null}})();
const load0=window.FIN.loadData;
window.FIN.loadData=function(data){
 if(data)sel.value=okVal(data.full?.ctl?.ffjust);
 return load0.apply(this,arguments);
};
const saved=read();
if(saved&&typeof saved.ffjust==='string'&&(!draft||draft.kind!=='fin'||!draft.fin))sel.value=okVal(saved.ffjust);
sync();
})();

document.addEventListener('DOMContentLoaded',()=>{
document.addEventListener('input',event=>{if(/^fcxsel_cx[2-5]?$/.test(event.target.id))event.stopPropagation();},true);
(()=>{
const $=id=>document.getElementById(id), g=$('ftxt_greet');if(!g||!window.FIN)return;
const greeting='تهـديـكم إدارة شئـون الهيئة الاكاديمية خالص التحية،';
const decisionLead='وبالإشارة الى قـرار';
const issuers=['الأستاذة الدكتـورة / مدير الجامعة','الأستاذ الدكتور / مدير الجامعة','الأستاذ الدكتور / مدير الجامعة بالإنابة','الأستاذة الدكتورة / مدير الجامعة بالإنابة'];
const card=document.createElement('section');card.id='opening-structure';card.className='noprint';
card.innerHTML=`<h3>الفقرة الافتتاحية</h3><label>طريقة كتابة الفقرة<select id="fg_mode"><option value="retire">فقرة القرار للكويتي (تلقائيًا)</option><option value="">النص الحالي (تحرير يدوي)</option></select></label><p class="note" id="fg_scope" hidden>هذه الصياغة التلقائية للكويتي فقط. يُستخدم النص اليدوي لغير الكويتي.</p><div id="fg_fields" hidden><label>التحية (تظهر تلقائياً)<textarea id="fg_salute" rows="3" dir="rtl" maxlength="240"></textarea></label><p class="note">يمكن تعديل التحية لهذا الكتاب عند الحاجة.</p><p class="note">مقدمة القرار (تظهر تلقائياً): ${decisionLead}</p><label class="fg_check"><input id="fg_prior_on" type="checkbox"> الإشارة إلى كتاب سابق (اختياري)</label><div id="fg_prior_fields" hidden><p class="note">إلحاقاً الى كتابنا رقم (…) بتاريخ …</p><label>رقم الكتاب السابق<input id="fg_prior_no" type="text" dir="auto" maxlength="48"></label><label>تاريخ الكتاب السابق (يوم / شهر / سنة)<input id="fg_prior_date" type="text" dir="ltr" placeholder="dd/mm/yyyy" maxlength="10"></label><label>النص بعد التاريخ<textarea id="fg_prior_text" dir="rtl" rows="3"></textarea></label></div><label>صفة مُصدر القرار<select id="fg_issuer">${issuers.map((v,i)=>`<option value="${i}">${v}</option>`).join('')}</select></label><p class="note">رقم القرار وتواريخه وسبب انتهاء الخدمة في زر «تاريخ نهاية الخدمة».</p><div id="fg_wording_shortcut" hidden><label>صيغة التاريخ الفعلي<select id="fg_date_style_shortcut"></select></label></div><p class="note" id="fg_summary" role="status"></p></div>`;
const st=document.createElement('style');st.textContent='#opening-structure{padding:12px;border:1px solid #c9dbef;border-radius:10px;background:#f2f7ff;margin:8px 0 12px}#opening-structure h3{margin:0 0 8px;color:#163a65;font-size:16px}#opening-structure label{display:block}#opening-structure textarea,#opening-structure input,#opening-structure select{box-sizing:border-box;width:100%;max-width:100%;margin-top:4px}#opening-structure .fg_check{display:flex;gap:8px;align-items:center}#opening-structure .fg_check input{width:auto;margin:0}#fg_prior_fields{padding:8px;border:1px solid #d4e0ed;border-radius:8px;margin:6px 0 10px}#opening-structure p{margin:7px 0 0}@media print{#opening-structure{display:none!important}}';document.head.append(st);
const originalLabel=g.previousElementSibling, editor=g.nextElementSibling;originalLabel.before(card);
const endPanel=$('fpg_end');
const letterDetails=document.createElement('section');letterDetails.id='opening-letter-details';letterDetails.className='noprint';
letterDetails.innerHTML=`<h3>بيانات القرار للكتاب فقط</h3><p class="note" id="fg_end_scope" hidden>صياغة أسباب غير الكويتي غير مفعّلة في هذه المعاينة. النص اليدوي كما هو.</p><div id="fg_end_fields"><label>رقم قرار الجامعة<input id="fg_dec_no" type="text" inputmode="numeric" dir="ltr" placeholder="مثال: 9001" maxlength="24"></label><label>تاريخ صدور قرار الجامعة (يوم / شهر / سنة)<input id="fg_dec_date" type="text" dir="ltr" placeholder="dd/mm/yyyy" maxlength="10"></label><label>سبب انتهاء الخدمة للكتاب<select id="fg_reason"><option value="">اختر السبب عند عدم توفره من السجل</option><option value="retire">إحالة إلى التقاعد (اختيار في المعاينة)</option><option value="resign">استقالة</option><option value="age">بلوغ السن القانوني</option><option value="end">انتهاء خدمة</option></select></label><label id="fg_date_style_row" hidden>صيغة التاريخ الفعلي<select id="fg_date_style"><option value="">اختر الصيغة</option><option value="plain">اعتبارً من</option><option value="start">اعتباراُ من بداية يوم</option><option value="finish">اعتبارُ من نهاية يوم</option></select></label><label id="fg_print_effective_row" hidden>التاريخ الفعلي في نص الكتاب (يوم / شهر / سنة)<input id="fg_print_effective" type="text" dir="ltr" placeholder="dd/mm/yyyy" maxlength="14"></label><p class="note">يُراجع رقم القرار وتاريخ صدوره وسبب انتهاء الخدمة من قرار الجامعة. صيغة التاريخ الفعلي وتاريخه للكتابة فقط؛ لا يغيّران تواريخ الحسبة أو المبالغ.</p></div>`;
if(endPanel){const calc=$('fend');const lab=calc.previousElementSibling;lab.htmlFor='fend';lab.textContent='تاريخ نهاية الخدمة (للحسبة)';endPanel.append(letterDetails);}else originalLabel.after(letterDetails);
st.textContent+=' #opening-letter-details{padding:12px;border:1px solid #c9dbef;border-radius:10px;background:#f2f7ff;margin:12px 0 0}#opening-letter-details h3{margin:0 0 6px;color:#163a65;font-size:16px}#opening-letter-details input,#opening-letter-details select{box-sizing:border-box;width:100%;max-width:100%;margin-top:4px}#opening-letter-details [hidden]{display:none!important}@media print{#opening-letter-details{display:none!important}}';
const wording=$('fg_date_style'), shortcut=$('fg_date_style_shortcut');shortcut.replaceChildren(...Array.from(wording.options,o=>o.cloneNode(true)));shortcut.addEventListener('change',()=>{wording.value=shortcut.value;wording.dispatchEvent(new Event('input',{bubbles:true}));});
const titles={'دكتور':['الدكتور','المذكور','مستحقاته'],'دكتورة':['الدكتورة','المذكورة','مستحقاتها'],'الأستاذ الدكتور':['الأستاذ الدكتور','المذكور','مستحقاته'],'الأستاذة الدكتورة':['الأستاذة الدكتورة','المذكورة','مستحقاتها'],'السيد':['السيد','المذكور','مستحقاته'],'السيدة':['السيدة','المذكورة','مستحقاتها']};
const id=['fg_mode','fg_dec_no','fg_dec_date','fg_salute','fg_prior_on','fg_prior_no','fg_prior_date','fg_prior_text','fg_issuer','fg_reason','fg_date_style','fg_print_effective'];
const reasonByRecord=new Map([['استقالة ملتزمة','resign'],['بلوغ السن القانوني','age']]);
$('fg_salute').value=greeting;
function dateText(value){
 const raw=value.trim().replace(/\s*\/\s*/g,'/').replace(/[٠-٩۰-۹]/g,x=>String(x.charCodeAt(0)-(x.charCodeAt(0)>=1776?1776:1632))); const hit=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(raw);
 if(!hit)return ''; const [,d,m,y]=hit;const dt=new Date(Date.UTC(+y,+m-1,+d));
 return dt.getUTCFullYear()===+y&&dt.getUTCMonth()===+m-1&&dt.getUTCDate()===+d?`${+d}/${+m}/${y}`:'';
}
const printDate=d=>{const [day,month,year]=d.split('/');return `${day} / ${month}/ ${year}م`};
window.FinanceOpeningPreview=()=>{
 const kw=$('fnat').value==='kw';const requested=$('fg_mode').value==='retire', on=requested&&kw; $('fg_end_fields').hidden=!kw;$('fg_end_scope').hidden=kw; const selectedReason=$('fg_reason').value;shortcut.value=wording.value;$('fg_wording_shortcut').hidden=!selectedReason;$('fg_print_effective_row').hidden=!selectedReason;$('fg_date_style_row').hidden=!selectedReason; $('fg_scope').hidden=!requested||on; $('fg_fields').hidden=!on;$('fg_prior_fields').hidden=!$('fg_prior_on').checked;originalLabel.hidden=on;if(editor?.classList.contains('rtew'))editor.hidden=on;
 if(!on)return null;
 const [a,b,c]=titles[$('ftitle').value]||['','',''];
 const female=b==='المذكورة', who=[a,b].filter(Boolean).join(' ');
 const reason=selectedReason;
 const no=$('fg_dec_no').value.trim().replace(/[٠-٩]/g,x=>String(x.charCodeAt(0)-1632));
 const date=dateText($('fg_dec_date').value);
 const by=issuers[$('fg_issuer').value]||issuers[0];
 const officialDate=date?printDate(date):'';
 const number=/^\d+$/.test(no)?no:'';
 const serviceDate=dateText($('fg_print_effective').value);
 const style=$('fg_date_style').value;
 const form={plain:'اعتباراً من ',start:'اعتباراُ من بداية يوم ',finish:'اعتبارُ من نهاية يوم '}[style];
 const effectiveLead=form?form+(serviceDate?printDate(serviceDate):'تاريخ نهاية الخدمة'):'[صيغة التاريخ الفعلي]';
 const subject=who ? ({retire:`إحالة ${who} إلى التقاعد`,resign:`قبول استقالة ${who}`,end:`انتهاء خدمات ${who}`,age:`انتهاء خدمات ${who}`}[reason]||'لم يُحدد سبب انتهاء الخدمة لهذه الصياغة') : 'لم يُحدد لقب الموظف';
 const tail=reason&&who?` ${effectiveLead}${reason==='age'?` لبلوغ${female?'ها':'ه'} السن القانوني لإنتهاء الخدمة`:''}، وتسوية ${c} وفقاً للقوانين واللوائح.`:'';
 $('fg_summary').textContent=`اللقب: ${a||'لم يُدخل بعد'} · التاريخ في الكتاب: ${serviceDate||'لم يُدخل بعد'}`;
 const salute=$('fg_salute').value.trim()||greeting;
 const main=`${decisionLead} ${by} رقـم (${number||'رقم القرار'}) بتاريخ ${officialDate||'تاريخ القرار'} فــى شـأن ${subject}${tail}`;
 if(!$('fg_prior_on').checked)return [salute+' '+main];
 const prevNo=$('fg_prior_no').value.trim(), prevDate=dateText($('fg_prior_date').value), prevText=$('fg_prior_text').value.trim();
 return [salute,`إلحاقاً الى كتابنا رقم (${prevNo||'رقم الكتاب السابق'}) بتاريخ ${prevDate?printDate(prevDate):'تاريخ الكتاب السابق'}${prevText?' '+prevText:''}`,main];
};
for(const k of id)$(k).addEventListener('input',()=>FIN.r());
const loadSource=FIN.load;FIN.load=function(recordId){const src=recAll().find(x=>x.id===recordId&&['eos','sup','lec'].includes(x.form||'eos'));if(src){const nat=String(src.data?.nat||'').trim().normalize('NFKC').replace(/[\u064B-\u065F\u0640]/g,'');$('fg_reason').value=/^(?:كويتي(?:ة)?|الكويت)$/.test(nat)?(reasonByRecord.get(src.data?.reason)||''):'';}return loadSource.apply(this,arguments);};
const load=FIN.loadData;FIN.loadData=function(data){if(data)for(const k of id){const v=data?.full?.ctl?.[k];if(k==='fg_prior_on')$(k).checked=v===true;else $(k).value=v??(k==='fg_salute'?greeting:k==='fg_issuer'?'0':'');}const r=load.apply(this,arguments);window.FinanceOpeningPreview();return r;};
window.FinanceOpeningPreview();
})();

});

// Finance-only print layout; saved text and amounts are never rewritten.
document.addEventListener('DOMContentLoaded',()=>{
 const paper=document.getElementById('fpaper');if(!paper)return;
 const style=document.createElement('style');
 style.textContent='#fpaper .fp-date-pair{display:inline-block;white-space:nowrap;overflow-wrap:normal}#fpaper .fp-opening-date{display:inline-flex;flex-flow:row nowrap;gap:0;white-space:nowrap;unicode-bidi:isolate;direction:rtl;vertical-align:baseline}#fpaper .fp-opening-date>bdi{white-space:pre;unicode-bidi:isolate}';
 style.textContent+=`#fpaper table.c th.fp-description-heading{text-align:center!important;position:relative}#fpaper .fp-descr-word,#fpaper .fp-descr-measure{display:inline-block;white-space:nowrap;overflow-wrap:normal;word-break:normal;direction:rtl;unicode-bidi:isolate}#fpaper .fp-descr-measure{position:absolute;visibility:hidden;pointer-events:none;inset-inline-start:0}`;
 document.head.append(style);
 let descrHeader;
 const headerResize=new ResizeObserver(()=>tidyHeaders());
 function fitDescription(th){
  const word=th.querySelector('.fp-descr-word'), probe=th.querySelector('.fp-descr-measure');if(!word||!probe)return;
  if(descrHeader!==th){headerResize.disconnect();descrHeader=th;headerResize.observe(th);}
  const css=getComputedStyle(th), innerWidth=th.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight);
  // Keep visible space on both sides instead of filling the description cell.
  const room=innerWidth*0.72-2;
  if(room<=0)return;
  const text=n=>'البي'+'ـ'.repeat(n)+'ان';
  const fits=n=>{probe.firstChild.data=text(n);return probe.offsetWidth<=room;};
  let lo=0,hi=1;
  while(hi<512&&fits(hi)){lo=hi;hi*=2;}
  while(hi-lo>1){const mid=(hi+lo)>>1;if(fits(mid))lo=mid;else hi=mid;}
  const fitted=text(lo);if(word.firstChild.data!==fitted)word.firstChild.data=fitted;
  probe.firstChild.data='البيان';
 }
 document.fonts?.ready.then(()=>tidyHeaders());
 document.fonts?.addEventListener('loadingdone',tidyHeaders);
 matchMedia('print').addEventListener('change',tidyHeaders);
 const d='[0-9٠-٩۰-۹]';
 const full=`${d}{1,2}\\s*/\\s*${d}{1,2}\\s*/\\s*${d}{2,4}`;
 const dates=new RegExp(`(?:<br\\s*/?\\s*>|^|(?<=[\\s;>]))(من|إلى|الى|إلي|الي|حتى|وحتى|وإلى|والى)(?:\\s|&nbsp;)*<span class="nw">(${full})(\\s*م)?\\s*</span>`,'g');
 const academic=new RegExp(`عن[\\s\\u00a0]+العام(?:\\s|<br\\s*/?\\s*>|&nbsp;)+الجامعي(?:\\s|<br\\s*/?\\s*>|&nbsp;)+(${d}{4}\\s*[/–—-]\\s*${d}{4})`,'g');
 function unit(lead,text){return `<span class="fp-date-pair nw">${lead}&nbsp;<bdi dir="ltr">${text}</bdi></span>`}
 function tidyHeaders(){
  paper.querySelectorAll('table.c th').forEach(th=>{
   if(!th.dataset.fpDates){
    th.dataset.fpDates='1';
    if(th.classList.contains('l')&&/^البيـ*ان$/.test(th.textContent.trim())){
     th.classList.add('fp-description-heading');
     th.setAttribute('aria-label','البيان');
     th.innerHTML='<span class="fp-descr-word" aria-hidden="true">البيان</span><span class="fp-descr-measure" aria-hidden="true">البيان</span>';
    }
    let html=th.innerHTML.replace(dates,(_,lead,date,sfx)=>(lead==='من'?'':'<br>')+unit(lead,date+(sfx||'')));
    html=html.replace(academic,(_,y)=>`<span class="fp-date-pair nw">عن العام الجامعي</span> <bdi class="fp-date-pair nw" dir="ltr">${y}</bdi>`);
    if(html!==th.innerHTML)th.innerHTML=html;
   }
   if(th.classList.contains('fp-description-heading')){fitDescription(th);return;}
   const css=getComputedStyle(th), room=th.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight)-1;
   if(room>0)th.querySelectorAll('.fp-date-pair').forEach(el=>{el.style.fontSize='';for(let size=parseFloat(css.fontSize)*.75;el.offsetWidth>room&&size>5;){size-=.25;el.style.fontSize=size+'pt'}});
  });
 }
 function tidyOpening(){
  const body=paper.querySelector('#fbody');if(!body)return;
  for(const el of body.children){
   if(el.tagName==='TABLE')break;
   if(!el.classList.contains('fb')||el.classList.contains('fsub'))continue;
   // Only complete dates in the opening; stop before the request/body text.
   if(/^\s*(?:لذا يرجى|يرجى التكرم|برجاء)/.test(el.textContent))break;
   for(const date of el.querySelectorAll('.nw:not(.fp-opening-date)')){
    const m=date.textContent.match(new RegExp(`^(${d}{1,2})\\s*/\\s*(${d}{1,2})\\s*/\\s*(${d}{4})(?:\\s*م)?(\\s*)$`));
    if(!m)continue;
    const n=t=>Number(Array.from(t,c=>{const cp=c.codePointAt(0);return cp>=1776?cp-1776:cp>=1632?cp-1632:c}).join(''));
    const dt=new Date(Date.UTC(n(m[3]),n(m[2])-1,n(m[1])));
    if(dt.getUTCFullYear()!==n(m[3])||dt.getUTCMonth()!==n(m[2])-1||dt.getUTCDate()!==n(m[1]))continue;
    const next=date.nextSibling;
    if(next?.nodeType===3&&/^\s*م(?=\s|[،,.;؛\u2069]|$)/.test(next.data))next.data=next.data.replace(/^\s*م(?=\s|[،,.;؛\u2069]|$)/,'');
    date.classList.add('fp-opening-date');date.dir='rtl';
    const part=(value,dir='ltr')=>{const b=document.createElement('bdi');b.dir=dir;b.textContent=value;return b;};
    date.replaceChildren(part(m[1]),part(' / '),part(m[2]),part('/ '),part(m[3]),part('م','rtl'));
    if(m[4])date.after(document.createTextNode(m[4]));
   }
  }
 }
 paper._finTidyHeaders=tidyHeaders;
 function apply(){tidyHeaders();tidyOpening()}
 const observer=new MutationObserver(()=>{observer.disconnect();try{apply()}finally{observer.observe(paper,{childList:true,subtree:true})}});
 apply();observer.observe(paper,{childList:true,subtree:true});
 window.addEventListener('resize',apply);window.addEventListener('beforeprint',apply);
});

// Separate Finance typography controls, stored with the letter's other controls.
document.addEventListener('DOMContentLoaded',()=>{
 const $=id=>document.getElementById(id), panel=$('ffmt_b'),paper=$('fpaper');if(!panel||!paper||!window.FIN)return;
 const controls=[['ff_open_pt','حجم خط نص المقدمة (نقطة، فارغ = كما هو)'],['ff_header_pt','حجم خط بيانات أعلى الكتاب (نقطة، فارغ = كما هو)'],['ff_subject_pt','حجم خط الموضوع (نقطة، فارغ = كما هو)'],['ff_table_head_pt','حجم خط صف عناوين الجدول (نقطة، فارغ = كما هو)'],['ff_table_items_pt','حجم خط صفوف المفردات (نقطة، فارغ = كما هو)']];
 const style=document.createElement('style');style.textContent=`
 #fpaper .fin-local-prose,#fpaper .fin-local-prose *{font-size:var(--fin-prose-size)!important}
 #fpaper.fin-local-heading .fh,#fpaper.fin-local-heading .fh *,#fpaper.fin-local-heading .fto,#fpaper.fin-local-heading .fto *{font-size:var(--fin-header-size)!important}
 #fpaper.fin-local-subject .fsub,#fpaper.fin-local-subject .fsub *{font-size:var(--fin-subject-size)!important;white-space:normal!important;overflow-wrap:anywhere}
 #fpaper.fin-local-table-head table.c th{font-size:var(--fin-table-head-size)!important}
 #fpaper.fin-local-table-items table.c tr:not(.t) td,#fpaper.fin-local-table-items table.c tr:not(.t) td *{font-size:var(--fin-table-items-size)!important}`;document.head.append(style);
 let point;
 for(const [id,text] of controls){const row=document.createElement('div');row.className='row';const label=document.createElement('label');label.htmlFor=id;label.textContent=text;const input=document.createElement('input');input.id=id;input.type='number';input.min='8';input.max='22';input.step='.5';input.style.minWidth='0';label.style.flex='0 0 55%';row.append(label,input);point?.after(row);if(!point)($('ffsize')?.closest('.row')||panel.firstElementChild).after(row);point=row;input.addEventListener('input',apply)}
 function apply(){
  const size=id=>{const v=$(id)?.value;return v&&+v>=8&&+v<=22?v+'pt':''};
  const head=size('ff_header_pt'), prose=size('ff_open_pt'), subject=size('ff_subject_pt');
  paper.classList.toggle('fin-local-subject',!!subject);paper.style.setProperty('--fin-subject-size',subject);
  for(const [k,id] of [['table-head','ff_table_head_pt'],['table-items','ff_table_items_pt']]){const v=size(id);paper.classList.toggle('fin-local-'+k,!!v);paper.style.setProperty('--fin-'+k+'-size',v)}
  if(typeof paper._finTidyHeaders==='function')paper._finTidyHeaders();
  paper.classList.toggle('fin-local-heading',!!head);paper.style.setProperty('--fin-header-size',head);paper.style.setProperty('--fin-prose-size',prose);
  const body=$('fbody');if(!body)return;
  const lead=body.querySelector(':scope > .fsub');let el=lead?.nextElementSibling;
  const openingCount=(paper.querySelector('#fbody')?.querySelector(':scope > .fsub')&&document.getElementById('fnat')?.value==='kw'&&document.getElementById('fg_mode')?.value==='retire'&&document.getElementById('fg_prior_on')?.checked)?3:1;
  for(let i=0;i<=openingCount&&el?.classList.contains('fb')&&!el.classList.contains('fwords');i++,el=el.nextElementSibling)el.classList.toggle('fin-local-prose',!!prose);
 }
 const key='eos_fin_layout_default_v1', interim='eos_fin_print_default_v1';
 const formatIds=['ffont','ffsize','ffindr','ffindl','ffcw_b','ffcw_t','fftb','fftbi','ffhh','fffh','ffrh_h','ffrh_b','ffrh_t','ffpaper_r','ffpaper_l','ffjust',...controls.map(([id])=>id)];
 const read=k=>{try{const o=JSON.parse(localStorage.getItem(k)||'null');return o&&typeof o==='object'&&!Array.isArray(o)?o:null}catch{return null}};
 function saved(){const old=read(key),recent=read(interim);return old||recent?{...old,...recent}:null}
 $('fin-layout-save')?.parentElement.remove();
 const save=document.createElement('button'), restore=document.createElement('button'), status=document.createElement('div');
 for(const b of [save,restore])b.type='button';save.textContent='حفظ التنسيق كافتراضي';restore.textContent='استعادة التنسيق الافتراضي';save.id='fin-layout-save';restore.id='ff_use_default';status.className='note';status.setAttribute('role','status');const reset=document.createElement('button');reset.type='button';reset.id='fin-layout-reset';reset.textContent='الرجوع للتنسيق الأصلي';panel.append(save,restore,reset,status);
 function use(d=saved()){if(!d)return false;for(const id of formatIds)if(typeof d[id]==='string'&&$(id))$(id).value=d[id];window.fmtSet();for(const id of ['ffrh_h','ffpaper_r'])$(id)?.dispatchEvent(new Event('input',{bubbles:true}));window.fmtApply();FIN.r();apply();return true}
 save.onclick=()=>{try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(formatIds.map(id=>[id,$(id)?.value||'']))));localStorage.removeItem(interim);status.textContent='تم حفظ التنسيق الافتراضي في هذا المتصفح.'}catch{status.textContent='تعذر حفظ التنسيق الافتراضي.'}};
 restore.onclick=()=>{status.textContent=use()?'تمت استعادة التنسيق الافتراضي.':'لا يوجد تنسيق افتراضي محفوظ.'};
 reset.onclick=()=>{try{localStorage.removeItem(key);localStorage.removeItem(interim);use(Object.fromEntries(formatIds.map(id=>[id,''])));status.textContent='تم إلغاء التنسيق الافتراضي والرجوع للتنسيق الأصلي.'}catch{status.textContent='تعذر إلغاء التنسيق الافتراضي.'}};
 const load=FIN.loadData;FIN.loadData=function(d){if(d)for(const [id] of controls)$(id).value=d.full?.ctl?.[id]??'';const result=load.apply(this,arguments);apply();return result};
 new MutationObserver(apply).observe(paper,{childList:true});window.addEventListener('beforeprint',apply);const draft=read('app_draft_v1');if(location.hash==='#/fin'&&!(draft?.kind==='fin'&&draft?.fin))use();apply();
 const show=FIN.show;let entered=location.hash==='#/fin';window.addEventListener('hashchange',()=>{if(location.hash!=='#/fin')entered=false});FIN.show=function(){if(!entered){entered=true;if(!window.RECCUR)use()}return show.apply(this,arguments)};
});

// Lecturer award basis: preserve old records until the operator supplies and confirms basic pay.
document.addEventListener('DOMContentLoaded',()=>{
 const get=id=>document.getElementById(id), salary=get('sal'), cat=get('ecat'), label=get('lbl_sal');
 if(!salary||!cat||!label)return;
 const wording='آخر مرتب أساسي عند انتهاء الخدمة';
 const picker=document.createElement('select');picker.id='lec_basic_step';picker.setAttribute('aria-label',wording);salary.before(picker);
 const box=document.createElement('div');box.className='note';salary.after(box);
 const note=document.createElement('span'), choose=document.createElement('button'), confirmBasic=document.createElement('button');
 for(const b of [choose,confirmBasic])b.type='button';
 choose.textContent='إدخال آخر مرتب أساسي';confirmBasic.textContent='تأكيد المرتب الأساسي';box.append(note,choose,confirmBasic);
 const isLec=()=>cat.value==='lec';
 let loading=null;const active=()=>loading||curId||window.RECCUR;
 const legacy=()=>{const id=active();return id&&recAll().find(x=>x.id===id&&(x.form==='lec'||x.data?.ecat==='lec')&&x.data?.salaryBasis!=='last-basic')};
 let migration=null;
 function sync(){
  const on=isLec(), old=on&&legacy();
  if(!on||!old||migration?.id!==active())migration=null;
  const editing=!!migration, confirmed=editing&&migration.confirmed===salary.value;
  picker.hidden=!on||(old&&!editing);box.hidden=!old;salary.readOnly=old&&!editing;
  choose.hidden=!old||editing;confirmBasic.hidden=!editing||confirmed;
  note.textContent=!old?'':!editing?'سجل سابق: المبلغ محفوظ كما أُدخل في الخانة القديمة للمفردات. لتحديث السجل، أدخل آخر مرتب أساسي وأكّده.':confirmed?'تم تأكيد المرتب الأساسي. احفظ لتطبيقه على السجل.':'أدخل آخر مرتب أساسي وأكّده قبل حفظ التعديل.';
  if(on&&(!old||editing)){
   const steps=FIN.RANKS.find(x=>x.name===get('rank').value)?.L?.basic;
   const key=steps?.join(',')||'';
   if(picker.dataset.steps!==key){const values=steps?Array.from({length:Math.floor((steps[1]-steps[0])/steps[2])+1},(_,i)=>String(steps[0]+steps[2]*i)):[];picker.replaceChildren(new Option('— يدوي —',''),...values.map(v=>new Option(v,v)));picker.dataset.steps=key;}
   const v=salary.value===''?'':String(Number(salary.value));picker.value=v;if(picker.selectedIndex<0)picker.value='';
   label.textContent=wording+' (د.ك)';label.htmlFor=picker.id;
   const line=get('paper').querySelector('.l8'), first=line?.firstChild;
   if(first?.nodeType===3)first.textContent=first.textContent.replace('إجمالي مفردات المرتب (بدون بدل السكن) عند انتهاء الخدمة',wording);
  }else label.htmlFor=salary.id;
  salary.hidden=!picker.hidden&&!!picker.value;
  const chip=get('ec_sal');if(chip?.firstChild?.nodeType===3)chip.firstChild.textContent=(on&&old&&!editing?'إجمالي مفردات المرتب':'آخر مرتب أساسي')+': ';
 }
 const recalc=()=>salary.dispatchEvent(new Event('input',{bubbles:true}));
 picker.addEventListener('change',()=>{salary.value=picker.value;recalc();if(!picker.value)salary.focus()});
 choose.onclick=()=>{migration={id:active(),confirmed:null};salary.value='';recalc();salary.focus()};
 confirmBasic.onclick=()=>{if(!migration||!(Number(salary.value)>0))return say('أدخل آخر مرتب أساسي صحيح أولاً');migration.confirmed=salary.value;sync()};
 const oldRender=window.render;window.render=function(){const old=isLec()&&legacy();if(old&&migration?.id!==active()){const saved=old.data?.full?.ctl?.sal??old.data?.sal??'';salary.value=saved}const r=oldRender.apply(this,arguments);sync();return r};
 const oldLoad=window.recLoad;window.recLoad=function(id){migration=null;loading=id;try{return oldLoad.apply(this,arguments)}finally{loading=null;sync()}};
 const oldNew=window.recNew;window.recNew=function(){migration=null;const r=oldNew.apply(this,arguments);sync();return r};
 const oldData=window.recData;window.recData=function(){const d=oldData.apply(this,arguments);if(isLec()&&(!legacy()||migration?.confirmed===salary.value))d.salaryBasis='last-basic';return d};
 for(const key of ['recSave','recUpdate','recSaveNew','goFin']){
  const old=window[key];if(typeof old!=='function')continue;
  window[key]=function(){if(isLec()&&legacy()&&(!migration||migration.confirmed!==salary.value)){say('أكّد آخر مرتب أساسي قبل حفظ أو تحويل هذا السجل السابق');return}const r=old.apply(this,arguments);sync();return r};
 }
 for(const [id,fn] of [['esupd','recUpdate'],['esnew','recSave']]){const b=get(id);if(b)b.onclick=()=>window[fn]()}
 const done=get('esdone');if(done){const old=done.onclick;done.onclick=function(){if(isLec()&&legacy())return window.recNew();return old?.apply(this,arguments)}}
 sync();
});

// ===== قائمة خطوات المرتب الأساسي لنماذج صرف المكافأة (هيئة تدريس ومساندة حاليون) مع إبقاء الإدخال اليدوي؛ فترة ما قبل 1/9/2006 ونموذج المحاضرين كما هما دون تغيير =====
document.addEventListener('DOMContentLoaded',()=>{
 const get=id=>document.getElementById(id), salary=get('sal'), cat=get('ecat');
 if(!salary||!cat||get('eos_salary_step'))return;
 // Preserve existing salary input IDs and numeric values for old records, formulas and printing.
 window.eosBasicSalarySteps=function(rank){const key=n=>String(n).replaceAll('"','');const r=(window.FIN?.RANKS||[]).find(x=>key(x.name)===key(rank));const a=r?.L?.basic;if(!a)return [];return Array.from({length:Math.floor((a[1]-a[0])/a[2])+1},(_,i)=>String(a[0]+i*a[2]));};
 const pdate=t=>{const m=String(t||'').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);return m?Date.UTC(+m[3],+m[2]-1,+m[1]):null};
 const picker=document.createElement('select');picker.id='eos_salary_step';picker.setAttribute('aria-label','خطوة الراتب الأساسي');salary.insertAdjacentElement('beforebegin',picker);
 function salaryPickerSync(){
  const c=cat.value;if(c==='lec'){picker.hidden=true;return}
  const r=get('rank')?.value||'';
  const end=pdate(get('end')?.value),old=c==='fac'&&end&&end<Date.UTC(2006,8,1);
  const choices=old?[]:window.eosBasicSalarySteps(r);
  const key=choices.join(',');if(picker.dataset.steps!==key){picker.replaceChildren(new Option('— يدوي —',''),...choices.map(v=>new Option(v,v)));picker.dataset.steps=key}
  picker.hidden=!choices.length;const value=salary.value;picker.value=value!==''&&choices.includes(String(Number(value)))?String(Number(value)):'';salary.hidden=!!picker.value&&!picker.hidden;
 }
 picker.addEventListener('change',()=>{salary.value=picker.value;salary.dispatchEvent(new Event('input',{bubbles:true}));if(!picker.value)salary.focus()});
 const r0=window.render;window.render=function(){const o=r0.apply(this,arguments);try{salaryPickerSync()}catch(e){}return o};
 salaryPickerSync();
});

// Historical KU faculty steps, salary-table scan pp. 16, 17 and 19.
document.addEventListener('DOMContentLoaded',()=>{
 const get=id=>document.getElementById(id), salary=get('sal'), salary1=get('sal1');
 const picker=get('eos_salary_step');if(!salary||!salary1||!picker||get('eos_salary1_step'))return;
 const table={'أستاذ مساعد':[460,620],'أستاذ مشارك':[590,750],'أستاذ':[720,880]}, cutoff=Date.UTC(2006,8,1);
 const first=document.createElement('select');first.id='eos_salary1_step';first.setAttribute('aria-label','خطوة الراتب الأساسي للفترة الأولى');salary1.before(first);
 const manual=new WeakMap();
 picker.addEventListener('change',()=>{manual.set(salary,!picker.value)},true);
 first.addEventListener('change',()=>{manual.set(salary1,!first.value);salary1.value=first.value;salary1.dispatchEvent(new Event('input',{bubbles:true}));if(!first.value)salary1.focus()});
 function apply(p,input,choices){
  const key=choices.join(',');if(p.dataset.steps!==key){p.replaceChildren(new Option('— يدوي —',''),...choices.map(v=>new Option(v,v)));p.dataset.steps=key}
  p.hidden=!choices.length;const v=input.value;const sel=!manual.get(input)&&v!==''&&choices.includes(String(Number(v)))?String(Number(v)):'';
  p.value=sel;input.hidden=!!sel&&!p.hidden;
 }
 function sync(){
  const c=get('ecat').value, end=parseD(get('end').value)?.d, old=end&&+end<cutoff;
  const r=table[String(get('rank').value).replaceAll('"','').trim()], steps=r?Array.from({length:9},(_,i)=>String(r[0]+i*20)):[];
  if(c==='fac'&&old)apply(picker,salary,steps);
  if(c==='sup'&&old)apply(picker,salary,[]);
  const two=get('g_sal1').style.display!=='none';apply(first,salary1,c==='fac'&&two?steps:[]);
 }
 const orig=window.render;window.render=function(){const result=orig.apply(this,arguments);sync();return result};
 sync();
});

// Use the same support salary options for every service-end date. The salary input and formula stay unchanged.
document.addEventListener('DOMContentLoaded',()=>{
 const get=id=>document.getElementById(id), picker=get('eos_salary_step'), salary=get('sal');
 if(!picker||!salary)return;
 const cutoff=Date.UTC(2006,8,1), render=window.render;
 function sync(){
  if(get('ecat').value!=='sup'||!(parseD(get('end').value)?.d<cutoff))return;
  const choices=window.eosBasicSalarySteps(get('rank').value), key=choices.join(',');
  if(picker.dataset.steps!==key){picker.replaceChildren(new Option('— يدوي —',''),...choices.map(v=>new Option(v,v)));picker.dataset.steps=key}
  picker.hidden=!choices.length;
  const value=salary.value;
  picker.value=value!==''&&choices.includes(String(Number(value)))?String(Number(value)):'';
  salary.hidden=!!picker.value&&!picker.hidden;
 }
 window.render=function(){const result=render.apply(this,arguments);sync();return result};
 sync();
});

/* Suppress commas at visual line edges in the Finance output only. */
document.addEventListener('DOMContentLoaded',()=>{
 const paper=document.getElementById('fpaper');if(!paper)return;
 const style=document.createElement('style');style.textContent='#fpaper .finance-edge-comma{visibility:hidden!important}';document.head.append(style);
 let frame=0;
 const isComma=c=>c==='،'||c===',';
 function measure(root){
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];let text;
  while((text=walker.nextNode()))if(text.parentElement&&!text.parentElement.closest('.finance-comma,script,style'))nodes.push(text);
  for(const node of nodes){if(!/[،,]/.test(node.data))continue;const f=document.createDocumentFragment();for(const chunk of node.data.split(/([،,])/)){if(!chunk)continue;if(isComma(chunk)){const mark=document.createElement('span');mark.className='finance-comma';mark.textContent=chunk;f.append(mark)}else f.append(document.createTextNode(chunk));}node.replaceWith(f)}
  const commas=[...root.querySelectorAll('.finance-comma')];if(!commas.length)return;
  const lines=[];const range=document.createRange();const scan=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  function lineFor(rect){const y=(rect.top+rect.bottom)/2;return lines.find(l=>Math.abs(l.y-y)<Math.max(3,rect.height*.27))||lines[lines.push({y,left:Infinity,right:-Infinity,commas:[]})-1]}
  while((text=scan.nextNode())){
   const parent=text.parentElement;if(!parent)continue;
   if(parent.classList.contains('finance-comma')){const r=parent.getBoundingClientRect();if(r.width&&r.height)lineFor(r).commas.push([parent,r]);continue;}
   for(const m of text.data.matchAll(/\S+/gu)){range.setStart(text,m.index);range.setEnd(text,m.index+m[0].length);for(const r of range.getClientRects()){if(!r.height||!r.width)continue;const l=lineFor(r);l.left=Math.min(l.left,r.left);l.right=Math.max(l.right,r.right);}}
  }
  for(const l of lines)for(const [mark,r] of l.commas)mark.classList.toggle('finance-edge-comma',!(l.left<r.left-.25&&l.right>r.right+.25));
 }
 function apply(){observer.disconnect();try{for(const root of paper.querySelectorAll('#fbody > .fb:not(.fsub):not(.fwords),#fbody > .fa'))measure(root)}finally{observer.observe(paper,{childList:true,subtree:true,characterData:true});}}
 function queue(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;apply()});}
 const observer=new MutationObserver(queue);observer.observe(paper,{childList:true,subtree:true,characterData:true});new ResizeObserver(queue).observe(paper);window.addEventListener('resize',queue);document.fonts?.ready.then(queue);const print=matchMedia('print');print.addEventListener('change',apply);window.addEventListener('beforeprint',apply);window.addEventListener('afterprint',queue);queue();
});

// Optional per-letter room for a handwritten signature above the Finance subject.
document.addEventListener('DOMContentLoaded',()=>{
 const $=id=>document.getElementById(id),paper=$('fpaper'),line=$('fdaj')?.closest('.row');
 if(!paper||!line||!window.FIN)return;
 const row=document.createElement('div');row.className='row noprint';row.style.cssText='flex-wrap:wrap;gap:6px';
 const label=document.createElement('label');label.htmlFor='ff_signature_gap';label.textContent='مساحة التوقيع فوق الموضوع (مم)';
 const input=document.createElement('input');input.type='number';input.id=label.htmlFor;input.min='0';input.max='50';input.step='5';input.value='0';input.style.cssText='width:70px;min-width:0;flex:0 0 70px';
 const more=document.createElement('button'),reset=document.createElement('button');more.type=reset.type='button';more.textContent='+ زيادة المسافة';reset.textContent='بدون زيادة';
 row.append(label,input,more,reset);line.after(row);
 const mm=()=>Math.min(50,Math.max(0,Number(input.value)||0));
 const apply=()=>{const subject=paper.querySelector('#fbody > .fsub');if(!subject)return;const value=mm();if(value)subject.style.paddingBlockStart=value+'mm';else subject.style.removeProperty('padding-block-start');};
 function change(){apply();window.FIN.sd();}
 input.addEventListener('input',change);input.addEventListener('change',()=>{input.value=String(mm());change()});
 for(const [button,next] of [[more,()=>Math.min(50,mm()+5)],[reset,()=>0]])button.addEventListener('click',()=>{input.value=String(next());input.dispatchEvent(new Event('input',{bubbles:true}));});
 const load=FIN.loadData;FIN.loadData=function(data){if(data)input.value=String(Math.min(50,Math.max(0,Number(data.full?.ctl?.[input.id])||0)));const result=load.apply(this,arguments);apply();return result;};
 new MutationObserver(apply).observe(paper,{subtree:true,childList:true});window.addEventListener('beforeprint',apply);apply();
});
