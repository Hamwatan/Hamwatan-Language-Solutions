
/* =========================================================
   SETTINGS: edit these before publishing
   ========================================================= */
const CONFIG = {
  legal: "Hamwatan Language Solutions",
  tollFree: "(888) 839-9913",
  email: "orders@hlanguagesolutions.com",
  paymentLink: "",                   // Stripe or Square payment link; empty hides "Pay now"
  checkoutEndpoint: "https://hamwatan-checkout.plain-water-e910.workers.dev/",              // URL of the checkout worker (see checkout-worker/README.md); empty keeps the request flow
  prices: { perPage: 50, notary: 20, apostille: 75, mail: 15 },
   docPrices: {"tazkira": 50, "passport": 50, "birth": 50, "marriage": 50, "divorce": 50, "diploma": 50, "medical": 50, "legal": 50, "property": 50, "license": 50, "other": 50},
  speed: { std: 1, exp: 1.5, rush: 2 },
  family: { pages: 5, pct: 10 },     // discount from this many pages
  maxFiles: 20, maxMB: 7.5, largeUploadUrl: "", bookingUrl: "",
  ship: { us_first: 8, us_priority: 15, us_express: 45, ca_first: 18, ca_priority: 55, ca_express: 85 }, // USD, set your own rates
  address: "7918 Jones Branch Dr, 4th Floor, #550, McLean, VA 22102",
  trackUrl: "",  // secure status endpoint (see TRACKING-SETUP.md). Empty = tracking off, customers are sent to email.
  forms: true,
  socials: { linkedin: "", facebook: "", instagram: "" }, // paste your profile links
  reviews: []                        // add real reviews: { name:"A. K., Fairfax", text:"...", stars:5 }
};

