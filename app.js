const programs = window.OS_PROGRAMS || [];
const nav = document.getElementById('side-nav');
const list = document.getElementById('program-list');
const panel = document.getElementById('code-panel');
const search = document.getElementById('search');
const count = document.getElementById('program-count');
const crumb = document.getElementById('crumb-current');
const toast = document.getElementById('toast');
let activeId = programs[0]?.id || null;
let activeFilter = 'ALL';
let toastTimer;

function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function getVisible(){
 const q=search.value.trim().toLowerCase();
 return programs.filter(p=>(activeFilter==='ALL'||p.language===activeFilter)&&(!q||[p.title,p.code,p.description,p.language,p.source].join(' ').toLowerCase().includes(q)));
}
function renderNav(){
 nav.innerHTML=programs.map(p=>`<button class="nav-item ${p.id===activeId?'active':''}" data-id="${p.id}"><span class="nav-code">${p.code}</span><span>${esc(p.title)}</span></button>`).join('');
 nav.querySelectorAll('[data-id]').forEach(b=>b.addEventListener('click',()=>selectProgram(b.dataset.id,true)));
}
function renderList(){
 const visible=getVisible();
 count.textContent=String(visible.length).padStart(2,'0');
 if(!visible.some(p=>p.id===activeId) && visible.length) activeId=visible[0].id;
 list.innerHTML=visible.length?visible.map(p=>`<button class="program-card ${p.id===activeId?'active':''}" data-id="${p.id}"><span class="program-code">${p.code}</span><span class="program-info"><b>${esc(p.title)}</b><small>${esc(p.language)} · ${p.source.split('\n').length} lines</small></span><span class="card-arrow">›</span></button>`).join(''):`<div class="no-results">No matching practicals or programs found.<br>Try another search.</div>`;
 list.querySelectorAll('[data-id]').forEach(b=>b.addEventListener('click',()=>selectProgram(b.dataset.id)));
 renderNav();
 renderPanel();
}
function renderPanel(){
 const p=programs.find(x=>x.id===activeId);
 if(!p){panel.innerHTML='<div class="empty-state"><div class="empty-glyph">{ }</div><h3>Select a practical</h3><p>Choose any item from the index to open its code here.</p></div>';return;}
 const lines=p.source.split('\n').map(line=>`<span class="code-line">${esc(line)||' '}</span>`).join('');
 panel.innerHTML=`<div class="code-head"><div class="code-title"><div class="eyebrow">PRACTICAL ${String(p.order).padStart(2,'0')} · ${esc(p.code)}</div><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p></div><div class="code-actions"><span class="lang-chip">${esc(p.language)}</span><button class="copy-btn" id="copy-btn">Copy code ↗</button></div></div><div class="code-meta"><span>${esc(p.file)}</span><span>${p.source.split('\n').length} LINES</span></div><div class="code-wrap"><pre><code>${lines}</code></pre></div><div class="code-foot"><span><b>REVISION NOTE</b> · Source code from your uploaded OS Lab ZIP</span><span>SELECT · COPY · PRACTICE</span></div>`;
 document.getElementById('copy-btn').addEventListener('click',()=>copyCode(p));
 crumb.textContent=p.code;
}
function selectProgram(id,scroll=false){activeId=id;renderList();if(scroll&&window.innerWidth<=760){document.getElementById('sidebar').classList.remove('open');}if(scroll)document.getElementById('collection').scrollIntoView({behavior:'smooth',block:'start'});}
async function copyCode(p){
 try{await navigator.clipboard.writeText(p.source);}
 catch(e){const ta=document.createElement('textarea');ta.value=p.source;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();}
 toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),1800);
}
search.addEventListener('input',renderList);
document.querySelectorAll('.filter-btn').forEach(b=>b.addEventListener('click',()=>{activeFilter=b.dataset.filter;document.querySelectorAll('.filter-btn').forEach(x=>x.classList.toggle('active',x===b));renderList();}));
document.getElementById('menu-btn').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
document.addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement!==search){e.preventDefault();search.focus();}if(e.key==='Escape'){document.getElementById('sidebar').classList.remove('open');search.blur();}});
renderList();
