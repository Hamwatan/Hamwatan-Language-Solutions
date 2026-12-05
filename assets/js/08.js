
(function(){
  var box=document.getElementById('ichat'); if(!box) return;
  function swap(b){
    var l=(document.documentElement.lang||'').slice(0,2); if(l!=='fa'&&l!=='ps') return;
    var nodes=[]; b.childNodes.forEach(function(n){ if(n.nodeType===3 && n.textContent.trim()) nodes.push(n); });
    nodes.forEach(function(n){ var key=n.textContent.trim(); var m=SCN[key]; if(m){ n.textContent=' '+(l==='fa'?m[0]:m[1])+' '; } });
  }
  new MutationObserver(function(ms){ ms.forEach(function(m){ m.addedNodes.forEach(function(n){ if(n.nodeType===1 && n.classList.contains('bub')) swap(n); }); }); }).observe(box,{childList:true});
})();
