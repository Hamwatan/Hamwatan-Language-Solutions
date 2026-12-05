
/* v30: recommended Dari learning book on the Shop page (plain link, no affiliate tag) */
(function(){
  var T={
    head:{en:"Recommended for learning Dari",fa:"پیشنهاد برای یادگیری دری",ps:"د دري زده کړې لپاره وړاندیز"},
    title:{en:"Beginner's Dari with Online Audio",fa:"Beginner's Dari with Online Audio",ps:"Beginner's Dari with Online Audio"},
    by:{en:"by Shaista Wahab · Hippocrene Books, 2021",fa:"نوشتهٔ شایسته وهاب · انتشارات هیپوکرین، ۲۰۲۱",ps:"د شایسته وهاب لیکنه · هیپوکرین خپرندویه ټولنه، ۲۰۲۱"},
    desc:{en:"A complete beginner's course: 33 lessons, an alphabet and pronunciation guide, an English–Dari glossary and free audio files.",fa:"یک دورهٔ کامل برای مبتدیان: ۳۳ درس، راهنمای الفبا و تلفظ، واژه‌نامهٔ انگلیسی–دری و فایل‌های صوتی رایگان.",ps:"د پیل کوونکو بشپړ کورس: ۳۳ درسونه، د الفبا او تلفظ لارښود، د انګلیسي–دري واژنامه او وړیا غږیزې فایلونه."},
    btn:{en:"View on Amazon",fa:"مشاهده در آمازون",ps:"په امازون کې وګورئ"},
    disc:{en:"Independent recommendation to support your Dari learning. We are not affiliated with the author, publisher or Amazon, and we receive no commission. Amazon handles the sale, payment, delivery and returns. We are not responsible for the book's content or for any purchase, payment or refund issue. Please check the details and reviews on Amazon before you buy.",fa:"این پیشنهاد مستقل برای کمک به یادگیری دری شماست. ما با نویسنده، ناشر یا آمازون وابستگی نداریم و کمیسیونی دریافت نمی‌کنیم. فروش، پرداخت، ارسال و بازگشت کالا را آمازون انجام می‌دهد. ما مسئول محتوای کتاب یا هرگونه مشکل خرید، پرداخت یا بازپرداخت نیستیم. لطفاً پیش از خرید، جزئیات و نظرات را در آمازون بررسی کنید.",ps:"دا د دري د زده کړې د ملاتړ لپاره خپلواک وړاندیز دی. موږ له لیکوال، خپرندوي یا امازون سره اړیکه نه لرو او کمیسیون نه اخلو. پلورل، تادیه، لیږل او بیرته ورکول د امازون له خوا کیږي. موږ د کتاب د منځپانګې یا د پېرود، تادیې یا بیرته ورکولو د هرې ستونزې مسؤل نه یو. له پیرودلو مخکې مهرباني وکړئ په امازون کې توضیحات او نظرونه وګورئ."},
    cover:{en:"Book cover placeholder",fa:"جای جلد کتاب",ps:"د کتاب د پوښ ځای"}
  };
  var LINK="https://www.amazon.com/s?k=9780781814164";
  var lastLang=null;
  function render(){
    var box=document.getElementById('shopBook'); if(!box) return;
    if(lastLang===lang) return; lastLang=lang;
    var dir = lang==='en'?'ltr':'rtl', L = lang==='en'?'en':(lang==='fa'?'fa-AF':'ps');
    box.setAttribute('dir',dir); box.setAttribute('lang',L);
    box.innerHTML =
      '<p class="sb-head">'+T.head[lang]+'</p>'+
      '<article class="sb-card">'+
        '<div class="sb-cover" role="img" aria-label="'+T.cover[lang]+'"><svg viewBox="0 0 160 220" aria-hidden="true"><rect width="160" height="220" rx="8" fill="#F3E7CC"/><rect x="12" y="12" width="136" height="196" rx="4" fill="none" stroke="#2B2A26" stroke-width="1.5"/><path d="M80 52L92 78L120 82L100 100L106 128L80 114L54 128L60 100L40 82L68 78Z" fill="#C8902E"/><text x="80" y="160" text-anchor="middle" font-size="13" font-family="sans-serif" fill="#2B2A26">Beginner&#8217;s Dari</text><text x="80" y="178" text-anchor="middle" font-size="10" font-family="sans-serif" fill="#2B2A26">with Online Audio</text></svg></div>'+
        '<div class="sb-info"><h3>'+T.title[lang]+'</h3><p class="sb-by">'+T.by[lang]+'</p><p class="sb-desc">'+T.desc[lang]+'</p>'+
        '<a class="btn dark sb-btn" href="'+LINK+'" target="_blank" rel="noopener nofollow">'+T.btn[lang]+'</a>'+
        '<p class="sb-disc">'+T.disc[lang]+'</p></div>'+
      '</article>';
  }
  setInterval(render,400); render();
})();
