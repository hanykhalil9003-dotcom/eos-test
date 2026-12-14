(()=>{
'use strict';
const $=id=>document.getElementById(id), root=$('hlist');if(!root||typeof APP!=='object'||$('records-search'))return;
const el=(tag,txt)=>{const e=document.createElement(tag);if(txt!=null)e.textContent=txt;return e};
const style=el('style','\n@media screen{\n#records-search{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:14px 0;color:#153d7c;font-weight:700}\n#records-search input{max-width:100%;flex:1;min-width:min(210px,100%);box-sizing:border-box}\n#hlist .rs-section{margin:15px 0 22px;border-radius:14px;border:1px solid #dce5f3;background:#fff;overflow:hidden}\n#hlist .rs-section h4{margin:0;padding:11px 13px;background:#eaf1fb;color:#153d7c;font-size:calc(16px*var(--ufs,1))}\n#hlist .rs-table{width:100%;border-collapse:collapse;table-layout:fixed;text-align:right;color:#25385a}\n#hlist .rs-table th,#hlist .rs-table td{padding:8px 9px;border-bottom:1px solid #e8eef6;overflow-wrap:anywhere;text-align:right;vertical-align:middle}\n#hlist .rs-table th{background:#f5f8fc;font-size:.88em}\n#hlist .rs-table th:first-child{width:2.1em}#hlist .rs-table th:nth-child(2){width:6em}#hlist .rs-table th:last-child{width:11em}\n#hlist .rs-table td:nth-child(2){font-variant-numeric:tabular-nums}\n#hlist .rs-table .rs-name{background:none;color:#153d7c;text-align:right;text-decoration:underline;padding:0;border:0;font-weight:700;font:inherit}\n#hlist .rs-table .note{display:block;padding:0;margin:3px 0 0}\n#hlist .rs-actions{display:flex;flex-wrap:wrap;gap:4px}\n#hlist .rs-actions button{padding:4px 8px;margin:0;font-size:.82em;border-radius:7px}\n#hlist .rs-actions .rdel{background:#a52626}\n#hlist .rs-empty{padding:10px 12px}\n@media(max-width:580px){#hlist .rs-table th,#hlist .rs-table td{padding:6px 4px}#hlist .rs-table th:nth-child(2){width:4em}#hlist .rs-table th:last-child{width:5em}#hlist .rs-table th:first-child{width:1.65em}}\n}\n');document.head.append(style);
const field=el('label','بحث في السجلات');field.id='records-search';const search=el('input');search.type='search';search.placeholder='الاسم أو رقم الموظف';field.append(search);root.before(field);
const norm=s=>String(s??'').trim().toLowerCase().replace(/[٠-٩۰-۹]/g,ch=>String(ch.charCodeAt(0)%16));
const name=x=>x.data?.name||x.data?.v?.fname||x.data?.full?.ctl?.fname||'بدون اسم';
const number=x=>x.data?.empno||x.data?.v?.fempno||x.data?.full?.ctl?.fempno||'';
const type=x=>x.form||'eos';const groupKey=x=>type(x)+'|'+(number(x)||name(x));
const action=(txt,act,id)=>{const b=el('button',txt);b.type='button';if(act){b.dataset.act=act;b.dataset.id=String(id);b.className='r'+act;}return b};
function draw(){
 const all=recAll().filter(x=>x&&x.data), active=all.filter(x=>!x.arch), archived=all.filter(x=>x.arch), arc=window.RECTAB==='arch';
 const scope=arc?archived:active;
 const badge=$('recbadge');if(badge){badge.textContent=active.length;badge.style.display=active.length?'':'none'}
 const tabs=el('div');tabs.className='rtabs';
 for(const [key,label,items] of [['act','النشطة',active],['arch','المؤرشفة',archived]]){
  const t=action(label+' ('+items.length+')');t.dataset.tab=key;t.classList.toggle('on',(key==='arch')===arc);t.setAttribute('aria-pressed',String((key==='arch')===arc));tabs.append(t);
 }
 root.replaceChildren(tabs);
 const q=norm(search.value), groups=new Map();
 for(const x of all){const k=groupKey(x);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x)}
 for(const g of groups.values())g.sort((a,b)=>a.t-b.t);
 for(const [heading,isFinance] of [['نماذج احتساب مكافأة نهاية الخدمة',false],['كتب المالية',true]]){
  const records=scope.filter(x=>(type(x)==='fin')===isFinance);
  const shown=records.map((x,i)=>[x,i+1]).filter(([x])=>!q||norm(name(x)).includes(q)||norm(number(x)).includes(q));
  const section=el('section');section.className='rs-section';section.dataset.category=isFinance?'fin':'eos';section.append(el('h4',heading+' ('+records.length+')'));
  if(!shown.length){const p=el('div',q?'لا توجد نتائج مطابقة':'لا توجد سجلات في هذا القسم');p.className='rs-empty';section.append(p);root.append(section);continue}
  const table=el('table');table.className='rs-table';table.dir='rtl';table.setAttribute('aria-label',heading);
  const hr=table.createTHead().insertRow();for(const label of ['م','رقم الموظف','الاسم','الإجراءات']){const th=el('th',label);th.scope='col';hr.append(th)}
  const body=table.createTBody();
  for(const [x,i] of shown){
   const r=body.insertRow();r.insertCell().textContent=i;
   const n=r.insertCell(),digits=el('bdi',number(x)||'–');n.append(digits);
   const desc=r.insertCell(), nameBtn=action(name(x)), go=action('فتح');nameBtn.className='rs-name';
   nameBtn.onclick=go.onclick=()=>APP.open(x.id);
   const date=t=>{const d=new Date(t);return Number.isNaN(d.getTime())?'':d.toLocaleDateString('en-GB')+' '+d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})};
   const g=groups.get(groupKey(x)), note=el('span',[APP.names[type(x)]||'',x.amt!=null?Number(x.amt).toFixed(3)+' د.ك':'',date(x.t),'نسخة '+(g.indexOf(x)+1)+(g.length>1?' من '+g.length:''),x.upd?'عُدّل '+date(x.upd):'',window.RECCUR==x.id?'مفتوح الآن':''].filter(Boolean).join(' · '));
   note.className='note';desc.append(nameBtn,note);
   const acts=el('div');acts.className='rs-actions';acts.append(go,action(arc?'استعادة':'أرشفة',arc?'res':'arc',x.id),action('حذف','del',x.id));r.insertCell().append(acts);
  }
  section.append(table);root.append(section);
 }
}
APP.home=draw;search.addEventListener('input',draw);draw();
})();
(()=>{const local=document.currentScript;if(!local)return;const s=document.createElement('script');s.src=new URL('eos-outer-nav-v1.js',local.src).href;document.head.append(s)})();