const T = {
en:{
 ub_call:"Toll-free",ub_247:"24/7 support",nav_ct:"Contact",dl:"Durand Line",
 ct_title:"Contact us",ct_sub:"Questions about a document, a price, interpreting or partnership? Send us a message and we'll reply within one business day.",
 ct_topic:"Topic",ct_t1:"Certified translation",ct_t2:"Interpreting",ct_t3:"Partnership",ct_t4:"Other",ct_msg:"Message",ct_send:"Send message",
 ct_ok:"Thank you. Your message was sent, and we'll reply within one business day.",ct_err:"Please enter your name, a valid email and a message.",ct_fail:"The message couldn't be sent. Please email or call us.",
 l_also:"Also spoken in",
 o_lbl:"Original document · Dari",t_lbl:"Certified translation · English",sample_note:"Sample with fictional details. Real orders are handled confidentially.",
hero_title2:"Afghanistan speaks many languages. We make every word count.",
 g_title:"Language network · Afghanistan",g_live:"Live",g_lang:"languages",g_dial:"dialects & varieties",g_fam:"language families",
 g_hint:"Drag, hover or tap a node",g_note:"Around 40 languages are spoken across Afghanistan; the network shows the main ones.",
 fam_label:"Family",st_other:"Spoken by smaller communities",demo_title:"Watch a document get translated",
 demo_sub:"Every certified translation is written by a human translator, checked by a second linguist, and certified.",to_top:"Back to top",root:"Afghanistan",
 nav_why:"Why us",nav_how:"How it works",sm1:"Translate",sm2:"Review",sm3:"Certify",certified:"Certified",today_label:"Today",
 tk:["Certified translation","Medical interpreting","School interpreting","Shamsi date conversion","Notarization","Apostille assistance"],
 chip_names:"Names match passport",chip_shamsi:"Shamsi date converted",chip_review:"Second linguist approved",
 s_nat:"national languages",s_reg:"regional official languages",s_all:"languages spoken",map_note:"Approximate regions",
 proc_title:"From your phone to a certified translation",proc_sub:"Every order follows the same careful path.",
 p1:"Upload",p1d:"Send clear photos or PDFs from your phone or computer.",
 p2:"Afghan translator",p2d:"A translator who knows Afghan documents translates every word, seal and date.",
 p3:"Second review",p3d:"A second linguist checks names, numbers and Shamsi dates.",
 p4:"Certified delivery",p4d:"You receive a signed, certified PDF by email. A paper copy can be mailed for $15.",
 nav_langs:"Afghan languages",lang_title:"One homeland, many voices",lang_sub:"Afghanistan is home to around 40 languages. Tap a language to see where it's spoken and its main varieties.",
 l_where:"Where it's spoken",l_var:"Main varieties",st_nat:"Official national language",st_reg:"Official in the regions where most people speak it",
 l_offer:"Certified translation available",l_ask:"Ask us about this language",l_more:"Also spoken in Afghanistan:",
 more_list:"Brahui, Kyrgyz, Arabic, Gujari, Ormuri and Parachi",ask_msg:"Hello Hamwatan, do you work with this language:",
 poem_title:"Two poets, one homeland",poet1:"Mawlana Jalaluddin Balkhi (Rumi), born in Balkh",poet2:"Rahman Baba, poet of Peshawar and the Pashtun lands",
 brand:"Hamwatan",brand_sub:"Language Solutions",
 nav_services:"Services",nav_hire:"Hire interpreter",nav_docs:"Documents",nav_dates:"Date converter",nav_order:"Cart",nav_int:"Interpreting",nav_partners:"Partners",nav_faq:"Questions",
 track:"Track order",order_now:"Order now",
 hero_title:"Your documents, in the language of your new home.",
 hero_sub:"Certified translation for USCIS, schools, courts, and employers in Pashto and the wider Persian language family: Afghan Dari, Iranian Farsi, and Tajiki (Tajikistan). Our native linguists come from the communities they serve and understand their culture and language firsthand.",
 cta_price:"Get your price",sup_247:"Order online",sup_toll:"Toll-free:",
 demo_head:"Live example: Afghan tazkira",replay:"Replay",
 we_translate:"We translate",other_langs:"Ask us about other Afghan languages",
 trust_title:"Afghan documents deserve Afghan expertise",
 trust_sub:"A Dari document is not an Iranian Farsi document, and names, dates, seals and official terms follow Afghan conventions, just as we do.",
 t1:"Afghan translators",t1d:"Every Afghan document goes to a translator trained in Afghan Dari or Pashto.",
 t2:"Second linguist review",t2d:"Names, dates and seals are checked by a second reviewer before delivery.",
 t3:"Shamsi dates done right",t3d:"Solar Hijri dates are converted to the Gregorian calendar and double-checked.",
 t4:"Free corrections",t4d:"If we made a mistake, we fix it at no cost.",
 docs_title:"Traditional Afghan documents",docs_sub:"Tap a document to see what's included, then add it to your cart.",
 docs:{tazkira:["Tazkira","Afghan national ID, paper or electronic (e-tazkira)."],passport:["Passport","Afghan passport pages, visas and stamps."],birth:["Birth certificate","Birth certificates and hospital birth records."],marriage:["Marriage certificate","Nikah khat and marriage registration documents."],divorce:["Divorce documents","Court divorce decrees and talaq documents."],diploma:["Diplomas and transcripts","School and university diplomas, transcripts and certificates."],medical:["Medical records","Vaccination cards, test results and doctors' letters."],legal:["Court and legal documents","Court decisions, police records and powers of attorney."],property:["Property documents","Land deeds (qabala) and property records."],license:["Driver's license","Afghan driver's licenses for the DMV and insurance."],police:["Police clearance","Police clearance and criminal record certificates."],business:["Business license","Business licenses and commercial registration."],military:["Military service card","Military service cards and service records."],other:["Other traditional Afghan documents","Letters, employment records and anything else."]},
 inc1:"Signed certificate of translation accuracy",inc2:"Names spelled exactly as in your passport",inc3:"Seals, stamps and handwriting translated",inc4:"Checked by a second linguist",
 from:"From",per_page:"per page",order_doc:"Order this document",
 conv_title:"Shamsi to Gregorian, instantly",
 conv_sub:"Afghan documents use the Solar Hijri calendar. One wrong date can delay an immigration case, so we check every date like this.",
 conv_cta:"Order a translation",conv_year:"Year",conv_month:"Month",conv_day:"Day",conv_result:"Gregorian date",
 conv_invalid:"That date doesn't exist in the Shamsi calendar. Check the day and month.",
 months:["Hamal","Sawr","Jawza","Saratan","Asad","Sunbula","Mizan","Aqrab","Qaws","Jadi","Dalw","Hut"],
 order_title:"Translate your documents",order_sub:"Three short steps. Your price updates as you go, and nothing is charged until we confirm.",
 st1:"Translation",st2:"Documents",st3:"Confirm and pay",
 f_lang:"Language",f_doc:"Document type",f_pages:"Number of pages",f_pages_hint:"One page is up to 250 words, or one side of a certificate.",
 f_speed:"Delivery speed",sp_std:"Standard",sp_std_d:"2–3 business days",sp_exp:"Express",sp_exp_d:"Next business day, when possible",sp_rush:"Rush, by request",sp_rush_d:"Confirmed by email after review",
 f_notary:"Notarization",f_apostille:"Apostille assistance (for use abroad)",f_mail:"Mailed paper copy",
 next:"Continue",back:"Back",
 drop_title:"Drag your files here or tap to choose",drop_hint:"Up to 20 photos or PDFs, 7.5 MB in total. Clear photos taken in daylight work well.",
 f_notes:"Notes for your translator",f_notes_hint:"Write names as spelled in your passport or earlier immigration papers.",
 err_count:"You can attach up to 20 files. Combine extra pages into one PDF.",err_size:"Files must be 7.5 MB or less in total.",err_files:"Add at least one document to continue.",
 f_name:"Full name",f_email:"Email",f_phone:"Phone",f_pref:"How should we contact you?",pref_email:"Email",pref_phone:"Phone call",
 f_consent:"I confirm these documents are mine or I have permission to submit them.",
 err_details:"Enter your name and a valid email, and tick the confirmation box.",
 submit:"Continue to payment",sending:"Sending…",send_err:"Your order couldn't be sent. Please try again, or use the contact form on this site.",
 ok_title:"Order received",ok_no:"Your order number:",ok_next:"Save this number. We'll review your documents and send your confirmed price and payment link within two business days.",
 pay_now:"Pay now",
 est_label:"Your estimate",est_note:"Final price confirmed after we review your documents. No payment until then.",
 b_trans:"Translation",b_speed:"Faster delivery",b_disc:"Bulk discount",b_notary:"Notarization",b_apostille:"Apostille",b_mail:"Mailed copy",
 nudge_more:"Ordering a bulk translation? Add {n} more page(s) to save on the whole order.",nudge_got:"Bulk discount applied.",
 pairs:["Dari → English","Pashto → English","Farsi → English","English → Dari","English → Pashto"],
 int_kicker:"// LIVE INTERPRETATION · ON-SITE · VIDEO · PHONE",int_title:"Interpreters for hospitals, schools and organizations",int_sub:"Trained Dari, Pashto and Farsi interpreters who follow professional ethics and HIPAA.",
 m_onsite:"On-site",m_video:"Video",m_phone:"Phone",
 int1:"Medical",int1d:"Appointments, hospital stays, discharge and patient education.",
 int2:"Schools",int2d:"Parent–teacher conferences, IEP meetings and enrollment.",
 int3:"Community and legal",int3d:"Social services, resettlement agencies and attorney meetings.",
 int_cta:"Request an interpreter",
 par_title:"For immigration lawyers and partner organizations",
 par_sub:"Send us your Afghan clients' documents with confidence. One partner account, priority service and a single monthly invoice.",
 par_cta:"Become a partner",par1:"Priority turnaround for your clients",par2:"One monthly invoice for all orders",par3:"Volume pricing for organizations",par4:"A dedicated contact who knows your cases",
 rev_title:"What our customers say",
 sup_title:"Here for you, day and night",sup_body:"Order online any time. Or call toll-free, and we'll reply quickly in Dari, Pashto or English.",
 faq_title:"Questions",
 faq:[["Will USCIS accept your translations?","Our certified translations include a signed statement that the translator is competent and the translation is complete and accurate, which is the format USCIS asks for. The final decision belongs to the agency."],
 ["Do you translate Afghan Dari or Iranian Farsi?","Both. Each document goes to a translator who knows its variety; Afghan documents go to Afghan Dari or Pashto specialists."],
 ["How do you spell names?","We follow the spelling in your passport or earlier immigration papers. Write it in the notes box when you order."],
 ["How fast will I get my translation?","Standard orders take 2–3 business days. Express is next business day when possible. Rush requests are confirmed by email after review."],
 ["Do you offer notarization and apostilles?","Yes. Add them when you order, and we'll tell you exactly what your situation needs."],
 ["Is my information safe?","Your documents are used only for your translation and handled as described in our privacy policy."]],
 track_title:"Track your order",track_label:"Order number",tk_need:"Enter your order number and the email you used when you ordered.",tk_email:"Email used for the order",
 rights:"All rights reserved.",privacy:"Privacy",cookies:"Cookie Policy",comm_map:"Community map",how_work:"How we work",terms:"Terms",
 wa_msg:"Hello Hamwatan, I'd like to translate a document.",track_msg:"Order status please:",int_mail:"Interpreter request",par_mail:"Partnership inquiry",
trust_one:"Certified translations, human translators, confidential handling, and delivery across the USA & Canada.",promise1:"Every certified translation is written by a human translator, checked by a second linguist, and certified.",tr1:"Certified translations",tr2:"Human translators",tr3:"Confidential handling",tr4:"Delivery across the USA & Canada",m_detect:"DIALECT DETECTED",up_title:"Upload your documents right here",up_hint:"Drop photos or PDFs (up to 20 files). We'll take you straight to your price and order details.",up_btn:"Choose files",s_live:"LIVE SESSION · EXAMPLE",s_doc:"Doctor",s_int:"Interpreter",s_pat:"Patient",s_desc:"Our interpreters work on-site, by video or by phone, interpret everything accurately and completely, stay neutral, and keep every conversation confidential.",nav_ship:"Delivery & mailing",nav_home:"Home",nav_demo:"Live example",sh_title:"Delivery and mailing across the USA and Canada",sh_sub:"Every order includes a certified PDF by email. If you need paper copies, we mail them by USPS with tracking.",th_service:"SERVICE",th_time:"TYPICAL DELIVERY",th_price:"PRICE",g_us:"United States (USPS)",g_ca:"Canada (USPS International)",pdf_row:"Certified PDF by email",pdf_time:"With your translation",incl:"Included",d25:"2–5 business days",d13:"1–3 business days",d12:"1–2 business days",d714:"7–14 business days",d610:"6–10 business days",d35:"3–5 business days",sh_r1:"Mailed within 3–5 business days",sh_r1d:"The translator signs the certification page by hand. We then print and mail your paper copy after approval.",sh_r2:"Tracking number by email",sh_r2d:"You get a tracking number as soon as your package ships, where the service provides tracking.",sh_r3:"Delivery times are estimates",sh_r3d:"Times are USPS estimates, not guarantees, and don't include weekends or holidays.",sh_r4:"Addresses we ship to",sh_r4d:"US street addresses, P.O. boxes and APO/FPO addresses, and all Canadian addresses with a postal code.",sh_r5:"Lost or damaged mail",sh_r5d:"If tracking shows a package was lost, we reprint and resend it free at the same service level.",sh_r6:"Canada: customs and fees",sh_r6d:"Printed documents normally pass customs without duties. Any local fees are the recipient's responsibility.",sh_note:"Need it sooner? Many agencies, including USCIS for most filings, accept a copy of a certified translation, so the PDF may be all you need. Check your recipient's requirements. FedEx or UPS delivery is available on request and quoted separately.",f_ship:"Paper copy delivery",ship_none:"PDF only (included)",f_addr:"Mailing address",b_ship:"Shipping",fm_services:"// SERVICES",fm_company:"// COMPANY",fm_help:"// HELP & POLICIES",f_about:"Certified Dari, Pashto and Farsi translation and interpreting by Afghan, Tajik and Iranian linguists, serving clients across the USA and Canada.",f_refund:"Refunds & cancellations",f_access:"Accessibility",f_disclaimer:"Hamwatan Language Solutions is a private company and is not affiliated with USCIS or any government agency. Acceptance of a translation is decided by the receiving organization.",g_var:"varieties",g_cty:"countries",g_pts:"regions on map",st_req:"Available on request",hero_sub:"Certified translation for USCIS, schools, courts, and employers in Pashto and the wider Persian language family: Afghan Dari, Iranian Farsi, and Tajiki (Tajikistan). Our native linguists come from the communities they serve and understand their culture and language firsthand.",t1d:"We match every document to a linguist who speaks its dialect and knows its region, often someone from the same background as you.",
sup_title:"Open 24 hours a day, 7 days a week",map_hint:"Click a country, a city or a language",cv_title:"Languages spoken here",cv_hint:"Select a language to see where it is spoken and its details.",places:"Places on the map",cv_af:"All 14 languages spoken in Afghanistan",it_med:"Medical",it_sch:"School",it_leg:"Legal & community",r_doc:"Doctor",r_pat:"Patient",r_teacher:"Teacher",r_parent:"Parent",r_case:"Caseworker",r_client:"Client",p_acc:"Accurate & complete",p_neu:"Neutral",p_con:"Confidential",ir_sub:"Tell us what you need. We'll confirm availability and pricing, usually within a few hours.",f_org:"Organization",f_lang2:"Language needed",f_setting:"Setting",f_mode:"Mode",f_date:"Date",f_time:"Start time",f_dur:"Estimated duration",f_loc:"Address or meeting link",f_notes2:"Details (please don't include medical information)",d1h:"1 hour",d2h:"2 hours",dhalf:"Half day",dfull:"Full day",ir_send:"Send request",ir_ok:"Request received. We'll contact you shortly to confirm.",form_fail:"We couldn't send this form. Please email us at",form_req:"Please fill in the required fields.",pa_sub:"Tell us about your organization and we'll set up your partner account.",f_otype:"Organization type",ot_law:"Law firm",ot_res:"Resettlement agency",ot_hos:"Hospital or clinic",ot_sch:"School or district",f_vol:"Expected monthly volume",v1:"1–10 documents",v2:"11–50 documents",v3:"50+ documents",v4:"Interpreting hours",pa_send:"Apply",pa_ok:"Thank you. We'll review your application and contact you within two business days.",de_title:"Estimate your delivery date",de_to:"Ship to",de_svc:"Service",de_eta:"Estimated arrival",de_from:"SHIPS FROM VIRGINIA",ds1:"Certified & printed",ds2:"Mailed",ds3:"In transit",ds4:"Delivered",de_note:"Estimate assumes your translation is approved today and excludes weekends and US holidays.",tk_sub:"Enter the order number and the email you used when you ordered.",tk_btn:"Track",tk_nf:"We couldn't find an order with that number and email. Check both and try again.",tk_off:"Online tracking isn't available right now. Email us with your order number and we'll reply.",tk_upd:"Last updated",tk_trk:"Carrier tracking",tk_demo:"Try the sample: HW-SAMPLE",st_received:"Order received",st_translating:"Translating",st_review:"Second review",st_certified:"Certified",st_shipped:"Shipped",st_delivered:"Delivered"
},
fa:{
 ub_call:"تماس رایگان",ub_247:"خدمات ۲۴ ساعته",nav_ct:"تماس",dl:"خط دیورند",
 ct_title:"با ما تماس بگیرید",ct_sub:"دربارهٔ سند، قیمت، ترجمانی یا همکاری سوال دارید؟ پیام بفرستید؛ در جریان دو روز کاری جواب می‌دهیم.",
 ct_topic:"موضوع",ct_t1:"ترجمهٔ رسمی",ct_t2:"ترجمانی شفاهی",ct_t3:"همکاری",ct_t4:"دیگر",ct_msg:"پیام",ct_send:"فرستادن پیام",
 ct_ok:"تشکر. پیام شما فرستاده شد و در جریان یک روز کاری جواب می‌دهیم.",ct_err:"لطفاً نام، ایمیل درست و پیام خود را بنویسید.",ct_fail:"پیام فرستاده نشد. لطفاً ایمیل بفرستید یا زنگ بزنید.",
 l_also:"همچنین در این کشورها صحبت می‌شود:",
 o_lbl:"سند اصلی · دری",t_lbl:"ترجمهٔ رسمی · انگلیسی",sample_note:"نمونه با معلومات ساختگی. فرمایش‌های واقعی محرمانه رسیدگی می‌شوند.",
hero_title2:"افغانستان به زبان‌های بسیاری سخن می‌گوید. ما هر کلمه را دقیق ترجمه می‌کنیم.",
 g_title:"شبکهٔ زبان‌ها · افغانستان",g_live:"زنده",g_lang:"زبان",g_dial:"لهجه و گونه",g_fam:"خانوادهٔ زبانی",
 g_hint:"گره‌ها را بکشید یا روی آن‌ها بزنید",g_note:"در افغانستان حدود ۴۰ زبان صحبت می‌شود؛ این شبکه زبان‌های اصلی را نشان می‌دهد.",
 fam_label:"خانواده",st_other:"زبان جوامع کوچک‌تر",demo_title:"ترجمهٔ یک سند را تماشا کنید",
 demo_sub:"هر ترجمهٔ رسمی توسط مترجم انسانی نوشته، توسط مترجم دوم بررسی و سپس تصدیق می‌شود.",to_top:"بازگشت به بالا",root:"افغانستان",
 nav_why:"چرا ما",nav_how:"طرز کار",sm1:"ترجمه",sm2:"بازبینی",sm3:"تصدیق",certified:"تصدیق شد",today_label:"امروز",
 tk:["ترجمهٔ رسمی","ترجمانی صحی","ترجمانی مکاتب","تبدیل تاریخ شمسی","تصدیق نوتری","کمک در اپوستیل"],
 chip_names:"نام‌ها مطابق پاسپورت",chip_shamsi:"تاریخ شمسی تبدیل شد",chip_review:"تأیید مترجم دوم",
 s_nat:"زبان رسمی ملی",s_reg:"زبان رسمی منطقه‌ای",s_all:"زبان گفتاری",map_note:"مناطق تقریبی",
 proc_title:"از گوشی شما تا ترجمهٔ رسمی",proc_sub:"هر فرمایش از همین مسیر دقیق می‌گذرد.",
 p1:"فرستادن",p1d:"عکس یا PDF واضح را از گوشی یا کمپیوتر بفرستید.",
 p2:"مترجم افغان",p2d:"مترجمی که اسناد افغانی را می‌شناسد، هر کلمه، مهر و تاریخ را ترجمه می‌کند.",
 p3:"بازبینی دوم",p3d:"مترجم دوم نام‌ها، اعداد و تاریخ‌های شمسی را بررسی می‌کند.",
 p4:"تحویل رسمی",p4d:"ترجمهٔ رسمی امضاشده را به شکل PDF در ایمیل دریافت می‌کنید و در صورت نیاز نسخهٔ کاغذی.",
 nav_langs:"زبان‌های افغانستان",lang_title:"یک وطن، صداهای بسیار",lang_sub:"افغانستان خانهٔ حدود ۴۰ زبان است. روی یک زبان بزنید تا ببینید کجا صحبت می‌شود و گونه‌های اصلی آن کدام‌اند.",
 l_where:"کجا صحبت می‌شود",l_var:"گونه‌های اصلی",st_nat:"زبان رسمی ملی",st_reg:"زبان رسمی در مناطقی که اکثریت به آن صحبت می‌کنند (قانون اساسی ۱۳۸۲)",
 l_offer:"ترجمهٔ رسمی موجود است",l_ask:"دربارهٔ این زبان از ما بپرسید",l_more:"زبان‌های دیگر افغانستان:",
 more_list:"براهویی، قرغزی، عربی، گوجری، ارموری و پراچی",ask_msg:"سلام هموطن، آیا با این زبان کار می‌کنید:",
 poem_title:"دو شاعر، یک وطن",poet1:"مولانا جلال‌الدین محمد بلخی",poet2:"رحمان بابا",
 brand:"هموطن",brand_sub:"خدمات زبانی",
 nav_services:"خدمات",nav_hire:"ترجمان بگیرید",nav_docs:"اسناد",nav_dates:"تبدیل تاریخ",nav_order:"سبد خرید",nav_int:"ترجمانی شفاهی",nav_partners:"همکاران",nav_faq:"سوالات",
 track:"پیگیری فرمایش",order_now:"فرمایش بدهید",
 hero_title:"اسناد شما، به زبان خانهٔ جدیدتان.",
 hero_sub:"ترجمهٔ رسمی به زبان‌های پشتو، دری (افغانستان)، فارسی (ایران) و تاجیکی، برای USCIS، مکاتب، محاکم و کارفرمایان، با زبان‌شناسان افغان، تاجیکستانی و ایرانی که فرهنگ و زبان را از نزدیک و از تجربهٔ خود می‌شناسند، و اغلب از همان محیطی هستند که شما از آن آمده‌اید.",
 cta_price:"قیمت خود را ببینید",sup_247:"فرمایش آنلاین، شبانه‌روزی",sup_toll:"تماس رایگان:",
 demo_head:"نمونهٔ زنده: تذکرهٔ افغانی",replay:"دوباره",
 we_translate:"ترجمه می‌کنیم:",other_langs:"دربارهٔ دیگر زبان‌های افغانستان از ما بپرسید",
 trust_title:"اسناد افغانی به تخصص افغانی نیاز دارد",
 trust_sub:"یک سند دری با سند فارسی ایرانی یکی نیست و نام‌ها، تاریخ‌ها، مهرها و اصطلاحات رسمی از قواعد افغانی پیروی می‌کنند، همان‌گونه که ما نیز.",
 t1:"مترجمین افغان",t1d:"هر سند افغانی به مترجمی سپرده می‌شود که در دری یا پښتوی افغانستان آموزش دیده است.",
 t2:"بازبینی توسط مترجم دوم",t2d:"نام‌ها، تاریخ‌ها و مهرها پیش از تحویل توسط مترجم دوم بررسی می‌شوند.",
 t3:"تاریخ‌های شمسی، دقیق",t3d:"تاریخ‌های هجری شمسی به میلادی تبدیل و دوباره بررسی می‌شوند.",
 t4:"اصلاح رایگان",t4d:"اگر اشتباهی از طرف ما باشد، بدون هزینه اصلاح می‌کنیم.",
 docs_title:"اسناد سنتی افغانستان",docs_sub:"روی یک سند بزنید تا محتوا را ببینید و آن را به سبد اضافه کنیدد.",
 docs:{tazkira:["تذکره","تذکرهٔ تابعیت افغانستان، کاغذی یا الکترونیکی."],passport:["پاسپورت","صفحات پاسپورت افغانی، ویزه‌ها و مهرها."],birth:["سند تولد","سند تولد و اسناد ولادت شفاخانه."],marriage:["نکاح‌خط","نکاح‌خط و اسناد ثبت ازدواج."],divorce:["اسناد طلاق","فیصله‌های محکمه و اسناد طلاق."],diploma:["دیپلوم و نمرات","دیپلوم، نمرات و شهادت‌نامه‌های مکتب و پوهنتون."],medical:["اسناد صحی","کارت واکسین، نتایج معاینات و نامه‌های داکتر."],legal:["اسناد محکمه و حقوقی","فیصله‌های محکمه، اسناد پولیس و وکالت‌نامه."],property:["اسناد ملکیت","قباله و اسناد ملکیت."],license:["جواز رانندگی","جواز رانندگی افغانی برای DMV و بیمه."],police:["گواهی پولیس","گواهی پاکی پولیس و سوابق انتظامی."],business:["جواز کسب","جواز کسب و ثبت تجاری."],military:["کارت خدمت نظامی","کارت و سوابق خدمت نظامی."],other:["سایر اسناد سنتی افغانستان","مکتوب‌ها، اسناد کاری و هر سند دیگر."]},
 inc1:"تصدیق‌نامهٔ امضاشدهٔ درستی ترجمه",inc2:"املای نام‌ها دقیقاً مطابق پاسپورت",inc3:"ترجمهٔ مهرها، تاپه‌ها و دست‌خط‌ها",inc4:"بازبینی توسط مترجم دوم",
 from:"از",per_page:"برای هر صفحه",order_doc:"فرمایش این سند",
 conv_title:"تبدیل فوری شمسی به میلادی",
 conv_sub:"اسناد افغانی از تقویم هجری شمسی استفاده می‌کنند. یک تاریخ اشتباه می‌تواند پروندهٔ مهاجرت را به تأخیر بیندازد؛ به همین دلیل هر تاریخ را این‌گونه بررسی می‌کنیم.",
 conv_cta:"فرمایش ترجمه",conv_year:"سال",conv_month:"ماه",conv_day:"روز",conv_result:"تاریخ میلادی",
 conv_invalid:"این تاریخ در تقویم شمسی وجود ندارد. روز و ماه را بررسی کنید.",
 months:["حمل","ثور","جوزا","سرطان","اسد","سنبله","میزان","عقرب","قوس","جدی","دلو","حوت"],
 order_title:"اسناد خود را ترجمه کنید",order_sub:"سه گام کوتاه. قیمت همزمان تغییر می‌کند و تا تأیید ما هیچ پولی گرفته نمی‌شود.",
 st1:"ترجمه",st2:"اسناد",st3:"معلومات شما",
 f_lang:"زبان",f_doc:"نوع سند",f_pages:"تعداد صفحات",f_pages_hint:"هر صفحه تا ۲۵۰ کلمه یا یک روی سند است.",
 f_speed:"سرعت تحویل",sp_std:"عادی",sp_std_d:"۲ تا ۳ روز کاری",sp_exp:"عاجل",sp_exp_d:"۱ روز کاری",sp_rush:"همان روز",sp_rush_d:"فرمایش پیش از ۱۲ ظهر",
 f_notary:"تصدیق نوتری",f_apostille:"کمک در اپوستیل (برای استفاده در خارج)",f_mail:"نسخهٔ کاغذی از طریق پست",
 next:"ادامه",back:"برگشت",
 drop_title:"فایل‌ها را اینجا بکشید یا برای انتخاب بزنید",drop_hint:"تا ۲۰ عکس یا PDF، مجموعاً ۷٫۵ میگابایت. عکس‌های واضح در روشنی روز بهتر است.",
 f_notes:"یادداشت برای مترجم",f_notes_hint:"نام‌ها را مطابق پاسپورت یا اسناد قبلی مهاجرت بنویسید.",
 err_count:"حداکثر ۲۰ فایل می‌توانید بفرستید. صفحات اضافی را در یک PDF یکجا کنید.",err_size:"مجموع فایل‌ها باید ۷٫۵ میگابایت یا کمتر باشد.",err_files:"برای ادامه حداقل یک سند اضافه کنید.",
 f_name:"نام مکمل",f_email:"ایمیل",f_phone:"شماره تلفون",f_pref:"چگونه با شما تماس بگیریم؟",pref_email:"ایمیل",pref_phone:"تماس تلفونی",
 f_consent:"تأیید می‌کنم که این اسناد از خودم است یا اجازهٔ فرستادن آن‌ها را دارم.",
 err_details:"نام و ایمیل درست خود را بنویسید و خانهٔ تأیید را نشانی کنید.",
 submit:"فرستادن فرمایش",sending:"در حال فرستادن…",send_err:"سفارش شما ارسال نشد. لطفاً دوباره تلاش کنید یا از فرم تماس این سایت استفاده کنید.",
 ok_title:"فرمایش شما رسید",ok_no:"شمارهٔ فرمایش شما:",ok_next:"این شماره را نگه دارید. اسناد شما را بررسی می‌کنیم و قیمت نهایی و لینک پرداخت را در جریان دو روز کاری می‌فرستیم.",
 pay_now:"همین حالا پرداخت کنید",
 est_label:"قیمت تخمینی شما",est_note:"قیمت نهایی پس از بررسی اسناد تأیید می‌شود. تا آن زمان پولی پرداخت نمی‌کنید.",
 b_trans:"ترجمه",b_speed:"تحویل سریع‌تر",b_disc:"تخفیف حجمی",b_notary:"تصدیق نوتری",b_apostille:"اپوستیل",b_mail:"نسخهٔ پستی",
 nudge_more:"برای ترجمهٔ حجمی؟ {n} صفحهٔ دیگر اضافه کنید و در کل سفارش صرفه‌جویی کنید.",nudge_got:"تخفیف حجمی اعمال شد.",
 pairs:["از دری به انگلیسی","از پښتو به انگلیسی","از فارسی به انگلیسی","از انگلیسی به دری","از انگلیسی به پښتو"],
 int_kicker:"// ژوندۍ ژباړه · حضوري · ویډیويي · تلیفوني",int_title:"ترجمان شفاهی برای شفاخانه‌ها، مکاتب و ادارات",int_sub:"ترجمانان آموزش‌دیدهٔ دری، پښتو و فارسی که از اصول اخلاق مسلکی و HIPAA پیروی می‌کنند.",
 m_onsite:"حضوری",m_video:"ویدیویی",m_phone:"تلفونی",
 int1:"صحی",int1d:"ملاقات‌ها، بستری در شفاخانه، رخصت و آموزش مریض.",
 int2:"مکاتب",int2d:"جلسات والدین و معلمان، جلسات IEP و ثبت‌نام.",
 int3:"اجتماعی و حقوقی",int3d:"خدمات اجتماعی، ادارات اسکان مجدد و جلسات با وکلا.",
 int_cta:"درخواست ترجمان",
 par_title:"برای وکلای مهاجرت و ادارات همکار",
 par_sub:"اسناد موکلین افغان خود را با اطمینان به ما بفرستید. یک حساب همکاری، خدمات اولویت‌دار و یک بل ماهانه.",
 par_cta:"همکار شوید",par1:"تحویل با اولویت برای موکلین شما",par2:"یک بل ماهانه برای همهٔ فرمایش‌ها",par3:"قیمت ویژه برای حجم بالا",par4:"یک شخص مسئول که پرونده‌های شما را می‌شناسد",
 rev_title:"مشتریان ما چه می‌گویند",
 sup_title:"شب و روز در خدمت شما",sup_body:"هر زمان آنلاین فرمایش بدهید. به شمارهٔ رایگان زنگ بزنید؛ به زودی به دری، پښتو یا انگلیسی جواب می‌دهیم.",
 faq_title:"سوالات متداول",
 faq:[["آیا USCIS ترجمه‌های شما را قبول می‌کند؟","ترجمه‌های رسمی ما همراه با تصدیق‌نامهٔ امضاشده است که شایستگی مترجم و درستی و کامل بودن ترجمه را تأیید می‌کند؛ همان شکلی که USCIS می‌خواهد. تصمیم نهایی با خود اداره است."],
 ["دری افغانستان را ترجمه می‌کنید یا فارسی ایران را؟","هر دو را. هر سند به مترجمی سپرده می‌شود که همان لهجه را می‌شناسد؛ اسناد افغانی به متخصصین دری و پښتوی افغانستان."],
 ["نام‌ها چگونه نوشته می‌شوند؟","املای نام‌ها را مطابق پاسپورت یا اسناد قبلی مهاجرت شما می‌نویسیم. هنگام فرمایش آن را در بخش یادداشت بنویسید."],
 ["ترجمهٔ من چه وقت آماده می‌شود؟","فرمایش‌های عادی ۲ تا ۳ روز کاری و عاجل ۱ روز کاری وقت می‌گیرد. تحویل همان روز برای فرمایش‌هایی ممکن است که پیش از ۱۲ ظهر روزهای کاری داده شوند."],
 ["آیا تصدیق نوتری و اپوستیل هم دارید؟","بله. هنگام فرمایش آن را اضافه کنید؛ ما دقیقاً می‌گوییم که برای کار شما چه لازم است."],
 ["آیا معلومات من مصئون است؟","اسناد شما تنها برای ترجمه استفاده می‌شود و پس از تحویل، مطابق پالیسی حریم خصوصی ما حذف می‌گردد."]],
 track_title:"پیگیری فرمایش",track_label:"شمارهٔ فرمایش",tk_need:"شمارهٔ فرمایش و ایمیلی را که هنگام سفارش استفاده کردید وارد کنید.",tk_email:"ایمیل استفاده‌شده برای فرمایش",
 rights:"تمام حقوق محفوظ است.",privacy:"حریم خصوصی",cookies:"سیاست کوکی‌ها",comm_map:"نقشهٔ جامعه",how_work:"نحوهٔ کار ما",terms:"شرایط",
 wa_msg:"سلام هموطن، می‌خواهم یک سند را ترجمه کنم.",track_msg:"لطفاً وضعیت فرمایش:",int_mail:"درخواست ترجمان",par_mail:"درخواست همکاری",
trust_one:"ترجمهٔ رسمی و تصدیق‌شده، مترجم انسانی، رسیدگی محرمانه، و ارسال در سراسر امریکا و کانادا.",promise1:"هر ترجمهٔ رسمی را یک مترجم انسانی می‌نویسد، مترجم دوم آن را بازبینی می‌کند و سپس تصدیق می‌شود.",tr1:"ترجمهٔ رسمی و تصدیق‌شده",tr2:"مترجم انسانی، نه ماشینی",tr3:"رسیدگی محرمانه",tr4:"ارسال در سراسر امریکا و کانادا",m_detect:"لهجهٔ شناسایی‌شده",up_title:"اسناد خود را همین‌جا بارگذاری کنید",up_hint:"عکس یا PDF را اینجا بیندازید (تا ۲۰ فایل). شما را مستقیم به قیمت و جزئیات فرمایش می‌بریم.",up_btn:"انتخاب فایل",s_live:"جلسهٔ زنده · نمونه",s_doc:"داکتر",s_int:"ترجمان",s_pat:"مریض",s_desc:"ترجمانان ما به‌صورت حضوری، ویدیویی یا تلفونی کار می‌کنند؛ همه‌چیز را دقیق و کامل ترجمه می‌کنند، بی‌طرف می‌مانند و هر گفتگو را محرمانه نگه می‌دارند.",nav_ship:"ارسال و پست",nav_home:"خانه",nav_demo:"نمونهٔ زنده",sh_title:"ارسال و پست در سراسر امریکا و کانادا",sh_sub:"هر فرمایش شامل ترجمهٔ رسمی به شکل PDF در ایمیل است. اگر نسخهٔ کاغذی لازم دارید، آن را با USPS و شمارهٔ پیگیری پست می‌کنیم.",th_service:"خدمت",th_time:"زمان معمول تحویل",th_price:"قیمت",g_us:"ایالات متحده (USPS)",g_ca:"کانادا (USPS بین‌المللی)",pdf_row:"PDF رسمی در ایمیل",pdf_time:"همراه با ترجمه",incl:"شامل",d25:"۲ تا ۵ روز کاری",d13:"۱ تا ۳ روز کاری",d12:"۱ تا ۲ روز کاری",d714:"۷ تا ۱۴ روز کاری",d610:"۶ تا ۱۰ روز کاری",d35:"۳ تا ۵ روز کاری",sh_r1:"پست در روز کاری بعد",sh_r1d:"نسخه‌های کاغذی یک روز کاری پس از تکمیل و تأیید ترجمه ارسال می‌شوند.",sh_r2:"شمارهٔ پیگیری در ایمیل",sh_r2d:"به محض ارسال بسته، شمارهٔ پیگیری برای شما فرستاده می‌شود (در خدماتی که پیگیری دارند).",sh_r3:"زمان تحویل تخمینی است",sh_r3d:"زمان‌ها تخمین USPS است و تضمین نیست؛ آخر هفته و رخصتی‌ها شامل نمی‌شوند.",sh_r4:"آدرس‌های قابل ارسال",sh_r4d:"آدرس‌های خیابانی امریکا، صندوق‌های پستی و APO/FPO، و همهٔ آدرس‌های کانادا با کد پستی.",sh_r5:"بستهٔ گم‌شده یا آسیب‌دیده",sh_r5d:"اگر پیگیری نشان دهد بسته گم شده، آن را رایگان با همان نوع خدمت دوباره چاپ و ارسال می‌کنیم.",sh_r6:"کانادا: گمرک و هزینه‌ها",sh_r6d:"اسناد چاپی معمولاً بدون عوارض گمرکی می‌گذرند. هر هزینهٔ محلی به عهدهٔ گیرنده است.",sh_note:"عجله دارید؟ بسیاری از ادارات، از جمله USCIS برای بیشتر درخواست‌ها، کاپی ترجمهٔ رسمی را می‌پذیرند؛ شاید همان PDF کافی باشد. شرایط گیرنده را بررسی کنید. ارسال با FedEx یا UPS در صورت درخواست ممکن است و قیمت آن جداگانه اعلام می‌شود.",f_ship:"ارسال نسخهٔ کاغذی",ship_none:"فقط PDF (شامل)",f_addr:"آدرس پستی",b_ship:"هزینهٔ ارسال",fm_services:"// خدمات",fm_company:"// شرکت",fm_help:"// کمک و پالیسی‌ها",f_about:"ترجمهٔ رسمی دری، پشتو و فارسی و ترجمانی توسط زبان‌شناسان افغان، با خدمت به مشتریان در سراسر ایالات متحده و کانادا.",f_refund:"بازپرداخت و لغو",f_access:"دسترسی‌پذیری",f_disclaimer:"خدمات زبانی هموطن یک شرکت خصوصی است و با USCIS یا هیچ ادارهٔ دولتی وابستگی ندارد. پذیرش ترجمه به تصمیم ادارهٔ دریافت‌کننده است.",g_var:"گونه",g_cty:"کشور",g_pts:"منطقه روی نقشه",st_req:"در صورت درخواست",hero_sub:"ترجمهٔ رسمی به زبان‌های پشتو، دری (افغانستان)، فارسی (ایران) و تاجیکی، برای USCIS، مکاتب، محاکم و کارفرمایان، با زبان‌شناسان افغان، تاجیکستانی و ایرانی که فرهنگ و زبان را از نزدیک و از تجربهٔ خود می‌شناسند، و اغلب از همان محیطی هستند که شما از آن آمده‌اید.",t1d:"هر سند را به زبان‌شناسی می‌سپاریم که لهجهٔ آن را صحبت می‌کند و منطقه‌اش را می‌شناسد؛ اغلب کسی با همان پیشینه‌ای که شما دارید.",
sup_title:"۲۴ ساعت شبانه‌روز، ۷ روز هفته در خدمت شما",map_hint:"روی یک کشور، شهر یا زبان کلیک کنید",cv_title:"زبان‌های رایج در این کشور",cv_hint:"روی یک زبان بزنید تا جزئیات آن را ببینید.",places:"مکان‌ها روی نقشه",cv_af:"همهٔ زبان‌های افغانستان",it_med:"صحی",it_sch:"مکتب",it_leg:"حقوقی و اجتماعی",r_doc:"داکتر",r_pat:"مریض",r_teacher:"معلم",r_parent:"والدین",r_case:"مددکار اجتماعی",r_client:"مراجع",p_acc:"دقیق و کامل",p_neu:"بی‌طرف",p_con:"محرمانه",ir_sub:"نیاز خود را بنویسید. معمولاً در جریان چند ساعت دسترسی و قیمت را تأیید می‌کنیم.",f_org:"اداره",f_lang2:"زبان مورد نیاز",f_setting:"محیط",f_mode:"نوع",f_date:"تاریخ",f_time:"زمان شروع",f_dur:"مدت تخمینی",f_loc:"آدرس یا لینک جلسه",f_notes2:"جزئیات (لطفاً معلومات صحی ننویسید)",d1h:"۱ ساعت",d2h:"۲ ساعت",dhalf:"نیم روز",dfull:"تمام روز",ir_send:"فرستادن درخواست",ir_ok:"درخواست رسید. به‌زودی برای تأیید با شما تماس می‌گیریم.",form_fail:"فورم فرستاده نشد. لطفاً به این ایمیل بفرستید:",form_req:"لطفاً بخش‌های ضروری را پر کنید.",pa_sub:"دربارهٔ ادارهٔ خود بنویسید تا حساب همکاری شما را فعال کنیم.",f_otype:"نوع اداره",ot_law:"دفتر وکالت",ot_res:"ادارهٔ اسکان مجدد",ot_hos:"شفاخانه یا کلینیک",ot_sch:"مکتب یا حوزهٔ تعلیمی",f_vol:"حجم ماهانهٔ تخمینی",v1:"۱ تا ۱۰ سند",v2:"۱۱ تا ۵۰ سند",v3:"بیش از ۵۰ سند",v4:"ساعات ترجمانی",pa_send:"فرستادن درخواست همکاری",pa_ok:"تشکر. درخواست شما را بررسی و در جریان دو روز کاری با شما تماس می‌گیریم.",de_title:"تاریخ تحویل را تخمین بزنید",de_to:"ارسال به",de_svc:"نوع خدمت",de_eta:"تحویل تخمینی",de_from:"ارسال از ویرجینیا",ds1:"تصدیق و چاپ",ds2:"پست شد",ds3:"در راه",ds4:"تحویل شد",de_note:"این تخمین با فرض تأیید ترجمه در امروز است و آخر هفته‌ها و رخصتی‌های امریکا را شامل نمی‌شود.",tk_sub:"شمارهٔ فرمایش و ایمیلی را که هنگام سفارش استفاده کردید وارد کنید.",tk_btn:"پیگیری",tk_nf:"فرمایشی با این شماره و ایمیل پیدا نشد. هر دو را بررسی کرده دوباره امتحان کنید.",tk_off:"پیگیری آنلاین فعلاً در دسترس نیست. شمارهٔ فرمایش را همراه با ایمیل خود به ما بفرستید تا پاسخ بدهیم.",tk_upd:"آخرین به‌روزرسانی",tk_trk:"پیگیری پست",tk_demo:"نمونه را امتحان کنید: HW-SAMPLE",st_received:"فرمایش دریافت شد",st_translating:"در حال ترجمه",st_review:"بازبینی دوم",st_certified:"تصدیق شد",st_shipped:"ارسال شد",st_delivered:"تحویل شد"
},
ps:{
 ub_call:"وړیا زنګ",ub_247:"۲۴ ساعته خدمتونه",nav_ct:"اړیکه",dl:"د ډیورنډ کرښه",
 ct_title:"له موږ سره اړیکه ونیسئ",ct_sub:"د سند، بیې، شفاهي ژباړې یا ملګرتیا په اړه پوښتنه لرئ؟ پیغام راولېږئ؛ په یوه کاري ورځ کې ځواب درکوو.",
 ct_topic:"موضوع",ct_t1:"رسمي ژباړه",ct_t2:"شفاهي ژباړه",ct_t3:"همکاري",ct_t4:"نور",ct_msg:"پیغام",ct_send:"پیغام ولېږئ",
 ct_ok:"مننه. ستاسو پیغام ولېږل شو او په یوه کاري ورځ کې ځواب درکوو.",ct_err:"مهرباني وکړئ خپل نوم، سم برېښنالیک او پیغام ولیکئ.",ct_fail:"پیغام ونه لېږل شو. مهرباني وکړئ برېښنالیک راولېږئ یا زنګ ووهئ.",
 l_also:"په دې هېوادونو کې هم ویل کېږي:",
 o_lbl:"اصلي سند · دري",t_lbl:"رسمي ژباړه · انګلیسي",sample_note:"د خیالي معلوماتو سره بېلګه. اصلي فرمایشونه په محرمیت سره ترسره کېږي.",
hero_title2:"افغانستان په ډېرو ژبو خبرې کوي. موږ هره کلمه په دقت ژباړو.",
 g_title:"د ژبو شبکه · افغانستان",g_live:"ژوندی",g_lang:"ژبې",g_dial:"لهجې او ډولونه",g_fam:"ژبنۍ کورنۍ",
 g_hint:"غوټې کش کړئ یا پرې ټک وکړئ",g_note:"په افغانستان کې شاوخوا ۴۰ ژبې ویل کېږي؛ دا شبکه اصلي ژبې ښيي.",
 fam_label:"کورنۍ",st_other:"د کوچنیو ټولنو ژبه",demo_title:"د یو سند ژباړه وګورئ",
 demo_sub:"هره رسمي ژباړه د انسان ژباړونکي له خوا لیکل کېږي، د دویم ژباړونکي له خوا کتل کېږي او بیا تصدیقېږي.",to_top:"پورته ورتګ",root:"افغانستان",
 nav_why:"ولې موږ",nav_how:"کار څنګه کېږي",sm1:"ژباړه",sm2:"بیاکتنه",sm3:"تصدیق",certified:"تصدیق شو",today_label:"نن",
 tk:["رسمي ژباړه","روغتیايي شفاهي ژباړه","د ښوونځي شفاهي ژباړه","د لمریزې نېټې بدلون","نوټري تصدیق","د اپوستیل مرسته"],
 chip_names:"نومونه د پاسپورټ سره سم",chip_shamsi:"لمریزه نېټه بدله شوه",chip_review:"د دویم ژباړونکي تایید",
 s_nat:"رسمي ملي ژبې",s_reg:"سیمه‌ییزې رسمي ژبې",s_all:"ویل کېدونکې ژبې",map_note:"نږدې سیمې",
 proc_title:"ستاسو له موبایل څخه تر رسمي ژباړې",proc_sub:"هر فرمایش له همدې دقیقې لارې تېرېږي.",
 p1:"لېږل",p1d:"روښانه انځورونه یا PDF له موبایل یا کمپیوټر څخه راولېږئ.",
 p2:"افغان ژباړونکی",p2d:"هغه ژباړونکی چې افغاني اسناد پېژني، هره کلمه، مهر او نېټه ژباړي.",
 p3:"دویمه بیاکتنه",p3d:"دویم ژباړونکی نومونه، شمېرې او لمریزې نېټې ګوري.",
 p4:"رسمي سپارل",p4d:"لاسلیک شوې رسمي ژباړه د PDF په بڼه په برېښنالیک کې ترلاسه کوئ، او که اړتیا وي کاغذي نسخه.",
 nav_langs:"د افغانستان ژبې",lang_title:"یو وطن، ډېر غږونه",lang_sub:"افغانستان د شاوخوا ۴۰ ژبو کور دی. پر یوه ژبه ټک وکړئ چې وګورئ چېرته ویل کېږي او اصلي ډولونه یې کوم دي.",
 l_where:"چېرته ویل کېږي",l_var:"اصلي ډولونه",st_nat:"رسمي ملي ژبه",st_reg:"په هغو سیمو کې رسمي ژبه چې اکثریت یې پرې خبرې کوي (۱۳۸۲ اساسي قانون)",
 l_offer:"رسمي ژباړه شته",l_ask:"د دې ژبې په اړه له موږ وپوښتئ",l_more:"د افغانستان نورې ژبې:",
 more_list:"براهوي، قرغزي، عربي، ګوجري، ارموړي او پراچي",ask_msg:"سلام هموطن، ایا له دې ژبې سره کار کوئ:",
 poem_title:"دوه شاعران، یو وطن",poet1:"مولانا جلال الدین محمد بلخي",poet2:"رحمان بابا",
 brand:"هموطن",brand_sub:"ژبنی خدمتونه",
 nav_services:"خدمات",nav_hire:"ترجمان بگیرید",nav_docs:"اسناد",nav_dates:"د نېټې بدلون",nav_order:"ټوکری",nav_int:"شفاهي ژباړه",nav_partners:"همکاران",nav_faq:"پوښتنې",
 track:"د فرمایش تعقیب",order_now:"فرمایش ورکړئ",
 hero_title:"ستاسو اسناد، د نوي کور په ژبه.",
 hero_sub:"د پښتو، دري (افغانستان)، فارسي (ایران) او تاجیکي ژبو لپاره رسمي ژباړه، د USCIS، ښوونځیو، محکمو او کارګمارونکو لپاره؛ د افغان، تاجیکستاني او ایراني ژبپوهانو له خوا چې فرهنګ او ژبه له نږدې او د خپلې تجربې له مخې پیژني، او ډېری یې له هغه چاپېریال څخه دي چې تاسو یې څخه راغلي یاست.",
 cta_price:"خپله بیه وګورئ",sup_247:"آنلاین فرمایش، شپه او ورځ",sup_toll:"وړیا تلیفون:",
 demo_head:"ژوندۍ بېلګه: افغاني تذکره",replay:"بیا",
 we_translate:"موږ ژباړو:",other_langs:"د افغانستان د نورو ژبو په اړه له موږ وپوښتئ",
 trust_title:"افغاني اسناد افغاني تخصص غواړي",
 trust_sub:"دري سند د ایراني فارسي سند نه دی، او نومونه، نیټې، مهرونه او رسمي اصطلاحات د افغاني دودونو تعقیبوي، لکه موږ چې همداسې کوو.",
 t1:"افغان ژباړونکي",t1d:"هر افغاني سند هغه ژباړونکي ته سپارل کېږي چې د افغانستان په دري یا پښتو کې روزل شوی وي.",
 t2:"د دویم ژباړونکي بیاکتنه",t2d:"نومونه، نېټې او مهرونه د سپارلو مخکې د دویم ژباړونکي له خوا کتل کېږي.",
 t3:"لمریزې نېټې، دقیقې",t3d:"لمریزې هجري نېټې میلادي ته بدلېږي او بیا کتل کېږي.",
 t4:"وړیا سمون",t4d:"که زموږ له خوا تېروتنه وي، پرته له لګښت یې سموو.",
 docs_title:"سنتي افغاني اسناد",docs_sub:"پر یو سند ټک وکړئ چې د هغه منځپانګه او بیه وګورئ.",
 docs:{tazkira:["تذکره","د افغانستان د تابعیت تذکره، کاغذي یا برېښنايي."],passport:["پاسپورټ","د افغاني پاسپورټ پاڼې، ویزې او مهرونه."],birth:["د زېږون سند","د زېږون سند او د روغتون د زېږون اسناد."],marriage:["نکاح خط","نکاح خط او د واده د ثبت اسناد."],divorce:["د طلاق اسناد","د محکمې پرېکړې او د طلاق اسناد."],diploma:["ډیپلوم او نمرې","د ښوونځي او پوهنتون ډیپلوم، نمرې او شهادتنامې."],medical:["روغتیايي اسناد","د واکسین کارتونه، د معایناتو پایلې او د ډاکټر لیکونه."],legal:["د محکمې او حقوقي اسناد","د محکمې پرېکړې، د پولیسو اسناد او وکالتنامې."],property:["د ملکیت اسناد","قباله او د ملکیت اسناد."],license:["د موټر چلولو جواز","افغاني جواز د DMV او بیمې لپاره."],police:["د پولیسو پاکۍ لیک","د پولیسو د پاکۍ لیک او جنایي سوابق."],business:["د سوداګرۍ جواز","د سوداګرۍ جواز او سوداګریز ثبت."],military:["د پوځي خدمت کارت","د پوځي خدمت کارت او سوابق."],other:["نور سنتي افغاني اسناد","مکتوبونه، د کار اسناد او نور هر سند."]},
 inc1:"د ژباړې د سموالي لاسلیک شوی تصدیق",inc2:"د نومونو لیکدود لکه په پاسپورټ کې",inc3:"د مهرونو، ټاپو او لاسي لیکنو ژباړه",inc4:"د دویم ژباړونکي بیاکتنه",
 from:"له",per_page:"د هرې پاڼې لپاره",order_doc:"دا سند فرمایش کړئ",
 conv_title:"لمریزه نېټه میلادي ته، سملاسي",
 conv_sub:"افغاني اسناد لمریز هجري کلیز کاروي. یوه غلطه نېټه کولی شي د کډوالۍ دوسیه وځنډوي؛ له همدې امله هره نېټه داسې ګورو.",
 conv_cta:"ژباړه فرمایش کړئ",conv_year:"کال",conv_month:"میاشت",conv_day:"ورځ",conv_result:"میلادي نېټه",
 conv_invalid:"دا نېټه په لمریز کلیز کې نشته. ورځ او میاشت وګورئ.",
 months:["وری","غویی","غبرګولی","چنګاښ","زمری","وږی","تله","لړم","لیندۍ","مرغومی","سلواغه","کب"],
 order_title:"خپل اسناد ژباړه کړئ",order_sub:"درې لنډ ګامونه. بیه سملاسي بدلېږي او زموږ تر تایید پورې هېڅ پیسې نه اخیستل کېږي.",
 st1:"ژباړه",st2:"اسناد",st3:"ستاسو معلومات",
 f_lang:"ژبه",f_doc:"د سند ډول",f_pages:"د پاڼو شمېر",f_pages_hint:"هره پاڼه تر ۲۵۰ کلمو یا د سند یو مخ ده.",
 f_speed:"د سپارلو چټکتیا",sp_std:"عادي",sp_std_d:"۲ تر ۳ کاري ورځې",sp_exp:"بیړنی",sp_exp_d:"۱ کاري ورځ",sp_rush:"همدا ورځ",sp_rush_d:"د غرمې ۱۲ بجو مخکې فرمایش",
 f_notary:"نوټري تصدیق",f_apostille:"د اپوستیل مرسته (په بهر کې د کارونې لپاره)",f_mail:"د پوسټ له لارې کاغذي نسخه",
 next:"دوام ورکړئ",back:"شاته",
 drop_title:"فایلونه دلته راکاږئ یا د ټاکلو لپاره ټک وکړئ",drop_hint:"تر ۲۰ انځورونو یا PDF، ټول تر ۸ میګابایټه. د ورځې په رڼا کې روښانه انځورونه ښه دي.",
 f_notes:"ژباړونکي ته یادښت",f_notes_hint:"نومونه د پاسپورټ یا پخوانیو کډوالۍ اسنادو سره سم ولیکئ.",
 err_count:"تر ۲۰ فایلونو پورې لېږلی شئ. اضافي پاڼې په یوه PDF کې یوځای کړئ.",err_size:"د فایلونو ټول حجم باید ۸ میګابایټه یا کم وي.",err_files:"د دوام لپاره لږ تر لږه یو سند ورزیات کړئ.",
 f_name:"بشپړ نوم",f_email:"برېښنالیک",f_phone:"د تلیفون شمېره",f_pref:"څنګه درسره اړیکه ونیسو؟",pref_email:"برېښنالیک",pref_phone:"تلیفوني اړیکه",
 f_consent:"تاییدوم چې دا اسناد زما دي یا یې د لېږلو اجازه لرم.",
 err_details:"خپل نوم او سم برېښنالیک ولیکئ او د تایید خونه نښه کړئ.",
 submit:"فرمایش ولېږئ",sending:"د لېږلو په حال کې…",send_err:"ستاسو امر ونه لېږل شو. مهرباني وکړئ بیا هڅه وکړئ یا د دې سایټ د اړیکې فورم وکاروئ.",
 ok_title:"ستاسو فرمایش ترلاسه شو",ok_no:"ستاسو د فرمایش شمېره:",ok_next:"دا شمېره وساتئ. ستاسو اسناد ګورو او وروستۍ بیه او د تادیې لینک به په یوه کاري ورځ کې درولېږو.",
 pay_now:"اوس تادیه وکړئ",
 est_label:"ستاسو اټکلي بیه",est_note:"وروستۍ بیه ستاسو د اسنادو له کتلو وروسته تاییدېږي. تر هغه وخته هېڅ تادیه نه کوئ.",
 b_trans:"ژباړه",b_speed:"چټک سپارل",b_disc:"د ډیر حجم تخفیف",b_notary:"نوټري تصدیق",b_apostille:"اپوستیل",b_mail:"پوسټي نسخه",
 nudge_more:"د ډیرو ژباړو لپاره؟ {n} نورې پاڼې ورزیاتې کړئ او په ټول امر کې وسپموئ.",nudge_got:"د ډیر حجم تخفیف پلي شو.",
 pairs:["له دري څخه انګلیسي ته","له پښتو څخه انګلیسي ته","له فارسي څخه انګلیسي ته","له انګلیسي څخه دري ته","له انګلیسي څخه پښتو ته"],
 int_kicker:"// ژوندۍ ژباړه · حضوري · ویډیويي · تلیفوني",int_title:"د روغتونونو، ښوونځیو او ادارو لپاره شفاهي ژباړونکي",int_sub:"د دري، پښتو او فارسي روزل شوي ژباړونکي چې د مسلکي اخلاقو او HIPAA پیروي کوي.",
 m_onsite:"حضوري",m_video:"ویډیويي",m_phone:"تلیفوني",
 int1:"روغتیايي",int1d:"لیدنې، په روغتون کې بستر، رخصت او د ناروغ زده کړه.",
 int2:"ښوونځي",int2d:"د مور او پلار او ښوونکو غونډې، د IEP غونډې او نوم لیکنه.",
 int3:"ټولنیز او حقوقي",int3d:"ټولنیز خدمتونه، د بیا مېشتېدو ادارې او د وکیلانو سره غونډې.",
 int_cta:"ژباړونکی وغواړئ",
 par_title:"د کډوالۍ وکیلانو او همکارو ادارو لپاره",
 par_sub:"د خپلو افغان مراجعینو اسناد په ډاډ راولېږئ. یو همکار حساب، لومړیتوب لرونکي خدمتونه او یو میاشتنی بل.",
 par_cta:"همکار شئ",par1:"ستاسو د مراجعینو لپاره لومړیتوب لرونکی سپارل",par2:"د ټولو فرمایشونو لپاره یو میاشتنی بل",par3:"د زیات کار لپاره ځانګړې بیه",par4:"یو ځانګړی مسؤل کس چې ستاسو دوسیې پېژني",
 rev_title:"زموږ پېرودونکي څه وايي",
 sup_title:"شپه او ورځ ستاسو په خدمت کې",sup_body:"هر وخت آنلاین فرمایش ورکړئ. وړیا شمېرې ته زنګ ووهئ؛ ژر به په دري، پښتو یا انګلیسي ځواب درکړو.",
 faq_title:"پوښتنې",
 faq:[["ایا USCIS ستاسو ژباړې مني؟","زموږ رسمي ژباړې د لاسلیک شوي تصدیق سره وي چې د ژباړونکي وړتیا او د ژباړې بشپړتیا او سموالی تاییدوي؛ هماغه بڼه چې USCIS یې غواړي. وروستۍ پرېکړه د ادارې ده."],
 ["د افغانستان دري ژباړئ که د ایران فارسي؟","دواړه. هر سند هغه ژباړونکي ته سپارل کېږي چې هماغه ژبه پېژني؛ افغاني اسناد د افغانستان د دري او پښتو متخصصینو ته."],
 ["نومونه څنګه لیکل کېږي؟","نومونه ستاسو د پاسپورټ یا پخوانیو کډوالۍ اسنادو سره سم لیکو. د فرمایش پر مهال یې په یادښت کې ولیکئ."],
 ["زما ژباړه به کله چمتو شي؟","عادي فرمایشونه ۲ تر ۳ کاري ورځې او بیړني ۱ کاري ورځ وخت نیسي. همدا ورځ سپارل د هغو فرمایشونو لپاره شته چې د کاري ورځو د غرمې ۱۲ بجو مخکې ورکړل شي."],
 ["ایا نوټري تصدیق او اپوستیل هم لرئ؟","هو. د فرمایش پر مهال یې ورزیات کړئ؛ موږ به درته ووایو چې ستاسو کار ته څه اړتیا ده."],
 ["ایا زما معلومات خوندي دي؟","ستاسو اسناد یوازې د ژباړې لپاره کارول کېږي او له سپارلو وروسته زموږ د محرمیت د پالیسۍ سره سم ړنګېږي."]],
 track_title:"د فرمایش تعقیب",track_label:"د فرمایش شمېره",tk_need:"د فرمایش شمېره او هغه ایمیل ولیکئ چې د فرمایش پر مهال مو کارولی و.",tk_email:"د فرمایش ایمیل",
 rights:"ټول حقونه خوندي دي.",privacy:"محرمیت",cookies:"د کوکي پالیسي",comm_map:"د ټولنې نقشه",how_work:"موږ څنګه کار کوو",terms:"شرایط",
 wa_msg:"سلام هموطن، غواړم یو سند وژباړم.",track_msg:"مهرباني وکړئ د فرمایش حالت:",int_mail:"د ژباړونکي غوښتنه",par_mail:"د همکارۍ غوښتنه",
trust_one:"رسمي او تصدیق شوې ژباړې، انساني ژباړونکي، محرمانه چلند، او په ټول امریکا او کاناډا کې لېږل.",promise1:"هر رسمي ژباړه د یو انساني ژباړونکي لخوا لیکل کېږي، د دویم ژبپوه لخوا کتل کېږي او بیا تصدیقېږي.",tr1:"رسمي او تصدیق شوې ژباړې",tr2:"انساني ژباړونکي، نه ماشیني",tr3:"محرمانه چلند",tr4:"په ټول امریکا او کاناډا کې لېږل",m_detect:"پېژندل شوې لهجه",up_title:"خپل اسناد همدلته پورته کړئ",up_hint:"انځورونه یا PDF دلته واچوئ (تر ۲۰ فایلونو). تاسو به مستقیم د بیې او فرمایش جزیاتو ته بوځو.",up_btn:"فایلونه وټاکئ",s_live:"ژوندۍ ناسته · بېلګه",s_doc:"ډاکټر",s_int:"ژباړونکی",s_pat:"ناروغ",s_desc:"زموږ ژباړونکي حضوري، ویډیويي یا تلیفوني کار کوي؛ هر څه دقیق او بشپړ ژباړي، بې‌پلوه پاتې کېږي او هره خبره محرمانه ساتي.",nav_ship:"لېږل او پوسټ",nav_home:"کور",nav_demo:"ژوندۍ بېلګه",sh_title:"په ټول امریکا او کاناډا کې لېږل او پوسټ",sh_sub:"هر فرمایش د برېښنالیک له لارې رسمي PDF لري. که کاغذي نسخې ته اړتیا لرئ، د USPS له لارې یې د تعقیب شمېرې سره پوسټ کوو.",th_service:"خدمت",th_time:"معمول وخت",th_price:"بیه",g_us:"متحده ایالات (USPS)",g_ca:"کاناډا (USPS نړیوال)",pdf_row:"رسمي PDF په برېښنالیک کې",pdf_time:"د ژباړې سره",incl:"شامل",d25:"۲ تر ۵ کاري ورځې",d13:"۱ تر ۳ کاري ورځې",d12:"۱ تر ۲ کاري ورځې",d714:"۷ تر ۱۴ کاري ورځې",d610:"۶ تر ۱۰ کاري ورځې",d35:"۳ تر ۵ کاري ورځې",sh_r1:"په راتلونکې کاري ورځ پوسټ",sh_r1d:"کاغذي نسخې د ژباړې له بشپړېدو او تایید یوه کاري ورځ وروسته لېږل کېږي.",sh_r2:"د تعقیب شمېره په برېښنالیک کې",sh_r2d:"څنګه چې کڅوړه ولېږل شي، د تعقیب شمېره درته لېږل کېږي (په هغو خدمتونو کې چې تعقیب لري).",sh_r3:"د سپارلو وختونه اټکلي دي",sh_r3d:"وختونه د USPS اټکل دي، تضمین نه دي، او د اونۍ پای او رخصتۍ پکې نه شمېرل کېږي.",sh_r4:"هغه پتې چې ورته لېږو",sh_r4d:"د امریکا د سړکونو پتې، پوسټ بکسونه او APO/FPO، او د کاناډا ټولې پتې د پوسټ کوډ سره.",sh_r5:"ورکه یا زیانمنه کڅوړه",sh_r5d:"که تعقیب وښيي چې کڅوړه ورکه شوې، هغه وړیا په همغه خدمت بیا چاپوو او لېږو.",sh_r6:"کاناډا: ګمرک او لګښتونه",sh_r6d:"چاپي اسناد معمولاً بې له ګمرکي محصول تېرېږي. هر محلي لګښت د ترلاسه کوونکي په غاړه دی.",sh_note:"بیړه لرئ؟ ډېرې ادارې، د USCIS په ګډون د ډېرو غوښتنو لپاره، د رسمي ژباړې کاپي مني؛ کېدای شي همدا PDF بس وي. د ترلاسه کوونکي شرطونه وګورئ. د FedEx یا UPS له لارې لېږل د غوښتنې پر بنسټ شته او بیه یې جلا ویل کېږي.",f_ship:"د کاغذي نسخې لېږل",ship_none:"یوازې PDF (شامل)",f_addr:"پوسټي پته",b_ship:"د لېږلو لګښت",fm_services:"// خدمتونه",fm_company:"// شرکت",fm_help:"// مرسته او پالیسۍ",f_about:"د دري، پښتو او فارسي رسمي ژباړه او ترجمانۍ د افغان ژبپوهانو لخوا، د متحده ایالاتو او کاناډا په ټولو پېرودونکو کې خدمت.",f_refund:"بېرته ورکړه او لغوه",f_access:"لاسرسی",f_disclaimer:"د هموطن د ژبې خدمتونه یو خصوصي شرکت دی او له USCIS یا کومې دولتي ادارې سره تړاو نه لري. د ژباړې منل د ترلاسه کوونکې ادارې پرېکړه ده.",g_var:"ډولونه",g_cty:"هېوادونه",g_pts:"سیمې پر نقشه",st_req:"د غوښتنې پر بنسټ",hero_sub:"د پښتو، دري (افغانستان)، فارسي (ایران) او تاجیکي ژبو لپاره رسمي ژباړه، د USCIS، ښوونځیو، محکمو او کارګمارونکو لپاره؛ د افغان، تاجیکستاني او ایراني ژبپوهانو له خوا چې فرهنګ او ژبه له نږدې او د خپلې تجربې له مخې پیژني، او ډېری یې له هغه چاپېریال څخه دي چې تاسو یې څخه راغلي یاست.",t1d:"هر سند هغه ژبپوه ته سپارو چې د هغې لهجه وايي او سیمه یې پېژني؛ ډېری وخت څوک چې ستاسو په څېر شالید لري.",
sup_title:"د ورځې ۲۴ ساعته، د اونۍ ۷ ورځې ستاسو په خدمت کې",map_hint:"پر یو هېواد، ښار یا ژبه کلیک وکړئ",cv_title:"په دې هېواد کې ویل کېدونکې ژبې",cv_hint:"پر یوه ژبه ټک وکړئ چې جزیات یې وګورئ.",places:"پر نقشه ځایونه",cv_af:"د افغانستان ټولې ژبې",it_med:"روغتیايي",it_sch:"ښوونځی",it_leg:"حقوقي او ټولنیز",r_doc:"ډاکټر",r_pat:"ناروغ",r_teacher:"ښوونکی",r_parent:"مور او پلار",r_case:"ټولنیز کارکوونکی",r_client:"مراجع",p_acc:"دقیق او بشپړ",p_neu:"بې‌پلوه",p_con:"محرمانه",ir_sub:"خپله اړتیا ولیکئ. معمولاً په څو ساعتونو کې شتون او بیه تاییدوو.",f_org:"اداره",f_lang2:"اړینه ژبه",f_setting:"چاپېریال",f_mode:"بڼه",f_date:"نېټه",f_time:"د پیل وخت",f_dur:"اټکلي موده",f_loc:"پته یا د غونډې لینک",f_notes2:"جزیات (مهرباني وکړئ روغتیايي معلومات مه لیکئ)",d1h:"۱ ساعت",d2h:"۲ ساعته",dhalf:"نیمه ورځ",dfull:"ټوله ورځ",ir_send:"غوښتنه ولېږئ",ir_ok:"غوښتنه ترلاسه شوه. ژر به د تایید لپاره درسره اړیکه ونیسو.",form_fail:"فورمه ونه لېږل شوه. مهرباني وکړئ دې برېښنالیک ته یې ولېږئ:",form_req:"مهرباني وکړئ اړین برخې ډکې کړئ.",pa_sub:"د خپلې ادارې په اړه ولیکئ چې ستاسو همکار حساب جوړ کړو.",f_otype:"د ادارې ډول",ot_law:"د وکالت دفتر",ot_res:"د بیا مېشتېدو اداره",ot_hos:"روغتون یا کلینیک",ot_sch:"ښوونځی یا تعلیمي حوزه",f_vol:"اټکلی میاشتنی حجم",v1:"۱ تر ۱۰ اسناد",v2:"۱۱ تر ۵۰ اسناد",v3:"له ۵۰ زیات اسناد",v4:"د شفاهي ژباړې ساعتونه",pa_send:"د همکارۍ غوښتنه ولېږئ",pa_ok:"مننه. ستاسو غوښتنه ګورو او په یوه کاري ورځ کې درسره اړیکه نیسو.",de_title:"د سپارلو نېټه اټکل کړئ",de_to:"لېږل ته",de_svc:"خدمت",de_eta:"اټکلی رسېدل",de_from:"له ویرجینیا لېږل کېږي",ds1:"تصدیق او چاپ",ds2:"پوسټ شو",ds3:"په لاره کې",ds4:"وسپارل شو",de_note:"دا اټکل په دې فرض دی چې ژباړه نن تایید شي او د اونۍ پای او د امریکا رخصتۍ پکې نه شمېرل کېږي.",tk_sub:"د فرمایش شمېره او هغه ایمیل ولیکئ چې د فرمایش پر مهال مو کارولی و.",tk_btn:"تعقیب",tk_nf:"د دې شمېرې او ایمیل سره فرمایش ونه موندل شو. دواړه وګورئ او بیا هڅه وکړئ.",tk_off:"آنلاین تعقیب اوس شتون نه لري. د فرمایش شمېره ستاسو ایمیل سره راولېږئ، موږ به ځواب درکړو.",tk_upd:"وروستی تازه کول",tk_trk:"د پوسټ تعقیب",tk_demo:"بېلګه وازمویئ: HW-SAMPLE",st_received:"فرمایش ترلاسه شو",st_translating:"د ژباړې په حال کې",st_review:"دویمه بیاکتنه",st_certified:"تصدیق شو",st_shipped:"ولېږل شو",st_delivered:"وسپارل شو"
}};

