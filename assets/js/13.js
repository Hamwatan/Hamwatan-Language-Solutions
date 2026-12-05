
/* v35: community map, rebuilt from the community research summary (shares by state, metro hubs, service area) */
(function(){
  var NATIONAL=187141;
  var DATA={"06":{sh:39},"51":{sh:14},"48":{sh:10},"36":{sh:6}};
  var NAMED={"19":1,"53":1,"24":1,"34":1}; var CAND={"04":1,"09":1,"13":1};
  var H={"dc": [582.9, 188.9], "sac": [83.6, 174.8], "fremont": [74, 188.2], "queens": [614.9, 153.2], "houston": [379.5, 344.7], "seattle": [111, 43.6], "cv": [572, 203.4]};
  var HUBS=[
    {n:1,x:H.dc[0],y:H.dc[1],name:{en:"Washington DC metro (Northern Virginia)",fa:"منطقهٔ واشنگتن دی‌سی (شمال ویرجینیا)",ps:"د واشنګټن ډي سي سیمه (شمالي ویرجینیا)"},fig:{en:"25,640 or more residents (Census figure in the summary)",fa:"۲۵٬۶۴۰ ساکن یا بیشتر (رقم سرشماری در خلاصه)",ps:"۲۵٬۶۴۰ یا ډیر اوسیدونکي (د سرشماری شمېره په لنډیز کې)"}},
    {n:2,x:H.sac[0]-6,y:H.sac[1]-8,name:{en:"Sacramento County, California",fa:"کانتی ساکرامنتو، کالیفورنیا",ps:"د ساکرامنټو کاونټي، کالیفورنیا"},fig:{en:"Nearly 20,000 residents",fa:"نزدیک به ۲۰٬۰۰۰ ساکن",ps:"نږدې ۲۰٬۰۰۰ اوسیدونکي"}},
    {n:3,x:H.fremont[0]-8,y:H.fremont[1]+10,name:{en:"Fremont, Bay Area",fa:"فریمانت، منطقهٔ خلیج",ps:"فریمانټ، د خلیج سیمه"},fig:{en:"10,300+ residents in Fremont alone",fa:"بیش از ۱۰٬۳۰۰ ساکن تنها در فریمانت",ps:"یوازې په فریمانټ کې له ۱۰٬۳۰۰ څخه ډیر اوسیدونکي"}},
    {n:4,x:H.queens[0],y:H.queens[1],name:{en:"Queens, New York",fa:"کوینز، نیویورک",ps:"کوینز، نیویارک"},fig:{en:"Figure not given in the summary",fa:"رقم در خلاصه ارائه نشده",ps:"شمېره په لنډیز کې نه ده ورکړل شوې"}},
    {n:5,x:H.houston[0],y:H.houston[1],name:{en:"Houston and San Antonio, Texas",fa:"هیوستون و سان‌آنتونیو، تگزاس",ps:"هیوستن او سان انتونیو، تګزاس"},fig:{en:"Figure not given in the summary",fa:"رقم در خلاصه ارائه نشده",ps:"شمېره په لنډیز کې نه ده ورکړل شوې"}},
    {n:6,x:H.seattle[0],y:H.seattle[1],name:{en:"Seattle area (south King County)",fa:"منطقهٔ سیاتل (جنوب کینگ کانتی)",ps:"د سیاتل سیمه (سویلي کینګ کاونټي)"},fig:{en:"Figure not given in the summary",fa:"رقم در خلاصه ارائه نشده",ps:"شمېره په لنډیز کې نه ده ورکړل شوې"}}
  ];
  var CV=H.cv, FX=H.dc;
  var T={
    head:{en:"Where Afghan communities live across the United States",fa:"جایی که جوامع افغان در ایالات متحده زندگی می‌کنند",ps:"هغه ځایونه چې افغان ټولنې په متحده ایالاتو کې ژوند کوي"},
    sub:{en:"Share of the national Afghan population by state, with the main metro hubs. States and hubs not covered by the summary stay pending until verified.",fa:"سهم هر ایالت از جمعیت ملی افغان‌ها، به‌همراه مراکز شهری اصلی. ایالت‌ها و مراکزی که در خلاصه نیامده‌اند تا تأیید در انتظار می‌مانند.",ps:"د هرې ایالت ونډه د ملي افغان نفوس څخه، د لویو ښاري مرکزونو سره. هغه ایالتونه او مرکزونه چې په لنډیز کې نه دي تر تایید پورې پاتې دي."},
    legend:{en:"Share of national Afghan population",fa:"سهم از جمعیت ملی افغان‌ها",ps:"د ملي افغان نفوس ونډه"},
    lv:{hi:{en:"30% or more",fa:"۳۰٪ یا بیشتر",ps:"۳۰٪ یا ډیر"},mid:{en:"12% to 29%",fa:"۱۲٪ تا ۲۹٪",ps:"۱۲٪ تر ۲۹٪"},lo:{en:"Under 12%",fa:"کمتر از ۱۲٪",ps:"له ۱۲٪ کم"},named:{en:"Named in summary, share not given",fa:"در خلاصه نام برده شده، سهم داده نشده",ps:"په لنډیز کې نومول شوي، ونډه نه ده ورکړل شوې"},cand:{en:"Possible top-ten state, to confirm",fa:"احتمالاً از ده ایالت برتر، در انتظار تأیید",ps:"شاید د لسو مشرو ایالتونو څخه، تر تایید پورې"},pend:{en:"Pending",fa:"در انتظار",ps:"پاتې"}},
    our:{en:"Our service area|Charlottesville",fa:"حوزهٔ خدمات ما|شارلاتسویل",ps:"زموږ د خدمت سیمه|شارلټسویل"},
    nova:{en:"Northern Virginia|(Fairfax County)",fa:"شمال ویرجینیا|(کانتی فیرفکس)",ps:"شمالي ویرجینیا|(د فیرفکس کاونټي)"},
    tblH:{en:["State","Share","Approx. residents"],fa:["ایالت","سهم","تعداد تقریبی"],ps:["ایالت","ونډه","نږدې شمېر"]},
    tblH2:{en:["State","Share (summary)","ACS count (2025 ranking)"],fa:["ایالت","سهم (خلاصه)","شمارش ACS (رتبه‌بندی ۲۰۲۵)"],ps:["ایالت","ونډه (لنډیز)","ACS شمېره (۲۰۲۵ درجه بندي)"]},
    st:{"06":{en:"California",fa:"کالیفورنیا",ps:"کالیفورنیا"},"51":{en:"Virginia",fa:"ویرجینیا",ps:"ویرجینیا"},"48":{en:"Texas",fa:"تگزاس",ps:"تگزاس"},"36":{en:"New York",fa:"نیویورک",ps:"نیویارک"}},
    hubH:{en:"Main metro hubs",fa:"مراکز شهری اصلی",ps:"اصلي ښاري مرکزونه"},
    ctyH:{en:"Northern Virginia counties",fa:"کانتی‌های شمال ویرجینیا",ps:"د شمالي ویرجینیا کاونټي"},
    ctyL:{en:["County","Afghan residents","Source year"],fa:["کانتی","ساکنان افغان","سال منبع"],ps:["کاونټي","افغان اوسیدونکي","د سرچینې کال"]},
    note:{en:"The summary gives the national baseline as 187,141 Afghan residents and says nearly 90% live in ten states, but it names only six of them: California, Virginia, Texas, New York, Washington and Maryland. New Jersey ranks seventh in the 2025 ACS-based ranking. Arizona, Connecticut and Georgia appear in other rankings, which disagree, so they are marked to confirm. Charlottesville and surrounding counties are our service area; we have not found verified Afghan counts for Charlottesville or Albemarle County. Our video and phone interpreting reaches clients anywhere in Virginia.",fa:"خلاصه، مبنای سرشماری را ۱۸۷٬۱۴۱ ساکن افغان اعلام می‌کند و می‌گوید نزدیک به ۹۰٪ در ده ایالت زندگی می‌کنند، اما تنها شش ایالت را نام می‌برد: کالیفورنیا، ویرجینیا، تگزاس، نیویورک، واشنگتن و مریلند. نیوجرسی در رتبه‌بندی ACS ۲۰۲۵ در جایگاه هفتم است. آریزونا، کنیکتیکت و جورجیا در رتبه‌بندی‌های دیگر آمده‌اند، اما آن‌ها با هم فرق دارند و برای تأیید علامت خورده‌اند. شارلاتسویل و کانتی‌های اطراف حوزهٔ خدمات ماست؛ برای شارلاتسویل یا کانتی آلبمارل رقم تأییدشدهٔ جمعیت افغان پیدا نکرده‌ایم. ترجمانی ویدیویی و تلفونی ما به مراجعان در سراسر ویرجینیا می‌رسد.",ps:"لنډیز د امریکا د سرشماری بنسټیز شمېره ۱۸۷٬۱۴۱ افغان اوسیدونکي بولي او وایي نږدې ۹۰٪ په لسو ایالتونو کې ژوند کوي، خو یوازې شپږ ایالتونه نومي: کالیفورنیا، ویرجینیا، تگزاس، نیویارک، واشنګټن او مریلنډ. نیو جرسي د ۲۰۲۵ ACS پر بنسټ درجه بندي کې اوومه ده. آریزونا، کنیکټیکټ او جورجیا په نورو درجه بندیو کې راغلي، خو دا درجه بندي سره توپیر لري، له همدې امله د تایید لپاره نښه شوي. شارلټسویل او شاوخوا کاونټي زموږ د خدمت سیمه ده؛ د شارلټسویل یا د البمارل کاونټي لپاره مو تایید شوې افغان شمېرې نه دي موندلي. زموږ ویډیویي او تلیفوني ژباړه د ویرجینیا په ټولو سیمو کې پیرودونکو ته رسیږي."},
    src:{en:"Sources: community research summary provided to us (state shares, the 187,141 national baseline, and the Washington DC, Sacramento, Fremont and Northern Virginia figures). Northern Virginia county counts: 2025 ACS-based county ranking (Fairfax 7,109; Prince William 4,958; Loudoun 3,133). Estimates differ by definition and survey year. Check data.census.gov, table B05006, before publication.",fa:"منابع: خلاصهٔ تحقیق جامعه که در اختیار ما قرار گرفته (سهم ایالت‌ها، مبنای ۱۸۷٬۱۴۱ نفری کشور، و ارقام واشنگتن دی‌سی، ساکرامنتو، فریمانت و شمال ویرجینیا). ارقام کانتی‌های شمال ویرجینیا: رتبه‌بندی کانتی ۲۰۲۵ بر پایهٔ ACS (فیرفکس ۷٬۱۰۹؛ پرنس ویلیام ۴٬۹۵۸؛ لودون ۳٬۱۳۳). برآوردها بر اساس تعریف و سال بررسی فرق دارند. پیش از انتشار، جدول B05006 در data.census.gov را بررسی کنید.",ps:"سرچینې: د ټولنیز څیړنې هغه لنډیز چې موږ ته راکړل شوی (د ایالتونو ونډې، د ۱۸۷٬۱۴۱ ملي بنسټ، او د واشنګټن ډي سي، ساکرامنټو، فریمانټ او شمالي ویرجینیا شمېرې). د شمالي ویرجینیا د کاونټیو شمېرې: د ۲۰۲۵ ACS پر بنسټ کاونټي درجه بندي (فیرفکس ۷٬۱۰۹؛ پرنس ویلیم ۴٬۹۵۸؛ لودون ۳٬۱۳۳). اټکلونه د تعریف او سروې د کال له مخې توپیر لري. له خپریدو مخکې data.census.gov کې د B05006 جدول وګورئ."}
  };
  var CTY=[["Fairfax County",7109],["Prince William County",4958],["Loudoun County",3133]];
  var lastLang=null;
  function col(sh){ if(sh==null) return '#E9E6DE'; if(sh>=30) return '#8A5A10'; if(sh>=12) return '#C8902E'; return '#EAD7B0'; }
  function fillFor(f){ var d=DATA[f]; if(d) return col(d.sh); if(NAMED[f]) return '#F3E7CC'; if(CAND[f]) return '#FBF7EE'; return '#E9E6DE'; }
  function fmt(n){ return n.toLocaleString('en-US'); }
  function render(){
    var box=document.getElementById('mapBox'); if(!box) return;
    if(lastLang===lang) return; lastLang=lang;
    var L=lang, sec=document.getElementById('map');
    sec.setAttribute('lang', L==='en'?'en':(L==='fa'?'fa-AF':'ps'));
    sec.setAttribute('dir', L==='en'?'ltr':'rtl');
    document.getElementById('mapHead').innerHTML='<span class="idx">M</span><h2>'+T.head[L]+'</h2><p class="sub">'+T.sub[L]+'</p>';
    document.querySelectorAll('#mapStates .st').forEach(function(el){
      var f=el.getAttribute('data-fips'); el.setAttribute('fill', fillFor(f)); el.setAttribute('class', 'st'+(CAND[f]?' cand':''));
    });
    var mk='';
    mk+='<line x1="'+FX[0]+'" y1="'+FX[1]+'" x2="'+(FX[0]+60)+'" y2="'+(FX[1]-44)+'" class="leader"/>';
    HUBS.forEach(function(h){
      mk+='<circle cx="'+h.x+'" cy="'+h.y+'" r="9" class="hub"/><text x="'+h.x+'" y="'+(h.y+4)+'" class="hub-n" text-anchor="middle">'+h.n+'</text>';
    });
    var nv=T.nova[L].split('|');
    mk+='<text x="'+(FX[0]+66)+'" y="'+(FX[1]-50)+'" class="mk-t">'+nv.map(function(t,i){return '<tspan x="'+(FX[0]+66)+'" dy="'+(i?16:0)+'">'+t+'</tspan>';}).join('')+'</text>';
    mk+='<line x1="'+CV[0]+'" y1="'+CV[1]+'" x2="'+(CV[0]+60)+'" y2="'+(CV[1]+36)+'" class="leader"/>';
    mk+='<circle cx="'+CV[0]+'" cy="'+CV[1]+'" r="7" class="mk-cv"/>';
    var ov=T.our[L].split('|');
    mk+='<text x="'+(CV[0]+66)+'" y="'+(CV[1]+36)+'" class="mk-t mk-strong">'+ov.map(function(t,i){return '<tspan x="'+(CV[0]+66)+'" dy="'+(i?16:0)+'">'+t+'</tspan>';}).join('')+'</text>';
    document.getElementById('mapMarks').innerHTML=mk;
    var lg='<p class="lg-title">'+T.legend[L]+'</p><div class="lg-row">';
    [['hi','#8A5A10'],['mid','#C8902E'],['lo','#EAD7B0'],['named','#F3E7CC'],['cand','#FBF7EE'],['pend','#E9E6DE']].forEach(function(p){
      lg+='<span class="lg-item"><i style="background:'+p[1]+'"></i>'+T.lv[p[0]][L]+'</span>';
    });
    document.getElementById('mapLegend').innerHTML=lg+'</div>';
    var ACS={"06":66952,"51":23272,"48":16599,"36":9358,"53":7294,"24":4542,"34":2683};
    var NAMES_ALL={"19":{en:"Iowa",fa:"آیووا",ps:"آیووا"},"06":T.st["06"],"51":T.st["51"],"48":T.st["48"],"36":T.st["36"],"53":{en:"Washington",fa:"واشنگتن",ps:"واشنګټن"},"24":{en:"Maryland",fa:"مریلند",ps:"مریلنډ"},"34":{en:"New Jersey",fa:"نیوجرسی",ps:"نیو جرسي"},"04":{en:"Arizona",fa:"آریزونا",ps:"اریزونا"},"09":{en:"Connecticut",fa:"کنیکتیکت",ps:"کنیکټیکټ"},"13":{en:"Georgia",fa:"جورجیا",ps:"جورجیا"}};
    var TB=T.tblH2[L], CONF={en:"to confirm",fa:"در انتظار تأیید",ps:"تایید باید شي"}[L];
    var tb='<table><thead><tr><th>'+TB[0]+'</th><th>'+TB[1]+'</th><th>'+TB[2]+'</th></tr></thead><tbody>';
    ["06","51","48","36","53","24","34","04","09","13"].forEach(function(f){
      var sh = DATA[f]? DATA[f].sh+'%' : '—';
      var ac = ACS[f]? fmt(ACS[f]) : CONF;
      tb+='<tr><td>'+NAMES_ALL[f][L]+'</td><td>'+sh+'</td><td>'+ac+'</td></tr>';
    });
    tb+='</tbody></table>';
    tb+='<p class="cty-h">'+T.hubH[L]+'</p><table class="hubs"><thead><tr><th>#</th><th>'+T.hubH[L]+'</th><th>'+T.tblH[L][1]+'</th></tr></thead><tbody>';
    HUBS.forEach(function(h){ tb+='<tr><td>'+h.n+'</td><td>'+h.name[L]+'</td><td>'+h.fig[L]+'</td></tr>'; });
    tb+='</tbody></table>';
    tb+='<p class="cty-h">'+T.ctyH[L]+'</p><table class="cty"><thead><tr><th>'+T.ctyL[L][0]+'</th><th>'+T.ctyL[L][1]+'</th><th>'+T.ctyL[L][2]+'</th></tr></thead><tbody>';
    CTY.forEach(function(c){ tb+='<tr><td>'+c[0]+'</td><td>'+fmt(c[1])+'</td><td>2025</td></tr>'; });
    document.getElementById('mapTable').innerHTML=tb+'</tbody></table>';
    document.getElementById('mapNote').innerHTML='<p>'+T.note[L]+'</p><p class="src">'+T.src[L]+'</p>';
    var fm=document.getElementById('footMap'); if(fm) fm.textContent={en:"Community map",fa:"نقشهٔ جامعه",ps:"د ټولنې نقشه"}[L];
  }
  setInterval(render,400); render();
})();
