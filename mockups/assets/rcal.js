// Week calendar shared by New requests (jobs.html) and Updates (updates.html):
// order cards inside a day (email received / start time) and filter by state.
// Cards are .rq inside .col2 .body; side rows are .attn > a and .stack .list > a.
function rcalOrder(o){
  const cards=[...document.querySelectorAll('.rq')];
  cards.forEach((c,i)=>{c.dataset.rcvIdx=i;const m=(c.querySelector('.ask')?.textContent||'').match(/(\d{2}):(\d{2})\s*$/);
    c.dataset.start=m?m[1]+':'+m[2]:'';const ord=c.querySelector('.ord');ord.dataset.n=ord.textContent;
    const st=document.createElement('span');st.className='stt';st.textContent=m?'▶ '+c.dataset.start:'▶ time TBC';c.querySelector('.rcv').after(st)});
  function order(mode){document.body.classList.toggle('by-start',mode==='start');
    const cols=new Set(cards.map(c=>c.parentElement));
    cols.forEach(col=>{const list=[...col.querySelectorAll(':scope > .rq')];
      list.sort((a,b)=>mode==='start'?((a.dataset.start||'99')<(b.dataset.start||'99')?-1:(a.dataset.start||'99')>(b.dataset.start||'99')?1:a.dataset.rcvIdx-b.dataset.rcvIdx):a.dataset.rcvIdx-b.dataset.rcvIdx);
      const anchor=list.length?list[list.length-1].nextSibling:null;list.forEach(c=>col.insertBefore(c,anchor));});
    document.querySelectorAll('#orderSeg button').forEach(b=>b.classList.toggle('on',b.dataset.o===mode));
    try{localStorage.setItem(o.key+'Order',mode)}catch(e){}}
  document.getElementById('orderSeg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)order(b.dataset.o)});
  let saved='rcv';try{saved=localStorage.getItem(o.key+'Order')||'rcv'}catch(e){}if(saved==='start')order('start');
}

function rcalStates(o){
  const cards=[...document.querySelectorAll('.rq')],stOf=c=>c.querySelector('.cl .state')?.textContent.trim()||'';
  const byClient={};cards.forEach(c=>{byClient[c.querySelector('.cl').firstChild.textContent.trim()]=stOf(c)});
  const sideRows=[...document.querySelectorAll('.attn > a, .stack .list > a')];
  sideRows.forEach(r=>{const t=r.textContent;const k=Object.keys(byClient).find(n=>t.includes(n));r.dataset.st=k?byClient[k]:''});
  document.querySelectorAll('#stFilter button').forEach(b=>{const n=b.dataset.st?cards.filter(c=>stOf(c)===b.dataset.st).length:cards.length;b.querySelector('em').textContent=n});
  document.querySelectorAll('.col2').forEach(col=>{const p=col.querySelector('.dh .p');if(p)p.dataset.lab=p.textContent.replace(/\s*·\s*\d+$/,'');
    const b=col.querySelector('.body');if(b)b.insertAdjacentHTML('beforeend','<div class="empty-day" hidden>'+(o.empty||'Nothing')+'</div>')});
  let cur='';
  function apply(st){cur=st;
    const cards=[...document.querySelectorAll('.rq')];
    document.querySelectorAll('#stFilter button').forEach(b=>{const n=b.dataset.st?cards.filter(c=>stOf(c)===b.dataset.st).length:cards.length;b.querySelector('em').textContent=n});
    const sideRows=[...document.querySelectorAll('.attn > a, .stack .list > a')];
    cards.forEach(c=>c.hidden=!!st&&stOf(c)!==st);
    sideRows.forEach(r=>r.hidden=!!st&&r.dataset.st!==st);
    document.querySelectorAll('.col2').forEach(col=>{const vis=[...col.querySelectorAll('.rq')].filter(c=>!c.hidden).length,p=col.querySelector('.dh .p');
      if(p&&p.dataset.lab!=='Past')p.textContent=p.dataset.lab+' · '+vis;col.querySelector('.empty-day')?.toggleAttribute('hidden',vis>0)});
    [document.querySelector('.attn'),document.querySelector('.stack .list')].forEach(box=>{if(!box)return;let e=box.querySelector(':scope > .side-empty');if(!e){e=document.createElement('div');e.className='side-empty';box.appendChild(e)}
      const vis=box.querySelectorAll(':scope > a:not([hidden])').length;e.hidden=vis>0;e.textContent='Nothing for '+(st||'any state')+' this week ✓'});
    const n=document.querySelectorAll('.attn > a:not([hidden])').length,an=document.getElementById('attnN');if(an)an.textContent=o.attnText?o.attnText(n):n+' date'+(n===1?'':'s');
    document.querySelectorAll('#stFilter button').forEach(b=>b.classList.toggle('on',b.dataset.st===st));
    try{localStorage.setItem(o.key+'State',st)}catch(e){}}
  window.rcalRefresh=()=>apply(cur);
  document.getElementById('stFilter').addEventListener('click',e=>{const b=e.target.closest('button');if(b)apply(b.dataset.st)});
  let saved='';try{saved=localStorage.getItem(o.key+'State')||''}catch(e){}apply(saved);
}

function initRcal(o){rcalOrder(o);rcalStates(o)}