for(const l of ["en","fa","ps"]) T[l].faq.push(...{"en": [["What payment methods do you accept?", "You pay online by card through our secure payment page after we confirm your price. Organizations can also pay by monthly invoice."], ["What is the difference between a certified and a notarized translation?", "A certified translation includes our signed statement that it is complete and accurate. Notarization adds a notary's stamp confirming who signed that statement; it does not verify the translation itself."], ["What if my photos are blurry?", "Send the clearest photos you can, taken flat in good light. If any part can't be read, we'll ask for a better photo before we start, so nothing is guessed."], ["My tazkira shows my age instead of a full birth date. What do you do?", "Many paper tazkiras record age in a given year rather than a full date. We translate exactly what the document says and never add dates that aren't there."], ["Do you translate from English into Dari or Pashto?", "Yes. We translate school letters, medical instructions, forms and notices from English into Dari, Pashto and Farsi for families and organizations."], ["Can I use your translations in Canada?", "Yes. For Immigration, Refugees and Citizenship Canada (IRCC), a translation by a translator who isn't certified in Canada must include an affidavit sworn before a commissioner or notary. Tell us it's for Canada and we'll prepare it correctly."], ["How much notice do you need to book an interpreter?", "We recommend at least 48 hours for on-site interpreting. Video and phone interpreting can often be arranged the same day, depending on availability."], ["What if I need a correction or a change?", "If we made an error, we correct it free. If your details change, such as a name spelling you want to match a new passport, we update the translation for a small fee."]], "fa": [["چه روش‌های پرداخت را قبول می‌کنید؟", "پس از تأیید قیمت، از طریق صفحهٔ امن پرداخت با کارت بانکی پرداخت می‌کنید. ادارات می‌توانند با بل ماهانه نیز پرداخت کنند."], ["تفاوت ترجمهٔ رسمی و تصدیق نوتری چیست؟", "ترجمهٔ رسمی شامل اظهارنامهٔ امضاشدهٔ ما مبنی بر کامل و درست بودن ترجمه است. تصدیق نوتری مهری است که هویت امضاکنندهٔ این اظهارنامه را تأیید می‌کند، نه خود ترجمه را."], ["اگر عکس‌های من واضح نباشند چه؟", "واضح‌ترین عکس ممکن را در نور خوب و به‌صورت صاف بفرستید. اگر قسمتی خوانا نباشد، پیش از شروع عکس بهتری می‌خواهیم تا هیچ چیزی حدس زده نشود."], ["تذکرهٔ من به‌جای تاریخ کامل تولد، سن مرا نشان می‌دهد. چه می‌کنید؟", "در بسیاری از تذکره‌های کاغذی به‌جای تاریخ کامل، سن شخص در یک سال مشخص نوشته شده است. ما دقیقاً همان چیزی را ترجمه می‌کنیم که در سند آمده و تاریخی را که در آن نیست اضافه نمی‌کنیم."], ["آیا از انگلیسی به دری یا پښتو هم ترجمه می‌کنید؟", "بله. نامه‌های مکتب، رهنمودهای صحی، فورم‌ها و اطلاعیه‌ها را برای خانواده‌ها و ادارات از انگلیسی به دری، پښتو و فارسی ترجمه می‌کنیم."], ["آیا می‌توانم ترجمهٔ شما را در کانادا استفاده کنم؟", "بله. برای ادارهٔ مهاجرت کانادا (IRCC)، ترجمه‌ای که مترجم دارای جواز کانادایی انجام نداده باشد باید همراه با سوگندنامه‌ای باشد که نزد مأمور رسمی یا نوتری امضا شده است. بگویید برای کانادا است تا آن را درست آماده کنیم."], ["برای رزرو ترجمان چقدر پیش‌تر خبر بدهیم؟", "برای ترجمانی حضوری دست‌کم ۴۸ ساعت پیش‌تر پیشنهاد می‌کنیم. ترجمانی ویدیویی و تلفونی اغلب در همان روز ممکن است، بسته به دسترسی."], ["اگر به اصلاح یا تغییر نیاز داشته باشم چه؟", "اگر اشتباه از ما باشد، رایگان اصلاح می‌کنیم. اگر معلومات شما تغییر کند، مثلاً املای نام را مطابق پاسپورت جدید بخواهید، با هزینهٔ اندک ترجمه را به‌روز می‌کنیم."]], "ps": [["د تادیې کومې لارې منئ؟", "د بیې له تایید وروسته، د خوندي تادیې له پاڼې د بانکي کارت له لارې تادیه کوئ. ادارې کولی شي د میاشتني بل له لارې هم تادیه وکړي."], ["د رسمي ژباړې او نوټري تصدیق توپیر څه دی؟", "رسمي ژباړه زموږ لاسلیک شوې اعلامیه لري چې ژباړه بشپړه او سمه ده. نوټري تصدیق هغه مهر دی چې د دې اعلامیې د لاسلیک کوونکي هویت تاییدوي، نه پخپله ژباړه."], ["که زما انځورونه روښانه نه وي څه به کېږي؟", "تر ټولو روښانه انځورونه په ښه رڼا کې او برابر راولېږئ. که کومه برخه ونه لوستل شي، د پیل مخکې ښه انځور غواړو چې هېڅ شی اټکل نه شي."], ["زما په تذکره کې د زېږون بشپړې نېټې پر ځای عمر لیکل شوی. څه کوئ؟", "په ډېرو کاغذي تذکرو کې د بشپړې نېټې پر ځای په یوه ټاکلي کال کې عمر لیکل شوی. موږ هماغه څه ژباړو چې په سند کې لیکل شوي او هغه نېټه نه ورزیاتوو چې پکې نشته."], ["ایا له انګلیسي څخه دري یا پښتو ته هم ژباړئ؟", "هو. د ښوونځي لیکونه، روغتیايي لارښوونې، فورمې او خبرتیاوې د کورنیو او ادارو لپاره له انګلیسي څخه دري، پښتو او فارسي ته ژباړو."], ["ایا ستاسو ژباړه په کاناډا کې کارولی شم؟", "هو. د کاناډا د کډوالۍ ادارې (IRCC) لپاره، هغه ژباړه چې د کاناډا جواز لرونکي ژباړونکي نه وي کړې باید د رسمي مامور یا نوټري په وړاندې لاسلیک شوې حلفنامه ولري. ووایاست چې د کاناډا لپاره ده چې سمه یې چمتو کړو."], ["د ژباړونکي د ټاکلو لپاره څومره وړاندې خبر ورکړو؟", "د حضوري شفاهي ژباړې لپاره لږ تر لږه ۴۸ ساعته وړاندې وړاندیز کوو. ویډیويي او تلیفوني ژباړه ډېری وخت په همدې ورځ کېدای شي، د شتون پر بنسټ."], ["که سمون یا بدلون ته اړتیا ولرم څه به کېږي؟", "که تېروتنه زموږ وي، وړیا یې سموو. که ستاسو معلومات بدل شي، لکه د نوي پاسپورټ سره سم د نوم لیکدود، د لږ لګښت په بدل کې ژباړه تازه کوو."]]}[l]);
const PAIRS=["dari-en","pashto-en","farsi-en","en-dari","en-pashto"];
const DOC_KEYS=["tazkira","passport","birth","marriage","divorce","diploma","medical","legal","property","license","police","business","military","other"];
const ICONS={
 police:'<circle cx="12" cy="12" r="8"/><path d="M12 8v5l3 2"/>',
 business:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2"/>',
 military:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',
 tazkira:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2.5"/><path d="M14 10h4M14 14h4"/>',
 passport:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',
 birth:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
 marriage:'<circle cx="9" cy="14" r="4.5"/><circle cx="15" cy="14" r="4.5"/><path d="M10 5l2-2 2 2"/>',
 divorce:'<circle cx="7.5" cy="13" r="4"/><circle cx="16.5" cy="13" r="4"/>',
 diploma:'<path d="M3 9l9-4 9 4-9 4-9-4z"/><path d="M7 11v4c0 1.5 2.5 3 5 3s5-1.5 5-3v-4M21 9v5"/>',
 medical:'<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/>',
 legal:'<path d="M12 4v16M7 20h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
 property:'<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
 license:'<path d="M5 15l1.5-5h11L19 15"/><rect x="3" y="15" width="18" height="4" rx="1"/><circle cx="7.5" cy="17" r=".6"/><circle cx="16.5" cy="17" r=".6"/>',
 other:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>'
};
const HTML_LANG={en:"en",fa:"fa-AF",ps:"ps"};
const LOCALE={en:"en-US",fa:"fa-AF",ps:"ps-AF"};
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const PAIRLBL={en:"Other to English",fa:"از دری به انگلیسی",ps:"له پښتو څخه انګلیسي ته"};
let lang="en", step=1, files=[];
const t=k=>T[lang][k];
const money=n=>"$"+(Math.round(n*100)/100).toFixed(2).replace(/\.00$/,"");
const fmt=(s,o)=>s.replace(/\{(\w)\}/g,(_,k)=>o[k]);
const ICON=(k,w)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ${w?`width="${w}" height="${w}"`:""}>${ICONS[k]}</svg>`;

/* ---------- Links from config ---------- */
function applyConfig(){
  $$("[data-cfg]").forEach(el=>el.textContent=CONFIG[el.dataset.cfg]);
  $$("[data-price]").forEach(el=>{if(CONFIG.prices[el.dataset.price]!=null)el.textContent="+"+money(CONFIG.prices[el.dataset.price]);});
  const tel="tel:"+("+1"+CONFIG.tollFree.replace(/\D/g,""));
  $$("[data-href]").forEach(el=>{
    const k=el.dataset.href;
    if(k==="tel") el.href=tel;
    else if(k==="mail") el.href=`mailto:${CONFIG.email}`;
    else if(k==="mail-int") el.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent(t("int_mail"))}`;
    else if(k==="mail-par") el.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent(t("par_mail"))}`;
  });
  (($("#yr"))||{}).textContent=new Date().getFullYear();
}

/* ---------- Language ---------- */
function fillSelect(sel,labels,keys){const v=sel.value;sel.innerHTML=labels.map((l,i)=>`<option value="${keys[i]}">${l}</option>`).join("");if(v)sel.value=v;}
function render(){
  const d=T[lang];
  document.documentElement.lang=HTML_LANG[lang];
  document.documentElement.dir=lang==="en"?"ltr":"rtl";
  $$("[data-i18n]").forEach(el=>{const v=d[el.dataset.i18n]; if(typeof v==="string") el.textContent=v;});
  $$("[data-setlang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.setlang===lang));
  $("#docGrid").innerHTML=DOC_KEYS.map(k=>`<button type="button" class="doc-card" data-doc="${k}"><span class="thumb">${docThumb(k)}</span><b>${d.docs[k][0]}</b><span class="d">${d.docs[k][1]}</span><span class="sc-go dcart" data-k="${k}">Add to cart</span><span class="arrow" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></button>`).join("");
  fillSelect($("#pair"),d.pairs,PAIRS);
  fillSelect($("#doctype"),DOC_KEYS.map(k=>d.docs[k][0]),DOC_KEYS);
  const m=$("#cm"); if(m){const mv=m.value||"5";
  m.innerHTML=d.months.map((x,i)=>`<option value="${i+1}">${x} (${i+1})</option>`).join(""); m.value=mv;}
  $("#faqList").innerHTML=d.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("");
  renderReviews(); buildAstro(); renderToday(); renderPanel(); $$(".af-map .nbl,.af-map .dlabel").forEach(el=>el.textContent=el.dataset[lang]); renderGeo(); renderMatch(); renderShip(); renderScene(); renderDest(); renderSpy(); splitHero(); renderSocial(); numberIdx(); setupReveal();
  $("#fLang").value=lang;
  applyConfig(); calc(); convert();
}
function setLang(l){
  if(l===lang) return;
  const main=$("main"); main.classList.add("switching");
  setTimeout(()=>{lang=l;render();main.classList.remove("switching");},reduce?0:160);
  try{localStorage.setItem("hw-lang",l);}catch(e){}
}

/* ---------- Hero demo ---------- */
let demoRun=0;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function typeInto(el,text,run){el.classList.add("caret");el.textContent="";for(const ch of text){if(run!==demoRun)return;el.textContent+=ch;await sleep(38);}el.classList.remove("caret");}
async function playDemo(){
  const run=++demoRun;
  const title=$("#enTitle"), rows=$$(".c-col.en .row"), all=$$(".c-cols .row"), seal=$("#seal"), doc=$("#demoDoc");
  const chips=["#chipNames","#chipShamsi","#chipReview"].map(q=>$(q)), bars=["#sm1","#sm2","#sm3"].map(q=>$(q));
  const fill=(i,w)=>{bars[i].querySelector("i").style.width=w+"%";if(w===100)bars[i].classList.add("done");};
  if(reduce){chips.forEach(c=>c.classList.add("show"));title.textContent="Afghan National ID (Tazkira)";rows.forEach(r=>{const v=r.querySelector(".v");v.textContent=v.dataset.type;});[0,1,2].forEach(i=>fill(i,100));seal.classList.add("show");return;}
  title.textContent="";rows.forEach(r=>r.querySelector(".v").textContent="");seal.classList.remove("show");all.forEach(r=>r.classList.remove("on"));
  chips.forEach(c=>c.classList.remove("show"));bars.forEach(b=>{b.classList.remove("done");b.querySelector("i").style.width="0";});
  doc.classList.add("scanning");
  await sleep(500); await typeInto(title,"Afghan National ID (Tazkira)",run);
  for(let i=0;i<rows.length;i++){
    if(run!==demoRun) return;
    all.forEach(r=>r.classList.toggle("on",r.dataset.r==i));
    fill(0,25*(i+1));
    const v=rows[i].querySelector(".v");
    if(i===2){await typeInto(v,"12 Asad 1370",run);await sleep(650);if(run!==demoRun)return;await typeInto(v,v.dataset.type,run);chips[1].classList.add("show");}
    else await typeInto(v,v.dataset.type,run);
    if(i===1) chips[0].classList.add("show");
    await sleep(250);
  }
  all.forEach(r=>r.classList.remove("on")); doc.classList.remove("scanning");
  fill(1,100); await sleep(900); if(run!==demoRun) return;
  fill(2,100); await sleep(700); if(run!==demoRun) return;
  seal.classList.add("show"); chips[2].classList.add("show");
}

/* ---------- Shamsi converter ---------- */
const PF=(()=>{try{return new Intl.DateTimeFormat("en-US-u-ca-persian",{timeZone:"UTC",year:"numeric",month:"numeric",day:"numeric"});}catch(e){return null;}})();
function shamsiParts(date){const p={};PF.formatToParts(date).forEach(x=>{if(x.type!=="literal")p[x.type]=parseInt(x.value,10);});return p;}
function toGregorian(jy,jm,jd){
  if(!PF||!jy||!jm||!jd||jd<1||jd>31) return null;
  const offset=(jm<=6?(jm-1)*31:186+(jm-7)*30)+(jd-1);
  const base=Date.UTC(jy+621,2,21)+offset*864e5;
  for(const k of [0,-1,1,-2,2,-3,3]){const d=new Date(base+k*864e5),p=shamsiParts(d);if(p.year===jy&&p.month===jm&&p.day===jd)return d;}
  return null;
}
const normDigits=s=>String(s).replace(/[۰-۹]/g,c=>"۰۱۲۳۴۵۶۷۸۹".indexOf(c)).replace(/[٠-٩]/g,c=>"٠١٢٣٤٥٦٧٨٩".indexOf(c));
function convert(){
  const big=$("#convBig"),loc=$("#convLoc"); if(!big||!loc) return;
  rotateAstro();
  const d=toGregorian(parseInt(normDigits($("#cy").value)),parseInt($("#cm").value),parseInt(normDigits($("#cd").value)));
  if(!d){big.textContent="";loc.innerHTML=`<span class="err">${t("conv_invalid")}</span>`;return;}
  big.textContent=new Intl.DateTimeFormat("en-US",{timeZone:"UTC",year:"numeric",month:"long",day:"numeric"}).format(d);
  if(lang==="en"){loc.textContent=new Intl.DateTimeFormat("en-US",{timeZone:"UTC",weekday:"long"}).format(d);}
  else{try{loc.textContent=new Intl.DateTimeFormat(LOCALE[lang],{timeZone:"UTC",calendar:"gregory",weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(d);}catch(e){loc.textContent="";}}
  if(!reduce){big.style.opacity=.3;requestAnimationFrame(()=>requestAnimationFrame(()=>big.style.opacity=1));}
}



/* ---------- Astrolabe ring (Afghan months) ---------- */
function buildAstro(){
  const g=$("#astroRing"); if(!g) return; const ms=t("months"); let h="";
  for(let i=0;i<72;i++){const a=i*5*Math.PI/180,r1=i%6===0?150:155,r2=160;h+=`<line x1="${210+r1*Math.sin(a)}" y1="${210-r1*Math.cos(a)}" x2="${210+r2*Math.sin(a)}" y2="${210-r2*Math.cos(a)}" stroke="rgba(243,207,110,.5)" stroke-width="${i%6===0?1.6:.8}"/>`;}
  ms.forEach((m,i)=>{const deg=i*30;h+=`<text class="${i}" x="210" y="34" text-anchor="middle" transform="rotate(${deg} 210 210)">${m}</text>`;});
  g.innerHTML=h; rotateAstro();
}
function rotateAstro(){
  const g=$("#astroRing"); if(!g) return;
  const m=parseInt($("#cm").value)||1;
  g.style.transform=`rotate(${-(m-1)*30}deg)`;
  g.querySelectorAll("text").forEach((el,i)=>el.classList.toggle("on",i===m-1));
}


/* ---------- Price calculator ---------- */
let shown=0,anim;
function animateTotal(to){
  const el=$("#total");
  if(reduce){el.textContent=money(to);shown=to;return;}
  cancelAnimationFrame(anim);const from=shown,start=performance.now();
  const tick=now=>{const p=Math.min(1,(now-start)/450),e=1-Math.pow(1-p,3);const v=from+(to-from)*e;el.textContent=money(v);if(p<1)anim=requestAnimationFrame(tick);else shown=to;};
  anim=requestAnimationFrame(tick);
}
function calc(){
  const lines=(typeof window.docLines==="function")?window.docLines():[];
  const tt=(typeof window.docTotals==="function")?window.docTotals():{total:0,pages:0,famOn:false,fam:0};
  const rows=lines.map(l=>[`${l.label} (${l.pages} × ${money(l.pages?l.pre/l.pages:0)})`,l.pre]);
  if(tt.fam) rows.push([`${t("b_disc")} `,-tt.fam,"disc"]);
  const af=$("#addrField"); const sv=($("#shipSel")||{}).value||"none"; if(af) af.hidden=sv==="none";
  $("#breakdown").innerHTML=rows.map(r=>`<tr class="${r[2]||""}"><td>${r[0]}</td><td>${r[1]<0?"−"+money(-r[1]):money(r[1])}</td></tr>`).join("");
  (($("#nudge"))||{}).textContent=tt.famOn?t("nudge_got"):fmt(t("nudge_more"),{n:CONFIG.family.pages-tt.pages});
  window.DOCTOTAL=lines.length?tt.total:0;
  $("#fEstimate").value=money(window.DOCTOTAL);
  animateTotal(window.DOCTOTAL);
  if(typeof window.renderCartNow==="function") window.renderCartNow();
}

/* ---------- Wizard ---------- */
function goStep(n){
  if(n===3&&!window.cartCount()){(($("#fileErr"))||{}).textContent=t("err_files");n=2;}
  if(n>step&&step===2&&!window.cartCount()){(($("#fileErr"))||{}).textContent=t("err_files");return;}
  step=n;
  $$(".panel").forEach(p=>p.classList.toggle("cur",p.dataset.panel==String(n)));
  $$("#stepper button").forEach(b=>{const s=+b.dataset.step;b.classList.toggle("cur",s===n);b.classList.toggle("done",typeof n==="number"&&s<n||n==="done");});
}
function renderFiles(){
  $("#fileList").innerHTML=files.map((f,i)=>`<li>${ICON("other",22)}<span>${f.name}</span><small class="ltr">${(f.size/1048576).toFixed(1)} MB</small><button type="button" data-rm="${i}">×</button></li>`).join("");
}
(function(){var a=document.getElementById("largeLink"),b=document.getElementById("bookLink"); if(a&&CONFIG.largeUploadUrl){a.href=CONFIG.largeUploadUrl;a.hidden=false;} if(b&&CONFIG.bookingUrl){b.href=CONFIG.bookingUrl;b.hidden=false;}})();
function addFiles(list){
  const err=$("#fileErr");err.textContent="";
  for(const f of list){
    if(files.length>=CONFIG.maxFiles){err.textContent=t("err_count");break;}
    const total=files.reduce((s,x)=>s+x.size,0)+f.size;
    if(total>CONFIG.maxMB*1048576){err.textContent=t("err_size");break;}
    files.push(f);
  }
  renderFiles();
}

/* ---------- Reviews ---------- */
function renderReviews(){
  const sec=$("#reviews");
  if(!CONFIG.reviews.length){sec.hidden=true;return;}
  sec.hidden=false;
  $("#revGrid").innerHTML=CONFIG.reviews.map(r=>`<div class="rev"><div class="stars" aria-label="${r.stars} / 5">${"★".repeat(r.stars)}</div><p>${r.text}</p><small>${r.name}</small></div>`).join("");
}

/* ---------- Events ---------- */
$$("[data-setlang]").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.setlang)));
$(".menu-btn").addEventListener("click",e=>{const n=$("#mainNav"),o=n.classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",o);});
$$("#mainNav a").forEach(a=>a.addEventListener("click",()=>{$("#mainNav").classList.remove("open");$(".menu-btn").setAttribute("aria-expanded","false");}));
/* replay removed */

$("#docGrid").addEventListener("click",e=>{
    const rm=e.target.closest(".dcart .rm-txt"); if(rm){ const dc=rm.closest(".dcart"); if(window.removeCart) window.removeCart("doc-"+dc.getAttribute("data-k")); if(window.refreshDocLabels) window.refreshDocLabels(); return; }
  const c=e.target.closest("[data-doc]"); if(!c) return;
  const k=c.dataset.doc,d=t("docs")[k];
  if(window.openDetail){ window.openDetail("doc-"+k); return; }
  $("#docDlgIcon").innerHTML=`<span class="icon-tile">${ICON(k)}</span>`; (($("#docDlgTitle"))||{}).textContent=d[0]; (($("#docDlgDesc"))||{}).textContent=d[1];
  (($("#docDlgPrice"))||{}).textContent=money(CONFIG.prices.perPage); $("#docDlgOrder").dataset.doc=k;
  $("#docDlg").showModal();
});
$("#docDlgOrder").addEventListener("click",e=>{
  $("#doctype").value=e.currentTarget.dataset.doc; $("#docDlg").close(); goStep(1);
  $("#order").scrollIntoView({behavior:reduce?"auto":"smooth"});
});
$$("[data-open]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();$("#"+b.dataset.open).showModal();}));
$$("dialog").forEach(d=>{
  d.addEventListener("click",e=>{if(e.target===d||e.target.closest("[data-close]"))d.close();});
});

["#cy","#cm","#cd"].forEach(s=>{const el=$(s); if(el) el.addEventListener("input",convert);});

$("#orderForm").addEventListener("input",e=>{if(!e.target.closest("[data-panel='3']"))calc();});
$("#pgMinus").addEventListener("click",()=>{const p=$("#pages");p.value=Math.max(1,(+p.value||1)-1);calc();});
$("#pgPlus").addEventListener("click",()=>{const p=$("#pages");p.value=Math.min(200,(+p.value||1)+1);calc();});
$$("[data-next]").forEach(b=>b.addEventListener("click",()=>goStep(+b.dataset.next)));
$$("#stepper button").forEach(b=>b.addEventListener("click",()=>{if(step!=="done")goStep(+b.dataset.step);}));

const drop=$("#drop"),picker=$("#picker");
picker.addEventListener("change",()=>{addFiles(picker.files);picker.value="";});
["dragenter","dragover"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add("over");}));
["dragleave","drop"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove("over");}));
drop.addEventListener("drop",e=>addFiles(e.dataTransfer.files));
$("#fileList").addEventListener("click",e=>{const b=e.target.closest("[data-rm]");if(b){files.splice(+b.dataset.rm,1);renderFiles();}});

$("#orderForm").addEventListener("submit",e=>{
  e.preventDefault();
  const err=$("#detailErr");
  if(!$("#consent").checked||!$("#polConsent").checked){err.textContent=t("err_details");return;}
  if(!window.cartCount()){err.textContent=t("err_files");return;}
  err.textContent="";
  payCart();
});

/* Cursor glow on document tiles */
$("#docGrid").addEventListener("pointermove",e=>{const c=e.target.closest(".doc-card");if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px");});






/* ---------- Document thumbnails (samples) ---------- */
const DOCT={tazkira:["card","تذکرهٔ تابعیت","NATIONAL ID"],passport:["book","پاسپورت","PASSPORT"],birth:["page","سند تولد","BIRTH CERTIFICATE","seal"],marriage:["page","نکاح‌خط","MARRIAGE CERTIFICATE","seal"],divorce:["page","طلاق‌نامه","DIVORCE DECREE","stamp"],diploma:["page","دیپلوم","DIPLOMA","table"],medical:["page","سند صحی","MEDICAL RECORD","table"],legal:["page","حکم محکمه","COURT DECISION","stamp"],property:["page","قباله","PROPERTY DEED","plot"],license:["card","جواز رانندگی","DRIVER LICENSE"],police:["page","گواهی پولیس","POLICE CLEARANCE","seal"],business:["card","جواز کسب","BUSINESS LICENSE"],military:["card","کارت خدمت نظامی","MILITARY SERVICE"],other:["page","مکتوب","OFFICIAL LETTER","seal"]};
function docThumb(k){
  const[type,fa,en,extra]=DOCT[k];
  const lines=(x,y,w,n,gap,rtl)=>{let o="";for(let i=0;i<n;i++){const ww=w*(.55+((i*37+k.length*13)%40)/100);o+=`<rect x="${rtl?x+w-ww:x}" y="${y+i*gap}" width="${ww}" height="3.2" rx="1.6" fill="#0E2235" fill-opacity=".22"/>`;}return o;};
  const layer=(rtl)=>{const title=rtl?fa:en,tf=rtl?"Vazirmatn,'Noto Naskh Arabic',sans-serif":"'JetBrains Mono',monospace",ts=rtl?9.5:6.6,anchor=rtl?"end":"start";
    if(type==="card"){return `<rect x="18" y="24" width="124" height="76" rx="8" fill="#fff" stroke="#0E2235" stroke-opacity=".15"/><rect x="18" y="24" width="124" height="17" rx="8" fill="#24405A"/><rect x="18" y="33" width="124" height="8" fill="#24405A"/>
      <text x="${rtl?134:26}" y="36" text-anchor="${anchor}" font-family="${tf}" font-size="${ts}" font-weight="700" fill="#E6ECF1">${title}</text>
      <rect x="${rtl?112:24}" y="48" width="24" height="30" rx="3" fill="#DDE3E9"/><circle cx="${rtl?124:36}" cy="58" r="5" fill="#9FB2C4"/><path d="M${rtl?114:26} 78c2-8 6-11 10-11s8 3 10 11z" fill="#9FB2C4"/>
      ${lines(rtl?28:56,52,76,6,7,rtl)}<rect x="${rtl?28:56}" y="91" width="50" height="3.5" rx="1.7" fill="#E0AE55"/>`;}
    if(type==="book"){return `<rect x="46" y="8" width="68" height="104" rx="6" fill="#fff" stroke="#0E2235" stroke-opacity=".15"/><rect x="46" y="8" width="68" height="18" rx="6" fill="#24405A"/><rect x="46" y="18" width="68" height="8" fill="#24405A"/>
      <text x="${rtl?108:52}" y="20" text-anchor="${anchor}" font-family="${tf}" font-size="${ts}" font-weight="700" fill="#E6ECF1">${title}</text>
      <rect x="${rtl?88:52}" y="32" width="20" height="26" rx="3" fill="#DDE3E9"/><circle cx="${rtl?98:62}" cy="41" r="4.5" fill="#9FB2C4"/>
      ${lines(rtl?52:76,34,34,4,7,rtl)}${lines(52,66,56,3,7,rtl)}
      <text x="52" y="97" font-family="'JetBrains Mono',monospace" font-size="5.2" fill="#0E2235" fill-opacity=".55">P&lt;AFG&lt;&lt;SAMPLE&lt;&lt;&lt;&lt;</text><text x="52" y="104" font-family="'JetBrains Mono',monospace" font-size="5.2" fill="#0E2235" fill-opacity=".55">0000000&lt;0AFG000000</text>`;}
    let ex="";
    if(extra==="seal") ex=`<circle cx="${rtl?58:102}" cy="94" r="10" fill="none" stroke="#C8902E" stroke-width="1.6"/><circle cx="${rtl?58:102}" cy="94" r="6" fill="none" stroke="#C8902E" stroke-width="1"/>`;
    if(extra==="stamp") ex=`<rect x="${rtl?46:86}" y="86" width="26" height="15" rx="2" fill="none" stroke="#C2412D" stroke-width="1.5" transform="rotate(-8 ${rtl?59:99} 93)"/>`;
    if(extra==="table"){for(let i=0;i<4;i++)ex+=`<rect x="48" y="${66+i*8}" width="64" height="7" fill="${i%2?"#EEF1F4":"#fff"}" stroke="#0E2235" stroke-opacity=".12"/>`;}
    if(extra==="plot") ex=`<path d="M52 72l22-6 30 8-6 22-36 2z" fill="#F5ECDB" stroke="#24405A" stroke-width="1.2"/><path d="M74 66l4 32" stroke="#24405A" stroke-width=".8" stroke-dasharray="2 2"/>`;
    return `<rect x="40" y="6" width="80" height="108" rx="4" fill="#fff" stroke="#0E2235" stroke-opacity=".15"/><rect x="40" y="6" width="80" height="4" rx="2" fill="#E0AE55"/>
      <text x="${rtl?112:47}" y="24" text-anchor="${anchor}" font-family="${tf}" font-size="${ts}" font-weight="700" fill="#24405A">${title}</text>
      ${lines(47,32,66,extra==="table"?4:7,7,rtl)}${ex}`;};
  const wm=`<text x="80" y="66" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="15" font-weight="700" fill="#C2412D" fill-opacity=".12" transform="rotate(-18 80 62)" letter-spacing="3">SAMPLE</text>`;
  return `<span class="chip-x">DARI → EN</span><svg viewBox="0 0 160 120" aria-hidden="true"><g class="lyr fa">${layer(true)}</g><g class="lyr en">${layer(false)}</g>${wm}</svg>`;
}

