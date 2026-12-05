
 (function(){
  var f=document.querySelector('form[name="linguist-application"]'); if(!f) return;
  /* 1. several positions at once: show the questions of every chosen role; hidden questions are switched off */
  function refresh(){
    var chosen=[].map.call(f.querySelectorAll('input[name="position"]:checked'), function(i){ return i.value; });
    f.querySelectorAll('[data-cond]').forEach(function(el){
      var on=el.getAttribute('data-cond').split('|').some(function(r){ return chosen.indexOf(r)>-1; });
      el.hidden=!on;
      el.querySelectorAll('input,select,textarea').forEach(function(i){ i.disabled=!on; });
    });
  }
  /* 2. "Other" boxes open their text field */
  function syncOther(){
    f.querySelectorAll('input[data-other-for]').forEach(function(t){
      var key=t.getAttribute('data-other-for');
      var c=f.querySelector('input[data-other="'+key+'"]');
      var on=!!(c&&c.checked);
      t.disabled=!on; t.closest('.other-wrap').hidden=!on;
    });
  }
  f.addEventListener('change', function(e){
    if(e.target.name==='position') refresh();
    if(e.target.hasAttribute('data-other')) syncOther();
  });
  refresh(); syncOther();

  var MAX=7.5*1024*1024, OKEXT=/\.(pdf|doc|docx|rtf|txt|odt)$/i;
  f.addEventListener('submit', async function(e){
   e.preventDefault();
   var err=f.querySelector('.form-err'), ok=f.querySelector('.form-ok'), btn=f.querySelector('[type=submit]');
   err.textContent=''; ok.classList.remove('show');
   if(!f.querySelector('input[name="position"]:checked')){ err.textContent=X('wwu_pick_one','Please choose at least one position.'); return; }
   var bad=[].some.call(f.querySelectorAll('[required]:not(:disabled)'), function(i){
     if(i.type==='file') return !i.files.length;
     if(i.type==='checkbox') return !i.checked;
     return !i.value.trim() || (i.type==='email' && !i.checkValidity());
   });
   if(bad){ err.textContent=t('form_req'); return; }
   var file=f.elements['cv_file'].files[0];
   if(!OKEXT.test(file.name) || file.size>MAX){ err.textContent=X('wwu_e_file','Please upload a PDF, DOC, DOCX, RTF, TXT or ODT file up to 7.5 MB.'); return; }
   btn.disabled=true;
   try{
     var r=await sendContact(f);
     if(!r.ok) throw 0;
     ok.classList.add('show'); f.reset(); refresh(); syncOther();
   }catch(x){
     err.innerHTML=t('form_fail')+' <a href="mailto:'+CONFIG.email+'">'+CONFIG.email+'</a>';
   }finally{ btn.disabled=false; }
  });
 })();
 