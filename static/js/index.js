/* All interactions run locally; no third-party trackers or CDN dependencies. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const nav = $('nav-links');
  const toggle = document.querySelector('.nav-toggle');
  function closeMenu() { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded','false'); }
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });

  const data = window.SEMDINO_RESULTS;
  const task = $('task-select'), ds = $('dataset-select'), metric = $('metric-select'), sort = $('sort-select');
  const chart = $('chart-bars'), summary = $('chart-summary');
  function fillSelect(el, values, selected) {
    el.replaceChildren(...values.map(v => new Option(v, v, false, v === selected)));
  }
  function drawChart() {
    const record = data[task.value];
    const i = record.datasets.indexOf(ds.value) * record.metrics.length + record.metrics.indexOf(metric.value);
    let rows = record.rows.map(([name,values]) => ({name,score:values[i]}));
    const ranked = [...rows].sort((a,b)=>b.score-a.score);
    const ours = rows.find(r=>r.name.startsWith('SemDINO'));
    const rank = 1 + rows.filter(r=>r.score>ours.score).length;
    if(sort.value === 'rank') rows = ranked;
    summary.textContent = `${ds.value} · ${metric.value} — SemDINO: ${ours.score.toFixed(2)}% · Rank ${rank} of ${rows.length}`;
    chart.replaceChildren(...rows.map(r => {
      const row = document.createElement('div');
      row.className = 'chart-row' + (r.name.startsWith('SemDINO')?' is-ours':'') + (r.score === ranked[0].score?' is-best':'');
      row.setAttribute('aria-label',`${r.name}: ${r.score.toFixed(2)} percent`);
      const name = document.createElement('span'); name.className='bar-name'; name.textContent=r.name; name.title=r.name;
      const track=document.createElement('div');track.className='bar-track';track.setAttribute('aria-hidden','true');
      const fill=document.createElement('div');fill.className='bar-fill';fill.style.width=`${Math.max(0,Math.min(100,r.score))}%`;track.append(fill);
      const value=document.createElement('span');value.className='bar-value';value.textContent=r.score.toFixed(2);
      row.append(name,track,value);return row;
    }));
  }
  task.addEventListener('change', () => {
    const record = data[task.value];
    fillSelect(ds,record.datasets,record.datasets[0]);
    fillSelect(metric,record.metrics,task.value==='SCD'?'Fscd':'F1');drawChart();
  });
  [ds,metric,sort].forEach(el=>el.addEventListener('change',drawChart));
  drawChart();

  // Accessible tabs support keyboard navigation as well as taps/clicks.
  const tabs = [...document.querySelectorAll('.gallery-tabs [role=tab]')];
  function activateTab(tab, focus=false) {
    tabs.forEach(t=>{
      const on=t===tab;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;
      $(t.getAttribute('aria-controls')).hidden=!on;
    });
    if(focus)tab.focus();
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>activateTab(tab));
    tab.addEventListener('keydown',e=>{
      let n;
      if(e.key==='ArrowRight')n=(i+1)%tabs.length;
      else if(e.key==='ArrowLeft')n=(i+tabs.length-1)%tabs.length;
      else if(e.key==='Home')n=0;
      else if(e.key==='End')n=tabs.length-1;
      else return;
      e.preventDefault();activateTab(tabs[n],true);
    });
  });

  // Native dialog gives keyboard focus management, Escape, and full-size figure inspection.
  const dialog=$('image-dialog'), img=$('dialog-image');
  let scale=1, trigger=null;
  function setScale(n){scale=Math.min(4,Math.max(1,n));img.style.width=`${scale*100}%`;$('zoom-out').disabled=scale<=1;$('zoom-in').disabled=scale>=4;}
  document.querySelectorAll('.zoomable').forEach(button=>button.addEventListener('click',()=>{
    trigger=button;img.src=button.dataset.full;img.alt=button.dataset.caption;
    $('dialog-caption').textContent=button.dataset.caption;
    $('open-original').href=button.dataset.full;
    if(typeof dialog.showModal !== 'function'){window.open(button.dataset.full,'_blank','noopener');return;}
    setScale(1);dialog.showModal();document.body.classList.add('body-dialog-open');
    dialog.querySelector('.dialog-scroll').scrollTo(0,0);$('dialog-close').focus();
  }));
  $('dialog-close').addEventListener('click',()=>dialog.close());
  $('zoom-in').addEventListener('click',()=>setScale(scale+.5));
  $('zoom-out').addEventListener('click',()=>setScale(scale-.5));
  $('zoom-reset').addEventListener('click',()=>setScale(1));
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  dialog.addEventListener('close',()=>{document.body.classList.remove('body-dialog-open');if(trigger)trigger.focus();});

  $('copy-bib').addEventListener('click',async()=>{
    const text=$('bibtex-code').textContent;
    try {
      if(navigator.clipboard && window.isSecureContext)await navigator.clipboard.writeText(text);
      else {
        const t=document.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();
        const ok=document.execCommand('copy');t.remove();if(!ok)throw new Error('Clipboard denied');
      }
      $('copy-status').textContent='BibTeX copied.';
    } catch(e){
      const range=document.createRange();range.selectNodeContents($('bibtex-code'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
      $('copy-status').textContent='BibTeX selected. Copy manually, or download the .bib file.';
    }
  });
})();