/* ---------- Language network data ---------- */
const FAM=[
 {k:"turkic",n:{en:"Turkic",fa:"ترکی",ps:"ترکي"}},
 {k:"indo",n:{en:"Indo-Aryan",fa:"هندوآریایی",ps:"هندو آریايي"}},
 {k:"nur",n:{en:"Nuristani",fa:"نورستانی",ps:"نورستاني"}},
 {k:"drav",n:{en:"Dravidian",fa:"دراویدی",ps:"دراویډي"}},
 {k:"sem",n:{en:"Semitic",fa:"سامی",ps:"سامي"}}];
const GL=[
 {k:"dari",fam:null,st:"nat",offer:1,scr:"دری",n:{en:"Dari",fa:"دری",ps:"دري"},
  w:{en:"Spoken throughout Afghanistan, especially in Kabul, Herat and the northern provinces.",fa:"در سراسر افغانستان صحبت می‌شود، به‌ویژه در کابل، هرات و ولایت‌های شمالی.",ps:"په ټول افغانستان کې ویل کېږي، په ځانګړي ډول په کابل، هرات او شمالي ولایتونو کې."},also:["ir", "tj"],
  v:{en:["Kabuli","Herati","Hazaragi","Badakhshi","Panjshiri","Aimaq"],fa:["کابلی","هراتی","هزارگی","بدخشی","پنجشیری","ایماق"],ps:["کابلي","هراتي","هزاره ګي","بدخشي","پنجشیري","ایماق"]}},
 {k:"pashto",fam:null,st:"nat",offer:1,scr:"پښتو",n:{en:"Pashto",fa:"پښتو",ps:"پښتو"},
  w:{en:"Spoken mainly in the south and east, from Kandahar to Nangarhar, and in many northern communities.",fa:"بیشتر در جنوب و شرق، از کندهار تا ننگرهار، و در بسیاری از مناطق شمال صحبت می‌شود.",ps:"زیاتره په سویل او ختیځ کې، له کندهاره تر ننګرهاره، او د شمال په ډېرو سیمو کې ویل کېږي."},also:["pk"],
  v:{en:["Kandahari","Paktiawal","Wardaki","Nangarhari"],fa:["کندهاری","پکتیاوال","وردکی","ننگرهاری"],ps:["کندهاري","پکتیاوال","وردګي","ننګرهاري"]}},
 {k:"uzbek",fam:"turkic",st:"reg",scr:"اوزبیکی",n:{en:"Uzbek",fa:"اوزبیکی",ps:"ازبکي"},
  w:{en:"Spoken mainly in the north, in Faryab, Jawzjan, Balkh, Kunduz and Takhar.",fa:"بیشتر در شمال، در ولایت‌های فاریاب، جوزجان، بلخ، کندز و تخار صحبت می‌شود.",ps:"زیاتره په شمال کې، د فاریاب، جوزجان، بلخ، کندز او تخار په ولایتونو کې ویل کېږي."},also:["uz", "tj", "tm"],
  v:{en:["Southern Uzbek"],fa:["اوزبیکی جنوبی"],ps:["سویلي ازبکي"]}},
 {k:"turkmen",fam:"turkic",st:"reg",scr:"ترکمنی",n:{en:"Turkmen",fa:"ترکمنی",ps:"ترکمني"},
  w:{en:"Spoken in the northwest, mainly in Jawzjan, Faryab and Balkh.",fa:"در شمال غرب، بیشتر در ولایت‌های جوزجان، فاریاب و بلخ صحبت می‌شود.",ps:"په شمال لویدیځ کې، زیاتره د جوزجان، فاریاب او بلخ په ولایتونو کې ویل کېږي."},also:["tm", "ir"],
  v:{en:["Ersari","Tekke"],fa:["ارساری","تکه"],ps:["ارساري","تکه"]}},
 {k:"balochi",fam:null,st:"reg",scr:"بلوچی",n:{en:"Balochi",fa:"بلوچی",ps:"بلوڅي"},
  w:{en:"Spoken in the southwest, in Nimroz, Helmand and Kandahar.",fa:"در جنوب غرب، در ولایت‌های نیمروز، هلمند و کندهار صحبت می‌شود.",ps:"په سویل لویدیځ کې، د نیمروز، هلمند او کندهار په ولایتونو کې ویل کېږي."},also:["pk", "ir"],
  v:{en:["Western Balochi","Rakhshani"],fa:["بلوچی غربی","رخشانی"],ps:["لویدیځه بلوڅي","رخشاني"]}},
 {k:"pashayi",fam:"indo",st:"reg",scr:"پشه‌یی",n:{en:"Pashayi",fa:"پشه‌یی",ps:"پشه یي"},
  w:{en:"Spoken in the east, in Laghman, Kunar, Nangarhar and Kapisa.",fa:"در شرق، در ولایت‌های لغمان، کنر، ننگرهار و کاپیسا صحبت می‌شود.",ps:"په ختیځ کې، د لغمان، کونړ، ننګرهار او کاپیسا په ولایتونو کې ویل کېږي."},also:[],
  v:{en:["Northeastern","Northwestern","Southeastern","Southwestern"],fa:["شمال شرقی","شمال غربی","جنوب شرقی","جنوب غربی"],ps:["شمال ختیځه","شمال لویدیځه","سویل ختیځه","سویل لویدیځه"]}},
 {k:"nuristani",fam:"nur",st:"reg",scr:"نورستانی",n:{en:"Nuristani",fa:"نورستانی",ps:"نورستاني"},
  w:{en:"Spoken in Nuristan and the neighboring valleys.",fa:"در نورستان و دره‌های همجوار آن صحبت می‌شود.",ps:"په نورستان او شاوخوا درو کې ویل کېږي."},also:["pk"],
  v:{en:["Kati","Waigali","Ashkun","Prasun"],fa:["کتی","وایگلی","اشکون","پرسون"],ps:["کتي","وایګلي","اشکون","پرسون"]}},
 {k:"pamiri",fam:null,st:"reg",scr:"پامیری",n:{en:"Pamiri",fa:"پامیری",ps:"پامیري"},
  w:{en:"Spoken in Badakhshan and the Wakhan corridor.",fa:"در بدخشان و دهلیز واخان صحبت می‌شود.",ps:"په بدخشان او د واخان دهلېز کې ویل کېږي."},also:["tj", "pk", "cn"],
  v:{en:["Wakhi","Shughni","Munji","Sanglechi","Ishkashimi"],fa:["واخی","شغنی","منجی","سنگلیچی","اشکاشمی"],ps:["واخي","شغني","منجي","سنګلیچي","اشکاشمي"]}},
 {k:"ormuri",fam:null,st:"oth",scr:"ارموری",n:{en:"Ormuri",fa:"ارموری",ps:"ارموړي"},w:{en:"Spoken by a small community in Logar.",fa:"توسط یک جامعهٔ کوچک در لوگر صحبت می‌شود.",ps:"په لوګر کې د یوې کوچنۍ ټولنې له خوا ویل کېږي."},also:["pk"],v:{en:[],fa:[],ps:[]}},
 {k:"parachi",fam:null,st:"oth",scr:"پراچی",n:{en:"Parachi",fa:"پراچی",ps:"پراچي"},w:{en:"Spoken in a few valleys north of Kabul, in Kapisa, Panjshir and Parwan.",fa:"در چند دره در شمال کابل، در کاپیسا، پنجشیر و پروان صحبت می‌شود.",ps:"د کابل په شمال کې په څو درو کې، په کاپیسا، پنجشیر او پروان کې ویل کېږي."},also:[],v:{en:[],fa:[],ps:[]}},
 {k:"kyrgyz",fam:"turkic",st:"oth",scr:"قرغزی",n:{en:"Kyrgyz",fa:"قرغزی",ps:"قرغزي"},w:{en:"Spoken in the Pamir highlands of the Wakhan corridor.",fa:"در کوهستان پامیر در دهلیز واخان صحبت می‌شود.",ps:"د واخان دهلېز د پامیر په غرنیو سیمو کې ویل کېږي."},also:["cn", "tj"],v:{en:[],fa:[],ps:[]}},
 {k:"gujari",fam:"indo",st:"oth",scr:"گوجری",n:{en:"Gujari",fa:"گوجری",ps:"ګوجري"},w:{en:"Spoken by communities in eastern Afghanistan.",fa:"توسط جوامعی در شرق افغانستان صحبت می‌شود.",ps:"د افغانستان په ختیځ کې د ځینو ټولنو له خوا ویل کېږي."},also:["pk"],v:{en:[],fa:[],ps:[]}},
 {k:"brahui",fam:"drav",st:"oth",scr:"براهویی",n:{en:"Brahui",fa:"براهویی",ps:"براهوي"},w:{en:"Spoken by small communities in the south.",fa:"توسط جوامع کوچکی در جنوب صحبت می‌شود.",ps:"په سویل کې د کوچنیو ټولنو له خوا ویل کېږي."},also:["pk", "ir"],v:{en:[],fa:[],ps:[]}},
 {k:"arabic",fam:"sem",st:"oth",scr:"عربی",n:{en:"Arabic",fa:"عربی",ps:"عربي"},w:{en:"Spoken by small communities in the north, around Balkh.",fa:"توسط جوامع کوچکی در شمال، در اطراف بلخ صحبت می‌شود.",ps:"په شمال کې د بلخ شاوخوا د کوچنیو ټولنو له خوا ویل کېږي."},also:["ir"],v:{en:[],fa:[],ps:[]}}
];
let selLang="dari", hoverNode=null;

