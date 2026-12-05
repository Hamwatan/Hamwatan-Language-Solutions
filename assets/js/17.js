
if(/[?&]paid=1/.test(location.search)){
  var pm=document.createElement('div');
  pm.setAttribute('role','status');
  pm.style.cssText='position:fixed;left:0;right:0;top:0;z-index:999;background:#EAF3DE;color:#173404;padding:12px 16px;text-align:center;font-size:15px';
  pm.textContent='Payment received. Email orders@hlanguagesolutions.com with your payment receipt. For documents, attach clear scans. For interpreting, send the date, time, place, language and a phone number. We return translations by secure link.';
  document.body.appendChild(pm);
}
