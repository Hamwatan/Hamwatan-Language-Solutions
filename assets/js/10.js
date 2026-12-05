
/* v28: every in-page link works without relying on hash-change events; every dialog closes reliably */
(function(){
  var PAGES=['translate','ondemand','home','price','hire','partnership','career','contact','quote','shop','blog','map','policy'];
  function showPage(p){
    document.querySelectorAll('section[data-page]').forEach(function(s){ s.hidden = s.getAttribute('data-page')!==p; });
    document.querySelectorAll('nav.main a').forEach(function(a){ a.classList.toggle('cur', a.getAttribute('data-page')===p); });
  }
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if(!a) return;
    if(a.hasAttribute('data-open') || a.hasAttribute('data-pol')) return; // dialogs handled elsewhere
    var h = a.getAttribute('href');
    if(h === '#' || h === '') return;
    if(h === '#top' || h === '#/home'){ e.preventDefault(); showPage('home'); window.scrollTo({top:0,behavior:'auto'}); return; }
    if(h.indexOf('#/') === 0){
      var p = h.replace('#/','');
      if(p.indexOf('svc/') === 0) p = 'translate';
      if(PAGES.indexOf(p) > -1){ e.preventDefault(); showPage(p); window.scrollTo({top:0,behavior:'auto'}); }
      return;
    }
    var el = document.getElementById(h.slice(1));
    if(!el) return;
    e.preventDefault();
    var sec = el.closest('section[data-page]');
    if(sec) showPage(sec.getAttribute('data-page'));
    el.scrollIntoView({block:'start', behavior:'auto'});
  }, true);

  /* dialogs: any close control, or a click on the backdrop, closes the dialog */
  document.addEventListener('click', function(e){
    var t = e.target;
    var closer = t && t.closest ? t.closest('[data-close], form[method="dialog"] button') : null;
    if(closer){ var d = closer.closest('dialog'); if(d && d.open){ e.preventDefault(); d.close(); } return; }
    if(t && t.tagName === 'DIALOG' && t.open){ t.close(); }
  }, true);
})();