const CNAME={ir:{en:"Iran",fa:"ایران",ps:"ایران"},pk:{en:"Pakistan (Durand Line)",fa:"پاکستان (خط دیورند)",ps:"پاکستان (د ډیورنډ کرښه)"},tj:{en:"Tajikistan",fa:"تاجیکستان",ps:"تاجکستان"},uz:{en:"Uzbekistan",fa:"ازبکستان",ps:"ازبکستان"},tm:{en:"Turkmenistan",fa:"ترکمنستان",ps:"ترکمنستان"},cn:{en:"China",fa:"چین",ps:"چین"}};
function paintCountries(){const L=GL.find(x=>x.k===selLang);$$(".af-map .nb,.af-map .nbl").forEach(el=>el.classList.toggle("on",(L.also||[]).includes(el.dataset.c)));}
function renderPanel(){
  const L=GL.find(x=>x.k===selLang),F=FAM.find(f=>f.k===L.fam),box=$("#langPanel"); if(!box) return;
  const st=L.st==="nat"?t("st_nat"):L.st==="reg"?t("st_reg"):t("st_other");
  const nv=L.v.en.length,nc=1+(L.also||[]).length,np=(LPTS[L.k]||[]).length;
  const ring=(v,max)=>{const C=2*Math.PI*17,off=C*(1-Math.min(1,v/max));return `<svg viewBox="0 0 42 42"><circle class="tr" cx="21" cy="21" r="17"/><circle class="vl" cx="21" cy="21" r="17" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" data-off="${off.toFixed(1)}"/></svg>`;};
  const pin='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>';
  const countries=["af",...(L.also||[])].map(c=>`<span>${pin}${c==="af"?(lang==="en"?"Afghanistan":"افغانستان"):CNAME[c][lang]}</span>`).join("");
  const vars=L.v[lang].length?`<div class="lp2-vars">${L.v[lang].map((x,i)=>`<span style="--i:${i}"><span class="eq"><i style="--d:1"></i><i style="--d:3"></i><i style="--d:2"></i></span>${x}</span>`).join("")}</div>`:"";
  const cta=["dari","pashto"].includes(L.k)?"":L.offer?`<a class="btn primary small" href="translation.html">${t("cta_price")}</a>`:`<a class="btn glass small" target="_blank" rel="noopener" href="mailto:${CONFIG.email}?subject=${encodeURIComponent(t("ask_msg")+" "+L.n.en)}">${t("l_ask")}</a>`;
  box.innerHTML=`<div class="lp2-top"><div><div class="lp2-name">${lang==="en"?L.n.en:`<span class="ltr">${L.n.en}</span>`}</div><div class="lp2-status"><i class="${L.offer?"":"off"}"></i>${L.offer?t("l_offer"):t("st_req")}</div></div><div class="lp2-scr" lang="fa-AF">${L.scr}</div></div>
   <div class="gauges"><div class="gauge">${ring(nv,15)}<div><b>${nv}</b><small>${t("g_var")}</small></div></div><div class="gauge">${ring(nc,4)}<div><b>${nc}</b><small>${t("g_cty")}</small></div></div><div class="gauge">${ring(np,12)}<div><b>${np}</b><small>${t("g_pts")}</small></div></div></div>
   <div class="lp-tags">${F?`<span class="lp-tag">${t("fam_label")}: ${F.n[lang]}</span>`:""}<span class="lp-tag n">${st}</span></div>
   <div class="lp2-where">${L.w[lang]}</div><div class="lp2-countries">${countries}</div><div class="mono-hint">// ${t("places")}</div><div class="lp2-places">${(LPN[L.k]||[]).map((p,i)=>`<button type="button" data-i="${i}">${lang==="en"?p[0]:p[1]}</button>`).join("")}</div>${vars}<div class="lp2-cta">${cta}</div>`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>box.querySelectorAll(".vl").forEach(c=>c.style.strokeDashoffset=c.dataset.off)));
  paintCountries(); if($('#lmarks'))paintGeo();
  if(!reduce) box.animate([{opacity:.3,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:280,easing:"ease-out"});
}

