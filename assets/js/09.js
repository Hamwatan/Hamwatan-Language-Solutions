
(function(){
  var lastLang='';
  function esc(t){ return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function checkedSet(){ return [].slice.call(document.querySelectorAll('#qChecks input:checked')).map(function(i){return i.value;}); }
  function servicePrice(s){
    if(!s[2]) return '<em>'+esc(X('soon','Coming soon'))+'</em>';
    var slug=s[0];
    if(s[1]==='spk'){
      var P=window.PUBG();
      return '<span>'+esc(X('q_int_price','On-site {a}/hour · Video {b}/minute · Phone {c}/minute').replace('{a}',money(P.onsite.v)).replace('{b}',money(P.video.v)).replace('{c}',money(P.phone.v)))+'</span>';
    }
    return '<span>'+esc(window.priceLine(slug))+'</span>';
  }
  function render(){
    var lang=document.documentElement.lang||'';
    var keep=checkedSet();
    var box=document.getElementById('qServices'), chk=document.getElementById('qChecks'); if(!box) return;
    var rows=window.svcList();
    box.innerHTML=window.catOrder().map(function(c){
      var items=rows.filter(function(s){return s[1]===c;});
      if(!items.length) return '';
      var hue=window.svcHue(items[0][0]);
      return '<div class="q-svc-group" style="--h:'+hue+'"><h4>'+esc(tCatSafe(c))+'</h4>'+items.map(function(s){
        return '<div class="q-svc-row"><b>'+esc(window.tTitle(s))+'</b>'+servicePrice(s)+'</div>';
      }).join('')+'</div>';
    }).join('');
    if(chk) chk.innerHTML='<div class="q-checks-grid">'+rows.filter(function(s){return s[2];}).map(function(s){
      return '<label><input type="checkbox" value="'+esc(s[0])+'"'+(keep.indexOf(s[0])>-1?' checked':'')+'><span>'+esc(window.tTitle(s))+'</span></label>';
    }).join('')+'<label><input type="checkbox" value="other"'+(keep.indexOf('other')>-1?' checked':'')+'><span>'+esc(X('q_other','Other (please describe)'))+'</span></label></div>'+'<input type="text" id="qOtherTxt" maxlength="300" placeholder="'+esc(X('q_other_ph','Describe the service you need'))+'" style="width:100%;margin-top:.6rem;padding:.6rem .75rem;border-radius:12px;border:1px solid #cfd8e0;font:inherit"'+(keep.indexOf('other')>-1?'':' hidden')+'>';
    lastLang=lang;
  }
  function tCatSafe(c){ try{ return window.tCat(c); }catch(e){ return c; } }
  document.addEventListener('click',function(e){
    var b=e.target.closest && e.target.closest('#qfSend'); if(!b) return;
    var msg=document.getElementById('qfMsg'); msg.hidden=true;
    var v=function(id){ var el=document.getElementById(id); return el?el.value.trim():''; };
    var services=checkedSet();
    var oth=document.getElementById('qOtherTxt');
    if(services.indexOf('other')>-1 && oth && !oth.value.trim()){ msg.hidden=false; msg.textContent=X('q_other_err','Please describe the other service you need.'); return; }
    if(!v('qfName') || !v('qfEmail') || !document.getElementById('qfEmail').checkValidity() || !services.length){
      msg.hidden=false; msg.textContent=X('q_err','Please add your name, a valid email and at least one service.'); return;
    }
    var names=services.filter(function(slug){return slug!=='other';}).map(function(slug){ var r=window.svcList().filter(function(s){return s[0]===slug;})[0]; return r?r.slice(3,4)[0]:slug; }); if(services.indexOf('other')>-1) names.push('Other (see details)');
    var lines=['Requester type: '+v('qfType'),'Name: '+v('qfName'),'Organization: '+v('qfOrg'),'Email: '+v('qfEmail'),'Phone: '+v('qfPhone'),'Needed by: '+v('qfDeadline'),'Estimated volume: '+v('qfVolume'),'Languages: '+v('qfLangs'),'Services: '+names.join(', '),'Other service described: '+(oth?oth.value.trim():''),'Details: '+document.getElementById('qfNotes').value];
    var ref=window.handOff('quote-request','Request for quotation',lines);
    msg.hidden=false; msg.textContent=X('q_sent','Your request is ready to send. Reference:')+' '+ref;
  });
  document.addEventListener('change',function(e){ if(e.target && e.target.value==='other' && e.target.closest && e.target.closest('#qChecks')){ var t=document.getElementById('qOtherTxt'); if(t){ t.hidden=!e.target.checked; if(!e.target.checked) t.value=''; } } });
  function tick(){ if((document.documentElement.lang||'')!==lastLang) render(); }
  setTimeout(render,400); setInterval(tick,800);
})();
