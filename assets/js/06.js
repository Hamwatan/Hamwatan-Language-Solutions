
var MODE_TEXT={onsite:{t:"On-site",d:"The interpreter sits beside you. Best for sensitive conversations, hospital visits and meetings where being in the room matters.",p:"$80 per hour, plus mileage and parking. You enter your miles and parking when you add the service."},video:{t:"Video",d:"Face to face on a secure screen. You can share documents and see each other while you talk. Quick to set up.",p:"$60 per hour. No travel or parking."},phone:{t:"Phone",d:"A voice on the line from anywhere. The simplest option for short calls and quick updates.",p:"$50 per hour. No travel or parking."}};
var SETTING_NOTES={
 medint:{expect:"The interpreter stays for the whole visit and can explain what the doctor says.",prepare:"Bring a list of medicines, symptoms and questions."},
 school:{expect:"A meeting with teachers or staff, in person or by video.",prepare:"Bring your questions and any school letter you have."},
 house:{expect:"Forms and interviews, with each question explained.",prepare:"Bring ID, letters and the case number."},
 court:{expect:"Hearings and interviews, with the interpreter speaking only when needed.",prepare:"Know the date, location and case number. Coming soon."}};
var MODE_SCENES={
 onsite:'<svg viewBox="0 0 320 180" aria-hidden="true"><rect width="320" height="180" rx="18" fill="#F4EAD2"/><rect x="40" y="36" width="240" height="96" rx="8" fill="#FBF7EE" stroke="#E0AE55" stroke-width="1.5"/><rect x="128" y="104" width="64" height="8" rx="3" fill="#0E2235"/><circle cx="104" cy="78" r="11" fill="#0E2235"/><rect x="92" y="90" width="24" height="26" rx="8" fill="#0E2235"/><circle cx="216" cy="78" r="11" fill="#E0AE55"/><rect x="204" y="90" width="24" height="26" rx="8" fill="#E0AE55"/><path d="M26 150 Q160 176 296 150" fill="none" stroke="#C8902E" stroke-width="2" stroke-dasharray="4 6"/><g transform="translate(14,136)"><rect x="0" y="8" width="26" height="12" rx="3" fill="#0E2235"/><circle cx="6" cy="22" r="3" fill="#0E2235"/><circle cx="20" cy="22" r="3" fill="#0E2235"/></g><g transform="translate(278,130)"><rect x="0" y="0" width="22" height="30" rx="3" fill="#0E2235"/><rect x="6" y="6" width="10" height="6" fill="#E0AE55"/></g><text x="160" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#8A5A10">Mileage and parking</text></svg>',
 video:'<svg viewBox="0 0 320 180" aria-hidden="true"><rect width="320" height="180" rx="18" fill="#F4EAD2"/><rect x="72" y="26" width="176" height="106" rx="10" fill="#0E2235"/><circle cx="130" cy="72" r="20" fill="#E0AE55"/><circle cx="190" cy="72" r="20" fill="#FBF7EE"/><rect x="104" y="100" width="46" height="6" rx="3" fill="#E0AE55" opacity=".7"/><rect x="170" y="100" width="46" height="6" rx="3" fill="#FBF7EE" opacity=".7"/><rect x="46" y="138" width="228" height="12" rx="6" fill="#C8902E"/><circle cx="262" cy="40" r="5" fill="#E0AE55"/><path d="M40 32 l8 4 -8 4z" fill="#0E2235"/></svg>',
 phone:'<svg viewBox="0 0 320 180" aria-hidden="true"><rect width="320" height="180" rx="18" fill="#F4EAD2"/><rect x="128" y="18" width="64" height="144" rx="14" fill="#0E2235"/><rect x="136" y="32" width="48" height="112" rx="6" fill="#FBF7EE"/><circle cx="160" cy="160" r="4" fill="#E0AE55"/><path d="M96 58 q-14 22 0 44 M224 58 q14 22 0 44 M80 46 q-24 36 0 68 M240 46 q24 36 0 68" fill="none" stroke="#E0AE55" stroke-width="3" stroke-linecap="round"/></svg>'};
var CHIPS={onsite:['In person','First 20 miles free','Mileage & parking optional'],video:['Secure link','No travel','Share documents'],phone:['Works anywhere','No travel','Quick to start']};
function markSteps(n){
  document.querySelectorAll('#steps .st').forEach(function(li){
    var k=+li.getAttribute('data-st');
    li.classList.toggle('is-done',k<n); li.classList.toggle('is-on',k===n);
  });
}
function setMode(m){
  if(m!=='onsite'){ var dv=document.getElementById('mDate'), tv=document.getElementById('mTime'); if(!dv||!dv.value||!tv||!tv.value){ showToast(X('err_mode_when','Choose a date and time for video or phone.')); return; } window.MODE_DATE=dv.value; window.MODE_TIME=tv.value; } else { window.MODE_DATE=''; window.MODE_TIME=''; }
  window.MODE_CHOICE=m;
  document.querySelectorAll(".mode-btn").forEach(function(b){ b.classList.toggle("is-active", b.getAttribute("data-mode-open")===m); });
  var grid=document.querySelector('.int-grid'); if(grid) grid.classList.remove('locked');
  markSteps(2);
  closeDetail(); showToast(X('mode_sel','{mode} selected. Now choose a service below.').split('{mode}').join(X('m_'+m,MODE_TEXT[m].t)));
}