/* ---------- 3D language constellation ---------- */
const G={nodes:[],links:[],pulses:[],stars:[]};
function graphInit(){
  const c=$("#graph"); if(!c) return;
  const x=c.getContext("2d"), N=G.nodes, Lk=G.links;
  const V=(a,b,c)=>({x:a,y:b,z:c}), norm=v=>{const m=Math.hypot(v.x,v.y,v.z)||1;return V(v.x/m,v.y/m,v.z/m);}, add=(a,b,k=1)=>V(a.x+b.x*k,a.y+b.y*k,a.z+b.z*k), mul=(a,k)=>V(a.x*k,a.y*k,a.z*k);
  const cross=(a,b)=>V(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);
  const tang=d=>{const u=norm(cross(d,Math.abs(d.y)<.9?V(0,1,0):V(1,0,0)));return[u,norm(cross(d,u))];};
  const root={id:"root",lvl:0,p:V(0,0,0),r:20};N.push(root);
  const tops=[...FAM.map(f=>({t:"fam",f})),...GL.filter(L=>!L.fam).map(L=>({t:"lang",L}))];
  const n=tops.length;
  tops.forEach((tp,i)=>{
    const y=1-(i+.5)/n*2,rad=Math.sqrt(1-y*y),th=i*2.39996;const d=norm(V(Math.cos(th)*rad,y*.8,Math.sin(th)*rad));const[u,w]=tang(d);
    const addLang=(L,dir,R,parent)=>{const ln={id:"l:"+L.k,lvl:2,lang:L.k,fam:L.fam,p:mul(dir,R),r:L.offer?13:L.st==="reg"?9.5:7};N.push(ln);Lk.push([parent,ln]);
      const[u2,w2]=tang(dir);const m=L.v.en.length;L.v.en.forEach((v,k)=>{const a=k/m*Math.PI*2;const dd=norm(add(add(dir,u2,Math.cos(a)*.24),w2,Math.sin(a)*.24));const dn={id:"d:"+L.k+k,lvl:3,lang:L.k,fam:L.fam,vi:k,p:mul(dd,R+72),r:3.6};N.push(dn);Lk.push([ln,dn]);});};
    if(tp.t==="fam"){const fn={id:"f:"+tp.f.k,lvl:1,fam:tp.f.k,p:mul(d,150),r:8};N.push(fn);Lk.push([root,fn]);
      const kids=GL.filter(L=>L.fam===tp.f.k);kids.forEach((L,k)=>{const a=kids.length>1?(k/(kids.length)*Math.PI*2):0,sp=kids.length>1?.33:0;addLang(L,norm(add(add(d,u,Math.cos(a)*sp),w,Math.sin(a)*sp)),255,fn);});}
    else addLang(tp.L,d,L_R(tp.L),root);
  });
  function L_R(L){return L.offer?205:225;}
  for(let k=0;k<140;k++){const y=Math.random()*2-1,a=Math.random()*6.283,r=Math.sqrt(1-y*y);G.stars.push(mul(V(Math.cos(a)*r,y,Math.sin(a)*r),420+Math.random()*200));}
  $("#cLang").dataset.to=GL.length;$("#cDial").dataset.to=GL.reduce((s,L)=>s+L.v.en.length,0);$("#cFam").dataset.to=FAM.length;
  let W,H,S=1,ay=.6,ax=-.25,vy=0,drag=null,moved=false,vis=true;
  const size=()=>{const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);S=Math.min(W,H)/800;};
  size();addEventListener("resize",size);new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(c);
  const proj=p=>{const cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax);let X=p.x*cy-p.z*sy,Z=p.x*sy+p.z*cy,Y=p.y*cx-Z*sx;Z=p.y*sx+Z*cx;const f=900/(900+Z);return{X:W/2+X*f*S,Y:H/2+Y*f*S,Z,f};};
  let P=[];
  const pick=(mx,my)=>{let best=null,bz=1e9;for(const q of P){const d=Math.hypot(q.X-mx,q.Y-my);if(d<q.n.r*q.f*S+9&&q.Z<bz){bz=q.Z;best=q.n;}}return best;};
  const loc=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top];};
  c.addEventListener("pointerdown",e=>{drag=loc(e);moved=false;c.setPointerCapture(e.pointerId);c.classList.add("dragging");});
  c.addEventListener("pointermove",e=>{const[mx,my]=loc(e);if(drag){const dx=mx-drag[0],dy=my-drag[1];if(Math.abs(dx)+Math.abs(dy)>3)moved=true;ay+=dx*.006;ax=Math.max(-1.1,Math.min(1.1,ax+dy*.006));vy=dx*.0006;drag=[mx,my];return;}hoverNode=pick(mx,my);c.classList.toggle("hovering",!!hoverNode);});
  const up=e=>{if(drag&&!moved){const[mx,my]=loc(e),nn=pick(mx,my);if(nn){if(nn.lang){selLang=nn.lang;renderPanel();}else if(nn.fam){const L=GL.find(l=>l.fam===nn.fam);if(L){selLang=L.k;renderPanel();}}}}drag=null;c.classList.remove("dragging");};
  c.addEventListener("pointerup",up);c.addEventListener("pointercancel",()=>{drag=null;c.classList.remove("dragging");});
  c.addEventListener("pointerleave",()=>{hoverNode=null;});
  const EM=[200,144,46],PK=[138,90,60],mix=(k)=>EM.map((v,i)=>Math.round(v+(PK[i]-v)*k));
  let last=0;
  const draw=ts=>{
    const T=(ts||0)/1000;x.clearRect(0,0,W,H);
    if(!drag&&!reduce&&!G.hover){ay+=.0008+vy;vy*=.95;}
    // stars
    for(const st of G.stars){const q=proj(st);if(q.Z<-700)continue;x.fillStyle=`rgba(43,42,38,${(.15+.3*(1-(q.Z+600)/1200)).toFixed(3)})`;x.fillRect(q.X,q.Y,1.4*q.f,1.4*q.f);}
    // orbit rings
    [[150,0],[240,1],[320,2]].forEach(([R,k])=>{x.beginPath();for(let a=0;a<=64;a++){const t=a/64*6.283;const q=proj(V(Math.cos(t)*R,Math.sin(t*1)*R*(k===1?.0:0)+(k===2?Math.sin(t)*R*.35:0),Math.sin(t)*R));a?x.lineTo(q.X,q.Y):x.moveTo(q.X,q.Y);}x.strokeStyle=k===1?"rgba(224,174,85,.22)":"rgba(224,174,85,.25)";x.setLineDash([2,7]);x.lineWidth=1;x.stroke();x.setLineDash([]);});
    P=N.map(nn=>{const q=proj(nn.p);q.n=nn;return q;});
    const hb=hoverNode&&(hoverNode.lang||hoverNode.fam)?{lang:hoverNode.lang,fam:hoverNode.fam}:{lang:selLang,fam:GL.find(l=>l.k===selLang).fam};
    const on=nn=>nn.lvl===0||(nn.lvl===1&&nn.fam&&nn.fam===hb.fam)||(nn.lang&&nn.lang===hb.lang)||(!hb.lang&&nn.fam&&nn.fam===hb.fam);
    const PQ=new Map(P.map(q=>[q.n,q]));
    const dz=q=>Math.max(.18,Math.min(1,1-(q.Z+260)/620));
    // links
    for(const[a,b2] of Lk){const A=PQ.get(a),B=PQ.get(b2),hi=on(b2),al=dz(B)*(hi?1:.55);
      const g=x.createLinearGradient(A.X,A.Y,B.X,B.Y);const c1=mix(a.lvl/3),c2=mix(b2.lvl/3);
      g.addColorStop(0,`rgba(${c1},${(hi?.9:.28)*al})`);g.addColorStop(1,`rgba(${c2},${(hi?.9:.28)*al})`);
      x.strokeStyle=g;x.lineWidth=hi?2.2:1.1;x.beginPath();x.moveTo(A.X,A.Y);x.lineTo(B.X,B.Y);x.stroke();}
    // pulses
    if(!reduce&&ts-last>120){last=ts;G.pulses.push({l:Lk[Math.floor(Math.random()*Lk.length)],t:0,c:Math.random()<.5?EM:PK});}
    G.pulses=G.pulses.filter(p=>p.t<=1);
    for(const pu of G.pulses){pu.t+=.02;const A=PQ.get(pu.l[0]),B=PQ.get(pu.l[1]);const px=A.X+(B.X-A.X)*pu.t,py=A.Y+(B.Y-A.Y)*pu.t;const gr=x.createRadialGradient(px,py,0,px,py,8);gr.addColorStop(0,`rgba(${pu.c},.95)`);gr.addColorStop(1,`rgba(${pu.c},0)`);x.fillStyle=gr;x.beginPath();x.arc(px,py,8,0,7);x.fill();}
    // nodes back-to-front
    const fontL=lang==="en"?"'Plus Jakarta Sans', sans-serif":"Vazirmatn, 'Noto Naskh Arabic', sans-serif";
    x.textAlign="center";x.textBaseline="middle";
    P.sort((a,b)=>b.Z-a.Z);
    for(const q of P){const nn=q.n,hi=on(nn),r=nn.r*q.f*Math.max(.8,S),al=dz(q);
      x.globalAlpha=hi?1:Math.max(.5,al);
      if(nn.lvl===0){
        for(let k=0;k<3;k++){const rr=r+10+((T*.8+k/3)%1)*40;x.strokeStyle=`rgba(${k%2?PK:EM},${(1-((T*.8+k/3)%1))*.5})`;x.lineWidth=1.5;x.beginPath();x.arc(q.X,q.Y,rr,0,7);x.stroke();}
        x.save();x.translate(q.X,q.Y);x.rotate(T*.35);x.shadowColor="rgba(138,90,60,.45)";x.shadowBlur=10;
        x.fillStyle="#8A5A3C";x.fillRect(-r*.62,-r*.62,r*1.24,r*1.24);x.rotate(Math.PI/4);x.fillStyle="#FFFFFF";x.globalAlpha=.9;x.fillRect(-r*.62,-r*.62,r*1.24,r*1.24);x.restore();x.globalAlpha=1;
        x.fillStyle="#0E2235";x.beginPath();x.arc(q.X,q.Y,r*.22,0,7);x.fill();
        x.fillStyle="#2B2A26";x.font=`800 ${14*S}px 'Bricolage Grotesque', ${fontL}`;x.fillText(t("root"),q.X,q.Y+r+22);continue;}
      if(nn.lvl===1){x.fillStyle="#0E2235";x.strokeStyle=hi?"#E0AE55":"rgba(224,174,85,.55)";x.lineWidth=1.8;x.beginPath();for(let k=0;k<6;k++){const a=k/6*6.283+T*.4;x.lineTo(q.X+Math.cos(a)*(r+4),q.Y+Math.sin(a)*(r+4));}x.closePath();x.fill();x.stroke();
        x.fillStyle=hi?"#2B2A26":"rgba(43,42,38,.7)";x.font=`700 ${10.5*S*q.f}px ${lang==="en"?"'JetBrains Mono', monospace":fontL}`;const lab=FAM.find(f=>f.k===nn.fam).n[lang];x.fillText(lang==="en"?lab.toUpperCase():lab,q.X,q.Y-r-13);continue;}
      const L=GL.find(l=>l.k===nn.lang);
      if(nn.lvl===2){
        if(L.offer||nn.lang===selLang){const ph=(T*1.1)%1;x.strokeStyle=`rgba(${L.offer?PK:EM},${(1-ph)*.7})`;x.lineWidth=1.6;x.beginPath();x.arc(q.X,q.Y,r+4+ph*16,0,7);x.stroke();}
        const g=x.createRadialGradient(q.X-r*.35,q.Y-r*.4,r*.1,q.X,q.Y,r);
        if(hi){g.addColorStop(0,"#FFFFFF");g.addColorStop(.35,L.offer?"#E6ECF1":"#CFE0FF");g.addColorStop(1,L.offer?"#C8902E":"#C8902E");x.shadowColor=L.offer?"rgba(224,174,85,.8)":"rgba(140,180,255,.7)";x.shadowBlur=8;}
        else{g.addColorStop(0,"#FFFFFF");g.addColorStop(.4,"#CBD6DF");g.addColorStop(1,"#7C8FA1");}
        x.fillStyle=g;x.beginPath();x.arc(q.X,q.Y,r,0,7);x.fill();x.shadowBlur=0;
        if(nn.lang===selLang){x.strokeStyle="#E0AE55";x.lineWidth=2;x.stroke();}
        x.fillStyle=hi?"#2B2A26":"rgba(43,42,38,.85)";x.font=`700 ${(L.offer?14.5:12.5)*S*q.f}px ${fontL}`;x.fillText(L.n[lang],q.X,q.Y+r+13*q.f);
      }else{
        x.fillStyle=hi?"#E0AE55":"rgba(200,218,250,.55)";x.beginPath();x.arc(q.X,q.Y,r,0,7);x.fill();
        if(hi){x.fillStyle="#2B2A26";x.font=`600 ${11*S*q.f}px ${fontL}`;x.fillText(L.v[lang][nn.vi],q.X,q.Y-r-9);}
      }}
    x.globalAlpha=1;
  };
  if(reduce){draw(0);setInterval(()=>draw(0),300);return;}
  (function loop(ts){requestAnimationFrame(loop);if(vis)draw(ts);})();
}
function graphCounters(){
  ["#cLang","#cDial","#cFam"].forEach(q=>{const el=$(q),to=+el.dataset.to;if(reduce){el.textContent=to;return;}const st=performance.now();(function f(n){const p=Math.min(1,(n-st)/1600);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f);})(st);});
}



/* ---------- Geographic language map ---------- */
const GEOP=([lo,la])=>[1363*lo*Math.PI/180-1046.9,-1363*Math.log(Math.tan(Math.PI/4+la*Math.PI/360))+1201.5];

const LPTS={
 dari:[[69.17,34.53],[62.2,34.35],[67.11,36.71],[67.83,34.82],[70.58,37.12],[59.6,36.3],[59.2,32.9],[57.1,30.3],[68.78,38.56],[69.6,40.28]],
 pashto:[[65.71,31.61],[70.45,34.43],[69.22,33.6],[64.37,31.59],[68.86,36.73],[71.58,34.01],[67.0,30.18],[70.9,31.83],[72.36,35.22],[69.45,31.34]],
 uzbek:[[65.75,36.67],[64.78,35.92],[69.53,36.74],[67.28,37.22],[66.96,39.65],[64.42,39.77],[69.24,41.3]],
 turkmen:[[65.12,36.95],[64.4,36.3],[61.83,37.6],[58.38,37.95],[63.58,39.08]],
 balochi:[[61.88,30.96],[63.6,30.6],[60.86,29.5],[60.68,27.2],[64.1,27.0],[63.05,26.0],[66.9,29.6]],
 pashayi:[[70.2,34.67],[71.15,34.87],[69.55,35.02]],
 nuristani:[[70.92,35.42],[71.34,35.42],[71.79,35.85]],
 pamiri:[[71.57,36.71],[71.45,37.55],[72.55,36.98],[71.6,37.3],[74.85,36.8],[75.23,37.77]],
 ormuri:[[68.95,33.97],[69.8,32.52]],
 parachi:[[69.72,35.07],[69.6,35.33]],
 kyrgyz:[[73.8,37.25],[75.5,39.4]],
 gujari:[[71.0,35.1],[72.4,35.2]],
 brahui:[[64.0,30.4],[66.58,29.03]],
 arabic:[[66.9,36.76],[65.9,36.55]]};
