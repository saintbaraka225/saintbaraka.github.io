/* THEBRKWRLD® — CAMPAIGN LAYER: ATW NIGHT ORBIT UNIVERSE */
(function(){
  "use strict";

  /* RATES-START */
  const RATES_DATE = "2027-01-01";
  const RATES = {"AED":0.005919,"AFN":0.107542,"ALL":0.135544,"AMD":0.576849,"ANG":0.002885,"AOA":1.54562,"ARS":2.625178,"AUD":0.00249,"AWG":0.002885,"AZN":0.002746,"BAM":0.002982,"BBD":0.003223,"BDT":0.201698,"BGN":0.002982,"BHD":0.000606,"BIF":4.873025,"BMD":0.001612,"BND":0.0021,"BOB":0.018921,"BRL":0.009226,"BSD":0.001612,"BTN":0.1509,"BWP":0.023983,"BYN":0.004898,"BZD":0.003223,"CAD":0.002327,"CDF":3.741372,"CHF":0.001406,"CLP":1.653409,"CNY":0.010752,"COP":5.616199,"CRC":0.720415,"CUP":0.038681,"CVE":0.168098,"CZK":0.03732,"DJF":0.286437,"DKK":0.011397,"DOP":0.098993,"DZD":0.226941,"EGP":0.085901,"ERN":0.024176,"ETB":0.277572,"EUR":0.00152449,"FJD":0.003755,"FKP":0.00127,"FOK":0.011379,"GBP":0.00127,"GEL":0.004177,"GGP":0.00127,"GHS":0.019431,"GIP":0.00127,"GMD":0.120707,"GNF":14.415302,"GTQ":0.012376,"GYD":0.338517,"HKD":0.012659,"HNL":0.043343,"HRK":0.011486,"HTG":0.211806,"HUF":0.554483,"IDR":29.689561,"ILS":0.005432,"IMP":0.00127,"INR":0.150795,"IQD":2.44558,"IRR":3301.19298,"ISK":0.20581,"JEP":0.00127,"JMD":0.255716,"JOD":0.001143,"JPY":0.262281,"KES":0.209942,"KGS":0.141302,"KHR":6.596629,"KID":0.002487,"KMF":0.75,"KRW":2.143279,"KWD":0.000504,"KYD":0.001343,"KZT":0.729616,"LAK":36.266179,"LBP":144.248975,"LKR":0.539275,"LRD":0.260321,"LSL":0.029051,"LYD":0.010585,"MAD":0.016598,"MDL":0.030291,"MGA":7.482744,"MKD":0.093549,"MMK":3.390523,"MNT":5.790171,"MOP":0.01302,"MRU":0.066324,"MUR":0.07535,"MVR":0.024955,"MWK":2.813606,"MXN":0.032245,"MYR":0.006738,"MZN":0.103298,"NAD":0.029051,"NGN":2.214846,"NIO":0.059405,"NOK":0.016147,"NPR":0.241441,"NZD":0.003021,"OMR":0.00062,"PAB":0.001612,"PEN":0.005649,"PGK":0.007315,"PHP":0.103644,"PKR":0.444608,"PLN":0.006764,"PYG":10.032299,"QAR":0.005867,"RON":0.008155,"RSD":0.178999,"RUB":0.134602,"RWF":2.410354,"SAR":0.006044,"SBD":0.013146,"SCR":0.022943,"SDG":0.722397,"SEK":0.017119,"SGD":0.0021,"SHP":0.00127,"SLE":0.037711,"SOS":0.923285,"SRD":0.060337,"SSP":10.043249,"STN":0.03735,"SYP":0.196149,"SZL":0.029051,"THB":0.054977,"TJS":0.014956,"TMT":0.005654,"TND":0.00507,"TOP":0.003924,"TRY":0.083585,"TTD":0.011284,"TVD":0.002487,"TWD":0.053429,"TZS":4.425436,"UAH":0.0733,"UGX":6.726202,"USD":0.001612,"UYU":0.066858,"UZS":19.92057,"VES":1.539305,"VND":41.897925,"VUV":0.199703,"WST":0.00458,"XAF":1,"XCD":0.004352,"XCG":0.002885,"XOF":1,"XPF":0.18192,"YER":0.382014,"ZAR":0.029077,"ZMW":0.036352,"ZWG":0.003223};
  /* RATES-END */

  const CC = {"AC":"SHP","AD":"EUR","AE":"AED","AF":"AFN","AG":"XCD","AI":"XCD","AL":"ALL","AM":"AMD","AO":"AOA","AR":"ARS","AS":"USD","AT":"EUR","AU":"AUD","AW":"AWG","AX":"EUR","AZ":"AZN","BA":"BAM","BB":"BBD","BD":"BDT","BE":"EUR","BF":"XOF","BG":"EUR","BH":"BHD","BI":"BIF","BJ":"XOF","BL":"EUR","BM":"BMD","BN":"BND","BO":"BOB","BQ":"USD","BR":"BRL","BS":"BSD","BT":"BTN","BV":"NOK","BW":"BWP","BY":"BYN","BZ":"BZD","CA":"CAD","CC":"AUD","CD":"CDF","CF":"XAF","CG":"XAF","CH":"CHF","CI":"XOF","CK":"NZD","CL":"CLP","CM":"XAF","CN":"CNY","CO":"COP","CR":"CRC","CS":"EUR","CU":"CUP","CV":"CVE","CW":"XCG","CX":"AUD","CY":"EUR","CZ":"CZK","DE":"EUR","DG":"USD","DJ":"DJF","DK":"DKK","DM":"XCD","DO":"DOP","DZ":"DZD","EA":"EUR","EC":"USD","EE":"EUR","EG":"EGP","EH":"MAD","ER":"ERN","ES":"EUR","ET":"ETB","EU":"EUR","FI":"EUR","FJ":"FJD","FK":"FKP","FM":"USD","FO":"DKK","FR":"EUR","GA":"XAF","GB":"GBP","GD":"XCD","GE":"GEL","GF":"EUR","GG":"GBP","GH":"GHS","GI":"GIP","GL":"DKK","GM":"GMD","GN":"GNF","GP":"EUR","GQ":"XAF","GR":"EUR","GS":"GBP","GT":"GTQ","GU":"USD","GW":"XOF","GY":"GYD","HK":"HKD","HM":"AUD","HN":"HNL","HR":"EUR","HT":"HTG","HU":"HUF","IC":"EUR","ID":"IDR","IE":"EUR","IL":"ILS","IM":"GBP","IN":"INR","IO":"USD","IQ":"IQD","IR":"IRR","IS":"ISK","IT":"EUR","JE":"GBP","JM":"JMD","JO":"JOD","JP":"JPY","KE":"KES","KG":"KGS","KH":"KHR","KI":"AUD","KM":"KMF","KN":"XCD","KR":"KRW","KW":"KWD","KY":"KYD","KZ":"KZT","LA":"LAK","LB":"LBP","LC":"XCD","LI":"CHF","LK":"LKR","LR":"LRD","LS":"ZAR","LT":"EUR","LU":"EUR","LV":"EUR","LY":"LYD","MA":"MAD","MC":"EUR","MD":"MDL","ME":"EUR","MF":"EUR","MG":"MGA","MH":"USD","MK":"MKD","ML":"XOF","MM":"MMK","MN":"MNT","MO":"MOP","MP":"USD","MQ":"EUR","MR":"MRU","MS":"XCD","MT":"EUR","MU":"MUR","MV":"MVR","MW":"MWK","MX":"MXN","MY":"MYR","MZ":"MZN","NA":"NAD","NC":"XPF","NE":"XOF","NF":"AUD","NG":"NGN","NI":"NIO","NL":"EUR","NO":"NOK","NP":"NPR","NR":"AUD","NU":"NZD","NZ":"NZD","OM":"OMR","PA":"PAB","PE":"PEN","PF":"XPF","PG":"PGK","PH":"PHP","PK":"PKR","PL":"PLN","PM":"EUR","PN":"NZD","PR":"USD","PS":"ILS","PT":"EUR","PW":"USD","PY":"PYG","QA":"QAR","RE":"EUR","RO":"RON","RS":"RSD","RU":"RUB","RW":"RWF","SA":"SAR","SB":"SBD","SC":"SCR","SD":"SDG","SE":"SEK","SG":"SGD","SH":"SHP","SI":"EUR","SJ":"NOK","SK":"EUR","SL":"SLE","SM":"EUR","SN":"XOF","SO":"SOS","SR":"SRD","SS":"SSP","ST":"STN","SV":"USD","SX":"XCG","SY":"SYP","SZ":"SZL","TA":"GBP","TC":"USD","TD":"XAF","TF":"EUR","TG":"XOF","TH":"THB","TJ":"TJS","TK":"NZD","TL":"USD","TM":"TMT","TN":"TND","TO":"TOP","TP":"IDR","TR":"TRY","TT":"TTD","TV":"AUD","TW":"TWD","TZ":"TZS","UA":"UAH","UG":"UGX","UM":"USD","US":"USD","UY":"UYU","UZ":"UZS","VA":"EUR","VC":"XCD","VE":"VES","VG":"USD","VI":"USD","VN":"VND","VU":"VUV","WF":"XPF","WS":"WST","XK":"EUR","YE":"YER","YT":"EUR","ZA":"ZAR","ZM":"ZMW","ZW":"ZWG"};
  const TZ = {"Africa/Abidjan":"XOF","Africa/Accra":"GHS","Africa/Addis_Ababa":"ETB","Africa/Algiers":"DZD","Africa/Asmara":"ERN","Africa/Bamako":"XOF","Africa/Bangui":"XAF","Africa/Banjul":"GMD","Africa/Bissau":"XOF","Africa/Blantyre":"MWK","Africa/Brazzaville":"XAF","Africa/Bujumbura":"BIF","Africa/Cairo":"EGP","Africa/Casablanca":"MAD","Africa/Ceuta":"EUR","Africa/Conakry":"GNF","Africa/Dakar":"XOF","Africa/Dar_es_Salaam":"TZS","Africa/Djibouti":"DJF","Africa/Douala":"XAF","Africa/El_Aaiun":"MAD","Africa/Freetown":"SLE","Africa/Gaborone":"BWP","Africa/Harare":"ZWG","Africa/Johannesburg":"ZAR","Africa/Juba":"SSP","Africa/Kampala":"UGX","Africa/Khartoum":"SDG","Africa/Kigali":"RWF","Africa/Kinshasa":"CDF","Africa/Lagos":"NGN","Africa/Libreville":"XAF","Africa/Lome":"XOF","Africa/Luanda":"AOA","Africa/Lubumbashi":"CDF","Africa/Lusaka":"ZMW","Africa/Malabo":"XAF","Africa/Maputo":"MZN","Africa/Maseru":"ZAR","Africa/Mbabane":"SZL","Africa/Mogadishu":"SOS","Africa/Monrovia":"LRD","Africa/Nairobi":"KES","Africa/Ndjamena":"XAF","Africa/Niamey":"XOF","Africa/Nouakchott":"MRU","Africa/Ouagadougou":"XOF","Africa/Porto-Novo":"XOF","Africa/Sao_Tome":"STN","Africa/Timbuktu":"XOF","Africa/Tripoli":"LYD","Africa/Tunis":"TND","Africa/Windhoek":"NAD","America/Adak":"USD","America/Anchorage":"USD","America/Anguilla":"XCD","America/Antigua":"XCD","America/Araguaina":"BRL","America/Argentina/Buenos_Aires":"ARS","America/Argentina/Catamarca":"ARS","America/Argentina/Cordoba":"ARS","America/Argentina/Jujuy":"ARS","America/Argentina/La_Rioja":"ARS","America/Argentina/Mendoza":"ARS","America/Argentina/Rio_Gallegos":"ARS","America/Argentina/Salta":"ARS","America/Argentina/San_Juan":"ARS","America/Argentina/San_Luis":"ARS","America/Argentina/Tucuman":"ARS","America/Argentina/Ushuaia":"ARS","America/Aruba":"AWG","America/Asuncion":"PYG","America/Atikokan":"CAD","America/Atka":"USD","America/Bahia":"BRL","America/Bahia_Banderas":"MXN","America/Barbados":"BBD","America/Belem":"BRL","America/Belize":"BZD","America/Blanc-Sablon":"CAD","America/Boa_Vista":"BRL","America/Bogota":"COP","America/Boise":"USD","America/Cambridge_Bay":"CAD","America/Campo_Grande":"BRL","America/Cancun":"MXN","America/Caracas":"VES","America/Cayenne":"EUR","America/Cayman":"KYD","America/Chicago":"USD","America/Chihuahua":"MXN","America/Ciudad_Juarez":"MXN","America/Coral_Harbour":"CAD","America/Costa_Rica":"CRC","America/Coyhaique":"CLP","America/Creston":"CAD","America/Cuiaba":"BRL","America/Curacao":"XCG","America/Danmarkshavn":"DKK","America/Dawson":"CAD","America/Dawson_Creek":"CAD","America/Denver":"USD","America/Detroit":"USD","America/Dominica":"XCD","America/Edmonton":"CAD","America/Eirunepe":"BRL","America/El_Salvador":"USD","America/Ensenada":"MXN","America/Fort_Nelson":"CAD","America/Fortaleza":"BRL","America/Glace_Bay":"CAD","America/Goose_Bay":"CAD","America/Grand_Turk":"USD","America/Grenada":"XCD","America/Guadeloupe":"EUR","America/Guatemala":"GTQ","America/Guayaquil":"USD","America/Guyana":"GYD","America/Halifax":"CAD","America/Havana":"CUP","America/Hermosillo":"MXN","America/Indiana/Indianapolis":"USD","America/Indiana/Knox":"USD","America/Indiana/Marengo":"USD","America/Indiana/Petersburg":"USD","America/Indiana/Tell_City":"USD","America/Indiana/Vevay":"USD","America/Indiana/Vincennes":"USD","America/Indiana/Winamac":"USD","America/Inuvik":"CAD","America/Iqaluit":"CAD","America/Jamaica":"JMD","America/Juneau":"USD","America/Kentucky/Louisville":"USD","America/Kentucky/Monticello":"USD","America/Kralendijk":"USD","America/La_Paz":"BOB","America/Lima":"PEN","America/Los_Angeles":"USD","America/Lower_Princes":"XCG","America/Maceio":"BRL","America/Managua":"NIO","America/Manaus":"BRL","America/Marigot":"EUR","America/Martinique":"EUR","America/Matamoros":"MXN","America/Mazatlan":"MXN","America/Menominee":"USD","America/Merida":"MXN","America/Metlakatla":"USD","America/Mexico_City":"MXN","America/Miquelon":"EUR","America/Moncton":"CAD","America/Monterrey":"MXN","America/Montevideo":"UYU","America/Montreal":"CAD","America/Montserrat":"XCD","America/Nassau":"BSD","America/New_York":"USD","America/Nipigon":"CAD","America/Nome":"USD","America/Noronha":"BRL","America/North_Dakota/Beulah":"USD","America/North_Dakota/Center":"USD","America/North_Dakota/New_Salem":"USD","America/Nuuk":"DKK","America/Ojinaga":"MXN","America/Panama":"PAB","America/Pangnirtung":"CAD","America/Paramaribo":"SRD","America/Phoenix":"USD","America/Port-au-Prince":"HTG","America/Port_of_Spain":"TTD","America/Porto_Acre":"BRL","America/Porto_Velho":"BRL","America/Puerto_Rico":"USD","America/Punta_Arenas":"CLP","America/Rainy_River":"CAD","America/Rankin_Inlet":"CAD","America/Recife":"BRL","America/Regina":"CAD","America/Resolute":"CAD","America/Rio_Branco":"BRL","America/Santa_Isabel":"MXN","America/Santarem":"BRL","America/Santiago":"CLP","America/Santo_Domingo":"DOP","America/Sao_Paulo":"BRL","America/Scoresbysund":"DKK","America/Shiprock":"USD","America/Sitka":"USD","America/St_Barthelemy":"EUR","America/St_Johns":"CAD","America/St_Kitts":"XCD","America/St_Lucia":"XCD","America/St_Thomas":"USD","America/St_Vincent":"XCD","America/Swift_Current":"CAD","America/Tegucigalpa":"HNL","America/Thule":"DKK","America/Thunder_Bay":"CAD","America/Tijuana":"MXN","America/Toronto":"CAD","America/Tortola":"USD","America/Vancouver":"CAD","America/Virgin":"USD","America/Whitehorse":"CAD","America/Winnipeg":"CAD","America/Yakutat":"USD","America/Yellowknife":"CAD","Antarctica/Macquarie":"AUD","Arctic/Longyearbyen":"NOK","Asia/Aden":"YER","Asia/Almaty":"KZT","Asia/Amman":"JOD","Asia/Anadyr":"RUB","Asia/Aqtau":"KZT","Asia/Aqtobe":"KZT","Asia/Ashgabat":"TMT","Asia/Atyrau":"KZT","Asia/Baghdad":"IQD","Asia/Bahrain":"BHD","Asia/Baku":"AZN","Asia/Bangkok":"THB","Asia/Barnaul":"RUB","Asia/Beirut":"LBP","Asia/Bishkek":"KGS","Asia/Brunei":"BND","Asia/Calcutta":"INR","Asia/Chita":"RUB","Asia/Chongqing":"CNY","Asia/Colombo":"LKR","Asia/Damascus":"SYP","Asia/Dhaka":"BDT","Asia/Dili":"USD","Asia/Dubai":"AED","Asia/Dushanbe":"TJS","Asia/Famagusta":"EUR","Asia/Gaza":"ILS","Asia/Harbin":"CNY","Asia/Hebron":"ILS","Asia/Ho_Chi_Minh":"VND","Asia/Hong_Kong":"HKD","Asia/Hovd":"MNT","Asia/Irkutsk":"RUB","Asia/Istanbul":"TRY","Asia/Jakarta":"IDR","Asia/Jayapura":"IDR","Asia/Jerusalem":"ILS","Asia/Kabul":"AFN","Asia/Kamchatka":"RUB","Asia/Karachi":"PKR","Asia/Kashgar":"CNY","Asia/Kathmandu":"NPR","Asia/Katmandu":"NPR","Asia/Khandyga":"RUB","Asia/Kolkata":"INR","Asia/Krasnoyarsk":"RUB","Asia/Kuala_Lumpur":"MYR","Asia/Kuching":"MYR","Asia/Kuwait":"KWD","Asia/Macau":"MOP","Asia/Magadan":"RUB","Asia/Makassar":"IDR","Asia/Manila":"PHP","Asia/Muscat":"OMR","Asia/Nicosia":"EUR","Asia/Novokuznetsk":"RUB","Asia/Novosibirsk":"RUB","Asia/Omsk":"RUB","Asia/Oral":"KZT","Asia/Phnom_Penh":"KHR","Asia/Pontianak":"IDR","Asia/Qatar":"QAR","Asia/Qostanay":"KZT","Asia/Qyzylorda":"KZT","Asia/Rangoon":"MMK","Asia/Riyadh":"SAR","Asia/Saigon":"VND","Asia/Sakhalin":"RUB","Asia/Samarkand":"UZS","Asia/Seoul":"KRW","Asia/Shanghai":"CNY","Asia/Singapore":"SGD","Asia/Srednekolymsk":"RUB","Asia/Taipei":"TWD","Asia/Tashkent":"UZS","Asia/Tbilisi":"GEL","Asia/Tehran":"IRR","Asia/Tel_Aviv":"ILS","Asia/Thimphu":"BTN","Asia/Tokyo":"JPY","Asia/Tomsk":"RUB","Asia/Ulaanbaatar":"MNT","Asia/Urumqi":"CNY","Asia/Ust-Nera":"RUB","Asia/Vientiane":"LAK","Asia/Vladivostok":"RUB","Asia/Yakutsk":"RUB","Asia/Yangon":"MMK","Asia/Yekaterinburg":"RUB","Asia/Yerevan":"AMD","Atlantic/Azores":"EUR","Atlantic/Bermuda":"BMD","Atlantic/Canary":"EUR","Atlantic/Cape_Verde":"CVE","Atlantic/Faroe":"DKK","Atlantic/Jan_Mayen":"NOK","Atlantic/Madeira":"EUR","Atlantic/Reykjavik":"ISK","Atlantic/South_Georgia":"GBP","Atlantic/St_Helena":"SHP","Atlantic/Stanley":"FKP","Australia/Adelaide":"AUD","Australia/Brisbane":"AUD","Australia/Broken_Hill":"AUD","Australia/Canberra":"AUD","Australia/Currie":"AUD","Australia/Darwin":"AUD","Australia/Eucla":"AUD","Australia/Hobart":"AUD","Australia/Lindeman":"AUD","Australia/Lord_Howe":"AUD","Australia/Melbourne":"AUD","Australia/Perth":"AUD","Australia/Sydney":"AUD","Australia/Yancowinna":"AUD","Brazil/East":"BRL","Canada/Central":"CAD","Canada/Eastern":"CAD","Canada/Pacific":"CAD","Cuba":"CUP","Egypt":"EGP","Eire":"EUR","Europe/Amsterdam":"EUR","Europe/Andorra":"EUR","Europe/Astrakhan":"RUB","Europe/Athens":"EUR","Europe/Belfast":"GBP","Europe/Belgrade":"RSD","Europe/Berlin":"EUR","Europe/Bratislava":"EUR","Europe/Brussels":"EUR","Europe/Bucharest":"RON","Europe/Budapest":"HUF","Europe/Busingen":"EUR","Europe/Chisinau":"MDL","Europe/Copenhagen":"DKK","Europe/Dublin":"EUR","Europe/Gibraltar":"GIP","Europe/Guernsey":"GBP","Europe/Helsinki":"EUR","Europe/Isle_of_Man":"GBP","Europe/Istanbul":"TRY","Europe/Jersey":"GBP","Europe/Kaliningrad":"RUB","Europe/Kiev":"UAH","Europe/Kirov":"RUB","Europe/Kyiv":"UAH","Europe/Lisbon":"EUR","Europe/Ljubljana":"EUR","Europe/London":"GBP","Europe/Luxembourg":"EUR","Europe/Madrid":"EUR","Europe/Malta":"EUR","Europe/Mariehamn":"EUR","Europe/Minsk":"BYN","Europe/Monaco":"EUR","Europe/Moscow":"RUB","Europe/Nicosia":"EUR","Europe/Oslo":"NOK","Europe/Paris":"EUR","Europe/Podgorica":"EUR","Europe/Prague":"CZK","Europe/Riga":"EUR","Europe/Rome":"EUR","Europe/Samara":"RUB","Europe/San_Marino":"EUR","Europe/Sarajevo":"BAM","Europe/Saratov":"RUB","Europe/Simferopol":"UAH","Europe/Skopje":"MKD","Europe/Sofia":"EUR","Europe/Stockholm":"SEK","Europe/Tallinn":"EUR","Europe/Tirane":"ALL","Europe/Tiraspol":"MDL","Europe/Ulyanovsk":"RUB","Europe/Vaduz":"CHF","Europe/Vatican":"EUR","Europe/Vienna":"EUR","Europe/Vilnius":"EUR","Europe/Volgograd":"RUB","Europe/Warsaw":"PLN","Europe/Zagreb":"EUR","Europe/Zurich":"CHF","GB":"GBP","GB-Eire":"GBP","Hongkong":"HKD","Iceland":"ISK","Indian/Antananarivo":"MGA","Indian/Chagos":"USD","Indian/Christmas":"AUD","Indian/Cocos":"AUD","Indian/Comoro":"KMF","Indian/Kerguelen":"EUR","Indian/Mahe":"SCR","Indian/Maldives":"MVR","Indian/Mauritius":"MUR","Indian/Mayotte":"EUR","Indian/Reunion":"EUR","Israel":"ILS","Jamaica":"JMD","Japan":"JPY","Mexico/General":"MXN","NZ":"NZD","Navajo":"USD","PRC":"CNY","Pacific/Apia":"WST","Pacific/Auckland":"NZD","Pacific/Bougainville":"PGK","Pacific/Chatham":"NZD","Pacific/Chuuk":"USD","Pacific/Easter":"CLP","Pacific/Efate":"VUV","Pacific/Fakaofo":"NZD","Pacific/Fiji":"FJD","Pacific/Funafuti":"AUD","Pacific/Galapagos":"USD","Pacific/Gambier":"XPF","Pacific/Guadalcanal":"SBD","Pacific/Guam":"USD","Pacific/Honolulu":"USD","Pacific/Johnston":"USD","Pacific/Kanton":"AUD","Pacific/Kiritimati":"AUD","Pacific/Kosrae":"USD","Pacific/Kwajalein":"USD","Pacific/Majuro":"USD","Pacific/Marquesas":"XPF","Pacific/Midway":"USD","Pacific/Nauru":"AUD","Pacific/Niue":"NZD","Pacific/Norfolk":"AUD","Pacific/Noumea":"XPF","Pacific/Pago_Pago":"USD","Pacific/Palau":"USD","Pacific/Pitcairn":"NZD","Pacific/Pohnpei":"USD","Pacific/Port_Moresby":"PGK","Pacific/Rarotonga":"NZD","Pacific/Saipan":"USD","Pacific/Samoa":"USD","Pacific/Tahiti":"XPF","Pacific/Tarawa":"AUD","Pacific/Tongatapu":"TOP","Pacific/Wake":"USD","Pacific/Wallis":"XPF","Pacific/Yap":"USD","Poland":"PLN","Portugal":"EUR","ROC":"TWD","ROK":"KRW","Singapore":"SGD","Turkey":"TRY","US/Alaska":"USD","US/Central":"USD","US/Eastern":"USD","US/Hawaii":"USD","US/Mountain":"USD","US/Pacific":"USD"};

  // -----------------------------------------------------------------------
  // 1. CURRENCY CONVERTER (F CFA always visible)
  // -----------------------------------------------------------------------
  const STORAGE_KEY = "tbw_cur";
  function guessCur(){
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && RATES[saved]) return saved;
    } catch(e){}
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && TZ[tz] && RATES[TZ[tz]]) return TZ[tz];
    } catch(e){}
    try {
      const lang = (navigator.language || "").toUpperCase();
      const m = lang.match(/-([A-Z]{2})$/);
      if (m && CC[m[1]] && RATES[CC[m[1]]]) return CC[m[1]];
    } catch(e){}
    return "XOF";
  }

  let currentCur = guessCur();

  function fmtNum(n, cur){
    const zero = (cur === "XOF" || cur === "XAF" || cur === "JPY" || cur === "KRW" || cur === "GNF" || cur === "CLP" || cur === "VND");
    const v = zero ? Math.round(n) : Math.round(n * 100) / 100;
    return v.toLocaleString("fr-FR", zero ? { maximumFractionDigits: 0 } : { minimumFractionDigits: 0, maximumFractionDigits: 2 }).replace(/[  ]/g, " ");
  }

  function applyCurrency(cur){
    if (!RATES[cur]) cur = "XOF";
    currentCur = cur;
    try { localStorage.setItem(STORAGE_KEY, cur); } catch(e){}
    const rate = RATES[cur];
    document.querySelectorAll(".pr[data-xof]").forEach(function(el){
      const xof = parseFloat(el.getAttribute("data-xof") || "0");
      const loc = el.querySelector(".loc");
      const xofSpan = el.querySelector(".xof");
      if (!loc) return;
      if (cur === "XOF"){
        loc.textContent = fmtNum(xof, "XOF") + " F CFA";
        if (xofSpan) xofSpan.textContent = "";
      } else {
        loc.textContent = fmtNum(xof * rate, cur) + " " + cur;
        if (xofSpan) xofSpan.textContent = "(" + fmtNum(xof, "XOF") + " F CFA)";
      }
    });
    document.querySelectorAll("select.cursel").forEach(function(sel){
      if (sel.value !== cur) sel.value = cur;
    });
    const curBtn = document.getElementById("u-cur-btn");
    if (curBtn) curBtn.textContent = window.innerWidth < 560 ? cur : ("DEVISE · " + cur);
  }

  function initCurrencySelectors(){
    const priority = ["XOF","EUR","USD","GBP","CAD","CHF","MAD","NGN","GHS","XAF"];
    const rest = Object.keys(RATES).filter(function(k){ return priority.indexOf(k) === -1; }).sort();
    const list = priority.filter(function(k){ return !!RATES[k]; }).concat(rest);
    document.querySelectorAll("select.cursel").forEach(function(sel){
      sel.innerHTML = "";
      list.forEach(function(code){
        const opt = document.createElement("option");
        opt.value = code;
        opt.textContent = code === "XOF" ? "XOF — F CFA (Abidjan)" : code;
        sel.appendChild(opt);
      });
      sel.value = currentCur;
      sel.addEventListener("change", function(){
        applyCurrency(sel.value);
        const pop = document.getElementById("u-cur-pop");
        if (pop) pop.classList.remove("is-open");
      });
    });
    document.querySelectorAll("[data-rates-note]").forEach(function(el){
      el.textContent = "TAUX INDICATIFS DU " + RATES_DATE + " · RÉFÉRENCE F CFA";
    });
    applyCurrency(currentCur);
  }

  // -----------------------------------------------------------------------
  // 2. LIVE ABIDJAN GMT CLOCK
  // -----------------------------------------------------------------------
  function initClock(){
    const el = document.getElementById("u-clock");
    if (!el) return;
    function tick(){
      try {
        const now = new Date();
        const t = now.toLocaleTimeString("fr-FR", { timeZone: "Africa/Abidjan", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
        el.textContent = (window.innerWidth < 560 ? t.slice(0, 5) : "ABJ " + t) + " GMT";
      } catch(e){
        el.textContent = "ABJ GMT";
      }
    }
    tick();
    setInterval(tick, 1000);
  }

  // -----------------------------------------------------------------------
  // 3. SPARSE TWINKLING STARFIELD CANVAS (#u-stars)
  // -----------------------------------------------------------------------
  function initStars(){
    const canvas = document.getElementById("u-stars");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, stars = [];

    function seed(n){
      let s = 2252027;
      return function(){
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
    }

    function resize(){
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rand = seed();
      const count = Math.min(95, Math.max(48, Math.round((w * h) / 14500)));
      stars = [];
      for (let i = 0; i < count; i++){
        const tintRoll = rand();
        const color = tintRoll < 0.09 ? "232,122,46" : (tintRoll < 0.16 ? "47,163,99" : "244,241,234");
        stars.push({
          x: rand() * w,
          y: rand() * h,
          r: 0.45 + rand() * 1.1,
          glint: i < 9,
          base: 0.16 + rand() * 0.42,
          amp: 0.15 + rand() * 0.35,
          spd: 0.5 + rand() * 1.6,
          ph: rand() * Math.PI * 2,
          col: color
        });
      }
      draw(0);
    }

    function draw(now){
      ctx.clearRect(0, 0, w, h);
      const t = now * 0.001;
      for (let i = 0; i < stars.length; i++){
        const st = stars[i];
        const a = Math.max(0.05, Math.min(0.95, st.base + Math.sin(t * st.spd + st.ph) * st.amp));
        ctx.fillStyle = "rgba(" + st.col + "," + a.toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
        if (st.glint && a > 0.38){
          const arm = st.r * 5.2;
          ctx.strokeStyle = "rgba(" + st.col + "," + (a * 0.55).toFixed(3) + ")";
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(st.x - arm, st.y); ctx.lineTo(st.x + arm, st.y);
          ctx.moveTo(st.x, st.y - arm); ctx.lineTo(st.x, st.y + arm);
          ctx.stroke();
        }
      }
      if (!reduced) requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize, { passive: true });
    resize();
  }

  // -----------------------------------------------------------------------
  // 4. 3D TILTED ELLIPTICAL ORBIT <-> COTE D'IVOIRE CONSTELLATION ENGINE
  // -----------------------------------------------------------------------
  function initOrbit(){
    const stage = document.getElementById("u-stage");
    if (!stage) return;

    const sats = Array.prototype.slice.call(stage.querySelectorAll(".u-sat"));
    const ghosts = Array.prototype.slice.call(stage.querySelectorAll(".u-ghost"));
    const ringBack = document.getElementById("u-ring-back");
    const ringFront = document.getElementById("u-ring-front");
    const civWrap = document.getElementById("u-civ-wrap");
    const civBorder = document.getElementById("u-civ-border");
    const civGlow = document.getElementById("u-civ-border-glow");
    const mapBtn = document.getElementById("u-map-btn");
    const focusEl = document.getElementById("u-focus");
    const fcKicker = document.getElementById("u-fc-kicker");
    const fcName = document.getElementById("u-fc-name");
    const fcPrice = document.getElementById("u-fc-price");
    const fcCta = document.getElementById("u-fc-cta");
    const fcClose = document.getElementById("u-fc-close");
    const cueEl = document.getElementById("u-cue");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const TILT = -11 * Math.PI / 180;
    const COS_T = Math.cos(TILT);
    const SIN_T = Math.sin(TILT);

    let borderLen = 1650;
    try {
      if (civBorder && typeof civBorder.getTotalLength === "function"){
        borderLen = civBorder.getTotalLength() || 1650;
      }
    } catch(e){}
    if (civBorder){
      civBorder.style.strokeDasharray = String(borderLen);
      civBorder.style.strokeDashoffset = reduced ? "0" : String(borderLen);
    }
    if (civGlow){
      civGlow.style.strokeDasharray = String(borderLen);
      civGlow.style.strokeDashoffset = reduced ? "0" : String(borderLen);
    }

    const state = {
      angle: 0.35,
      vel: 0,
      targetAngle: null,
      focusedId: null,
      dragging: false,
      moved: false,
      startX: 0,
      lastX: 0,
      lastTime: performance.now(),
      rx: 360,
      ry: 195,
      satW: 150,
      mapSize: 480,
      mapOffsetY: 16,
      mode: reduced ? "map" : "orbit",
      mapT: reduced ? 1 : 0,
      userInteracted: false,
      autoTimer: null
    };

    function setMode(nextMode, byUser){
      if (byUser) state.userInteracted = true;
      if (state.autoTimer){ clearTimeout(state.autoTimer); state.autoTimer = null; }
      state.mode = nextMode;
      const isMap = nextMode === "map";
      stage.classList.toggle("is-map", isMap);
      if (mapBtn){
        mapBtn.classList.toggle("is-active", isMap);
        mapBtn.setAttribute("aria-pressed", isMap ? "true" : "false");
        mapBtn.textContent = isMap ? "ORBITE" : "CARTE";
      }
      if (cueEl){
        cueEl.textContent = isMap ? "CARTE DE CÔTE D’IVOIRE · GLISSER POUR REVENIR EN ORBITE" : "GLISSER POUR FAIRE TOURNER L’ORBITE";
      }
      if (isMap){
        state.vel = 0;
        state.targetAngle = null;
      }
    }

    if (reduced){
      setMode("map", false);
    } else {
      // Automatic choreography: ~3.2s after load, glide into Côte d'Ivoire constellation if user hasn't interacted
      state.autoTimer = setTimeout(function(){
        if (!state.userInteracted && !state.focusedId && !document.querySelector(".u-overlay.is-open")){
          setMode("map", false);
          // Hold map for ~7.5s, then return gracefully to orbit if still untouched
          state.autoTimer = setTimeout(function(){
            if (!state.userInteracted && !state.focusedId && state.mode === "map"){
              setMode("orbit", false);
            }
          }, 7500);
        }
      }, 3200);
    }

    function measure(){
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 640;
      state.rx = isMobile ? Math.min(vw * 0.42, 180) : Math.min(vw * 0.37, 500);
      state.ry = isMobile ? Math.min(vh * 0.235, 195) : Math.min(vh * 0.26, 232);
      state.satW = isMobile ? Math.round(Math.min(112, vw * 0.28)) : Math.round(Math.min(158, vw * 0.125));

      // Responsive Côte d'Ivoire map size (fits portrait mobile elegantly between compact top logo & bottom bar)
      state.mapSize = isMobile
        ? Math.round(Math.min(vw * 0.88, vh * 0.56, 360))
        : Math.round(Math.min(vw * 0.52, vh * 0.68, 560));
      state.mapOffsetY = isMobile ? 28 : 26;

      // Position compact logo cleanly above the northern border of Côte d'Ivoire in Map Mode
      const logoMapY = isMobile ? -Math.round(vh * 0.34) : -Math.round(vh * 0.375);
      stage.style.setProperty("--u-logo-map-y", logoMapY + "px");

      const civMarkers = document.getElementById("u-civ-markers-wrap");
      [civWrap, civMarkers].forEach(function(w){
        if (!w) return;
        w.style.width = state.mapSize + "px";
        w.style.height = state.mapSize + "px";
        w.style.transform = "translate(-50%,-50%) translateY(" + state.mapOffsetY + "px)";
      });

      sats.forEach(function(el){ el.style.width = state.satW + "px"; });
      ghosts.forEach(function(el){ el.style.width = Math.round(state.satW * 0.62) + "px"; });

      const rx = state.rx;
      const ry = state.ry;
      const pad = 20;
      const W = Math.round(rx * 2 + pad * 2);
      const H = Math.round(ry * 2 + pad * 2);
      const cx = W / 2;
      const cy = H / 2;
      const rot = "rotate(-11 " + cx + " " + cy + ")";
      if (ringBack){
        ringBack.setAttribute("width", W);
        ringBack.setAttribute("height", H);
        ringBack.setAttribute("viewBox", "0 0 " + W + " " + H);
        ringBack.innerHTML = '<path d="M ' + (cx - rx) + ' ' + cy + ' A ' + rx + ' ' + ry + ' 0 0 1 ' + (cx + rx) + ' ' + cy + '" transform="' + rot + '" fill="none" stroke="rgba(244,241,234,0.08)" stroke-width="1" stroke-dasharray="3 5"/>';
      }
      if (ringFront){
        ringFront.setAttribute("width", W);
        ringFront.setAttribute("height", H);
        ringFront.setAttribute("viewBox", "0 0 " + W + " " + H);
        ringFront.innerHTML = '<path d="M ' + (cx + rx) + ' ' + cy + ' A ' + rx + ' ' + ry + ' 0 0 1 ' + (cx - rx) + ' ' + cy + '" transform="' + rot + '" fill="none" stroke="rgba(244,241,234,0.13)" stroke-width="1"/><circle cx="' + cx + '" cy="' + (cy + ry) + '" r="2.2" transform="' + rot + '" fill="rgba(232,122,46,0.75)"/>';
      }
    }

    function openSoldOut(title, imgSrc){
      const soOv = document.getElementById("u-so-overlay");
      const soTitle = document.getElementById("u-so-title");
      const soImg = document.getElementById("u-so-img");
      if (soTitle) soTitle.textContent = title;
      if (soImg && imgSrc) soImg.src = imgSrc;
      if (soOv) soOv.classList.add("is-open");
    }

    function clearFocus(){
      state.focusedId = null;
      state.targetAngle = null;
      sats.forEach(function(s){ s.classList.remove("is-focused"); });
      if (focusEl) focusEl.classList.remove("is-open");
    }

    function focusSat(el){
      state.userInteracted = true;
      if (state.autoTimer){ clearTimeout(state.autoTimer); state.autoTimer = null; }
      const id = el.getAttribute("data-id");
      const base = parseFloat(el.getAttribute("data-angle") || "0");
      const href = el.getAttribute("data-href");
      const so = el.getAttribute("data-so");

      if (href) { window.location.href = href; return; }

      if (state.focusedId === id){
        if (so) { openSoldOut(so, el.getAttribute("data-sharp")); return; }
      }

      state.focusedId = id;
      state.vel = 0;
      sats.forEach(function(s){ s.classList.toggle("is-focused", s === el); });

      // In orbit mode, glide the piece to front center; in map mode, keep it on its city node!
      if (state.mode === "orbit"){
        const desired = Math.PI / 2 - base;
        const cur = state.angle;
        const diff = ((desired - cur + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
        state.targetAngle = cur + diff;
      }

      const kicker = el.getAttribute("data-kicker") || "";
      const name = el.getAttribute("data-name") || "";
      const xof = el.getAttribute("data-xof") || "0";
      const isSo = !!so;

      if (fcKicker){
        fcKicker.textContent = kicker;
        fcKicker.classList.toggle("is-so", isSo);
      }
      if (fcName) fcName.textContent = name;
      if (fcPrice){
        fcPrice.setAttribute("data-xof", xof);
        applyCurrency(currentCur);
      }
      if (fcCta){
        fcCta.classList.toggle("is-so", isSo);
        if (isSo){
          fcCta.innerHTML = 'SOLD OUT · VOIR';
          fcCta.onclick = function(){ openSoldOut(so, el.getAttribute("data-sharp")); };
        }
      }
      if (focusEl) focusEl.classList.add("is-open");
    }

    // Pointer Drag (also returns from Map mode to Orbit when dragging!)
    stage.addEventListener("pointerdown", function(e){
      if (e.target.closest("#u-bar, #u-focus, .u-pop, .u-overlay, .u-top-brand")) return;
      state.dragging = true;
      state.moved = false;
      state.startX = e.clientX;
      state.lastX = e.clientX;
      state.lastTime = performance.now();
      state.vel = 0;
      state.targetAngle = null;
      stage.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", function(e){
      if (!state.dragging) return;
      const now = performance.now();
      const dx = e.clientX - state.lastX;
      const dt = Math.max(8, now - state.lastTime);
      if (Math.abs(e.clientX - state.startX) > 7){
        state.moved = true;
        state.userInteracted = true;
        if (state.mode === "map") setMode("orbit", true);
        if (cueEl) cueEl.classList.add("is-hidden");
        if (state.focusedId) clearFocus();
      }
      const dTheta = dx / Math.max(state.rx, 160) * 1.15;
      state.angle += dTheta;
      state.vel = (dTheta / dt) * 16.67;
      state.lastX = e.clientX;
      state.lastTime = now;
    }, { passive: true });

    window.addEventListener("pointerup", function(){
      if (!state.dragging) return;
      state.dragging = false;
      stage.classList.remove("is-dragging");
      setTimeout(function(){ state.moved = false; }, 60);
    });

    stage.addEventListener("wheel", function(e){
      if (e.target.closest(".u-overlay, .u-pop")) return;
      const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 0.0016;
      state.targetAngle = null;
      if (state.mode === "map") setMode("orbit", true);
      if (state.focusedId) clearFocus();
      state.vel = Math.max(-0.18, Math.min(0.18, state.vel + delta));
      if (cueEl) cueEl.classList.add("is-hidden");
    }, { passive: true });

    stage.addEventListener("click", function(e){
      if (state.moved) return;
      if (e.target.closest(".u-sat, #u-focus, #u-bar, .u-pop, .u-overlay, .u-top-brand")) return;
      if (state.focusedId) clearFocus();
    });

    sats.forEach(function(el){
      el.addEventListener("click", function(ev){
        ev.stopPropagation();
        if (state.moved) return;
        focusSat(el);
      });
    });

    if (fcClose) fcClose.addEventListener("click", clearFocus);

    const resetBtn = document.getElementById("u-reset");
    if (resetBtn) resetBtn.addEventListener("click", function(){
      clearFocus();
      setMode("orbit", true);
      state.vel = 0.04;
    });

    if (mapBtn) mapBtn.addEventListener("click", function(){
      clearFocus();
      setMode(state.mode === "map" ? "orbit" : "map", true);
    });

    // Animation Loop (smooth continuous Orbit <-> Côte d'Ivoire Map interpolation, 60fps transform+opacity)
    let prev = performance.now();
    function frame(now){
      const dt = Math.min(48, now - prev);
      prev = now;
      const dtRatio = dt / 16.67;

      // Smoothly interpolate mapT toward 0 (orbit) or 1 (map)
      const targetT = state.mode === "map" ? 1 : 0;
      if (reduced){
        state.mapT = targetT;
      } else {
        const step = 0.022 * dtRatio;
        if (state.mapT < targetT) state.mapT = Math.min(1, state.mapT + step);
        else if (state.mapT > targetT) state.mapT = Math.max(0, state.mapT - step);
      }
      // Cubic ease-in-out
      const t = state.mapT;
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      // Progressively draw Côte d'Ivoire border as ease advances from 0.15 -> 1.0
      const drawP = Math.max(0, Math.min(1, (ease - 0.12) / 0.88));
      const dashOff = (1 - drawP) * borderLen;
      if (civBorder) civBorder.style.strokeDashoffset = dashOff.toFixed(1);
      if (civGlow) civGlow.style.strokeDashoffset = dashOff.toFixed(1);

      if (!state.dragging && state.mode === "orbit"){
        if (state.targetAngle !== null){
          const diff = state.targetAngle - state.angle;
          state.angle += diff * Math.min(1, 0.14 * dtRatio);
          if (Math.abs(diff) < 0.002) state.angle = state.targetAngle;
        } else {
          if (Math.abs(state.vel) > 0.0005){
            state.angle += state.vel * dtRatio;
            state.vel *= Math.pow(0.94, dtRatio);
          } else if (!reduced && !state.focusedId){
            state.angle += 0.0026 * dtRatio;
          }
        }
      }

      const rx = state.rx;
      const ry = state.ry;
      const ms = state.mapSize;
      const mOffY = state.mapOffsetY;

      for (let i = 0; i < sats.length; i++){
        const el = sats[i];
        const ring = parseInt(el.getAttribute("data-ring") || "1", 10);
        const base = parseFloat(el.getAttribute("data-angle") || "0");
        const th = ring === 1 ? (base + state.angle) : (base - state.angle * 0.55);
        const cos = Math.cos(th);
        const sin = Math.sin(th);

        // Orbit position
        const rMulX = ring === 1 ? 1.0 : 1.18;
        const rMulY = ring === 1 ? 1.0 : 1.24;
        const fx = rx * rMulX * cos;
        const fy = ry * rMulY * sin;
        const ox = fx * COS_T - fy * SIN_T;
        const oy = fx * SIN_T + fy * COS_T;

        const depth = (sin + 1) * 0.5;
        const oScale = ring === 1 ? (0.54 + 0.56 * depth) : (0.36 + 0.24 * depth);
        const isPublic = el.hasAttribute("data-href");
        const oOp = isPublic ? 1 : ring === 1 ? (0.44 + 0.56 * depth) : (0.28 + 0.30 * depth);

        // Map position (from real CIV projected city coords in 500x500 viewBox)
        const mx = (parseFloat(el.getAttribute("data-mx") || "250") / 500 - 0.5) * ms;
        const my = (parseFloat(el.getAttribute("data-my") || "250") / 500 - 0.5) * ms + mOffY - 14;
        const mScale = ring === 1 ? (window.innerWidth < 640 ? 0.56 : 0.58) : (window.innerWidth < 640 ? 0.44 : 0.46);
        const mOp = 1.0;

        // Blend Orbit <-> Map
        const x = ox + (mx - ox) * ease;
        const y = oy + (my - oy) * ease;
        const scale = oScale + (mScale - oScale) * ease;
        const op = oOp + (mOp - oOp) * ease;
        const z = ease > 0.5 ? (ring === 1 ? 26 : 24) : (sin < 0 ? Math.round(12 + depth * 7) : Math.round(22 + depth * 9));

        el.style.zIndex = String(z);
        el.style.opacity = op.toFixed(3);
        el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) translate(-50%,-50%) scale(" + scale.toFixed(3) + ")";

        const frontImg = el.querySelector(".u-sat-front");
        const backImg = el.querySelector(".u-sat-back");
        if (frontImg && backImg){
          const orbitSharp = Math.max(0, Math.min(1, (depth - 0.18) / 0.52));
          const sharpMix = orbitSharp + (1 - orbitSharp) * ease;
          frontImg.style.opacity = sharpMix.toFixed(3);
          backImg.style.opacity = (1 - sharpMix).toFixed(3);
        }
        const tag = el.querySelector(".u-sat-tag");
        if (tag && !isPublic){
          const tagOp = (depth > 0.45 ? Math.min(1, (depth - 0.45) / 0.35) : 0) * (1 - ease);
          tag.style.opacity = tagOp.toFixed(3);
        }
      }

      // Place date labels around the garments while keeping them inside the screen
      // and away from other labels.
      (function layoutDateTags(){
        const publicSats = sats.filter(function(e){ return e.hasAttribute("data-href"); });
        publicSats.forEach(function(e){
          const t = e.querySelector(".u-sat-tag");
          if (t) t.style.transform = "none";
        });
        function garment(e){
          const f = e.querySelector(".u-sat-frame").getBoundingClientRect();
          const im = e.querySelector(".u-sat-front");
          const ratio = im.naturalWidth && im.naturalHeight ? im.naturalWidth / im.naturalHeight : 1;
          let w = f.width, h = f.height;
          if (w / h > ratio) w = h * ratio; else h = w / ratio;
          const cx = f.left + f.width / 2, cy = f.top + f.height / 2;
          return { el:e, l:cx-w/2, r:cx+w/2, t:cy-h/2, b:cy+h/2, cx:cx, cy:cy };
        }
        const garments = sats.map(garment);
        const cities = ease > 0.5 ? Array.prototype.map.call(stage.querySelectorAll(".u-civ-lbl"), function(c){
          const q=c.getBoundingClientRect(); return {l:q.left-2,r:q.right+2,t:q.top-5,b:q.bottom+2};
        }) : [];
        const origins = publicSats.map(function(e){
          const t=e.querySelector(".u-sat-tag");
          return {l:t.getBoundingClientRect(), f:e.querySelector(".u-sat-frame").getBoundingClientRect(), fw:e.querySelector(".u-sat-frame").offsetWidth};
        });
        function area(a,b){
          return Math.max(0,Math.min(a.r,b.r)-Math.max(a.l,b.l))*Math.max(0,Math.min(a.b,b.b)-Math.max(a.t,b.t));
        }
        const placed=[];
        const vw=window.innerWidth, vh=window.innerHeight;
        publicSats.forEach(function(e,idx){
          const t=e.querySelector(".u-sat-tag");
          const g=garments.filter(function(q){return q.el===e;})[0];
          const o=origins[idx];
          const tw=t.offsetWidth, th=t.offsetHeight;
          const scale=o.f.width/o.fw;
          const gap=4;
          const candidates=[
            {k:"below",x:g.cx,y:g.b+gap+th/2},
            {k:"above",x:g.cx,y:g.t-gap-th/2},
            {k:"right",x:g.r+gap+tw/2,y:g.cy},
            {k:"left",x:g.l-gap-tw/2,y:g.cy}
          ];
          if(ease>0.5) candidates.push({k:"belowcity",x:g.cx,y:g.b+26+th/2});
          let best=null;
          candidates.forEach(function(c){
            const cx=Math.max(6+tw/2,Math.min(vw-6-tw/2,c.x));
            const rect={l:cx-tw/2,r:cx+tw/2,t:c.y-th/2,b:c.y+th/2};
            let cost=0;
            const preferred=ease>0.5?"above":"below";
            if(c.k!==preferred) cost+= c.k==="above"||c.k==="below" ? 90 : 180;
            cost+=Math.abs(cx-c.x)*(vw<640?2:1);
            if(rect.t<48 || rect.b>vh-62) cost+=2000;
            placed.forEach(function(p){cost+=area({l:rect.l-3,r:rect.r+3,t:rect.t-3,b:rect.b+3},p)*12;});
            cities.forEach(function(p){cost+=area(rect,p)*10;});
            garments.forEach(function(p){cost+=area(rect,p)*(p.el===e?4:2.5);});
            if(e._dateTagSide===c.k) cost-=65;
            if(!best||cost<best.cost) best={cost:cost,x:cx,y:c.y,k:c.k,rect:rect};
          });
          e._dateTagSide=best.k;
          placed.push(best.rect);
          const ox=o.l.left+o.l.width/2, oy=o.l.top+o.l.height/2;
          let dx=(best.x-ox)/scale, dy=(best.y-oy)/scale;
          // Scale around the center of the label.
          t.style.opacity="1";
          t.style.transform="translate("+dx.toFixed(2)+"px,"+dy.toFixed(2)+"px) scale("+(1/scale).toFixed(3)+")";
        });
      })();

      for (let j = 0; j < ghosts.length; j++){
        const g = ghosts[j];
        const base = parseFloat(g.getAttribute("data-angle") || "0");
        const th = base - state.angle * 0.45;
        const gx = rx * 1.24 * Math.cos(th);
        const gy = ry * 1.38 * Math.sin(th);
        const tx = gx * COS_T + gy * SIN_T;
        const ty = -gx * SIN_T + gy * COS_T;
        const d = (Math.sin(th) + 1) * 0.5;
        g.style.zIndex = String(Math.sin(th) < 0 ? 8 : 10);
        g.style.opacity = ((0.14 + 0.18 * d) * (1 - ease)).toFixed(3);
        g.style.transform = "translate3d(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px,0) translate(-50%,-50%) scale(" + (0.55 + 0.3 * d).toFixed(3) + ")";
      }

      requestAnimationFrame(frame);
    }

    window.addEventListener("resize", measure, { passive: true });
    measure();
    requestAnimationFrame(frame);

    // Bottom bar controls (MENU, COLLECTION, DEVISE)
    const menuBtn = document.getElementById("u-menu-btn");
    const colBtn = document.getElementById("u-col-btn");
    const curBtn = document.getElementById("u-cur-btn");
    const menuOv = document.getElementById("u-menu-overlay");
    const colOv = document.getElementById("u-grid-overlay");
    const curPop = document.getElementById("u-cur-pop");

    function closeAll(){
      if (menuOv) menuOv.classList.remove("is-open");
      if (colOv) colOv.classList.remove("is-open");
      if (curPop) curPop.classList.remove("is-open");
      const soOv = document.getElementById("u-so-overlay");
      if (soOv) soOv.classList.remove("is-open");
    }

    if (menuBtn && menuOv) menuBtn.addEventListener("click", function(){ closeAll(); menuOv.classList.add("is-open"); });
    if (colBtn && colOv) colBtn.addEventListener("click", function(){ closeAll(); colOv.classList.add("is-open"); });
    if (curBtn && curPop) curBtn.addEventListener("click", function(e){
      e.stopPropagation();
      const open = curPop.classList.contains("is-open");
      closeAll();
      if (!open) curPop.classList.add("is-open");
    });

    document.querySelectorAll("[data-open-col]").forEach(function(b){
      b.addEventListener("click", function(e){ e.preventDefault(); closeAll(); if (colOv) colOv.classList.add("is-open"); });
    });

    document.querySelectorAll("[data-close-ov]").forEach(function(b){
      b.addEventListener("click", closeAll);
    });
    document.addEventListener("click", function(e){
      if (curPop && curPop.classList.contains("is-open") && !curPop.contains(e.target) && e.target !== curBtn){
        curPop.classList.remove("is-open");
      }
    });
    document.addEventListener("keydown", function(e){
      if (e.key === "Escape"){ closeAll(); clearFocus(); }
    });
  }

  // -----------------------------------------------------------------------
  // 5. PRODUCT PAGE GALLERY SWITCHER
  // -----------------------------------------------------------------------
  function initPdpGallery(){
    const views = window.__PDP_VIEWS;
    const stage = document.getElementById("u-pdp-stage");
    const img = document.getElementById("u-pdp-img");
    if (!views || !stage || !img) return;
    const thumbs = Array.prototype.slice.call(document.querySelectorAll(".u-pdp-thumb"));
    thumbs.forEach(function(btn){
      btn.addEventListener("click", function(){
        const idx = parseInt(btn.getAttribute("data-idx") || "0", 10);
        const v = views[idx];
        if (!v) return;
        img.src = v.src;
        stage.classList.toggle("is-photo", !!v.photo);
        thumbs.forEach(function(b){
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function(){
    initCurrencySelectors();
    initClock();
    initStars();
    initOrbit();
    initPdpGallery();
  });
})();
