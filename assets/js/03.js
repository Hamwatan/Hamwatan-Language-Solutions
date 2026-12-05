

/* v11: keep the map below the language chips */
(function(){
  function place(){ var f=document.getElementById('graphFrame'), c=document.getElementById('langChips'); if(!f||!c) return;
    f.style.setProperty('--mapTop',(c.offsetTop+c.offsetHeight+12)+'px'); }
  window.addEventListener('resize',place); window.addEventListener('load',place); setTimeout(place,300); setTimeout(place,1200);
})();
/* v12: translators graphic: every dialect on a 3D orbit */
(function(){
  var DIAL=[];
  GL.forEach(function(g){ if(g.fam==='turkic') return; (g.v&&g.v.en||[]).forEach(function(_,i){ DIAL.push({g:g.k,i:i}); }); });
  var ROWS=[{y:-175,sp:0.10},{y:0,sp:-0.08},{y:175,sp:0.09}];
  var cards=[], lines=[], built=null, cur=0;
  function names(){ return DIAL.map(function(d){ var G=GL.find(function(x){return x.k===d.g;}); return {nm:(G.v[lang]||G.v.en)[d.i]||G.v.en[d.i], en:G.v.en[d.i], par:(G.n[lang]||G.n.en)}; }); }
  function build(){
    var box=document.getElementById('mcards'); if(!box) return;
    box.innerHTML=''; cards=[]; lines=[];
    var NS='http://www.w3.org/2000/svg', lk=document.createElementNS(NS,'svg'); lk.setAttribute('class','tl-links'); lk.setAttribute('width','100%'); lk.setAttribute('height','100%'); box.appendChild(lk);
    names().forEach(function(d){
      var el=document.createElement('div'); el.className='tcardx';
      el.innerHTML='<span class="av"></span><span><b></b><small></small></span><span class="ok">✓</span>';
      el.querySelector('.av').textContent=d.en.slice(0,2);
      el.querySelector('b').textContent=d.nm; el.querySelector('small').textContent=d.par;
      box.appendChild(el); cards.push(el);
      var ln=document.createElementNS(NS,'line'); ln.setAttribute('class','tl-ln'); lk.appendChild(ln); lines.push(ln);
    });
    built=lang;
  }
  function frame(now){
    var box=document.getElementById('mcards');
    if(box && cards.length){
      if(built!==lang) build();
      var st=box.parentNode, W=st.clientWidth, H=st.clientHeight, sm=Math.min(W,H)/2;
      var RINGS=[{n:9,rx:.63,ry:.60,sp:.12,off:0},{n:9,rx:.74,ry:.80,sp:-.09,off:.3},{n:7,rx:.80,ry:.92,sp:.07,off:.6}];
      cards.forEach(function(el,k){
        var ring=k<9?0:(k<18?1:2), start=[0,9,18][ring], j=k-start, R=RINGS[ring];
        var a=j/R.n*Math.PI*2 + R.off;
        var x=Math.cos(a)*R.rx*sm, y=Math.sin(a)*R.ry*sm;
        el.style.transform='translate(calc(-50% + '+x.toFixed(1)+'px), calc(-50% + '+y.toFixed(1)+'px))';
        el.style.opacity='1'; el.style.zIndex='2';
        el.classList.toggle('on',k===cur);
        if(lines[k]){ lines[k].setAttribute('x1',(W/2).toFixed(1)); lines[k].setAttribute('y1',(H/2).toFixed(1)); lines[k].setAttribute('x2',(W/2+x).toFixed(1)); lines[k].setAttribute('y2',(H/2+y).toFixed(1)); }
      });
      var d=names()[cur];
      if(d) (document.getElementById('mDialect')||{}).textContent=d.nm+' · '+d.par;
    }
    requestAnimationFrame(frame);
  }
  
  window.renderMatch=function(){ build(); };
  setTimeout(function(){ build(); requestAnimationFrame(frame); },200);
})();
