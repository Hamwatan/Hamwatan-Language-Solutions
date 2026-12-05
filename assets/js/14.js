
/* v34: address fields only for on-site bookings */
document.addEventListener('change', function(e){ if(e.target && e.target.name==='ondmode'){ var on=(e.target.value==='onsite'); document.querySelectorAll('#svModal .phys').forEach(function(el){ el.hidden=!on; }); document.querySelectorAll('#svModal .rem').forEach(function(el){ el.hidden=on; }); } });