const NAF={dari:5,pashto:5,uzbek:3,turkmen:2,balochi:2,pashayi:3,nuristani:2,pamiri:3,ormuri:1,parachi:2,kyrgyz:1,gujari:1,brahui:1,arabic:2};
function renderGeo(){
  const lm=$("#lmarks"); if(!lm) return;
  const chips=$("#langChips");
  chips.innerHTML=GL.map(L=>`<button type="button" data-lang="${L.k}" aria-pressed="${L.k===selLang}">${L.n[lang]}</button>`).join("");
  lm.innerHTML=GL.map(L=>{const[x,y]=GEOP(LPTS[L.k][0]);return `<g class="lm${L.k===selLang?" on":" dim"}" data-lang="${L.k}"><circle class="halo" cx="${x}" cy="${y}" r="14"/><circle class="core" cx="${x}" cy="${y}" r="${L.offer?11:8}"/><text class="lt" x="${x+14}" y="${y-10}">${PNAME(L.k,0)}</text><text class="lt2" x="${x+14}" y="${y+6}">${L.n[lang]}</text></g>`;}).join("");
  paintGeo();
}
function paintGeoOld(){
  const lm=$("#lmarks"); if(!lm) return;
  const pts=LPTS[selLang].map(GEOP);
  $("#zones").innerHTML=pts.map(([x,y],i)=>`<circle class="zone on" cx="${x}" cy="${y}" r="${i<NAF[selLang]?60:95}"/>`).join("")+pts.slice(1).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="#FFFFFF" stroke="#0E2235" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#E6ECF1" stroke-width="2" style="transform-box:fill-box;transform-origin:center;animation:ping 2.2s ease-out infinite"/>`).join("");
  const bl=$("#belt"); if(bl) bl.classList.toggle("on",selLang==="pashto");
  const[hx,hy]=pts[0];
  $("#arcs").innerHTML=pts.slice(1).map(([x,y])=>`<path class="arc" d="M${hx},${hy} Q${(hx+x)/2},${Math.min(hy,y)-50} ${x},${y}"/>`).join("");
  lm.querySelectorAll(".lm").forEach(g=>{const on=g.dataset.lang===selLang;g.classList.toggle("on",on);g.classList.toggle("dim",!on);});
  $$("#langChips button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===selLang));
  const act=$("#langChips button[aria-pressed=true]"); if(act) act.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"});
}

document.addEventListener("click",e=>{const b=e.target.closest("#langChips [data-lang],#lmarks .lm");if(b)selectLang(b.dataset.lang);});

/* ---------- Contact form sender ---------- */
var CONTACT_ENDPOINT='';
function sendContact(f){
  var fd=new FormData(f);
  if(!CONTACT_ENDPOINT){
    var lines=[];fd.forEach(function(v,k){ if(k!=='bot-field'&&k!=='form-name') lines.push(k+': '+v); });
    window.location.href='mailto:orders@hlanguagesolutions.com?subject='+encodeURIComponent('Website message')+'&body='+encodeURIComponent(lines.join('\n'));
    return Promise.resolve({ok:true});
  }
  return fetch(CONTACT_ENDPOINT,{method:'POST',mode:'no-cors',body:fd}).then(function(){return {ok:true};});
}
/* ---------- Contact form ---------- */
function contactForm(){
  const f=$("#contactForm"); if(!f) return;
  f.addEventListener("submit",async e=>{
    e.preventDefault(); const err=$("#cErr"),ok=$("#cOk"),btn=$("#cSend");
    if(!$("#cName").value.trim()||!$("#cEmail").checkValidity()||!$("#cEmail").value||!$("#cMsg").value.trim()){err.textContent=t("ct_err");return;}
    if(!$("#cConsent").checked){ err.textContent=$("#secNeed").textContent; return; }
    const fl=$("#cFiles"); if(fl && fl.files && fl.files.length){ err.textContent=$("#attNote").textContent; $("#attNote").hidden=false; return; }
    err.textContent="";btn.disabled=true;
    try{const fd2=new FormData(f);const lines=[];fd2.forEach(function(v,k){if(k!=="bot-field"&&k!=="form-name")lines.push(k+": "+v);});window.location.href="mailto:orders@hlanguagesolutions.com?subject="+encodeURIComponent("Website message")+"&body="+encodeURIComponent(lines.join("\n"));ok.classList.add("show");f.reset();}
    catch(x){err.textContent=t("ct_fail");}finally{btn.disabled=false;}
  });
}


(function(){ var f=document.getElementById("cFiles"); if(!f) return;
  f.addEventListener("change",function(){ var list=document.getElementById("cFileList"), err=document.getElementById("cErr"); list.innerHTML="";
    var files=[].slice.call(f.files||[]); var big=files.some(function(x){return x.size>10*1024*1024;});
    if(files.length>3||big){ err.textContent=document.querySelector('[data-x="att_limit"]').textContent; f.value=""; files=[]; }
    files.forEach(function(x){ var li=document.createElement("li"); li.textContent=x.name; list.appendChild(li); }); });
})();
/* ---------- v8 features ---------- */
const CITY3={Kabul:["Kabul","کابل","کابل"],Herat:["Herat","هرات","هرات"],Bamyan:["Bamyan","بامیان","بامیان"],Kandahar:["Kandahar","کندهار","کندهار"],Jalalabad:["Jalalabad","جلال‌آباد","جلال اباد"],Badakhshan:["Badakhshan","بدخشان","بدخشان"]};
const MATCH=[["dari",0,"Kabul"],["dari",1,"Herat"],["dari",2,"Bamyan"],["pashto",0,"Kandahar"],["pashto",3,"Jalalabad"],["dari",3,"Badakhshan"]];
let mIdx=0;
function renderMatch(){ return;
  const box=$("#mcards"); if(!box) return; const li=lang==="en"?0:lang==="fa"?1:2;
  const pos=MATCH.map((m,i)=>{const a=i/MATCH.length*Math.PI*2-Math.PI/2;return[50+Math.cos(a)*38,50+Math.sin(a)*40];});
  box.innerHTML=MATCH.map((m,i)=>{const L=GL.find(g=>g.k===m[0]);const nm=L.v[lang][m[1]];return `<div class="tcardx${i===mIdx?" on":""}" style="left:${pos[i][0]}%;top:${pos[i][1]}%"><span class="av">${L.n.en.slice(0,1)}${L.v.en[m[1]].slice(0,1)}</span><span><b>${nm}</b><small>${CITY3[m[2]][li]}</small></span><span class="ok">✓</span></div>`;}).join("");
  $("#mwires").innerHTML=pos.map(([x,y],i)=>`<path class="wire${i===mIdx?" on":""}" d="M50,37 L${x},${y*0.74}"/>`).join("");
  const m=MATCH[mIdx],L=GL.find(g=>g.k===m[0]);(($("#mDialect"))||{}).textContent=`${L.v[lang][m[1]]} · ${L.n[lang]}`;
}
const CONVO=[["d","en","Where does it hurt?"],["i","fa","کجای تان درد می‌کند؟"],["p","fa","سرم و گردنم درد می‌کند."],["i","en","My head and neck hurt."],["d","en","How long have you had this pain?"],["i","fa","از چند وقت به این طرف این درد را دارید؟"],["p","fa","از سه روز به این طرف."],["i","en","For three days."]];
let cIdx=0;
function sessStep(){
  const bx=$("#bubbles"); if(!bx) return; const [who,lg,txt]=CONVO[cIdx%CONVO.length];
  if(cIdx%CONVO.length===0) bx.innerHTML="";
  const role={d:t("s_doc"),i:t("s_int"),p:t("s_pat")}[who];
  bx.insertAdjacentHTML("beforeend",`<div class="bub ${lg==="fa"?"r fa":""}" lang="${lg==="fa"?"fa-AF":"en"}"><small>${role}</small>${txt}</div>`);
  while(bx.children.length>4) bx.firstElementChild.remove();
  $$(".part").forEach(p=>p.classList.toggle("speak",p.dataset.p===who));
  cIdx++;
}
function renderShip(){
  const tb=$("#shipTable"); if(!tb) return; const S=CONFIG.ship;
  const r=(n,d,p)=>`<tr><td class="ltr">${n}</td><td>${t(d)}</td><td class="ltr">${money(p)}</td></tr>`;
  tb.innerHTML=`<tr><th>${t("th_service")}</th><th>${t("th_time")}</th><th>${t("th_price")}</th></tr>
   <tr><td>${t("pdf_row")}</td><td>${t("pdf_time")}</td><td>${t("incl")}</td></tr>
   <tr class="grp"><td colspan="3">${t("g_us")}</td></tr>${r("First-Class Mail","d25",S.us_first)}${r("Priority Mail","d13",S.us_priority)}${r("Priority Mail Express","d12",S.us_express)}
   <tr class="grp"><td colspan="3">${t("g_ca")}</td></tr>${r("First-Class Mail International","d714",S.ca_first)}${r("Priority Mail International","d610",S.ca_priority)}${r("Priority Mail Express International","d35",S.ca_express)}`;
  const sel=$("#shipSel"); if(sel){const v=sel.value||"none";const o=(k,l)=>`<option value="${k}">${l}</option>`;
    sel.innerHTML=o("none",t("ship_none"))+`<optgroup label="${t("g_us")}">${o("us_first","First-Class Mail · "+money(S.us_first))}${o("us_priority","Priority Mail · "+money(S.us_priority))}${o("us_express","Priority Mail Express · "+money(S.us_express))}</optgroup><optgroup label="${t("g_ca")}">${o("ca_first","First-Class International · "+money(S.ca_first))}${o("ca_priority","Priority International · "+money(S.ca_priority))}${o("ca_express","Priority Express International · "+money(S.ca_express))}</optgroup>`;sel.value=v;}
}
const SPY=[["hero","nav_home"],["demo","nav_demo"],["features","nav_why"],["documents","nav_docs"],["order","nav_order"],["interpreting","nav_int"],["shipping","nav_ship"],["partners","nav_partners"],["contact","nav_ct"],["faq","nav_faq"]];
function renderSpy(){const sp=$("#spy"); if(!sp) return; sp.innerHTML=SPY.filter(([id])=>$("#"+id)).map(([id,k])=>`<a href="#${id}" data-spy="${id}"><span>${t(k)}</span></a>`).join("");}
function spyWatch(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$("#spy a").forEach(a=>a.classList.toggle("on",a.dataset.spy===e.target.id));}),{rootMargin:"-45% 0px -50% 0px"});SPY.forEach(([id])=>{const el=$("#"+id);if(el)io.observe(el);});}
function splitHero(){const h=$('[data-i18n="hero_title2"]'); if(!h) return; const w=h.textContent.trim().split(/\s+/);h.innerHTML=w.map((x,i)=>`<span class="w${i>=w.length-2?" hl":""}" style="--i:${i}">${x}</span>`).join(" ");}
function renderSocial(){$$("[data-social]").forEach(a=>{const u=CONFIG.socials[a.dataset.social];if(u){a.href=u;a.hidden=false;}else a.hidden=true;});}
function numberIdx(){$$(".idx").forEach((el,i)=>el.textContent=String(i+1).padStart(2,"0"));}
function procUpload(){
  const z=$("#procUp"),p=$("#procPicker"); if(!z) return;
  const go=list=>{addFiles(list);if(files.length){goStep(2);$("#order").scrollIntoView({behavior:reduce?"auto":"smooth"});}};
  p.addEventListener("change",()=>{go(p.files);p.value="";});
  ["dragenter","dragover"].forEach(ev=>z.addEventListener(ev,e=>{e.preventDefault();z.classList.add("over");}));
  ["dragleave","drop"].forEach(ev=>z.addEventListener(ev,e=>{e.preventDefault();z.classList.remove("over");}));
  z.addEventListener("drop",e=>go(e.dataTransfer.files));
  z.addEventListener("click",e=>{if(e.target.closest("a"))return;});
}
/* animated data flow over the map */
function flowCanvas(){
  const c=$("#flow"),svg=$("#afMap"); if(!c||!svg) return; const x=c.getContext("2d"); let W,H,vis=true,parts=[];
  const VB=svg.viewBox.baseVal;
  const size=()=>{const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);};
  size(); addEventListener("resize",size); new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(c);
  const map=([px,py])=>{const s=Math.min(W/VB.width,H/VB.height),ox=(W-VB.width*s)/2,oy=(H-VB.height*s)/2;return[ox+px*s,oy+py*s];};
  const routes=()=>{const out=[];for(const k in LPTS){const P=LPTS[k].map(GEOP);for(let i=1;i<P.length;i++)out.push([P[0],P[i],k]);}for(const k in LPTS){if(k!=="dari"){out.push([GEOP(LPTS.dari[0]),GEOP(LPTS[k][0]),k]);}}return out;};
  let R=routes();
  const bez=(a,b,t)=>{const cx=(a[0]+b[0])/2,cy=Math.min(a[1],b[1])-50;const u=1-t;return[u*u*a[0]+2*u*t*cx+t*t*b[0],u*u*a[1]+2*u*t*cy+t*t*b[1]];};
  (function loop(){requestAnimationFrame(loop);if(!vis||G.hover&&false)return;x.clearRect(0,0,W,H);
    if(!reduce&&Math.random()<.35)parts.push({r:R[Math.floor(Math.random()*R.length)],t:0,sp:.006+Math.random()*.008});
    parts=parts.filter(p=>p.t<=1);
    for(const p of parts){p.t+=reduce?0:p.sp;const sel=p.r[2]===selLang;const[px,py]=map(bez(p.r[0],p.r[1],p.t));const rad=sel?3.2:1.8;
      const g=x.createRadialGradient(px,py,0,px,py,rad*4);g.addColorStop(0,sel?"rgba(255,255,255,.95)":"rgba(230,236,241,.7)");g.addColorStop(1,"rgba(224,174,85,0)");x.fillStyle=g;x.beginPath();x.arc(px,py,rad*4,0,7);x.fill();}
  })();
}


/* ---------- v9: places, tooltips, country view ---------- */
const LPN={
 dari:[["Kabul","کابل"],["Herat","هرات"],["Mazar-i-Sharif","مزار شریف"],["Bamyan","بامیان"],["Faizabad","فیض‌آباد"],["Mashhad","مشهد"],["Birjand","بیرجند"],["Kerman","کرمان"],["Dushanbe","دوشنبه"],["Khujand","خجند"]],
 pashto:[["Kandahar","کندهار"],["Jalalabad","جلال‌آباد"],["Gardez","گردیز"],["Lashkar Gah","لشکرگاه"],["Kunduz","کندز"],["Peshawar","پشاور"],["Quetta","کویته"],["Dera Ismail Khan","دیره اسماعیل خان"],["Swat","سوات"],["Zhob","ژوب"]],
 uzbek:[["Sheberghan","شبرغان"],["Maimana","میمنه"],["Taloqan","تالقان"],["Termez","ترمذ"],["Samarkand","سمرقند"],["Bukhara","بخارا"],["Tashkent","تاشکند"]],
 turkmen:[["Andkhoy","اندخوی"],["Faryab","فاریاب"],["Mary","مرو"],["Ashgabat","عشق‌آباد"],["Türkmenabat","ترکمن‌آباد"]],
 balochi:[["Zaranj","زرنج"],["Helmand","هلمند"],["Zahedan","زاهدان"],["Iranshahr","ایرانشهر"],["Panjgur","پنجگور"],["Turbat","تربت"],["Kalat","قلات"]],
 pashayi:[["Mehtarlam","مهترلام"],["Asadabad","اسعدآباد"],["Mahmud-i-Raqi","محمود راقی"]],
 nuristani:[["Parun","پارون"],["Kamdesh","کامدیش"],["Chitral","چترال"]],
 pamiri:[["Ishkashim","اشکاشم"],["Shughnan","شغنان"],["Wakhan","واخان"],["Khorog","خاروغ"],["Gojal","گوجال"],["Tashkurgan","تاشقرغان"]],
 ormuri:[["Baraki Barak","برکی برک"],["Kaniguram","کانی‌گرم"]],
 parachi:[["Nijrab","نجراب"],["Shotul","شتل"]],
 kyrgyz:[["Little Pamir","پامیر خورد"],["Kizilsu","قزل‌سو"]],
 gujari:[["Kunar","کنر"],["Swat","سوات"]],
 brahui:[["Registan","ریگستان"],["Kalat","قلات"]],
 arabic:[["Balkh","بلخ"],["Jawzjan","جوزجان"]]};
