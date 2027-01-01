/* THEBRKWRLD® — ATW CAMPAIGN ENGINE & CURRENCY RATES */
(function(){
/* RATES-START */ const RATES_DATE = "2027-01-01"; const RATES = {"AED":0.005919,"AFN":0.107542,"ALL":0.135544,"AMD":0.576849,"ANG":0.002885,"AOA":1.54562,"ARS":2.625178,"AUD":0.00249,"AWG":0.002885,"AZN":0.002746,"BAM":0.002982,"BBD":0.003223,"BDT":0.201698,"BGN":0.002982,"BHD":0.000606,"BIF":4.873025,"BMD":0.001612,"BND":0.0021,"BOB":0.018921,"BRL":0.009226,"BSD":0.001612,"BTN":0.1509,"BWP":0.023983,"BYN":0.004898,"BZD":0.003223,"CAD":0.002327,"CDF":3.741372,"CHF":0.001406,"CLP":1.653409,"CNY":0.010752,"COP":5.616199,"CRC":0.720415,"CUP":0.038681,"CVE":0.168098,"CZK":0.03732,"DJF":0.286437,"DKK":0.011397,"DOP":0.098993,"DZD":0.226941,"EGP":0.085901,"ERN":0.024176,"ETB":0.277572,"EUR":0.00152449,"FJD":0.003755,"FKP":0.00127,"FOK":0.011379,"GBP":0.00127,"GEL":0.004177,"GGP":0.00127,"GHS":0.019431,"GIP":0.00127,"GMD":0.120707,"GNF":14.415302,"GTQ":0.012376,"GYD":0.338517,"HKD":0.012659,"HNL":0.043343,"HRK":0.011486,"HTG":0.211806,"HUF":0.554483,"IDR":29.689561,"ILS":0.005432,"IMP":0.00127,"INR":0.150795,"IQD":2.44558,"IRR":3301.19298,"ISK":0.20581,"JEP":0.00127,"JMD":0.255716,"JOD":0.001143,"JPY":0.262281,"KES":0.209942,"KGS":0.141302,"KHR":6.596629,"KID":0.002487,"KMF":0.75,"KRW":2.143279,"KWD":0.000504,"KYD":0.001343,"KZT":0.729616,"LAK":36.266179,"LBP":144.248975,"LKR":0.539275,"LRD":0.260321,"LSL":0.029051,"LYD":0.010585,"MAD":0.016598,"MDL":0.030291,"MGA":7.482744,"MKD":0.093549,"MMK":3.390523,"MNT":5.790171,"MOP":0.01302,"MRU":0.066324,"MUR":0.07535,"MVR":0.024955,"MWK":2.813606,"MXN":0.032245,"MYR":0.006738,"MZN":0.103298,"NAD":0.029051,"NGN":2.214846,"NIO":0.059405,"NOK":0.016147,"NPR":0.241441,"NZD":0.003021,"OMR":0.00062,"PAB":0.001612,"PEN":0.005649,"PGK":0.007315,"PHP":0.103644,"PKR":0.444608,"PLN":0.006764,"PYG":10.032299,"QAR":0.005867,"RON":0.008155,"RSD":0.178999,"RUB":0.134602,"RWF":2.410354,"SAR":0.006044,"SBD":0.013146,"SCR":0.022943,"SDG":0.722397,"SEK":0.017119,"SGD":0.0021,"SHP":0.00127,"SLE":0.037711,"SOS":0.923285,"SRD":0.060337,"SSP":10.043249,"STN":0.03735,"SYP":0.196149,"SZL":0.029051,"THB":0.054977,"TJS":0.014956,"TMT":0.005654,"TND":0.00507,"TOP":0.003924,"TRY":0.083585,"TTD":0.011284,"TVD":0.002487,"TWD":0.053429,"TZS":4.425436,"UAH":0.0733,"UGX":6.726202,"USD":0.001612,"UYU":0.066858,"UZS":19.92057,"VES":1.539305,"VND":41.897925,"VUV":0.199703,"WST":0.00458,"XAF":1,"XCD":0.004352,"XCG":0.002885,"XOF":1,"XPF":0.18192,"YER":0.382014,"ZAR":0.029077,"ZMW":0.036352,"ZWG":0.003223}; /* RATES-END */
const CC = {"AC":"SHP","AD":"EUR","AE":"AED","AF":"AFN","AG":"XCD","AI":"XCD","AL":"ALL","AM":"AMD","AO":"AOA","AR":"ARS","AS":"USD","AT":"EUR","AU":"AUD","AW":"AWG","AX":"EUR","AZ":"AZN","BA":"BAM","BB":"BBD","BD":"BDT","BE":"EUR","BF":"XOF","BG":"EUR","BH":"BHD","BI":"BIF","BJ":"XOF","BL":"EUR","BM":"BMD","BN":"BND","BO":"BOB","BQ":"USD","BR":"BRL","BS":"BSD","BT":"BTN","BV":"NOK","BW":"BWP","BY":"BYN","BZ":"BZD","CA":"CAD","CC":"AUD","CD":"CDF","CF":"XAF","CG":"XAF","CH":"CHF","CI":"XOF","CK":"NZD","CL":"CLP","CM":"XAF","CN":"CNY","CO":"COP","CR":"CRC","CS":"EUR","CU":"CUP","CV":"CVE","CW":"XCG","CX":"AUD","CY":"EUR","CZ":"CZK","DE":"EUR","DG":"USD","DJ":"DJF","DK":"DKK","DM":"XCD","DO":"DOP","DZ":"DZD","EA":"EUR","EC":"USD","EE":"EUR","EG":"EGP","EH":"MAD","ER":"ERN","ES":"EUR","ET":"ETB","EU":"EUR","FI":"EUR","FJ":"FJD","FK":"FKP","FM":"USD","FO":"DKK","FR":"EUR","GA":"XAF","GB":"GBP","GD":"XCD","GE":"GEL","GF":"EUR","GG":"GBP","GH":"GHS","GI":"GIP","GL":"DKK","GM":"GMD","GN":"GNF","GP":"EUR","GQ":"XAF","GR":"EUR","GS":"GBP","GT":"GTQ","GU":"USD","GW":"XOF","GY":"GYD","HK":"HKD","HM":"AUD","HN":"HNL","HR":"EUR","HT":"HTG","HU":"HUF","IC":"EUR","ID":"IDR","IE":"EUR","IL":"ILS","IM":"GBP","IN":"INR","IO":"USD","IQ":"IQD","IR":"IRR","IS":"ISK","IT":"EUR","JE":"GBP","JM":"JMD","JO":"JOD","JP":"JPY","KE":"KES","KG":"KGS","KH":"KHR","KI":"AUD","KM":"KMF","KN":"XCD","KR":"KRW","KW":"KWD","KY":"KYD","KZ":"KZT","LA":"LAK","LB":"LBP","LC":"XCD","LI":"CHF","LK":"LKR","LR":"LRD","LS":"ZAR","LT":"EUR","LU":"EUR","LV":"EUR","LY":"LYD","MA":"MAD","MC":"EUR","MD":"MDL","ME":"EUR","MF":"EUR","MG":"MGA","MH":"USD","MK":"MKD","ML":"XOF","MM":"MMK","MN":"MNT","MO":"MOP","MP":"USD","MQ":"EUR","MR":"MRU","MS":"XCD","MT":"EUR","MU":"MUR","MV":"MVR","MW":"MWK","MX":"MXN","MY":"MYR","MZ":"MZN","NA":"NAD","NC":"XPF","NE":"XOF","NF":"AUD","NG":"NGN","NI":"NIO","NL":"EUR","NO":"NOK","NP":"NPR","NR":"AUD","NU":"NZD","NZ":"NZD","OM":"OMR","PA":"PAB","PE":"PEN","PF":"XPF","PG":"PGK","PH":"PHP","PK":"PKR","PL":"PLN","PM":"EUR","PN":"NZD","PR":"USD","PS":"ILS","PT":"EUR","PW":"USD","PY":"PYG","QA":"QAR","RE":"EUR","RO":"RON","RS":"RSD","RU":"RUB","RW":"RWF","SA":"SAR","SB":"SBD","SC":"SCR","SD":"SDG","SE":"SEK","SG":"SGD","SH":"SHP","SI":"EUR","SJ":"NOK","SK":"EUR","SL":"SLE","SM":"EUR","SN":"XOF","SO":"SOS","SR":"SRD","SS":"SSP","ST":"STN","SV":"USD","SX":"XCG","SY":"SYP","SZ":"SZL","TA":"GBP","TC":"USD","TD":"XAF","TF":"EUR","TG":"XOF","TH":"THB","TJ":"TJS","TK":"NZD","TL":"USD","TM":"TMT","TN":"TND","TO":"TOP","TP":"IDR","TR":"TRY","TT":"TTD","TV":"AUD","TW":"TWD","TZ":"TZS","UA":"UAH","UG":"UGX","UM":"USD","US":"USD","UY":"UYU","UZ":"UZS","VA":"EUR","VC":"XCD","VE":"VES","VG":"USD","VI":"USD","VN":"VND","VU":"VUV","WF":"XPF","WS":"WST","XK":"EUR","YE":"YER","YT":"EUR","ZA":"ZAR","ZM":"ZMW","ZW":"ZWG"};
const TZ = {"Africa/Abidjan":"XOF","Africa/Accra":"GHS","Africa/Addis_Ababa":"ETB","Africa/Algiers":"DZD","Africa/Asmara":"ERN","Africa/Bamako":"XOF","Africa/Bangui":"XAF","Africa/Banjul":"GMD","Africa/Bissau":"XOF","Africa/Blantyre":"MWK","Africa/Brazzaville":"XAF","Africa/Bujumbura":"BIF","Africa/Cairo":"EGP","Africa/Casablanca":"MAD","Africa/Ceuta":"EUR","Africa/Conakry":"GNF","Africa/Dakar":"XOF","Africa/Dar_es_Salaam":"TZS","Africa/Djibouti":"DJF","Africa/Douala":"XAF","Africa/El_Aaiun":"MAD","Africa/Freetown":"SLE","Africa/Gaborone":"BWP","Africa/Harare":"ZWG","Africa/Johannesburg":"ZAR","Africa/Juba":"SSP","Africa/Kampala":"UGX","Africa/Khartoum":"SDG","Africa/Kigali":"RWF","Africa/Kinshasa":"CDF","Africa/Lagos":"NGN","Africa/Libreville":"XAF","Africa/Lome":"XOF","Africa/Luanda":"AOA","Africa/Lubumbashi":"CDF","Africa/Lusaka":"ZMW","Africa/Malabo":"XAF","Africa/Maputo":"MZN","Africa/Maseru":"ZAR","Africa/Mbabane":"SZL","Africa/Mogadishu":"SOS","Africa/Monrovia":"LRD","Africa/Nairobi":"KES","Africa/Ndjamena":"XAF","Africa/Niamey":"XOF","Africa/Nouakchott":"MRU","Africa/Ouagadougou":"XOF","Africa/Porto-Novo":"XOF","Africa/Sao_Tome":"STN","Africa/Timbuktu":"XOF","Africa/Tripoli":"LYD","Africa/Tunis":"TND","Africa/Windhoek":"NAD","America/Adak":"USD","America/Anchorage":"USD","America/Anguilla":"XCD","America/Antigua":"XCD","America/Araguaina":"BRL","America/Argentina/Buenos_Aires":"ARS","America/Argentina/Catamarca":"ARS","America/Argentina/Cordoba":"ARS","America/Argentina/Jujuy":"ARS","America/Argentina/La_Rioja":"ARS","America/Argentina/Mendoza":"ARS","America/Argentina/Rio_Gallegos":"ARS","America/Argentina/Salta":"ARS","America/Argentina/San_Juan":"ARS","America/Argentina/San_Luis":"ARS","America/Argentina/Tucuman":"ARS","America/Argentina/Ushuaia":"ARS","America/Aruba":"AWG","America/Asuncion":"PYG","America/Atikokan":"CAD","America/Atka":"USD","America/Bahia":"BRL","America/Bahia_Banderas":"MXN","America/Barbados":"BBD","America/Belem":"BRL","America/Belize":"BZD","America/Blanc-Sablon":"CAD","America/Boa_Vista":"BRL","America/Bogota":"COP","America/Boise":"USD","America/Cambridge_Bay":"CAD","America/Campo_Grande":"BRL","America/Cancun":"MXN","America/Caracas":"VES","America/Cayenne":"EUR","America/Cayman":"KYD","America/Chicago":"USD","America/Chihuahua":"MXN","America/Ciudad_Juarez":"MXN","America/Coral_Harbour":"CAD","America/Costa_Rica":"CRC","America/Coyhaique":"CLP","America/Creston":"CAD","America/Cuiaba":"BRL","America/Curacao":"XCG","America/Danmarkshavn":"DKK","America/Dawson":"CAD","America/Dawson_Creek":"CAD","America/Denver":"USD","America/Detroit":"USD","America/Dominica":"XCD","America/Edmonton":"CAD","America/Eirunepe":"BRL","America/El_Salvador":"USD","America/Ensenada":"MXN","America/Fort_Nelson":"CAD","America/Fortaleza":"BRL","America/Glace_Bay":"CAD","America/Goose_Bay":"CAD","America/Grand_Turk":"USD","America/Grenada":"XCD","America/Guadeloupe":"EUR","America/Guatemala":"GTQ","America/Guayaquil":"USD","America/Guyana":"GYD","America/Halifax":"CAD","America/Havana":"CUP","America/Hermosillo":"MXN","America/Indiana/Indianapolis":"USD","America/Indiana/Knox":"USD","America/Indiana/Marengo":"USD","America/Indiana/Petersburg":"USD","America/Indiana/Tell_City":"USD","America/Indiana/Vevay":"USD","America/Indiana/Vincennes":"USD","America/Indiana/Winamac":"USD","America/Inuvik":"CAD","America/Iqaluit":"CAD","America/Jamaica":"JMD","America/Juneau":"USD","America/Kentucky/Louisville":"USD","America/Kentucky/Monticello":"USD","America/Kralendijk":"USD","America/La_Paz":"BOB","America/Lima":"PEN","America/Los_Angeles":"USD","America/Lower_Princes":"XCG","America/Maceio":"BRL","America/Managua":"NIO","America/Manaus":"BRL","America/Marigot":"EUR","America/Martinique":"EUR","America/Matamoros":"MXN","America/Mazatlan":"MXN","America/Menominee":"USD","America/Merida":"MXN","America/Metlakatla":"USD","America/Mexico_City":"MXN","America/Miquelon":"EUR","America/Moncton":"CAD","America/Monterrey":"MXN","America/Montevideo":"UYU","America/Montreal":"CAD","America/Montserrat":"XCD","America/Nassau":"BSD","America/New_York":"USD","America/Nipigon":"CAD","America/Nome":"USD","America/Noronha":"BRL","America/North_Dakota/Beulah":"USD","America/North_Dakota/Center":"USD","America/North_Dakota/New_Salem":"USD","America/Nuuk":"DKK","America/Ojinaga":"MXN","America/Panama":"PAB","America/Pangnirtung":"CAD","America/Paramaribo":"SRD","America/Phoenix":"USD","America/Port-au-Prince":"HTG","America/Port_of_Spain":"TTD","America/Porto_Acre":"BRL","America/Porto_Velho":"BRL","America/Puerto_Rico":"USD","America/Punta_Arenas":"CLP","America/Rainy_River":"CAD","America/Rankin_Inlet":"CAD","America/Recife":"BRL","America/Regina":"CAD","America/Resolute":"CAD","America/Rio_Branco":"BRL","America/Santa_Isabel":"MXN","America/Santarem":"BRL","America/Santiago":"CLP","America/Santo_Domingo":"DOP","America/Sao_Paulo":"BRL","America/Scoresbysund":"DKK","America/Shiprock":"USD","America/Sitka":"USD","America/St_Barthelemy":"EUR","America/St_Johns":"CAD","America/St_Kitts":"XCD","America/St_Lucia":"XCD","America/St_Thomas":"USD","America/St_Vincent":"XCD","America/Swift_Current":"CAD","America/Tegucigalpa":"HNL","America/Thule":"DKK","America/Thunder_Bay":"CAD","America/Tijuana":"MXN","America/Toronto":"CAD","America/Tortola":"USD","America/Vancouver":"CAD","America/Virgin":"USD","America/Whitehorse":"CAD","America/Winnipeg":"CAD","America/Yakutat":"USD","America/Yellowknife":"CAD","Antarctica/Macquarie":"AUD","Arctic/Longyearbyen":"NOK","Asia/Aden":"YER","Asia/Almaty":"KZT","Asia/Amman":"JOD","Asia/Anadyr":"RUB","Asia/Aqtau":"KZT","Asia/Aqtobe":"KZT","Asia/Ashgabat":"TMT","Asia/Atyrau":"KZT","Asia/Baghdad":"IQD","Asia/Bahrain":"BHD","Asia/Baku":"AZN","Asia/Bangkok":"THB","Asia/Barnaul":"RUB","Asia/Beirut":"LBP","Asia/Bishkek":"KGS","Asia/Brunei":"BND","Asia/Calcutta":"INR","Asia/Chita":"RUB","Asia/Chongqing":"CNY","Asia/Colombo":"LKR","Asia/Damascus":"SYP","Asia/Dhaka":"BDT","Asia/Dili":"USD","Asia/Dubai":"AED","Asia/Dushanbe":"TJS","Asia/Famagusta":"EUR","Asia/Gaza":"ILS","Asia/Harbin":"CNY","Asia/Hebron":"ILS","Asia/Ho_Chi_Minh":"VND","Asia/Hong_Kong":"HKD","Asia/Hovd":"MNT","Asia/Irkutsk":"RUB","Asia/Istanbul":"TRY","Asia/Jakarta":"IDR","Asia/Jayapura":"IDR","Asia/Jerusalem":"ILS","Asia/Kabul":"AFN","Asia/Kamchatka":"RUB","Asia/Karachi":"PKR","Asia/Kashgar":"CNY","Asia/Kathmandu":"NPR","Asia/Katmandu":"NPR","Asia/Khandyga":"RUB","Asia/Kolkata":"INR","Asia/Krasnoyarsk":"RUB","Asia/Kuala_Lumpur":"MYR","Asia/Kuching":"MYR","Asia/Kuwait":"KWD","Asia/Macau":"MOP","Asia/Magadan":"RUB","Asia/Makassar":"IDR","Asia/Manila":"PHP","Asia/Muscat":"OMR","Asia/Nicosia":"EUR","Asia/Novokuznetsk":"RUB","Asia/Novosibirsk":"RUB","Asia/Omsk":"RUB","Asia/Oral":"KZT","Asia/Phnom_Penh":"KHR","Asia/Pontianak":"IDR","Asia/Qatar":"QAR","Asia/Qostanay":"KZT","Asia/Qyzylorda":"KZT","Asia/Rangoon":"MMK","Asia/Riyadh":"SAR","Asia/Saigon":"VND","Asia/Sakhalin":"RUB","Asia/Samarkand":"UZS","Asia/Seoul":"KRW","Asia/Shanghai":"CNY","Asia/Singapore":"SGD","Asia/Srednekolymsk":"RUB","Asia/Taipei":"TWD","Asia/Tashkent":"UZS","Asia/Tbilisi":"GEL","Asia/Tehran":"IRR","Asia/Tel_Aviv":"ILS","Asia/Thimphu":"BTN","Asia/Tokyo":"JPY","Asia/Tomsk":"RUB","Asia/Ulaanbaatar":"MNT","Asia/Urumqi":"CNY","Asia/Ust-Nera":"RUB","Asia/Vientiane":"LAK","Asia/Vladivostok":"RUB","Asia/Yakutsk":"RUB","Asia/Yangon":"MMK","Asia/Yekaterinburg":"RUB","Asia/Yerevan":"AMD","Atlantic/Azores":"EUR","Atlantic/Bermuda":"BMD","Atlantic/Canary":"EUR","Atlantic/Cape_Verde":"CVE","Atlantic/Faroe":"DKK","Atlantic/Jan_Mayen":"NOK","Atlantic/Madeira":"EUR","Atlantic/Reykjavik":"ISK","Atlantic/South_Georgia":"GBP","Atlantic/St_Helena":"SHP","Atlantic/Stanley":"FKP","Australia/Adelaide":"AUD","Australia/Brisbane":"AUD","Australia/Broken_Hill":"AUD","Australia/Canberra":"AUD","Australia/Currie":"AUD","Australia/Darwin":"AUD","Australia/Eucla":"AUD","Australia/Hobart":"AUD","Australia/Lindeman":"AUD","Australia/Lord_Howe":"AUD","Australia/Melbourne":"AUD","Australia/Perth":"AUD","Australia/Sydney":"AUD","Australia/Yancowinna":"AUD","Brazil/East":"BRL","Canada/Central":"CAD","Canada/Eastern":"CAD","Canada/Pacific":"CAD","Cuba":"CUP","Egypt":"EGP","Eire":"EUR","Europe/Amsterdam":"EUR","Europe/Andorra":"EUR","Europe/Astrakhan":"RUB","Europe/Athens":"EUR","Europe/Belfast":"GBP","Europe/Belgrade":"RSD","Europe/Berlin":"EUR","Europe/Bratislava":"EUR","Europe/Brussels":"EUR","Europe/Bucharest":"RON","Europe/Budapest":"HUF","Europe/Busingen":"EUR","Europe/Chisinau":"MDL","Europe/Copenhagen":"DKK","Europe/Dublin":"EUR","Europe/Gibraltar":"GIP","Europe/Guernsey":"GBP","Europe/Helsinki":"EUR","Europe/Isle_of_Man":"GBP","Europe/Istanbul":"TRY","Europe/Jersey":"GBP","Europe/Kaliningrad":"RUB","Europe/Kiev":"UAH","Europe/Kirov":"RUB","Europe/Kyiv":"UAH","Europe/Lisbon":"EUR","Europe/Ljubljana":"EUR","Europe/London":"GBP","Europe/Luxembourg":"EUR","Europe/Madrid":"EUR","Europe/Malta":"EUR","Europe/Mariehamn":"EUR","Europe/Minsk":"BYN","Europe/Monaco":"EUR","Europe/Moscow":"RUB","Europe/Nicosia":"EUR","Europe/Oslo":"NOK","Europe/Paris":"EUR","Europe/Podgorica":"EUR","Europe/Prague":"CZK","Europe/Riga":"EUR","Europe/Rome":"EUR","Europe/Samara":"RUB","Europe/San_Marino":"EUR","Europe/Sarajevo":"BAM","Europe/Saratov":"RUB","Europe/Simferopol":"UAH","Europe/Skopje":"MKD","Europe/Sofia":"EUR","Europe/Stockholm":"SEK","Europe/Tallinn":"EUR","Europe/Tirane":"ALL","Europe/Tiraspol":"MDL","Europe/Ulyanovsk":"RUB","Europe/Vaduz":"CHF","Europe/Vatican":"EUR","Europe/Vienna":"EUR","Europe/Vilnius":"EUR","Europe/Volgograd":"RUB","Europe/Warsaw":"PLN","Europe/Zagreb":"EUR","Europe/Zurich":"CHF","GB":"GBP","GB-Eire":"GBP","Hongkong":"HKD","Iceland":"ISK","Indian/Antananarivo":"MGA","Indian/Chagos":"USD","Indian/Christmas":"AUD","Indian/Cocos":"AUD","Indian/Comoro":"KMF","Indian/Kerguelen":"EUR","Indian/Mahe":"SCR","Indian/Maldives":"MVR","Indian/Mauritius":"MUR","Indian/Mayotte":"EUR","Indian/Reunion":"EUR","Israel":"ILS","Jamaica":"JMD","Japan":"JPY","Mexico/General":"MXN","NZ":"NZD","Navajo":"USD","PRC":"CNY","Pacific/Apia":"WST","Pacific/Auckland":"NZD","Pacific/Bougainville":"PGK","Pacific/Chatham":"NZD","Pacific/Chuuk":"USD","Pacific/Easter":"CLP","Pacific/Efate":"VUV","Pacific/Fakaofo":"NZD","Pacific/Fiji":"FJD","Pacific/Funafuti":"AUD","Pacific/Galapagos":"USD","Pacific/Gambier":"XPF","Pacific/Guadalcanal":"SBD","Pacific/Guam":"USD","Pacific/Honolulu":"USD","Pacific/Johnston":"USD","Pacific/Kanton":"AUD","Pacific/Kiritimati":"AUD","Pacific/Kosrae":"USD","Pacific/Kwajalein":"USD","Pacific/Majuro":"USD","Pacific/Marquesas":"XPF","Pacific/Midway":"USD","Pacific/Nauru":"AUD","Pacific/Niue":"NZD","Pacific/Norfolk":"AUD","Pacific/Noumea":"XPF","Pacific/Pago_Pago":"USD","Pacific/Palau":"USD","Pacific/Pitcairn":"NZD","Pacific/Pohnpei":"USD","Pacific/Port_Moresby":"PGK","Pacific/Rarotonga":"NZD","Pacific/Saipan":"USD","Pacific/Samoa":"USD","Pacific/Tahiti":"XPF","Pacific/Tarawa":"AUD","Pacific/Tongatapu":"TOP","Pacific/Wake":"USD","Pacific/Wallis":"XPF","Pacific/Yap":"USD","Poland":"PLN","Portugal":"EUR","ROC":"TWD","ROK":"KRW","Singapore":"SGD","Turkey":"TRY","US/Alaska":"USD","US/Central":"USD","US/Eastern":"USD","US/Hawaii":"USD","US/Mountain":"USD","US/Pacific":"USD"};
const FIRST = ["XOF","EUR","USD","GBP","CAD","NGN","GHS","MAD","XAF"];
const STORAGE_KEY = "tbw_atw_cur";

function formatFrDate(iso){
  var p = String(iso || "").split("-");
  if (p.length !== 3) return iso || "";
  var y = p[0], mo = parseInt(p[1], 10) - 1, d = parseInt(p[2], 10);
  var months = ["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
  var dayStr = d === 1 ? "1er" : String(d);
  return dayStr + " " + (months[mo] || p[1]) + " " + y;
}

function region(){
  var ls = [];
  try { ls = (navigator.languages && navigator.languages.length) ? Array.prototype.slice.call(navigator.languages) : [navigator.language]; } catch(e){}
  for (var i = 0; i < ls.length; i++){
    try {
      var l = new Intl.Locale(ls[i]);
      if (l.region) return l.region;
      var mx = l.maximize && l.maximize();
      if (mx && mx.region && ls[i].indexOf("-") > 0) return mx.region;
    } catch(e){
      var mm = /[-_]([A-Z]{2})/.exec(ls[i] || "");
      if (mm) return mm[1];
    }
  }
  return null;
}

function detect(){
  var tz = "";
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch(e){}
  if (tz && TZ[tz]) return TZ[tz];
  var r = region();
  if (r && CC[r]) return CC[r];
  return "XOF";
}

function nice(v, c){
  if (c === "XOF" || c === "XAF") return v;
  if (v >= 100000) return Math.round(v / 1000) * 1000;
  if (v >= 10000) return Math.round(v / 100) * 100;
  if (v >= 1000) return Math.round(v / 50) * 50;
  return Math.round(v);
}

function fmt(v, c){
  try {
    var out = new Intl.NumberFormat("fr-FR", { style: "currency", currency: c, currencyDisplay: "narrowSymbol", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    if (c === "CAD") out = out.replace("$", "$ CA");
    if (c === "AUD") out = out.replace("$", "$ AU");
    return out;
  } catch(e){
    return v.toLocaleString("fr-FR") + " " + c;
  }
}

function xof(v){
  return v.toLocaleString("fr-FR").replace(/[  ]/g, " ") + " F CFA";
}

// 1. Currency engine (runs on Lookbook & Product pages)
var priceNodes = document.querySelectorAll(".pr[data-xof]");
var curSelects = document.querySelectorAll("select.cursel");
var noteNodes = document.querySelectorAll("[data-rates-note]");
var noteText = "CONVERSION INDICATIVE — TAUX DU " + formatFrDate(RATES_DATE).toUpperCase() + " · PRIX DE RÉFÉRENCE EN F CFA";
noteNodes.forEach(function(n){ n.textContent = noteText; });

var cur = "XOF";
function renderPrices(){
  var rate = RATES[cur] || 1;
  priceNodes.forEach(function(el){
    var base = +el.getAttribute("data-xof");
    if (cur === "XOF" || cur === "XAF"){
      el.classList.add("base");
      el.innerHTML = '<span class="loc">' + xof(base) + '</span><span class="xof"></span>';
    } else {
      el.classList.remove("base");
      el.innerHTML = '<span class="loc">' + fmt(nice(base * rate, cur), cur) + '</span><span class="xof">/ ' + xof(base) + '</span>';
    }
  });
  curSelects.forEach(function(s){ if (s.value !== cur) s.value = cur; });
}

if (priceNodes.length || curSelects.length){
  var codes = Object.keys(RATES).filter(function(c){ return FIRST.indexOf(c) < 0; }).sort();
  var all = FIRST.concat(codes);
  curSelects.forEach(function(s){
    s.innerHTML = "";
    all.forEach(function(c){
      var o = document.createElement("option");
      o.value = c;
      o.textContent = c;
      s.appendChild(o);
    });
    s.addEventListener("change", function(){
      cur = s.value;
      try { sessionStorage.setItem(STORAGE_KEY, cur); } catch(e){}
      renderPrices();
    });
  });
  var saved = "";
  try { saved = sessionStorage.getItem(STORAGE_KEY) || ""; } catch(e){}
  var initial = (saved && RATES[saved]) ? saved : detect();
  cur = RATES[initial] ? initial : "XOF";
  renderPrices();
  window.__tbwCurrency = { get: function(){ return cur; }, detect: detect, date: RATES_DATE };
}

// 2. Homepage hero scroll observer (keeps permanent #bar hidden over #atw-hero)
var heroEl = document.getElementById("atw-hero");
if (heroEl){
  var updateHeroBar = function(){
    var rect = heroEl.getBoundingClientRect();
    if (rect.bottom <= 60) document.documentElement.classList.add("atw-past-hero");
    else document.documentElement.classList.remove("atw-past-hero");
  };
  window.addEventListener("scroll", updateHeroBar, { passive: true });
  updateHeroBar();
}

// 3. Motion: Progressive reveal + subtle parallax + product gallery + page transition
var reduced = false;
try { reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch(e){}

var revNodes = document.querySelectorAll(".atw-rv, .atw-img-rv");
if (revNodes.length){
  if (reduced || !("IntersectionObserver" in window)){
    revNodes.forEach(function(n){ n.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    revNodes.forEach(function(n){ io.observe(n); });
    // Safety fallback so nothing is ever stuck invisible
    setTimeout(function(){ revNodes.forEach(function(n){ n.classList.add("is-in"); }); }, 1400);
  }
}

// Subtle editorial parallax on project numbers & detail plates
var pNodes = document.querySelectorAll("[data-parallax]");
if (pNodes.length && !reduced){
  var ticking = false;
  var runParallax = function(){
    ticking = false;
    var vh = window.innerHeight || 800;
    pNodes.forEach(function(el){
      var speed = parseFloat(el.getAttribute("data-parallax")) || 0.06;
      var r = el.getBoundingClientRect();
      var center = r.top + r.height * 0.5 - vh * 0.5;
      var offset = Math.max(-22, Math.min(22, -center * speed));
      el.style.transform = "translate3d(0," + offset.toFixed(1) + "px,0)";
    });
  };
  window.addEventListener("scroll", function(){
    if (!ticking){ ticking = true; requestAnimationFrame(runParallax); }
  }, { passive: true });
  runParallax();
}

// Product gallery switcher
var stageImg = document.getElementById("pdp-main-img");
if (stageImg){
  var thumbs = document.querySelectorAll(".pdp-thumb");
  thumbs.forEach(function(btn){
    btn.addEventListener("click", function(){
      var thumbImg = btn.querySelector("img"); var src = btn.getAttribute("data-src") || (thumbImg && thumbImg.getAttribute("src"));
      var pos = btn.getAttribute("data-pos") || "center top";
      if (!src) return;
      thumbs.forEach(function(b){ b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      stageImg.style.opacity = "0.25";
      setTimeout(function(){
        stageImg.src = src;
        stageImg.style.objectPosition = pos;
        stageImg.style.opacity = "1";
      }, 90);
    });
  });
}

// Subtle fade transition on internal campaign links
if (!reduced){
  document.addEventListener("click", function(ev){
    var a = ev.target && ev.target.closest ? ev.target.closest("a[data-atw-nav]") : null;
    if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || a.target === "_blank") return;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#") return;
    ev.preventDefault();
    document.body.classList.add("atw-leaving");
    setTimeout(function(){ window.location.href = href; }, 140);
  });
}
})();
