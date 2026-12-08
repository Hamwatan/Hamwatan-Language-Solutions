
/* v13: pages routed by hash */
(function(){
  var PAGE_OF={'work-join':'career',mission:'home',track:'price',privacy:'contact',terms:'contact',refunds:'contact',access:'contact',hero:'home',demo:'home',features:'home',process:'price',documents:'price',services:'services',dates:'price',order:'price',shipping:'price',interpreting:'hire',partners:'partnership',reviews:'partnership',contact:'contact',support:'contact',faq:'contact'};
  var PAGES=['translate','ondemand','home','price','hire','partnership','career','contact','quote','shop','blog','map','policy'];
  function show(p,anchor){
    document.querySelectorAll('section[data-page]').forEach(function(s){ s.hidden = s.getAttribute('data-page')!==p; });
    document.querySelectorAll('nav.main a').forEach(function(a){ a.classList.toggle('cur', a.getAttribute('data-page')===p); });
    if(anchor){ var el=document.getElementById(anchor); if(el) el.scrollIntoView({block:'start'}); }
    else window.scrollTo({top:0,behavior:'auto'});
  }
  var CLEAN_OF={home:'index.html',services:'services.html',price:'price.html',hire:'interpretation.html',translate:'translation.html',ondemand:'on-demand.html',partnership:'partners.html',career:'career.html',contact:'contact.html',quote:'quote.html',shop:'shop.html',blog:'blog.html',map:'map.html',policy:'policy.html'};
  function route(){
    var seg=location.pathname.split('/').pop()||'index.html'; if(seg.indexOf('.')<0) seg+='.html'; var base=seg;
    var h=(location.hash||'').replace('#','').replace(/^\//,'');
    if(Object.prototype.hasOwnProperty.call(CLEAN_OF,h) && CLEAN_OF[h]!==base){ location.replace(CLEAN_OF[h]); return; }
    var pathPage=''; for(var k in CLEAN_OF){ if(CLEAN_OF[k]===base) pathPage=k; }
    if(pathPage && !h){ show(pathPage); return; }
    if(h.indexOf('svc/')===0){ show('translate'); return; }
    if(!h||h==='top'){ show('home'); return; }
    if(PAGES.indexOf(h)>-1){ show(h); return; }
    if(PAGE_OF[h]){ show(PAGE_OF[h], h); return; }
    show('home');
  }
  window.addEventListener('hashchange',route);
  route();
})();

/* v15: translators: colourful 2D orbit, slow */
(function(){
  var cv=document.getElementById('sph'); if(!cv) return;
  var ctx=cv.getContext('2d'), DPR=Math.min(window.devicePixelRatio||1,2), W=0,H=0;
  var GCOL={dari:'#E0AE55',pashto:'#3DBE8E',uzbek:'#5B8DEF',turkmen:'#C56CF0',balochi:'#F2836B',pashayi:'#F4C542',nuristani:'#7FD1E5',pamiri:'#FF8FB8',ormuri:'#A3E635',parachi:'#FB923C',kyrgyz:'#22C55E',gujari:'#F472B6',brahui:'#60A5FA',arabic:'#34D399'};
  var DIAL=[]; GL.forEach(function(g){ if(g.fam==='turkic') return; (g.v&&g.v.en||[]).forEach(function(_,i){ DIAL.push({g:g.k,i:i}); }); });
  var N=DIAL.length, RING=[1,0.76,0.52], COUNT=[10,9,9], items=[], k=0;
  for(var r=0;r<RING.length;r++){ for(var j=0;j<COUNT[r]&&k<N;j++,k++){ items.push({ring:r, a:j/COUNT[r]*Math.PI*2+r*0.4, idx:k, g:DIAL[k].g}); } }
  var t0=0, active=0, lastSwitch=0, names=[], nl=null;
  function col(g){ return GCOL[g]||'#E6ECF1'; }
  function resize(){ var r=cv.getBoundingClientRect(); W=r.width; H=r.height; cv.width=W*DPR; cv.height=H*DPR; ctx.setTransform(DPR,0,0,DPR,0,0); }
  function getNames(){ if(nl===lang) return names; nl=lang; names=DIAL.map(function(d){ var G=GL.find(function(x){return x.k===d.g;}); return {nm:(G.v[lang]||G.v.en)[d.i]||G.v.en[d.i], par:(G.n[lang]||G.n.en)}; }); return names; }
  function pill(x,y,w,h,r){ ctx.beginPath(); if(ctx.roundRect) ctx.roundRect(x,y,w,h,r); else ctx.rect(x,y,w,h); }
  function draw(now){
    if(!W){ resize(); requestAnimationFrame(draw); return; }
    var nm=getNames(), cx=W/2, cy=H/2, base=Math.min(W,H)*0.42;
    if(!t0) t0=now;
    var spin=(now-t0)*0.00006;
    if(now-lastSwitch>2600){ active=(active+1)%N; lastSwitch=now; }
    ctx.clearRect(0,0,W,H);
    RING.forEach(function(rr){ ctx.beginPath(); ctx.ellipse(cx,cy,base*rr,base*rr*0.94,0,0,Math.PI*2); ctx.strokeStyle='rgba(200,144,46,.22)'; ctx.lineWidth=1; ctx.stroke(); });
    var P=items.map(function(it){ var a=it.a+spin*(it.ring===1?-1:1); var rr=RING[it.ring];
      return {it:it, x:cx+Math.cos(a)*base*rr, y:cy+Math.sin(a)*base*rr*0.94}; });
    P.forEach(function(p){ var on=p.it.idx===active; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(p.x,p.y);
      ctx.strokeStyle=on?'#FFFFFF':col(p.it.g); ctx.globalAlpha=on?0.95:0.32; ctx.lineWidth=on?2:1; ctx.stroke(); ctx.globalAlpha=1; });
    for(var a=0;a<P.length;a++) for(var b=a+1;b<P.length;b++){ if(P[a].it.g===P[b].it.g){ ctx.beginPath(); ctx.moveTo(P[a].x,P[a].y); ctx.lineTo(P[b].x,P[b].y); ctx.strokeStyle=col(P[a].it.g); ctx.globalAlpha=0.18; ctx.lineWidth=1; ctx.stroke(); ctx.globalAlpha=1; } }
    ctx.textAlign='center'; ctx.textBaseline='middle';
    P.forEach(function(p){
      var on=p.it.idx===active, L=nm[p.it.idx], fs=on?13:12;
      ctx.font=(on?'800 ':'700 ')+fs+'px Archivo, Segoe UI, Arial, sans-serif';
      var w=ctx.measureText(L.nm).width+18, h=24;
      ctx.fillStyle=col(p.it.g); pill(p.x-w/2,p.y-h/2,w,h,h/2); ctx.fill();
      ctx.strokeStyle=on?'#FFFFFF':'rgba(14,34,53,.55)'; ctx.lineWidth=on?2:1; pill(p.x-w/2,p.y-h/2,w,h,h/2); ctx.stroke();
      ctx.fillStyle='#0E2235'; ctx.fillText(L.nm,p.x,p.y+0.5);
    });
    var A=nm[active]; if(A){ var el=document.getElementById('mDialect'); if(el) el.textContent=A.nm+' · '+A.par; }
    requestAnimationFrame(draw);
  }
  window.addEventListener('resize',resize);
  if(window.ResizeObserver) new ResizeObserver(resize).observe(cv);
  resize(); requestAnimationFrame(draw);
  window.renderMatch=function(){};
})();