const PNAME=(k,i)=>{const p=(LPN[k]||[])[i];return p?(lang==="en"?p[0]:p[1]):"";};
let focusPt=-1, panelMode="lang", panelCountry=null;
function paintGeo(){
  const lm=$("#lmarks"); if(!lm) return;
  const pts=LPTS[selLang].map(GEOP);
  $("#zones").innerHTML=pts.map(([x,y],i)=>`<circle class="zone on" cx="${x}" cy="${y}" r="${i<NAF[selLang]?60:95}"/>`).join("")+
    pts.map(([x,y],i)=>i===0?"":`<g class="pt${i===focusPt?" focus":""}" data-i="${i}"><circle class="c" cx="${x}" cy="${y}" r="8"/><circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#E6ECF1" stroke-width="2" style="transform-box:fill-box;transform-origin:center;animation:ping 2.2s ease-out infinite;pointer-events:none"/><text class="pt-lab" x="${x+14}" y="${y+4}">${PNAME(selLang,i)}</text></g>`).join("");
  const bl=$("#belt"); if(bl) bl.classList.toggle("on",selLang==="pashto");
  const[hx,hy]=pts[0];
  $("#arcs").innerHTML=pts.slice(1).map(([x,y])=>`<path class="arc" d="M${hx},${hy} Q${(hx+x)/2},${Math.min(hy,y)-50} ${x},${y}"/>`).join("");
  lm.querySelectorAll(".lm").forEach(g=>{const on=g.dataset.lang===selLang;g.classList.toggle("on",on);g.classList.toggle("dim",!on);});
  $$("#langChips button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===selLang&&panelMode==="lang"));
}
function selectLang(k){selLang=k;panelMode="lang";focusPt=-1;renderPanel();paintGeo();}
function placeView(i){
  panelMode="place";focusPt=i;paintGeo();
  const box=$("#langPanel"); if(!box) return;
  const L=GL.find(l=>l.k===selLang), name=PNAME(selLang,i);
  const info=((LPI[selLang]||[])[i]||{})[lang]||{};
  const note={en:"Place on the map where this language is spoken.",fa:"شهری که این زبان در آن گفته می‌شود.",ps:"هغه ښار چې دا ژبه پکې ویل کیږي."}[lang]||"";
  const head={en:"Place on the map",fa:"شهر روی نقشه",ps:"پر نقشه ښار"}[lang]||"";
  const fl=(lang==="fa")?"fa-AF":(lang==="ps"?"ps":"en");
  box.innerHTML=`<div class="mono-hint">// ${head}</div><div class="lp2-name" style="font-size:1.6rem;margin:.3rem 0">${name}</div><p class="lp2-where">${info.d||note}</p>${info.f?`<div class="fact-card" lang="${fl}"><div class="fact-lbl">${FACT_LBL[lang]}</div><p>${info.f}</p></div>`:""}<div class="lp2-places">${(LPN[selLang]||[]).map((p,k)=>`<button type="button" data-i="${k}" class="${k===i?"on":""}">${lang==='en'?p[0]:p[1]}</button>`).join("")}</div><div class="cv-list"><button type="button" data-lang="${L.k}">${L.n[lang]}<span>${L.scr}</span></button></div>`;
  $$(".lp2-places button").forEach(b=>b.classList.toggle("on",+b.dataset.i===focusPt));
  if(!reduce) box.animate([{opacity:.3,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:260});
}
function countryView(c){
  panelMode="country";panelCountry=c;const box=$("#langPanel");
  const list=c==="af"?GL:GL.filter(L=>(L.also||[]).includes(c));
  const name=c==="af"?(lang==="en"?"Afghanistan":"افغانستان"):CNAME[c][lang];
  box.innerHTML=`<div class="mono-hint">// ${t("cv_title")}</div><div class="lp2-name" style="font-size:1.6rem;margin:.3rem 0">${name}</div><p class="lp2-where">${c==="af"?t("cv_af"):t("cv_hint")}</p>
   <div class="cv-list">${list.map(L=>`<button type="button" data-lang="${L.k}">${L.n[lang]}<span>${L.scr}</span></button>`).join("")}</div>`;
  $$(".af-map .nb,.af-map .nbl").forEach(el=>el.classList.toggle("on",el.dataset.c===c));
  if(!reduce) box.animate([{opacity:.3,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:260});
}
document.addEventListener("click",e=>{
  const cv=e.target.closest(".cv-list [data-lang]"); if(cv){selectLang(cv.dataset.lang);return;}
  const pl=e.target.closest(".lp2-places [data-i]"); if(pl){placeView(+pl.dataset.i);return;}
  const pt=e.target.closest("#zones .pt"); if(pt){placeView(+pt.dataset.i);return;}
  const nb=e.target.closest(".af-map .nb"); if(nb){countryView(nb.dataset.c);return;}
  const ed=e.target.closest(".af-map .edge,.af-map .dot"); if(ed){countryView("af");return;}
});
function mapTips(){
  const fr=$("#graphFrame"),tip=$("#mapTip"); if(!fr||!tip) return;
  fr.addEventListener("pointermove",e=>{
    const r=fr.getBoundingClientRect();let html="";
    const pt=e.target.closest("#zones .pt"),lm=e.target.closest("#lmarks .lm"),nb=e.target.closest(".af-map .nb"),ed=e.target.closest(".af-map .edge,.af-map .dot");
    const L=GL.find(g=>g.k===selLang);
    if(false) html="";
    else if(false){}
    else if(nb) html=`${CNAME[nb.dataset.c][lang]}<small>${t("cv_title")}</small>`;
    else if(ed) html=`${lang==="en"?"Afghanistan":"افغانستان"}<small>${t("cv_af")}</small>`;
    if(html){tip.innerHTML=html;tip.style.left=(e.clientX-r.left)+"px";tip.style.top=(e.clientY-r.top)+"px";tip.style.opacity=1;}else tip.style.opacity=0;
  });
  fr.addEventListener("pointerleave",()=>tip.style.opacity=0);
}

/* ---------- v9: interpreting scenes ---------- */
const SCENES={
 med:{a:"r_doc",b:"r_pat",src:"EN",tgt:"DARI",lines:[["a","en","Where does it hurt?"],["i","rtl","کجای تان درد می‌کند؟"],["b","rtl","سرم و گردنم درد می‌کند."],["i","en","My head and neck hurt."],["a","en","How long have you had this pain?"],["i","rtl","از چند وقت به این طرف این درد را دارید؟"],["b","rtl","از سه روز به این طرف."],["i","en","For three days."],["a","en","Do you have any allergies to medicine?"],["i","rtl","آیا به دوا حساسیت دارید؟"],["b","rtl","بله، به پنسیلین حساسیت دارم."],["i","en","Yes, I am allergic to penicillin."],["a","en","Thank you. I will note that in your file."],["i","rtl","متشکرم. آن را در پرونده‌تان ثبت می‌کنم."],["b","rtl","بعد از دوا باید غذا بخورم؟"],["i","en","Do I need to eat after taking the medicine?"],["a","en","Yes, take it with food, twice a day."],["i","rtl","بله، با غذا و دو بار در روز مصرف کنید."]]},
 sch:{a:"r_teacher",b:"r_parent",src:"EN",tgt:"DARI",lines:[["a","en","Your son is doing very well in math."],["i","rtl","پسر شما در ریاضی خیلی خوب پیش می‌رود."],["b","rtl","تشکر. در خواندن چطور است؟"],["i","en","Thank you. How is he doing in reading?"],["a","en","He is improving every week."],["i","rtl","هر هفته بهتر می‌شود."],["a","en","Could you come to a meeting next Tuesday?"],["i","rtl","آیا سه‌شنبهٔ آینده می‌توانید به جلسه بیایید؟"],["b","rtl","بله، ساعت چند؟"],["i","en","Yes, what time works for you?"],["a","en","Four in the afternoon, in room 12."],["i","rtl","ساعت چهار بعدازظهر، در اتاق ۱۲."]]},
 leg:{a:"r_case",b:"r_client",src:"EN",tgt:"PASHTO",lines:[["a","en","Please bring your tazkira and passport."],["i","rtl","مهرباني وکړئ خپله تذکره او پاسپورټ راوړئ."],["b","rtl","ایا کاپي هم منئ؟"],["i","en","Do you also accept copies?"],["a","en","Yes, but we need to see the originals."],["i","rtl","هو، خو اصلي اسناد باید وګورو."]]}};
let scene="med",sIdx=0,speaking="";
function renderScene(){if(!$("#roleA")) return; const S=SCENES[scene];(($("#roleA"))||{}).textContent=t(S.a);(($("#roleB"))||{}).textContent=t(S.b);(($("#flSrc"))||{}).textContent=S.src;(($("#flTgt"))||{}).textContent=S.tgt;$$(".itabs [data-scene]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.scene===scene));}
function sceneStep(){
  const box=$("#ichat"); if(!box) return; const S=SCENES[scene]; const L=S.lines;
  if(sIdx%L.length===0) box.innerHTML="";
  const [who,dir,txt]=L[sIdx%L.length]; speaking=who;
  const role=who==="i"?t("s_int"):t(who==="a"?S.a:S.b);
  box.insertAdjacentHTML("beforeend",`<div class="bub ${dir==="rtl"?"r rtl":""}" lang="${dir==="rtl"?(scene==="leg"?"ps":"fa-AF"):"en"}"><small>${role}</small>${txt}</div>`);
  while(box.children.length>5) box.firstElementChild.remove();
  $$(".ipart").forEach(p=>p.classList.toggle("speak",p.dataset.p===who)); sIdx++;
}
document.addEventListener("click",e=>{const b=e.target.closest(".itabs [data-scene]");if(b){scene=b.dataset.scene;sIdx=0;renderScene();sceneStep();}});
function iwave(){
  const c=$("#iwave"); if(!c) return; const x=c.getContext("2d"); let W,H,vis=true;
  const size=()=>{const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);};
  size();addEventListener("resize",size);new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(c);
  (function loop(ts){requestAnimationFrame(loop);if(!vis)return;const T=(ts||0)/1000;x.clearRect(0,0,W,H);
    const amp=speaking==="i"?1:.55;
    [["#6CC98B",0,1],["#E79AC3",1.7,-1],["#E0AE55",.8,.6]].forEach(([col,ph,dir],k)=>{x.beginPath();for(let i=0;i<=W;i+=3){const u=i/W;const env=Math.sin(Math.PI*u);const y=H/2+Math.sin(u*12*Math.PI*.5+T*3*dir+ph)*env*H*.32*amp*(k===2?.6:1);i?x.lineTo(i,y):x.moveTo(i,y);}x.strokeStyle=col;x.lineWidth=k===2?1.5:2.2;x.globalAlpha=.9;x.stroke();});
    x.globalAlpha=1;})();
}

/* ---------- v9: delivery estimator ---------- */
const NAC={nyc:["New York","نیویورک","US"],la:["Los Angeles","لاس آنجلس","US"],chi:["Chicago","شیکاگو","US"],hou:["Houston","هیوستون","US"],mia:["Miami","میامی","US"],sea:["Seattle","سیاتل","US"],den:["Denver","دنور","US"],tor:["Toronto","تورنتو","CA"],van:["Vancouver","ونکوور","CA"],mtl:["Montreal","مونترال","CA"],cal:["Calgary","کلگری","CA"],ott:["Ottawa","اوتاوا","CA"]};
const SVCDAYS={us_first:[2,5],us_cert:[2,5],ca_first:[6,10]};
const ADDON={us_first:"+$15",us_cert:"+$30",ca_first:"+$45"};
const SVCNAME={us_first:"Tracked mail (USPS)",us_cert:"Certified mail with proof of delivery",ca_first:"Tracked mail to Canada (Priority Mail International)"};
function addBiz(d,n){const r=new Date(d);while(n>0){r.setDate(r.getDate()+1);const w=r.getDay();if(w!==0&&w!==6)n--;}return r;}
function renderDest(){
  const to=$("#deTo"),sv=$("#deSvc"); if(!to) return; const li=lang==="en"?0:1;
  const cur=to.value||"la"; to.innerHTML=Object.entries(NAC).map(([k,v])=>`<option value="${k}">${v[li]} · ${v[2]==="US"?"USA":"Canada"}</option>`).join(""); to.value=cur;
  $$(".na .city text").forEach(tx=>{const k=tx.dataset.city;tx.textContent=k==="va"?(lang==="en"?"Virginia":"ویرجینیا"):NAC[k][li];});
  updDest();
}
function updDest(){
  const to=$("#deTo"),sv=$("#deSvc"); if(!to) return; const ctry=NAC[to.value][2];
  const keys=ctry==="US"?["us_first","us_cert"]:["ca_first"];
  const cur=sv.value; sv.innerHTML=keys.map(k=>`<option value="${k}">${SVCNAME[k]} · ${ADDON[k]}</option>`).join(""); if(keys.includes(cur)) sv.value=cur;
  const [a,b]=SVCDAYS[sv.value],ship=addBiz(new Date(),3),d1=addBiz(ship,a),d2=addBiz(ship,b);
  const bd=$("#deBadge"); if(bd){const isCa=sv.value.startsWith("ca"); bd.className="sv-badge "+(isCa?"ex":"av"); bd.textContent=isCa?"Expanding":"Available now";}
  const f=new Intl.DateTimeFormat(lang==="en"?"en-US":(lang==="fa"?"fa-AF":"ps-AF"),{month:"short",day:"numeric",weekday:"short"});
  (($("#deEta"))||{}).textContent=`${f.format(d1)} – ${f.format(d2)}`;
  const svg=$(".na"),o=svg.querySelector('[data-c="va"] circle'),dt=svg.querySelector(`[data-c="${to.value}"] circle`);
  $$(".na .city").forEach(g=>g.classList.toggle("on",g.dataset.c===to.value));
  const x1=+o.getAttribute("cx"),y1=+o.getAttribute("cy"),x2=+dt.getAttribute("cx"),y2=+dt.getAttribute("cy");
  const mx=(x1+x2)/2,my=Math.min(y1,y2)-Math.abs(x2-x1)*.25-40,d=`M${x1},${y1} Q${mx},${my} ${x2},${y2}`;
  $("#naRoute").setAttribute("d",d); const rg=$("#naRing"); rg.setAttribute("cx",x2); rg.setAttribute("cy",y2); rg.setAttribute("stroke",dt.parentNode.classList.contains("ca")?"#0E2235":"#1E8A55"); pkgAnim(d);
}
let pkgRaf;
function pkgAnim(d){const p=$("#naRoute"),c=$("#naPkg");cancelAnimationFrame(pkgRaf);const len=p.getTotalLength();let st=null;
  if(reduce){const q=p.getPointAtLength(len);c.setAttribute("cx",q.x);c.setAttribute("cy",q.y);return;}
  const f=ts=>{if(!st)st=ts;const k=((ts-st)%3200)/3200;const q=p.getPointAtLength(len*k);c.setAttribute("cx",q.x);c.setAttribute("cy",q.y);pkgRaf=requestAnimationFrame(f);};pkgRaf=requestAnimationFrame(f);}
document.addEventListener("change",e=>{if(e.target.id==="deTo"||e.target.id==="deSvc")updDest();});
document.addEventListener("click",e=>{const c=e.target.closest(".na .city:not(.origin)");if(c){$("#deTo").value=c.dataset.c;updDest();}});

/* ---------- v9: forms (interpreter, partner) ---------- */
document.addEventListener("submit",async e=>{
  const f=e.target.closest(".xform"); if(!f) return; e.preventDefault();
  const err=f.querySelector(".form-err"),ok=f.querySelector(".form-ok"),btn=f.querySelector("[type=submit]");
  const bad=[...f.querySelectorAll("[required]")].some(i=>!i.value.trim()||(i.type==="email"&&!i.checkValidity()));
  if(bad){err.textContent=t("form_req");return;} err.textContent="";btn.disabled=true;
  try{const fd2=new FormData(f);const lines=[];fd2.forEach(function(v,k){if(k!=="bot-field"&&k!=="form-name")lines.push(k+": "+v);});window.location.href="mailto:orders@hlanguagesolutions.com?subject="+encodeURIComponent("Website message")+"&body="+encodeURIComponent(lines.join("\n"));ok.classList.add("show");f.reset();}
  catch(x){const body=encodeURIComponent([...new FormData(f)].filter(([k])=>!["form-name","bot-field"].includes(k)).map(([k,v])=>`${k}: ${v}`).join("\n"));
    err.innerHTML=`${t("form_fail")} <a href="mailto:${CONFIG.email}?subject=${encodeURIComponent(f.getAttribute("name"))}&body=${body}">${CONFIG.email}</a>`;}
  finally{btn.disabled=false;}
});

/* ---------- v9: order tracking ---------- */
const STEPS=["received","translating","review","certified","shipped","delivered"];
function parseCSV(txt){const rows=[];let row=[],cur="",q=false;for(let i=0;i<txt.length;i++){const ch=txt[i];if(q){if(ch==='"'){if(txt[i+1]==='"'){cur+='"';i++;}else q=false;}else cur+=ch;}else if(ch==='"')q=true;else if(ch===","){row.push(cur);cur="";}else if(ch==="\n"||ch==="\r"){if(cur||row.length){row.push(cur);rows.push(row);row=[];cur="";}}else cur+=ch;}if(cur||row.length){row.push(cur);rows.push(row);}return rows;}
function showTrack(rec){
  const out=$("#trackOut"),msg=$("#trackMsg"); msg.textContent="";
  const idx=Math.max(0,STEPS.indexOf((rec.status||"").toLowerCase().trim()));
  out.innerHTML=`<div class="mono-hint">// ${rec.order}</div><ol>${STEPS.map((s,i)=>`${i?'<li aria-hidden="true"><span class="line"></span></li>':""}<li class="${i<idx?"done":i===idx?"cur done":""}"><i>${i<=idx?"✓":""}</i><span><b>${t("st_"+s)}</b></span></li>`).join("")}</ol>
   <div class="meta">${rec.updated?`${t("tk_upd")}: ${rec.updated}`:""}</div>`;
  out.classList.add("show");
}
async function trackOrder(no,email){
  const msg=$("#trackMsg"),out=$("#trackOut"); out.classList.remove("show");
  no=(no||"").trim().toUpperCase(); email=(email||"").trim().toLowerCase();
  if(no==="HW-SAMPLE"){showTrack({order:"HW-SAMPLE",status:"translating",updated:new Date().toLocaleDateString()});return;}
  if(!no||!email){msg.textContent=t("tk_need");return;}
  if(!CONFIG.trackUrl){msg.innerHTML=`${t("tk_off")} <a href="mailto:${CONFIG.email}?subject=${encodeURIComponent("Order status "+no)}">${CONFIG.email}</a>`;return;}
  msg.textContent="…";
  try{
    // text/plain avoids a CORS preflight, which Google Apps Script does not answer
    const r=await fetch(CONFIG.trackUrl,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({order:no,email:email})});
    const d=await r.json();
    if(!d.ok){msg.textContent=t("tk_nf");return;}
    showTrack({order:no,status:d.status,updated:d.updated});
  }catch(x){msg.innerHTML=`${t("tk_off")} <a href="mailto:${CONFIG.email}?subject=${encodeURIComponent("Order status "+no)}">${CONFIG.email}</a>`;}
}
document.addEventListener("submit",e=>{if(e.target.id==="trackForm"){e.preventDefault();trackOrder($("#trackNo").value,$("#trackEmail").value);}});
document.addEventListener("click",e=>{if(e.target.id==="trackDemo"){$("#trackNo").value="HW-SAMPLE";trackOrder("HW-SAMPLE","");}});

/* ---------- Map drift (pauses on hover) ---------- */
function mapMotion(){
  const f=$("#graphFrame"),m=$("#afMap"); if(!f||!m) return;
  f.addEventListener("pointerenter",()=>G.hover=true); f.addEventListener("pointerleave",()=>G.hover=false);
}

/* ---------- Tazkira demo: live wiring ---------- */
function tzInit(){
  const box=$("#tz"),g=$("#wireG"); if(!box) return;
  const keys=["name","surname","father","grand","dob","pob","sex","num"];
  let idx=0;
  const draw=()=>{
    if(innerWidth<=1020){g.innerHTML="";return;}
    const br=box.getBoundingClientRect();let h="";
    keys.forEach(k=>{const a=box.querySelector(`.idcard [data-k="${k}"]`),b=box.querySelector(`.trdoc [data-k="${k}"]`);if(!a||!b)return;
      const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect(),rc=box.querySelector(".idcard").getBoundingClientRect(),rd=box.querySelector(".trdoc").getBoundingClientRect();
      const cardLeft=rc.left<rd.left;const x1=(cardLeft?rc.right:rc.left)-br.left,y1=ra.top+ra.height/2-br.top,x2=(cardLeft?rd.left:rd.right)-br.left,y2=rb.top+rb.height/2-br.top;
      const mx=(x1+x2)/2,my=br.height/2;
      const d=`M${x1},${y1} C${mx},${y1} ${mx},${my} ${mx},${my} S${mx},${y2} ${x2},${y2}`;
      h+=`<path class="base" d="${d}"/><path class="flow" data-k="${k}" d="${d}"/>`;});
    g.innerHTML=h; tick(false);
  };
  const tick=(adv=true)=>{if(adv)idx=(idx+1)%keys.length;const k=keys[idx];
    box.querySelectorAll("[data-k]").forEach(el=>el.classList.toggle("on",el.dataset.k===k));
    g.querySelectorAll("path.flow").forEach(p=>p.classList.toggle("on",p.dataset.k===k));};
  draw(); addEventListener("resize",draw);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(draw);
  new MutationObserver(()=>setTimeout(draw,220)).observe(document.documentElement,{attributes:true,attributeFilter:["dir"]});
  let vis=true; new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(box);
  if(reduce){box.querySelectorAll(".trdoc .ty").forEach((e,k)=>{});}
  else{
    const trs=[...box.querySelectorAll(".trdoc .tr")],tys=trs.map(r=>r.querySelector(".ty")),full=tys.map(e=>e.textContent);
    const sleep=ms=>new Promise(r=>setTimeout(r,ms));
    const seal=box.querySelector(".trdoc");
    (async()=>{for(;;){
      tys.forEach(e=>e.textContent=""); seal.classList.remove("done");
      for(let f=0;f<trs.length;f++){
        idx=f; tick(false); trs.forEach((r,j)=>r.classList.toggle("typing",j===f));
        for(const ch of full[f]){ while(!vis) await sleep(400); tys[f].textContent+=ch; await sleep(34+Math.random()*46); }
        await sleep(300);
      }
      trs.forEach(r=>r.classList.remove("typing")); seal.classList.add("done");
      await sleep(4800);
    }})();
  }
}

/* ---------- Back to top ---------- */
function topButton(){
  const b=$(".to-top"),ring=$("#topRing"),C=163.4;
  const upd=()=>{const max=document.documentElement.scrollHeight-innerHeight,p=max>0?scrollY/max:0;b.classList.toggle("show",scrollY>500);ring.style.strokeDashoffset=(C*(1-p)).toFixed(1);};
  addEventListener("scroll",upd,{passive:true});upd();
  $$("[data-top]").forEach(el=>el.addEventListener("click",()=>window.scrollTo({top:0,behavior:"instant"})));
}

/* ---------- Ticker, today, pipeline ---------- */
function renderTicker(){
  const items=[["Dari","دری"],["Pashto","پښتو"],["Farsi","فارسی"],["English",""]].map(([a,b])=>`<span>${a}${b?`<i>${b}</i>`:""}</span>`).join("")+t("tk").map(x=>`<span>${x}</span>`).join("");
  $("#ticker").innerHTML=items+items;
}
function renderToday(){
  const d=new Date(),u=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));
  if(PF){const p=shamsiParts(u);(($("#todaySh"))||{}).textContent=`${p.day} ${t("months")[p.month-1]} ${p.year}`;}
  (($("#todayGr"))||{}).textContent=new Intl.DateTimeFormat("en-US",{timeZone:"UTC",year:"numeric",month:"long",day:"numeric"}).format(u);
}
function pipeLoop(){
  const p=$("#pipe"); if(!p) return; const n=p.querySelectorAll(".n"),l=p.querySelectorAll(".ln i");
  const set=k=>{n.forEach((x,i)=>x.classList.toggle("on",i<=k));l.forEach((x,i)=>x.style.width=i<k?"100%":"0");};
  if(reduce){set(2);return;} let k=0; set(0); setInterval(()=>{k=(k+1)%4;set(Math.min(k,2));},1100);
}

/* ---------- Orbiting language tags ---------- */
function orbit(){
  const tags=$$(".orbit .tag"); if(!tags.length) return;
  const place=ts=>{tags.forEach(el=>{const a=(+el.dataset.a+(reduce?0:(ts||0)*.012*el.dataset.sp))*Math.PI/180,r=+el.dataset.rad;el.style.left=(50+r*Math.sin(a))+"%";el.style.top=(50-r*Math.cos(a))+"%";});};
  if(reduce){place(0);return;}
  (function loop(ts){place(ts);requestAnimationFrame(loop);})();
}

/* ---------- Hero: 3D particle wave ---------- */
function waveBg(){
  const c=$("#waveCanvas"),hero=$("#hero"); if(!c) return;
  const x=c.getContext("2d"); let W,H,vis=true,mx=.5,my=.5;
  const size=()=>{const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);};
  size(); addEventListener("resize",size);
  new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(c);
  hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height;hero.style.setProperty("--sx",(mx*100)+"%");hero.style.setProperty("--sy",(my*100)+"%");});
  const COLS=60,ROWS=26,stops=[[91,91,246],[34,193,238],[46,230,168]];
  const col=f=>{const s=f<.5?0:1,k=f<.5?f*2:(f-.5)*2,a=stops[s],b=stops[s+1];return a.map((v,i)=>Math.round(v+(b[i]-v)*k));};
  const draw=ts=>{
    const t=(ts||0)*.0006; x.clearRect(0,0,W,H);
    const fov=420,camY=-160,baseZ=180;
    for(let j=0;j<ROWS;j++){
      const z=baseZ+j*26;
      for(let i=0;i<COLS;i++){
        const u=i/(COLS-1),wx=(u-.5)*1900;
        const d=Math.hypot(u-mx,(j/ROWS)-(1-my)*.9);
        const wy=Math.sin(u*7+t*2+j*.35)*26+Math.cos(j*.5-t*1.4)*20+Math.exp(-d*d*18)*-70;
        const s=fov/z,px=W/2+wx*s,py=H*.7+(wy-camY)*s*0.5;
        if(px<-10||px>W+10||py<0||py>H) continue;
        const [r,g,b]=col(u),a=Math.max(.06,1-j/ROWS)*.6;
        x.fillStyle=`rgba(${r},${g},${b},${a.toFixed(3)})`;
        x.beginPath();x.arc(px,py,Math.max(.5,1.6*s),0,6.283);x.fill();
      }
    }
  };
  if(reduce){draw(0);return;}
  (function loop(ts){requestAnimationFrame(loop);if(vis)draw(ts);})();
}

/* ---------- Reveal on scroll, tilt, counters ---------- */
const revealIO=reduce?null:new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");revealIO.unobserve(e.target);}}),{threshold:.12,rootMargin:"0px 0px -40px 0px"});
function setupReveal(){
  if(reduce) return;
  const groups=["section:not(.hero) h2","section:not(.hero) .sub",".cell",".doc-card",".svc",".pstep",".conv-box",".summary",".support .box",".glass",".faq details"];
  groups.forEach(sel=>$$(sel).forEach((el,i)=>{if(el.dataset.rv)return;el.dataset.rv=1;el.classList.add("rv");el.style.transitionDelay=(i%6)*70+"ms";revealIO.observe(el);}));
}
function tilt(e){
  const c=e.target.closest(".doc-card"); if(!c||reduce) return;
  const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
  c.style.transform=`perspective(700px) rotateX(${(-py*7).toFixed(2)}deg) rotateY(${(px*9).toFixed(2)}deg) translateY(-4px)`;
}
document.addEventListener("pointermove",tilt);
document.addEventListener("pointerout",e=>{const c=e.target.closest&&e.target.closest(".doc-card");if(c&&!c.contains(e.relatedTarget))c.style.transform="";});
function countUp(){
  $$("[data-count]").forEach(el=>{const to=+el.dataset.count,pre=el.dataset.prefix||"";
    if(reduce){el.textContent=pre+to;return;}
    const st=performance.now();(function f(n){const p=Math.min(1,(n-st)/1400),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=pre+v;if(p<1)requestAnimationFrame(f);})(st);});
}

/* ---------- Start ---------- */
let saved="en";try{saved=localStorage.getItem("hw-lang")||"en";}catch(e){}
lang=T[saved]?saved:"en";
render(); goStep(1);
["#cLang","#cDial","#cFam"].forEach((q,i)=>$(q).dataset.to=[GL.length,GL.reduce((a,L)=>a+L.v.en.length,0),FAM.length][i]); mapMotion(); setTimeout(graphCounters,400); contactForm(); procUpload(); spyWatch(); mapTips(); iwave(); sceneStep(); if(!reduce) setInterval(sceneStep,2200);;
if(!reduce){setInterval(()=>{mIdx=(mIdx+1)%MATCH.length;renderMatch();},2200);} topButton(); pipeLoop(); orbit();
tzInit(); setTimeout(()=>$$('.logo.intro').forEach(l=>l.classList.remove('intro')),1200);
