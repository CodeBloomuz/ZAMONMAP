// HAYOT YO'LLARI — mashhur shaxslarning hayoti xaritada.
// Har bir shaxs: n — ism (data.js dagi bilan bir xil), y — yillar, s — soha, k — davlat (ISO3), d — qisqa tavsif (ixtiyoriy)
// w — bosqichlar: [sana, tur, joy, izoh, kenglik, uzunlik]
// tur: tug — tug'ilishi, tal — ta'lim, ijod — ijod va faoliyat, saf — safar, kash — kashfiyot, hok — hokimiyat/lavozim, jang — jang, vaf — vafoti
window.JTUR={tug:["Tug'ilishi","#1f9d55"],tal:["Ta'lim","#7a4fb0"],ijod:["Ijod va faoliyat","#127c74"],saf:["Safar","#1f5fb8"],kash:["Kashfiyot","#d2691e"],hok:["Hokimiyat, lavozim","#c98a12"],jang:["Jang","#c8372d"],vaf:["Vafoti","#3a3a3a"]};
window.JOURNEYS=[
// ===== O'ZBEKISTON VA MARKAZIY OSIYO =====
{n:"Muhammad al-Xorazmiy",y:"783–850 (taxm.)",s:"i",k:"UZB",w:[
["783 (taxm.)","tug","Xorazm","Xorazm vohasida tug'ildi.",41.38,60.36],
["IX asr boshi","ijod","Bag'dod","Xalifa al-Ma'mun davrida «Bayt ul-hikma» (Donishmandlar uyi)da ishladi.",33.31,44.36],
["820-yillar","kash","Bag'dod","«Al-jabr val-muqobala» kitobini yozdi — algebra fani shu asar nomidan kelib chiqqan.",33.34,44.40],
["850 (taxm.)","vaf","Bag'dod","Bag'dodda vafot etgan deb hisoblanadi.",33.29,44.38]]},
{n:"Ahmad al-Farg'oniy",y:"797–865 (taxm.)",s:"i",k:"UZB",w:[
["797 (taxm.)","tug","Farg'ona vodiysi","Farg'onada (an'anaga ko'ra Quvada) tug'ildi.",40.52,72.07],
["IX asr","ijod","Bag'dod","Xalifa al-Ma'mun saroyida astronom bo'lib ishladi; «Astronomiya asoslari» kitobi lotin tiliga tarjima qilingan.",33.31,44.36],
["861","ijod","Qohira (Roda oroli)","Nil suvi sathini o'lchaydigan inshoot (Miqyos) qurilishiga rahbarlik qildi.",30.007,31.225]]},
{n:"Imom al-Buxoriy",y:"810–870",s:"d",k:"UZB",w:[
["810","tug","Buxoro","Buxoroda tug'ildi.",39.77,64.42],
["825","saf","Makka","16 yoshida onasi va akasi bilan hajga bordi va ilm uchun Hijozda qoldi.",21.42,39.83],
["IX asr","saf","Bag'dod, Basra, Misr","16 yil davomida turli shaharlarda hadislar to'plab, «Al-Jome' as-sahih»ni tuzdi.",33.31,44.36],
["870","vaf","Xartang (Samarqand yaqini)","Xartang qishlog'ida vafot etdi; bugun bu yerda yodgorlik majmuasi bor.",39.79,66.88]]},
{n:"Imom at-Termiziy",y:"824–892",s:"d",k:"UZB",w:[
["824","tug","Termiz","Termiz yaqinida tug'ildi.",37.22,67.28],
["IX asr","saf","Xuroson, Iroq, Hijoz","Hadis to'plash uchun ko'p safar qildi; Imom al-Buxoriydan ta'lim oldi.",36.21,58.80],
["892","vaf","Sherobod tumani","Vatanida vafot etdi; maqbarasi Sherobod tumanida.",37.56,67.03]]},
{n:"Abu Mansur al-Moturidiy",y:"870–944 (taxm.)",s:"d",k:"UZB",w:[
["870 (taxm.)","tug","Samarqand","Samarqandning Moturid mahallasida tug'ildi.",39.66,66.97],
["X asr","ijod","Samarqand","Moturidiya ta'limotiga asos soldi.",39.655,66.96],
["944","vaf","Samarqand","Samarqandda vafot etdi.",39.65,66.95]]},
{n:"Abu Nasr al-Forobiy",y:"870–950",s:"i",k:"KAZ",w:[
["870","tug","O'tror (Forob)","Sirdaryo bo'yidagi Forob shahrida tug'ildi.",42.85,68.30],
["X asr boshi","tal","Bag'dod","Bag'dodda falsafa, mantiq va musiqani o'rgandi va ijod qildi.",33.31,44.36],
["942 (taxm.)","ijod","Halab","Hamdoniy hukmdor Sayf ad-Davla saroyida yashadi.",36.20,37.16],
["950","vaf","Damashq","Damashqda vafot etdi.",33.51,36.29]]},
{n:"Abu Abdulloh Rudakiy",y:"858–941",s:"a",k:"TJK",w:[
["858","tug","Panjrud","Panjakent yaqinidagi Panjrud qishlog'ida tug'ildi.",39.43,67.85],
["X asr","ijod","Buxoro","Somoniylar saroyida bosh shoir bo'ldi.",39.77,64.42],
["941","vaf","Panjrud","Qarilikda vatanida vafot etdi.",39.43,67.85]]},
{n:"Abu Rayhon Beruniy",y:"973–1048",s:"i",k:"UZB",w:[
["973","tug","Kat","Xorazmning qadimiy poytaxti Katda tug'ildi.",41.69,60.75],
["1004–1017","ijod","Gurganj (Urganch)","Xorazmshoh Ma'mun saroyidagi olimlar majlisida ishladi.",42.33,59.15],
["1017","saf","G'azna","Xorazm bosib olingach, Mahmud G'aznaviy uni G'aznaga olib ketdi.",33.55,68.42],
["1030 (taxm.)","kash","Hindiston","Hindistonda bo'lib, «Hindiston» kitobini yozdi; Yer radiusini hisoblash usulini qo'lladi.",32.0,72.5],
["1048","vaf","G'azna","G'aznada vafot etdi.",33.55,68.42]]},
{n:"Abu Ali ibn Sino",y:"980–1037",s:"i",k:"UZB",w:[
["980","tug","Afshona","Buxoro yaqinidagi Afshona qishlog'ida tug'ildi.",39.93,64.25],
["997 (taxm.)","tal","Buxoro","Somoniy amirni davolab, saroy kutubxonasidan foydalanish huquqini oldi.",39.77,64.42],
["1004–1012 (taxm.)","ijod","Gurganj","Xorazmshoh Ma'mun saroyida Beruniy bilan birga ishladi.",42.33,59.15],
["1015–1022 (taxm.)","hok","Hamadon","Hamadonda vazir bo'ldi va «Tib qonunlari» ustida ishladi.",34.80,48.51],
["1024–1037","ijod","Isfahon","Isfahonda «Ash-Shifo» va boshqa asarlarini yozdi.",32.65,51.67],
["1037","vaf","Hamadon","Hamadonda vafot etdi va shu yerda dafn etildi.",34.80,48.52]]},
{n:"Mahmud Koshg'ariy",y:"1029–1101 (taxm.)",s:"i",k:"CHN",w:[
["XI asr","tug","Qashqar","Qoraxoniylar davlatida voyaga yetdi.",39.47,75.99],
["1072–1077","ijod","Bag'dod","«Devonu lug'otit turk» lug'atini yozdi va unga birinchi turkiy dunyo xaritasini chizdi.",33.31,44.36],
["1101 (taxm.)","vaf","Opal (Qashqar yaqini)","Vatanida vafot etdi; maqbarasi Opal qishlog'ida.",39.37,75.53]]},
{n:"Yusuf Xos Hojib",y:"XI asr",s:"a",k:"KGZ",w:[
["1018 (taxm.)","tug","Bolasog'un","Qoraxoniylarning poytaxti Bolasog'unda tug'ildi.",42.75,75.25],
["1069–1070","ijod","Qashqar","«Qutadg'u bilig» dostonini yozib tugatib, Qoraxoniy xonga taqdim etdi.",39.47,75.99],
["XI asr","vaf","Qashqar","Qashqarda vafot etgan; maqbarasi shu yerda.",39.46,75.98]]},
{n:"Xoja Ahmad Yassaviy",y:"1093–1166",s:"d",k:"KAZ",w:[
["1093","tug","Sayram","Sayram shahrida tug'ildi.",42.30,69.77],
["XII asr","tal","Buxoro","Buxoroda Yusuf Hamadoniydan ta'lim oldi.",39.77,64.42],
["XII asr","ijod","Yassi (Turkiston)","Yassida yashab, «Devoni hikmat»ni yaratdi.",43.30,68.27],
["1166","vaf","Turkiston","Vafot etdi; maqbarasini keyinchalik Amir Temur qurdirgan.",43.29,68.27]]},
{n:"Najmiddin Kubro",y:"1145–1221",s:"d",k:"UZB",d:"So'fiy, kubroviya tariqati asoschisi.",w:[
["1145","tug","Xiva","Xivada tug'ildi.",41.38,60.36],
["XII asr","tal","Nishopur, Hamadon, Iskandariya","Ko'p yurtlarda hadis va tasavvufni o'rgandi.",31.20,29.92],
["XII asr oxiri","ijod","Gurganj","Xorazm poytaxtida kubroviya tariqatiga asos soldi.",42.33,59.15],
["1221","vaf","Gurganj","Mo'g'ullar bosqinida shaharni himoya qilib halok bo'ldi.",42.32,59.16]]},
{n:"Bahouddin Naqshband",y:"1318–1389",s:"d",k:"UZB",w:[
["1318","tug","Qasri Orifon","Buxoro yaqinidagi Qasri Orifon qishlog'ida tug'ildi.",39.80,64.53],
["XIV asr","ijod","Buxoro","Naqshbandiya tariqatiga asos soldi; shiori «Dil ba yoru dast ba kor».",39.77,64.42],
["1389","vaf","Qasri Orifon","Vafot etdi; maqbarasi muhim ziyoratgoh.",39.80,64.535]]},
{n:"Jaloliddin Manguberdi",y:"1199–1231",s:"h",k:"UZB",w:[
["1199","tug","Gurganj","Xorazmshoh Alovuddin Muhammad oilasida tug'ildi.",42.33,59.15],
["1221","jang","Parvon","Parvon jangida mo'g'ul qo'shinini yengdi.",35.0,69.2],
["1221","jang","Sind daryosi","Chingizxon qo'shiniga qarshi jangdan so'ng ot bilan daryoni suzib o'tdi.",33.9,72.2],
["1225","hok","Tabriz","Tabrizni egallab, yangi davlat tuzishga urindi.",38.08,46.29],
["1231","vaf","Kurdiston tog'lari","Mo'g'ullardan chekinish chog'ida halok bo'ldi.",38.1,41.0]]},
{n:"Mirzo Ulug'bek",y:"1394–1449",s:"i",k:"UZB",w:[
["1394","tug","Sultoniya","Amir Temur yurishi paytida Sultoniya shahrida (Eron) tug'ildi.",36.43,48.80],
["1409","hok","Samarqand","15 yoshida Samarqand va Movarounnahr hukmdori bo'ldi.",39.655,66.96],
["1417","ijod","Buxoro","Buxoroda madrasa qurdirdi; peshtoqida «Ilm olish har bir musulmon uchun farz» degan yozuv bor.",39.775,64.418],
["1417–1420","ijod","Samarqand, Registon","Registonda madrasa qurdirib, o'zi ham dars berdi.",39.655,66.976],
["1424–1429","kash","Samarqand rasadxonasi","Rasadxona qurdirib, 1018 yulduzning o'rnini aniqladi.",39.675,67.006],
["1449","vaf","Samarqand yaqini","Taxt uchun kurashda o'ldirildi; Go'ri Amirda dafn etilgan.",39.648,66.969]]},
{n:"Ali Qushchi",y:"1403–1474",s:"i",k:"UZB",w:[
["1403","tug","Samarqand","Samarqandda tug'ildi.",39.65,66.96],
["1420–1449","ijod","Samarqand rasadxonasi","Ulug'bek rasadxonasida ishlab, «Ziji Ko'ragoniy»ni tugatishda qatnashdi.",39.675,67.006],
["1460-yillar","saf","Tabriz","Oqqo'yunlilar hukmdori Uzun Hasan xizmatida bo'ldi.",38.08,46.29],
["1472","ijod","Istanbul","Ayasofya madrasasida mudarris bo'ldi.",41.01,28.98],
["1474","vaf","Istanbul","Istanbulda vafot etdi.",41.02,28.97]]},
{n:"Qozizoda Rumiy",y:"1364–1436 (taxm.)",s:"i",k:"TUR",d:"Matematik va astronom, Ulug'bekning ustozi.",w:[
["1364","tug","Bursa","Bursada (Turkiya) tug'ildi.",40.19,29.06],
["1410-yillar","ijod","Samarqand","Ulug'bek madrasasi va rasadxonasida ustoz bo'ldi.",39.655,66.976],
["1436 (taxm.)","vaf","Samarqand","Samarqandda vafot etdi.",39.663,66.988]]},
{n:"Alisher Navoiy",y:"1441–1501",s:"a",k:"UZB",w:[
["1441","tug","Hirot","Hirotda tug'ildi.",34.35,62.20],
["1460-yillar","tal","Mashhad","Mashhadda tahsil oldi.",36.30,59.60],
["1466–1469","tal","Samarqand","Samarqand madrasasida o'qidi.",39.655,66.96],
["1469–1472","hok","Hirot","Husayn Boyqaro saroyida muhrdor, so'ng amir (vazir) bo'ldi.",34.35,62.20],
["1483–1485","ijod","Hirot","«Xamsa»ni yaratdi — besh dostonli turkiy asar.",34.34,62.19],
["1501","vaf","Hirot","Hirotda vafot etdi.",34.35,62.21]]},
{n:"Abdurahmon Jomiy",y:"1414–1492",s:"a",k:"AFG",d:"Shoir va olim, Navoiyning ustozi va do'sti.",w:[
["1414","tug","Jom (Xuroson)","Jom shahrida tug'ildi.",35.24,60.62],
["1430-yillar","tal","Hirot va Samarqand","Hirot va Samarqand madrasalarida o'qidi.",39.655,66.976],
["1492","vaf","Hirot","Hirotda vafot etdi; Navoiy unga bag'ishlab asar yozgan.",34.35,62.20]]},
{n:"Kamoliddin Behzod",y:"1450–1535 (taxm.)",s:"s",k:"AFG",w:[
["1450 (taxm.)","tug","Hirot","Hirotda tug'ildi.",34.35,62.20],
["1480–1500-yillar","ijod","Hirot","Husayn Boyqaro saroyi kutubxonasida miniatyura maktabini boshqardi.",34.34,62.19],
["1522","hok","Tabriz","Shoh Ismoil saroyida kitobxona boshlig'i bo'ldi.",38.08,46.29],
["1535 (taxm.)","vaf","Tabriz","Tabrizda vafot etgan.",38.07,46.30]]},
{n:"Husayn Boyqaro",y:"1438–1506",s:"h",k:"AFG",w:[
["1438","tug","Hirot","Hirotda, Temuriylar oilasida tug'ildi.",34.35,62.20],
["1469","hok","Hirot","Hirot taxtiga o'tirdi; uning davrida shahar madaniyat markaziga aylandi.",34.34,62.19],
["1506","vaf","Hirot yaqini","Shayboniyxonga qarshi yurish chog'ida vafot etdi.",34.4,62.3]]},
{n:"Zahiriddin Muhammad Bobur",y:"1483–1530",s:"h",k:"UZB",w:[
["1483","tug","Andijon","Andijonda tug'ildi.",40.783,72.344],
["1494","hok","Andijon","12 yoshida Farg'ona taxtiga o'tirdi.",40.78,72.35],
["1497","hok","Samarqand","Samarqandni egalladi (keyinroq qo'ldan chiqardi).",39.65,66.96],
["1504","hok","Kobul","Kobulni egallab, yangi davlatga asos soldi.",34.53,69.17],
["1526","jang","Panipat","Panipat jangida Dehli sultoni Ibrohim Lodiyni yengdi — Boburiylar sulolasi boshlandi.",29.39,76.97],
["1530","vaf","Agra","Agrada vafot etdi; vasiyatiga ko'ra Kobuldagi «Bog'i Bobur»ga dafn etildi.",27.18,78.01]]},
{n:"Boborahim Mashrab",y:"1640–1711",s:"a",k:"UZB",w:[
["1640","tug","Namangan","Namanganda tug'ildi.",41.0,71.67],
["1660-yillar","tal","Qashqar","Qashqarda Ofoqxo'ja muridi bo'ldi.",39.47,75.99],
["1711","vaf","Balx","Balxda qatl etildi.",36.76,66.90]]},
{n:"Nodira",y:"1792–1842",s:"a",k:"UZB",w:[
["1792","tug","Andijon","Andijon hokimi oilasida tug'ildi.",40.78,72.34],
["1822–1842","hok","Qo'qon","Qo'qon malikasi, shoira; adabiyot va madaniyat homiysi bo'ldi.",40.53,70.94],
["1842","vaf","Qo'qon","Buxoro amiri Nasrullo Qo'qonni bosib olganda qatl etildi.",40.54,70.95]]},
{n:"Muhammad Rizo Ogahiy",y:"1809–1874",s:"a",k:"UZB",w:[
["1809","tug","Qiyot (Xiva yaqini)","Xiva yaqinidagi Qiyot qishlog'ida tug'ildi.",41.36,60.42],
["XIX asr","ijod","Xiva","Mirob lavozimida ishladi; tarixiy asarlar yozdi va ko'plab kitoblarni tarjima qildi.",41.38,60.36],
["1874","vaf","Xiva","Xivada vafot etdi.",41.38,60.36]]},
{n:"Muqimiy",y:"1850–1903",s:"a",k:"UZB",w:[
["1850","tug","Qo'qon","Qo'qonda tug'ildi.",40.53,70.94],
["1860-yillar","tal","Buxoro","Buxoro madrasasida o'qidi.",39.77,64.42],
["1903","vaf","Qo'qon","Qo'qonda vafot etdi.",40.53,70.94]]},
{n:"Furqat",y:"1859–1909",s:"a",k:"UZB",w:[
["1859","tug","Qo'qon","Qo'qonda tug'ildi.",40.53,70.94],
["1889–1891","ijod","Toshkent","«Turkiston viloyatining gazeti»da ishladi.",41.31,69.28],
["1891–1892","saf","Istanbul, Makka, Hindiston","Uzoq safarga chiqib, Istanbul, Hijoz va Hindistonda bo'ldi.",41.01,28.98],
["1909","vaf","Yorkend","Sharqiy Turkistondagi Yorkend shahrida vafot etdi.",38.42,77.24]]},
{n:"Mahmudxo'ja Behbudiy",y:"1875–1919",s:"j",k:"UZB",w:[
["1875","tug","Baxshitepa (Samarqand)","Samarqand yaqinida tug'ildi.",39.70,66.90],
["1899–1900","saf","Istanbul, Qohira, Makka","Haj safarida islom dunyosidagi yangiliklar bilan tanishdi.",30.04,31.24],
["1911–1913","ijod","Samarqand","«Padarkush» dramasini yozdi, «Oyina» jurnalini chiqardi.",39.65,66.96],
["1919","vaf","Qarshi","Qarshida qatl etildi.",38.86,65.80]]},
{n:"Abdulla Avloniy",y:"1878–1934",s:"j",k:"UZB",d:"Ma'rifatparvar, shoir, pedagog.",w:[
["1878","tug","Toshkent","Toshkentda tug'ildi.",41.31,69.28],
["1913","ijod","Toshkent","«Turkiy guliston yoxud axloq» darsligini yozdi.",41.32,69.25],
["1919–1920","hok","Kobul","Afg'onistonda diplomatik vakil bo'lib ishladi.",34.53,69.17],
["1934","vaf","Toshkent","Toshkentda vafot etdi.",41.30,69.27]]},
{n:"Abdurauf Fitrat",y:"1886–1938",s:"a",k:"UZB",w:[
["1886","tug","Buxoro","Buxoroda tug'ildi.",39.77,64.42],
["1909–1913","tal","Istanbul","Istanbulda tahsil oldi.",41.01,28.98],
["1920-yillar","ijod","Buxoro va Toshkent","Buxoro respublikasida vazir bo'ldi; ilmiy va badiiy asarlar yozdi.",39.77,64.41],
["1938","vaf","Toshkent","Qatag'on qurboni bo'ldi.",41.31,69.28]]},
{n:"Abdulla Qodiriy",y:"1894–1938",s:"a",k:"UZB",w:[
["1894","tug","Toshkent","Toshkentda tug'ildi.",41.31,69.28],
["1924–1925","tal","Moskva","Moskvada jurnalistika institutida o'qidi.",55.76,37.62],
["1926","ijod","Toshkent","Birinchi o'zbek romani «O'tgan kunlar» kitob bo'lib chiqdi.",41.32,69.25],
["1938","vaf","Toshkent","Qatag'on qurboni bo'ldi.",41.30,69.28]]},
{n:"Abdulhamid Cho'lpon",y:"1897–1938",s:"a",k:"UZB",w:[
["1897","tug","Andijon","Andijonda tug'ildi.",40.78,72.34],
["1936","ijod","Toshkent","«Kecha va kunduz» romani nashr etildi.",41.31,69.28],
["1938","vaf","Toshkent","Qatag'on qurboni bo'ldi.",41.30,69.27]]},
{n:"Hamza Hakimzoda Niyoziy",y:"1889–1929",s:"a",k:"UZB",w:[
["1889","tug","Qo'qon","Qo'qonda tug'ildi.",40.53,70.94],
["1910–1920-yillar","ijod","Farg'ona vodiysi","Shoir, dramaturg va maktab ochgan ma'rifatparvar sifatida faoliyat yuritdi.",40.47,71.72],
["1929","vaf","Shohimardon","Shohimardonda halok bo'ldi.",39.98,71.80]]},
{n:"G'afur G'ulom",y:"1903–1966",s:"a",k:"UZB",w:[
["1903","tug","Toshkent","Toshkentda tug'ildi.",41.31,69.28],
["1936","ijod","Toshkent","«Shum bola» qissasi nashr etildi.",41.32,69.26],
["1966","vaf","Toshkent","Toshkentda vafot etdi.",41.30,69.27]]},
{n:"Hamid Olimjon",y:"1909–1944",s:"a",k:"UZB",w:[
["1909","tug","Jizzax","Jizzaxda tug'ildi.",40.12,67.84],
["1930-yillar","ijod","Toshkent","Shoir; «Oygul bilan Baxtiyor» dostonini yozdi.",41.31,69.28],
["1944","vaf","Toshkent yaqini","Avtohalokatda halok bo'ldi.",41.35,69.40]]},
{n:"Zulfiya",y:"1915–1996",s:"a",k:"UZB",w:[
["1915","tug","Toshkent","Toshkentda tug'ildi.",41.31,69.28],
["XX asr","ijod","Toshkent","Shoira, «Saodat» jurnali muharriri.",41.32,69.27],
["1996","vaf","Toshkent","Toshkentda vafot etdi.",41.30,69.28]]},
{n:"Abdulla Oripov",y:"1941–2016",s:"a",k:"UZB",w:[
["1941","tug","Nekoz (Kasbi tumani)","Qashqadaryo viloyatida tug'ildi.",38.85,65.40],
["1963","tal","Toshkent","Toshkent davlat universitetining jurnalistika bo'limini tugatdi.",41.35,69.20],
["1992","ijod","Toshkent","O'zbekiston davlat madhiyasining matnini yozdi.",41.31,69.28],
["2016","vaf","Xyuston (AQSh)","Davolanish chog'ida vafot etdi; Toshkentda dafn etilgan.",29.76,-95.37]]},
{n:"Erkin Vohidov",y:"1936–2016",s:"a",k:"UZB",w:[
["1936","tug","Oltiariq","Farg'ona viloyatida tug'ildi.",40.39,71.47],
["XX asr","ijod","Toshkent","Shoir; «Ruhlar isyoni» dostoni muallifi.",41.31,69.28],
["2016","vaf","Toshkent","Toshkentda vafot etdi.",41.30,69.27]]},
{n:"Islom Karimov",y:"1938–2016",s:"j",k:"UZB",w:[
["1938","tug","Samarqand","Samarqandda tug'ildi.",39.65,66.96],
["1991","hok","Toshkent","Mustaqil O'zbekistonning birinchi Prezidenti bo'ldi.",41.315,69.273],
["2016","vaf","Toshkent","Vafot etdi; Samarqandda dafn etilgan.",41.31,69.28]]},
{n:"Mukarram Turg'unboyeva",y:"1913–1978",s:"s",k:"UZB",w:[
["1913","tug","Qo'qon","Qo'qonda tug'ildi.",40.53,70.94],
["1957","ijod","Toshkent","«Bahor» raqs ansamblini tashkil etdi.",41.31,69.28],
["1978","vaf","Toshkent","Toshkentda vafot etdi.",41.30,69.27]]},
{n:"Rustam Qosimjonov",y:"1979-yil tug'ilgan",s:"p",k:"UZB",w:[
["1979","tug","Toshkent","Toshkentda tug'ildi.",41.31,69.28],
["2004","kash","Tripoli (Liviya)","FIDE shaxmat bo'yicha jahon chempionatida g'olib chiqdi.",32.89,13.19]]},
{n:"Chingiz Aytmatov",y:"1928–2008",s:"a",k:"KGZ",w:[
["1928","tug","Sheker","Talas vodiysidagi Sheker qishlog'ida tug'ildi.",42.48,72.07],
["1953","tal","Frunze (Bishkek)","Qishloq xo'jaligi institutini tugatdi.",42.87,74.59],
["1956–1958","tal","Moskva","Oliy adabiyot kurslarida o'qidi; «Jamila» qissasi shu davrda yozildi.",55.76,37.62],
["2008","vaf","Nyurnberg (Germaniya)","Davolanish chog'ida vafot etdi; Bishkek yaqinidagi «Ata-Beyit»da dafn etildi.",49.45,11.08]]},
{n:"Abay Qo'nonboyev",y:"1845–1904",s:"a",k:"KAZ",w:[
["1845","tug","Chingiz tog'lari","Semey viloyatidagi Chingiz tog'larida tug'ildi.",49.2,79.0],
["1850-yillar","tal","Semey","Semey madrasasida o'qidi.",50.41,80.25],
["1904","vaf","Chingiz tog'lari","Ovulida vafot etdi.",49.2,79.05]]},
{n:"Muxtor Avezov",y:"1897–1961",s:"a",k:"KAZ",w:[
["1897","tug","Semey viloyati","Chingiz tog'lari etagida tug'ildi.",49.4,79.6],
["1928","tal","Leningrad","Leningrad universitetini tugatdi.",59.94,30.31],
["1942–1956","ijod","Olmaota","«Abay yo'li» epopeyasini yozdi.",43.24,76.89],
["1961","vaf","Moskva","Moskvada vafot etdi.",55.75,37.61]]},
{n:"Chokan Valixonov",y:"1835–1865",s:"k",k:"KAZ",w:[
["1835","tug","Qo'shmurun","Qo'shmurunda tug'ildi.",52.45,64.62],
["1847–1853","tal","Omsk","Omsk kadetlar korpusida o'qidi.",54.99,73.37],
["1858–1859","saf","Qashqar","Savdogar qiyofasida Qashqarga borib, u haqda ilmiy asar yozdi.",39.47,75.99],
["1865","vaf","Oltinemel","Yettisuvda vafot etdi.",44.1,78.4]]},
{n:"Sadriddin Ayniy",y:"1878–1954",s:"a",k:"TJK",w:[
["1878","tug","Soktare (G'ijduvon)","Buxoro viloyatida tug'ildi.",40.15,64.60],
["1890-yillar","tal","Buxoro","Buxoro madrasalarida o'qidi.",39.77,64.42],
["1920-yillar","ijod","Samarqand","Samarqandda yashab, tojik va o'zbek tillarida asarlar yozdi.",39.65,66.96],
["1954","vaf","Dushanbe","Dushanbeda vafot etdi.",38.56,68.79]]},
{n:"Maxtumquli Firog'iy",y:"1724–1807 (taxm.)",s:"a",k:"TKM",w:[
["1724 (taxm.)","tug","Hojigovshan","Atrek vodiysida tug'ildi.",37.9,55.8],
["XVIII asr","tal","Xiva va Buxoro","Xivadagi Sherg'ozixon va Buxoro madrasalarida o'qidi.",41.38,60.36],
["1807 (taxm.)","vaf","Atrek vodiysi","Vatanida vafot etdi.",37.9,55.9]]},
// ===== MILODDAN AVVALGI DAVR =====
{n:"Hammurapi",y:"mil.av. 1810–1750 (taxm.)",s:"h",k:"IRQ",w:[
["mil.av. 1792","hok","Bobil","Bobil podshosi bo'ldi va Mesopotamiyani birlashtirdi.",32.54,44.42],
["mil.av. 1754 (taxm.)","ijod","Bobil","282 moddadan iborat qonunlar to'plamini tosh ustunga o'ydirdi.",32.54,44.43],
["1901–1902","kash","Suza (Eron)","Qonunlar bitilgan ustun arxeologlar tomonidan Suzada topildi; hozir Luvr muzeyida.",32.19,48.25]]},
{n:"Imxotep",y:"mil.av. XXVII asr",s:"s",k:"EGY",w:[
["mil.av. XXVII asr","ijod","Saqqora","Fir'avn Joser uchun birinchi pog'onali piramidani loyihalashtirdi.",29.87,31.22]]},
{n:"Ramses II",y:"mil.av. 1303–1213 (taxm.)",s:"h",k:"EGY",w:[
["mil.av. 1279","hok","Pi-Ramses","Fir'avn bo'lib, Nil deltasida yangi poytaxt qurdirdi.",30.80,31.83],
["mil.av. 1274","jang","Qadesh","Xettlarga qarshi Qadesh jangida qatnashdi; keyin tarixdagi ilk tinchlik shartnomalaridan biri tuzildi.",34.56,36.52],
["mil.av. XIII asr","ijod","Abu-Simbel","Qoyaga o'yilgan ulkan Abu-Simbel ibodatxonalarini qurdirdi.",22.34,31.63],
["mil.av. 1213","vaf","Shohlar vodiysi","Vafot etib, Fiva yaqinidagi Shohlar vodiysida dafn etildi.",25.74,32.60]]},
{n:"Tutanxamon",y:"mil.av. 1341–1323 (taxm.)",s:"h",k:"EGY",w:[
["mil.av. 1332","hok","Fiva","9 yoshida fir'avn bo'ldi.",25.70,32.64],
["mil.av. 1323","vaf","Shohlar vodiysi","19 yoshlarida vafot etdi.",25.74,32.60],
["1922","kash","Shohlar vodiysi","Govard Karter deyarli talon-taroj qilinmagan maqbarasini topdi.",25.74,32.61]]},
{n:"Kir II",y:"mil.av. 600–530 (taxm.)",s:"h",k:"IRN",d:"Ahamoniylar imperiyasi asoschisi.",w:[
["mil.av. 559","hok","Anshan (Fors)","Fors podshosi bo'ldi.",29.99,52.40],
["mil.av. 550","jang","Ekbatana","Midiya podsholigini egallab, Ahamoniylar imperiyasiga asos soldi.",34.80,48.51],
["mil.av. 539","jang","Bobil","Bobilni egalladi.",32.54,44.42],
["mil.av. 530","vaf","Massagetlar yerlari","Gerodot ma'lumotiga ko'ra massagetlar malikasi To'maris bilan jangda halok bo'ldi.",41.0,61.5]]},
{n:"To'maris",y:"mil.av. VI asr",s:"h",k:"UZB",d:"Massagetlar malikasi; Gerodot ma'lumotiga ko'ra Eron shohi Kir II qo'shinini yenggan.",w:[
["mil.av. VI asr","hok","Amudaryo quyi oqimi","O'rta Osiyodagi ko'chmanchi massaget qabilalari malikasi bo'lgan.",41.5,61.0],
["mil.av. 530","jang","Massagetlar yerlari","Gerodotning yozishicha, o'g'li halok bo'lgach, Kir II qo'shinini tor-mor etdi.",41.0,61.5]]},
{n:"Shiroq",y:"mil.av. VI asr",s:"h",k:"UZB",d:"Sak cho'poni; rivoyatga ko'ra o'z yurtini qutqarish uchun dushman qo'shinini cho'lga adashtirgan.",w:[
["mil.av. 519 (taxm.)","jang","Sak cho'llari","Yunon muallifi Polien rivoyatiga ko'ra, Doro I qo'shinini suvsiz cho'lga boshlab borib, halok bo'ldi.",42.0,63.5]]},
{n:"Doro I",y:"mil.av. 550–486",s:"h",k:"IRN",d:"Ahamoniylar podshosi, imperiyani satrapliklarga bo'lgan.",w:[
["mil.av. 522","hok","Bexistun","Taxtga o'tirdi; g'alabalarini Bexistun qoyasidagi uch tilli yozuvda bitdirdi.",34.39,47.43],
["mil.av. 518","ijod","Persepol","Persepol saroy majmuasini qurdira boshladi.",29.93,52.89],
["mil.av. 490","jang","Marafon","Qo'shini Yunonistonda Marafon jangida yengildi.",38.12,23.97],
["mil.av. 486","vaf","Naqshi Rustam","Vafot etib, Persepol yaqinidagi qoya maqbarasiga dafn etildi.",29.99,52.87]]},
{n:"Spitamen",y:"mil.av. ? – 328",s:"h",k:"UZB",d:"Sug'd sarkardasi, Iskandar Zulqarnaynga qarshi kurash yetakchisi.",w:[
["mil.av. 329","jang","Marokanda (Samarqand)","Makedonlarga qarshi qo'zg'olon ko'tarib, Marokandani qamal qildi.",39.67,66.99],
["mil.av. 329","jang","Politimet (Zarafshon) daryosi","Zarafshon bo'yida makedon qo'shinini pistirmaga tushirib yengdi.",39.75,66.3],
["mil.av. 328","vaf","Sug'd va Baqtriya chegarasi","Kurashni davom ettirib, halok bo'ldi.",40.2,64.5]]},
{n:"Sokrat",y:"mil.av. 470–399",s:"i",k:"GRC",w:[
["mil.av. 470","tug","Afina","Afinada haykaltarosh oilasida tug'ildi.",37.98,23.73],
["mil.av. 432","jang","Potideya","Afina qo'shini safida jang qildi.",40.16,23.33],
["mil.av. 399","vaf","Afina","Sud hukmi bilan zahar ichib vafot etdi; ta'limoti shogirdi Platon asarlarida saqlangan.",37.97,23.72]]},
{n:"Platon",y:"mil.av. 427–347 (taxm.)",s:"i",k:"GRC",w:[
["mil.av. 427","tug","Afina","Afinada tug'ildi; Sokratning shogirdi bo'ldi.",37.98,23.73],
["mil.av. 388 (taxm.)","saf","Sirakuza","Sitsiliyaga bordi.",37.07,15.29],
["mil.av. 387","ijod","Afina Akademiyasi","Akademiyaga asos soldi — Yevropadagi ilk oliy maktablardan.",37.99,23.71],
["mil.av. 347","vaf","Afina","Afinada vafot etdi.",37.98,23.72]]},
{n:"Gippokrat",y:"mil.av. 460–370 (taxm.)",s:"i",k:"GRC",w:[
["mil.av. 460","tug","Kos oroli","Kos orolida tug'ildi.",36.89,27.29],
["mil.av. V asr","ijod","Kos","Tibbiyot maktabini rivojlantirdi; kasallikni tabiiy sabablar bilan tushuntirdi.",36.89,27.30],
["mil.av. 370 (taxm.)","vaf","Larisa","Fessaliyadagi Larisada vafot etgan.",39.64,22.42]]},
{n:"Arximed",y:"mil.av. 287–212",s:"i",k:"ITA",d:"Matematik, fizik va ixtirochi.",w:[
["mil.av. 287","tug","Sirakuza","Sitsiliyadagi Sirakuzada tug'ildi.",37.07,15.29],
["mil.av. III asr","kash","Sirakuza","Suyuqlikka botirilgan jismga ta'sir qiluvchi kuch qonunini va richag qonunini kashf etdi.",37.07,15.28],
["mil.av. 212","vaf","Sirakuza","Rimliklar shaharni egallaganda halok bo'ldi.",37.08,15.29]]},
{n:"Gannibal",y:"mil.av. 247–183",s:"h",k:"TUN",w:[
["mil.av. 247","tug","Karfagen","Karfagenda tug'ildi.",36.85,10.32],
["mil.av. 218","jang","Alp tog'lari","Qo'shini va fillari bilan Alp tog'laridan o'tib, Italiyaga bostirib kirdi.",45.2,6.8],
["mil.av. 216","jang","Kanna","Kanna jangida Rim qo'shinini tor-mor etdi.",41.31,16.13],
["mil.av. 202","jang","Zama","Zama jangida yengildi.",36.3,9.4],
["mil.av. 183","vaf","Libissa","Rimga taslim bo'lmaslik uchun o'z joniga qasd qildi.",40.80,29.43]]},
{n:"Sin Shixuandi",y:"mil.av. 259–210",s:"h",k:"CHN",w:[
["mil.av. 259","tug","Xandan","Chjao davlatida tug'ildi.",36.60,114.49],
["mil.av. 221","hok","Syanyan","Xitoyni birlashtirib, birinchi imperator bo'ldi; yozuv, o'lchov va pul birligini yagona qildi.",34.33,108.71],
["mil.av. 210","vaf","Maqbarasi (Sian yaqini)","Mamlakat bo'ylab safar chog'ida vafot etdi; Sian yaqinidagi maqbarasini minglab terrakota askarlar qo'riqlaydi.",34.38,109.27]]},
{n:"Ashoka",y:"mil.av. 304–232 (taxm.)",s:"h",k:"IND",w:[
["mil.av. 268 (taxm.)","hok","Pataliputra","Maurya imperiyasi hukmdori bo'ldi.",25.61,85.14],
["mil.av. 261","jang","Kalinga","Qonli Kalinga urushidan so'ng zo'ravonlikdan voz kechib, buddizmni qabul qildi.",20.3,85.8],
["mil.av. III asr","ijod","Sarnatx","Imperiya bo'ylab farmonlari bitilgan tosh ustunlar o'rnatdi; Sarnatx ustunidagi sherlar Hindiston gerbiga aylangan.",25.38,83.02],
["mil.av. 232","vaf","Pataliputra","Vafot etdi.",25.61,85.15]]},
// ===== DUNYO =====
{n:"Jaloliddin Rumiy",y:"1207–1273",s:"d",k:"AFG",w:[
["1207","tug","Balx","Balxda tug'ildi.",36.76,66.90],
["1210-yillar","saf","Nishopur, Bag'dod, Makka","Oilasi bilan uzoq safarga chiqdi.",36.21,58.80],
["1228","ijod","Konya","Konyaga joylashib, «Masnaviy»ni yaratdi.",37.87,32.48],
["1273","vaf","Konya","Konyada vafot etdi.",37.87,32.50]]},
{n:"Mahmud G'aznaviy",y:"971–1030",s:"h",k:"AFG",w:[
["971","tug","G'azna","G'aznada tug'ildi.",33.55,68.42],
["998","hok","G'azna","G'aznaviylar davlati hukmdori bo'ldi.",33.55,68.42],
["1025","jang","Somnat","Hindistondagi Somnat ibodatxonasiga yurish qildi.",20.89,70.40],
["1030","vaf","G'azna","G'aznada vafot etdi.",33.56,68.43]]},
{n:"Umar Xayyom",y:"1048–1131",s:"i",k:"IRN",w:[
["1048","tug","Nishopur","Nishopurda tug'ildi.",36.21,58.80],
["1074–1079","kash","Isfahon","Rasadxonada ishlab, aniq Jaloliy taqvimini tuzdi.",32.65,51.67],
["1131","vaf","Nishopur","Nishopurda vafot etdi.",36.21,58.81]]},
{n:"Abulqosim Firdavsiy",y:"940–1020 (taxm.)",s:"a",k:"IRN",w:[
["940 (taxm.)","tug","Tus","Tus yaqinida tug'ildi.",36.48,59.51],
["1010","ijod","Tus","30 yildan ortiq ishlab, «Shohnoma»ni tugatdi.",36.48,59.51],
["1020 (taxm.)","vaf","Tus","Tusda vafot etdi.",36.48,59.52]]},
{n:"Abu Homid al-G'azzoliy",y:"1058–1111",s:"d",k:"IRN",w:[
["1058","tug","Tus","Tusda tug'ildi.",36.48,59.51],
["1091","ijod","Bag'dod","Nizomiya madrasasida mudarris bo'ldi.",33.31,44.36],
["1095","saf","Damashq va Quddus","Mansabni tark etib, uzoq ziyorat va uzlatga chiqdi.",33.51,36.29],
["1111","vaf","Tus","Tusda vafot etdi.",36.48,59.52]]},
{n:"Nosiriddin Tusiy",y:"1201–1274",s:"i",k:"IRN",w:[
["1201","tug","Tus","Tusda tug'ildi.",36.48,59.51],
["1259","kash","Marog'a","Marog'a rasadxonasiga asos soldi.",37.39,46.24],
["1274","vaf","Bag'dod","Bag'dodda vafot etdi.",33.31,44.36]]},
{n:"Sa'diy Sheroziy",y:"1210–1291 (taxm.)",s:"a",k:"IRN",w:[
["1210 (taxm.)","tug","Sheroz","Sherozda tug'ildi.",29.59,52.58],
["1220-yillar","tal","Bag'dod","Nizomiya madrasasida o'qidi.",33.31,44.36],
["1257–1258","ijod","Sheroz","«Bo'ston» va «Guliston»ni yozdi.",29.62,52.56],
["1291 (taxm.)","vaf","Sheroz","Sherozda vafot etdi.",29.62,52.57]]},
{n:"Hofiz Sheroziy",y:"1325–1390 (taxm.)",s:"a",k:"IRN",w:[
["1325 (taxm.)","tug","Sheroz","Sherozda tug'ildi.",29.59,52.58],
["XIV asr","ijod","Sheroz","G'azallari «Devon»ga jamlangan.",29.62,52.56],
["1390 (taxm.)","vaf","Sheroz","Sherozda vafot etdi; maqbarasi — Hofiziya.",29.62,52.56]]},
{n:"Ar-Roziy",y:"865–925",s:"i",k:"IRN",w:[
["865","tug","Rey","Rey shahrida tug'ildi.",35.59,51.43],
["IX asr oxiri","ijod","Bag'dod","Bag'dod shifoxonasini boshqardi.",33.31,44.36],
["925","vaf","Rey","Reyda vafot etdi.",35.59,51.44]]},
{n:"Nizomiy Ganjaviy",y:"1141–1209",s:"a",k:"AZE",w:[
["1141","tug","Ganja","Ganjada tug'ildi.",40.68,46.36],
["1170–1200-yillar","ijod","Ganja","«Xamsa»ni yaratdi.",40.68,46.37],
["1209","vaf","Ganja","Ganjada vafot etdi.",40.69,46.37]]},
{n:"Muhammad Fuzuliy",y:"1494–1556",s:"a",k:"AZE",w:[
["1494 (taxm.)","tug","Karbalo","Iroqning Karbalo shahrida tug'ilgan deb hisoblanadi.",32.62,44.03],
["XVI asr","ijod","Bag'dod","«Layli va Majnun» dostonini yozdi.",33.31,44.36],
["1556","vaf","Karbalo","Vabodan vafot etdi.",32.62,44.03]]},
{n:"Gerodot",y:"mil.av. 484–425 (taxm.)",s:"i",k:"TUR",w:[
["mil.av. 484","tug","Galikarnas (Bodrum)","Galikarnasda tug'ildi.",37.04,27.42],
["mil.av. V asr","saf","Misr","Misr va boshqa yurtlarda sayohat qilib, «Tarix» uchun ma'lumot to'pladi.",30.04,31.24],
["mil.av. V asr","ijod","Afina","Afinada asarini o'qib berdi.",37.98,23.73],
["mil.av. 425 (taxm.)","vaf","Furiy (Italiya)","Italiyadagi Furiy shahrida vafot etgan.",39.71,16.50]]},
{n:"Piri Rays",y:"1470–1553 (taxm.)",s:"k",k:"TUR",w:[
["1470 (taxm.)","tug","Gelibolu","Gelibolu (Gallipoli)da tug'ildi.",40.41,26.67],
["1513","kash","Gelibolu","Mashhur dunyo xaritasini chizdi; unda Amerika qirg'oqlari ham bor.",40.41,26.67],
["1553","vaf","Qohira","Qohirada vafot etdi.",30.04,31.24]]},
{n:"Sulaymon Qonuniy",y:"1494–1566",s:"h",k:"TUR",w:[
["1494","tug","Trabzon","Trabzonda tug'ildi.",41.00,39.72],
["1520","hok","Istanbul","Usmonlilar sultoni bo'ldi; qonunlari uchun «Qonuniy» deb atalgan.",41.01,28.98],
["1526","jang","Mohach","Mohach jangida Vengriya qirolini yengdi.",45.94,18.68],
["1566","vaf","Sigetvar","Sigetvar qal'asi qamali paytida vafot etdi.",46.05,17.80]]},
{n:"Sulton Mehmed II Fotih",y:"1432–1481",s:"h",k:"TUR",w:[
["1432","tug","Edirne","Edirneda tug'ildi.",41.68,26.56],
["1453","jang","Konstantinopol","Konstantinopolni fath etib, Usmonlilar poytaxtiga aylantirdi.",41.01,28.98],
["1481","vaf","Gebze","Yurish chog'ida vafot etdi.",40.80,29.43]]},
{n:"Me'mor Sinon",y:"1490–1588 (taxm.)",s:"s",k:"TUR",w:[
["1490 (taxm.)","tug","Ag'irnas (Kayseri)","Kayseri yaqinida tug'ildi.",38.78,35.50],
["1550–1557","ijod","Istanbul","Sulaymoniya masjidini qurdi.",41.016,28.964],
["1569–1575","ijod","Edirne","O'z «ustalik asari» deb atagan Salimiya masjidini qurdi.",41.678,26.559],
["1588","vaf","Istanbul","Istanbulda vafot etdi.",41.02,28.96]]},
{n:"Mustafo Kamol Otaturk",y:"1881–1938",s:"j",k:"TUR",w:[
["1881","tug","Saloniki","Saloniki (hozirgi Gretsiya)da tug'ildi.",40.64,22.94],
["1915","jang","Gelibolu","Gelibolu janglarida qo'mondon sifatida dong taratdi.",40.23,26.28],
["1923","hok","Anqara","Turkiya Respublikasini e'lon qilib, birinchi prezident bo'ldi.",39.93,32.86],
["1938","vaf","Istanbul","Istanbuldagi Do'lmabog'cha saroyida vafot etdi.",41.04,29.00]]},
{n:"Konfutsiy",y:"mil.av. 551–479",s:"i",k:"CHN",w:[
["mil.av. 551","tug","Syuyfu (Lu davlati)","Lu davlatida tug'ildi.",35.60,116.99],
["mil.av. 497–484","saf","Xitoy davlatlari","Shogirdlari bilan turli davlatlarni kezib, hukmdorlarga maslahat berdi.",34.75,113.62],
["mil.av. 479","vaf","Syuyfu","Vatanida vafot etdi.",35.60,117.0]]},
{n:"Chjan Szyan",y:"mil.av. II asr",s:"k",k:"CHN",w:[
["mil.av. 138","saf","Chan'an","Imperator topshirig'i bilan G'arbga elchi bo'lib jo'nadi.",34.34,108.94],
["mil.av. 129 (taxm.)","kash","Farg'ona (Dovon)","Xunnlar asirligidan qochib, Farg'ona vodiysiga yetib keldi.",40.6,71.5],
["mil.av. 128 (taxm.)","saf","Baqtriya","Amudaryo bo'yidagi yerlarni ko'rib, ular haqda imperatorga hisobot yozdi.",36.76,66.90],
["mil.av. 126","ijod","Chan'an","Qaytib keldi; uning ma'lumotlari Buyuk Ipak yo'li ochilishiga turtki bo'ldi.",34.34,108.94]]},
{n:"Chjen Xe",y:"1371–1433 (taxm.)",s:"k",k:"CHN",w:[
["1371","tug","Kunyan (Yunnan)","Yunnanda tug'ildi.",24.67,102.60],
["1405","saf","Nankin","Birinchi katta dengiz safariga chiqdi.",32.06,118.80],
["1418 (taxm.)","kash","Malindi (Afrika)","Floti Sharqiy Afrika qirg'oqlarigacha yetib bordi.",-3.22,40.12],
["1433 (taxm.)","vaf","Kalikut","Yettinchi safar chog'ida vafot etgan.",11.25,75.78]]},
{n:"Chingizxon",y:"1162–1227 (taxm.)",s:"h",k:"MNG",w:[
["1162 (taxm.)","tug","Onon daryosi bo'yi","Mo'g'ul dashtlarida tug'ildi.",48.9,110.9],
["1206","hok","Onon qurultoyi","Qurultoyda butun mo'g'ullarning xoni deb e'lon qilindi.",48.5,110.0],
["1219–1220","jang","O'tror","Xorazmshohlar davlatiga yurish O'tror qamalidan boshlandi.",42.85,68.30],
["1220","jang","Buxoro va Samarqand","Movarounnahrning yirik shaharlarini egalladi.",39.77,64.42],
["1227","vaf","G'arbiy Sya","Tangutlarga qarshi yurishda vafot etdi.",36.0,106.3]]},
{n:"Xubilayxon",y:"1215–1294",s:"h",k:"MNG",w:[
["1260","hok","Shandu","Qurultoyda xoqon deb e'lon qilindi.",42.36,116.18],
["1272","hok","Xonbaliq (Pekin)","Xonbaliqni poytaxt qildi; Yuan sulolasiga asos soldi.",39.90,116.40],
["1294","vaf","Xonbaliq","Xonbaliqda vafot etdi.",39.91,116.39]]},
{n:"Tokugava Iyeyasu",y:"1543–1616",s:"h",k:"JPN",w:[
["1543","tug","Okazaki","Okazakida tug'ildi.",34.95,137.17],
["1600","jang","Sekigaxara","Sekigaxara jangida g'alaba qozondi.",35.37,136.47],
["1603","hok","Edo (Tokio)","Syogun bo'ldi; Edo Yaponiyaning siyosiy markaziga aylandi.",35.68,139.69],
["1616","vaf","Sunpu","Sunpu (Sidzuoka)da vafot etdi.",34.98,138.38]]},
{n:"Mahatma Gandi",y:"1869–1948",s:"j",k:"IND",w:[
["1869","tug","Porbandar","Porbandarda tug'ildi.",21.64,69.60],
["1888–1891","tal","London","Huquqshunoslikni o'qidi.",51.51,-0.13],
["1893","ijod","Durban (Janubiy Afrika)","Kamsitishga qarshi kurashni boshladi.",-29.86,31.03],
["1917","ijod","Ahmadobod","Sabarmati ashramiga asos soldi.",23.06,72.58],
["1930","saf","Dandi","Mashhur «Tuz yurishi»ni o'tkazdi.",20.89,72.80],
["1948","vaf","Dehli","Dehlida o'ldirildi.",28.61,77.21]]},
{n:"Rabindranat Tagor",y:"1861–1941",s:"a",k:"IND",w:[
["1861","tug","Kalkutta","Kalkuttada tug'ildi.",22.57,88.36],
["1901","ijod","Shantiniketan","Maktab ochdi, keyinchalik u universitetga aylandi.",23.68,87.68],
["1913","kash","Kalkutta","Nobel mukofotini olgan birinchi osiyolik bo'ldi.",22.57,88.36],
["1941","vaf","Kalkutta","Kalkuttada vafot etdi.",22.58,88.35]]},
{n:"Muhammad Iqbol",y:"1877–1938",s:"a",k:"PAK",w:[
["1877","tug","Siyalkot","Siyalkotda tug'ildi.",32.49,74.53],
["1905–1907","tal","Kembrij va Myunxen","Angliya va Germaniyada falsafa bo'yicha tahsil oldi.",48.14,11.58],
["1938","vaf","Lahor","Lahorda vafot etdi.",31.55,74.34]]},
{n:"Siddxartxa Gautama (Budda)",y:"mil.av. VI–V asr",s:"d",k:"NPL",w:[
["mil.av. VI–V asr","tug","Lumbini","Lumbinida tug'ildi.",27.47,83.28],
["—","kash","Bodx-Gaya","Daraxt ostida «ma'rifatga erishdi».",24.70,84.99],
["—","ijod","Sarnatx","Birinchi va'zini o'qidi.",25.38,83.02],
["—","vaf","Kushinagar","Kushinagarda vafot etdi.",26.74,83.89]]},
{n:"Tenzing Norgey",y:"1914–1986",s:"k",k:"NPL",w:[
["1953","kash","Everest","29-may kuni Edmund Xillari bilan Everest cho'qqisiga birinchi bo'lib chiqdi.",27.99,86.93],
["1954","ijod","Darjiling","Himolay alpinizm institutida yo'riqchi bo'ldi.",27.04,88.26],
["1986","vaf","Darjiling","Darjilingda vafot etdi.",27.04,88.27]]},
{n:"Edmund Xillari",y:"1919–2008",s:"k",k:"NZL",w:[
["1919","tug","Oklend","Oklendda tug'ildi.",-36.85,174.76],
["1953","kash","Everest","Tenzing Norgey bilan Everestni birinchi bo'lib zabt etdi.",27.99,86.93],
["1958","kash","Janubiy qutb","Transantarktika ekspeditsiyasida traktorlarda Janubiy qutbga yetib bordi.",-89.9,0],
["2008","vaf","Oklend","Oklendda vafot etdi.",-36.86,174.77]]},
{n:"Ibn al-Haysam",y:"965–1040",s:"i",k:"IRQ",w:[
["965","tug","Basra","Basrada tug'ildi.",30.51,47.81],
["XI asr","kash","Qohira","«Optika kitobi»ni yozdi — ko'rish va yorug'lik haqidagi ta'limotga asos soldi.",30.04,31.24],
["1040","vaf","Qohira","Qohirada vafot etdi.",30.05,31.25]]},
{n:"Kleopatra VII",y:"mil.av. 69–30",s:"h",k:"EGY",w:[
["mil.av. 69","tug","Iskandariya","Iskandariyada tug'ildi.",31.20,29.92],
["mil.av. 46","saf","Rim","Yuliy Sezar taklifi bilan Rimga bordi.",41.90,12.50],
["mil.av. 31","jang","Aktium","Mark Antoniy bilan birga Aktium dengiz jangida yengildi.",38.95,20.75],
["mil.av. 30","vaf","Iskandariya","Iskandariyada vafot etdi.",31.21,29.91]]},
{n:"Eratosfen",y:"mil.av. 276–194 (taxm.)",s:"i",k:"LBY",w:[
["mil.av. 276","tug","Kirena","Kirenada (hozirgi Liviya) tug'ildi.",32.82,21.86],
["mil.av. III asr","tal","Afina","Afinada tahsil oldi.",37.98,23.73],
["mil.av. 240 (taxm.)","kash","Iskandariya","Kutubxona boshlig'i bo'lib, Siena va Iskandariyadagi soyalar orqali Yer aylanasini o'lchadi.",31.20,29.92],
["mil.av. 194","vaf","Iskandariya","Iskandariyada vafot etdi.",31.21,29.91]]},
{n:"Ibn Xaldun",y:"1332–1406",s:"i",k:"TUN",w:[
["1332","tug","Tunis","Tunisda tug'ildi.",36.80,10.18],
["1375–1378","ijod","Qal'at ibn Salama (Jazoir)","«Muqaddima»ni yozdi.",35.07,1.05],
["1382","hok","Qohira","Qohirada qozi va mudarris bo'ldi.",30.04,31.24],
["1401","saf","Damashq","Damashq yonida Amir Temur bilan uchrashdi.",33.51,36.29],
["1406","vaf","Qohira","Qohirada vafot etdi.",30.05,31.25]]},
{n:"Ibn Battuta",y:"1304–1369 (taxm.)",s:"k",k:"MAR",w:[
["1304","tug","Tanja","Tanjada tug'ildi.",35.77,-5.80],
["1326","saf","Makka","Haj safari bilan uzoq sayohatini boshladi.",21.42,39.83],
["1333","saf","Xorazm va Buxoro","Urganch, Buxoro va Samarqandda bo'ldi.",42.33,59.15],
["1334–1342","hok","Dehli","Dehli sultoni xizmatida qozi bo'ldi.",28.61,77.21],
["1345 (taxm.)","saf","Xitoy","Xitoy port shaharlarigacha yetib bordi.",24.87,118.68],
["1355","ijod","Fes","Sayohatlarini «Rihla» kitobi sifatida yozdirdi.",34.03,-5.00]]},
{n:"Mansa Muso",y:"1280–1337 (taxm.)",s:"h",k:"MLI",w:[
["1324","saf","Qohira","Hajga ketayotib Qohiraga shunchalik ko'p oltin olib keldiki, oltin narxi tushib ketdi.",30.04,31.24],
["1324","saf","Makka","Haj ziyoratini ado etdi.",21.42,39.83],
["1327 (taxm.)","ijod","Timbuktu","Qaytgach, Timbuktuda Jingereber masjidini qurdirdi.",16.77,-3.01]]},
{n:"Nelson Mandela",y:"1918–2013",s:"j",k:"ZAF",w:[
["1918","tug","Mvezo","Mvezo qishlog'ida tug'ildi.",-31.95,28.50],
["1940-yillar","ijod","Yoxannesburg","Huquqshunos va aparteidga qarshi kurashchi bo'ldi.",-26.20,28.05],
["1964–1982","saf","Robben oroli","27 yillik qamoqning 18 yilini shu orolda o'tkazdi.",-33.81,18.37],
["1994","hok","Pretoriya","Janubiy Afrikaning birinchi qora tanli prezidenti bo'ldi.",-25.75,28.19],
["2013","vaf","Yoxannesburg","Yoxannesburgda vafot etdi.",-26.21,28.04]]},
{n:"Pifagor",y:"mil.av. 570–495 (taxm.)",s:"i",k:"GRC",w:[
["mil.av. 570","tug","Samos","Samos orolida tug'ildi.",37.75,26.98],
["mil.av. 530 (taxm.)","ijod","Kroton (Italiya)","Krotonda maktab ochdi.",39.08,17.12],
["mil.av. 495 (taxm.)","vaf","Metapont","Metapontda vafot etgan.",40.38,16.82]]},
{n:"Arastu (Aristotel)",y:"mil.av. 384–322",s:"i",k:"GRC",w:[
["mil.av. 384","tug","Stagira","Stagirada tug'ildi.",40.53,23.75],
["mil.av. 367","tal","Afina","Platon akademiyasida 20 yil o'qidi.",37.99,23.71],
["mil.av. 343","ijod","Mieza (Makedoniya)","Yosh Iskandarning ustozi bo'ldi.",40.64,22.12],
["mil.av. 335","ijod","Afina","Litsey maktabiga asos soldi.",37.97,23.74],
["mil.av. 322","vaf","Xalkida","Xalkidada vafot etdi.",38.46,23.60]]},
{n:"Iskandar Zulqarnayn",y:"mil.av. 356–323",s:"h",k:"GRC",w:[
["mil.av. 356","tug","Pella","Makedoniya poytaxti Pellada tug'ildi.",40.76,22.52],
["mil.av. 331","jang","Gavgamela","Gavgamela jangida Eron podshosi Doro III ni yengdi.",36.36,43.25],
["mil.av. 329","jang","Marokanda (Samarqand)","Sug'diyonani egalladi; Spitamen qo'zg'oloniga duch keldi.",39.67,66.99],
["mil.av. 326","jang","Gidasp daryosi","Hindistonda Por podshoni yengdi.",32.93,73.73],
["mil.av. 323","vaf","Bobil","Bobilda vafot etdi.",32.54,44.42]]},
{n:"Yuliy Sezar",y:"mil.av. 100–44",s:"h",k:"ITA",w:[
["mil.av. 100","tug","Rim","Rimda tug'ildi.",41.90,12.50],
["mil.av. 52","jang","Aleziya (Galliya)","Galliyani bosib olishni yakunladi.",47.54,4.50],
["mil.av. 49","jang","Rubikon","«Taqdir hal bo'ldi» deb Rubikon daryosidan o'tib, fuqarolar urushini boshladi.",44.07,12.40],
["mil.av. 44","vaf","Rim","Senatda suiqasd natijasida o'ldirildi.",41.89,12.47]]},
{n:"Marko Polo",y:"1254–1324",s:"k",k:"ITA",w:[
["1254","tug","Venetsiya","Venetsiyada savdogar oilasida tug'ildi.",45.44,12.32],
["1271–1274","saf","Ipak yo'li (Qashqar)","Otasi va amakisi bilan Ipak yo'li bo'ylab Sharqqa yo'l oldi.",39.47,75.99],
["1275 (taxm.)","hok","Xubilayxon saroyi","Xubilayxon xizmatida 17 yil yashadi.",39.90,116.40],
["1298","ijod","Genuya","Asirlikda sayohatlari haqidagi kitobini yozdirdi.",44.41,8.93],
["1324","vaf","Venetsiya","Venetsiyada vafot etdi.",45.44,12.33]]},
{n:"Xristofor Kolumb",y:"1451–1506",s:"k",k:"ITA",w:[
["1451","tug","Genuya","Genuyada tug'ildi.",44.41,8.93],
["1492","saf","Palos (Ispaniya)","Hindistonga g'arbiy yo'l izlab uchta kemada suzib ketdi.",37.23,-6.89],
["1492","kash","Bagama orollari","12-oktabrda Yangi Dunyo qirg'og'iga yetib keldi.",24.05,-74.48],
["1506","vaf","Valyadolid","Ispaniyada vafot etdi.",41.65,-4.72]]},
{n:"Amerigo Vespuchchi",y:"1454–1512",s:"k",k:"ITA",w:[
["1454","tug","Florensiya","Florensiyada tug'ildi.",43.77,11.26],
["1501–1502","kash","Braziliya qirg'oqlari","Kashf etilgan yerlar yangi qit'a ekanini aytdi; Amerika uning nomi bilan atalgan.",-8.0,-35.0],
["1512","vaf","Sevilya","Sevilyada vafot etdi.",37.39,-5.98]]},
{n:"Leonardo da Vinchi",y:"1452–1519",s:"s",k:"ITA",w:[
["1452","tug","Vinchi","Florensiya yaqinidagi Vinchida tug'ildi.",43.79,10.92],
["1470-yillar","tal","Florensiya","Verrokkio ustaxonasida rassomlikni o'rgandi.",43.77,11.26],
["1495–1498","ijod","Milan","«So'nggi kechlik» devoriy suratini chizdi.",45.47,9.17],
["1519","vaf","Amboaz (Fransiya)","Fransiya qiroli taklifi bilan ko'chib borgan Amboazda vafot etdi.",47.41,0.98]]},
{n:"Mikelanjelo",y:"1475–1564",s:"s",k:"ITA",w:[
["1475","tug","Kaprese","Kapreseda tug'ildi.",43.64,11.98],
["1501–1504","ijod","Florensiya","«Dovud» haykalini yaratdi.",43.78,11.26],
["1508–1512","ijod","Rim (Vatikan)","Sikstin kapellasi shiftini bo'yadi.",41.90,12.45],
["1564","vaf","Rim","Rimda vafot etdi.",41.90,12.48]]},
{n:"Galileo Galiley",y:"1564–1642",s:"i",k:"ITA",w:[
["1564","tug","Piza","Pizada tug'ildi.",43.72,10.40],
["1609–1610","kash","Padua","Teleskop yasab, Yupiter yo'ldoshlarini kashf etdi.",45.41,11.88],
["1610-yildan","ijod","Florensiya","Toskana gersogi saroyi matematigi bo'ldi.",43.77,11.25],
["1642","vaf","Archetri","Florensiya yaqinidagi uyida vafot etdi.",43.75,11.25]]},
{n:"Napoleon Bonapart",y:"1769–1821",s:"h",k:"FRA",w:[
["1769","tug","Ayachcho (Korsika)","Korsika orolida tug'ildi.",41.92,8.74],
["1804","hok","Parij","Fransuzlar imperatori bo'ldi.",48.86,2.35],
["1805","jang","Austerlis","Austerlis jangida g'alaba qozondi.",49.13,16.76],
["1812","jang","Moskva","Rossiyaga yurishi mag'lubiyat bilan tugadi.",55.76,37.62],
["1815","jang","Vaterloo","Vaterloo jangida yengildi.",50.68,4.41],
["1821","vaf","Muqaddas Yelena oroli","Surgunda vafot etdi.",-15.96,-5.71]]},
{n:"Viktor Gyugo",y:"1802–1885",s:"a",k:"FRA",w:[
["1802","tug","Bezanson","Bezansonda tug'ildi.",47.24,6.02],
["1855–1870","ijod","Gernsi oroli","Surgunda yashab, «Bechoralar»ni tugatdi (1862).",49.45,-2.54],
["1885","vaf","Parij","Parijda vafot etdi; Panteonda dafn etilgan.",48.85,2.35]]},
{n:"Lui Paster",y:"1822–1895",s:"i",k:"FRA",w:[
["1822","tug","Dol","Dol shahrida tug'ildi.",47.09,5.49],
["1854","ijod","Lill","Lill universitetida fakultet dekani bo'ldi; bijg'ish jarayonini o'rgandi.",50.63,3.06],
["1885","kash","Parij","Quturishga qarshi vaksinani birinchi marta insonda qo'lladi.",48.84,2.31],
["1895","vaf","Parij yaqini","Parij yaqinida vafot etdi.",48.83,2.17]]},
{n:"Jyul Vern",y:"1828–1905",s:"a",k:"FRA",w:[
["1828","tug","Nant","Nantda tug'ildi.",47.22,-1.55],
["1860–1870-yillar","ijod","Parij","Sarguzasht romanlari, jumladan «Suv ostida 20 ming lyo»ni yozdi.",48.86,2.35],
["1905","vaf","Amyen","Amyenda vafot etdi.",49.89,2.30]]},
{n:"Iogann Gutenberg",y:"1400–1468 (taxm.)",s:"i",k:"DEU",w:[
["1400 (taxm.)","tug","Mayns","Maynsda tug'ildi.",50.00,8.27],
["1440 (taxm.)","ijod","Strasburg","Kitob bosish usuli ustida ish boshladi.",48.58,7.75],
["1455 (taxm.)","kash","Mayns","Mashhur «Gutenberg Bibliyasi»ni chop etdi.",50.00,8.27],
["1468","vaf","Mayns","Maynsda vafot etdi.",50.00,8.28]]},
{n:"Iogann Sebastyan Bax",y:"1685–1750",s:"s",k:"DEU",w:[
["1685","tug","Ayzenax","Ayzenaxda tug'ildi.",50.97,10.32],
["1723–1750","ijod","Leyptsig","Avliyo Foma cherkovi kantori bo'lib, yuzlab asarlar yozdi.",51.34,12.37],
["1750","vaf","Leyptsig","Leyptsigda vafot etdi.",51.34,12.38]]},
{n:"Iogann Volfgang Gyote",y:"1749–1832",s:"a",k:"DEU",w:[
["1749","tug","Frankfurt","Frankfurtda tug'ildi.",50.11,8.68],
["1786–1788","saf","Italiya","Italiyaga sayohat qilib, «Italiya safari» kitobini yozdi.",41.90,12.50],
["1775–1832","ijod","Veymar","Veymarda yashab, «Faust»ni yaratdi.",50.98,11.33],
["1832","vaf","Veymar","Veymarda vafot etdi.",50.98,11.32]]},
{n:"Aleksandr fon Gumboldt",y:"1769–1859",s:"k",k:"DEU",w:[
["1769","tug","Berlin","Berlinda tug'ildi.",52.52,13.40],
["1799","saf","Kumana (Venesuela)","Janubiy Amerika bo'ylab besh yillik ekspeditsiyasini boshladi.",10.46,-64.17],
["1802","kash","Chimboraso","O'sha davr uchun rekord balandlikka ko'tarildi.",-1.47,-78.82],
["1829","saf","Oltoy","Rossiya bo'ylab ekspeditsiyada Ural va Oltoyni o'rgandi.",50.0,83.0],
["1859","vaf","Berlin","Berlinda vafot etdi; «Kosmos» asari tugallanmay qoldi.",52.52,13.39]]},
{n:"Lyudvig van Betxoven",y:"1770–1827",s:"s",k:"DEU",w:[
["1770","tug","Bonn","Bonnda tug'ildi.",50.74,7.10],
["1792","ijod","Vena","Venaga ko'chib, umrining oxirigacha shu yerda ijod qildi; 9 ta simfoniya yaratdi.",48.21,16.37],
["1827","vaf","Vena","Venada vafot etdi.",48.21,16.36]]},
{n:"Albert Eynshteyn",y:"1879–1955",s:"i",k:"DEU",w:[
["1879","tug","Ulm","Ulmda tug'ildi.",48.40,9.99],
["1896–1900","tal","Syurix","Syurix politexnikumida o'qidi.",47.38,8.55],
["1905","kash","Bern","Patent idorasida ishlab, maxsus nisbiylik nazariyasini e'lon qildi.",46.95,7.45],
["1914–1932","ijod","Berlin","Berlinda umumiy nisbiylik nazariyasini yaratdi; 1921-yil uchun Nobel mukofotini oldi.",52.52,13.40],
["1933–1955","ijod","Prinston (AQSh)","Natsistlar hokimiyatga kelgach, AQShga ko'chib ketdi.",40.35,-74.66],
["1955","vaf","Prinston","Prinstonda vafot etdi.",40.35,-74.65]]},
{n:"Uilyam Shekspir",y:"1564–1616",s:"a",k:"GBR",w:[
["1564","tug","Stratford-on-Eyvon","Stratfordda tug'ildi.",52.19,-1.71],
["1599","ijod","London","«Globus» teatrida asarlari sahnalashtirildi.",51.51,-0.10],
["1616","vaf","Stratford-on-Eyvon","Vatanida vafot etdi.",52.19,-1.70]]},
{n:"Isaak Nyuton",y:"1643–1727",s:"i",k:"GBR",w:[
["1643","tug","Vulstorp","Vulstorp qishlog'ida tug'ildi.",52.81,-0.63],
["1661","tal","Kembrij","Kembrij universitetiga o'qishga kirdi.",52.21,0.12],
["1687","kash","Kembrij","«Natural falsafaning matematik asoslari»ni nashr etdi.",52.21,0.11],
["1727","vaf","London","Londonda vafot etdi.",51.50,-0.19]]},
{n:"Jeyms Kuk",y:"1728–1779",s:"k",k:"GBR",w:[
["1728","tug","Marton","Martonda tug'ildi.",54.54,-1.21],
["1769","kash","Yangi Zelandiya","Yangi Zelandiya qirg'oqlarini to'liq xaritaga tushirdi.",-41.0,174.0],
["1770","kash","Botani ko'rfazi","Avstraliyaning sharqiy qirg'og'iga yetib bordi.",-34.0,151.18],
["1779","vaf","Gavayi orollari","Gavayida mahalliy aholi bilan to'qnashuvda halok bo'ldi.",19.48,-155.93]]},
{n:"Charlz Darvin",y:"1809–1882",s:"i",k:"GBR",w:[
["1809","tug","Shrusberi","Shrusberida tug'ildi.",52.71,-2.75],
["1825–1831","tal","Edinburg va Kembrij","Tibbiyot, so'ng ilohiyotni o'qidi.",52.21,0.12],
["1835","kash","Galapagos orollari","«Bigl» kemasidagi sayohatda orollar hayvonlarini o'rgandi.",-0.9,-89.6],
["1859","ijod","Daun (Kent)","«Turlarning kelib chiqishi» kitobini nashr etdi.",51.33,0.05],
["1882","vaf","Daun","Uyida vafot etdi.",51.33,0.06]]},
{n:"Alan Tyuring",y:"1912–1954",s:"i",k:"GBR",w:[
["1912","tug","London","Londonda tug'ildi.",51.51,-0.13],
["1931–1936","tal","Kembrij","Kembrijda o'qib, «Tyuring mashinasi» g'oyasini yaratdi.",52.21,0.12],
["1939–1945","kash","Bletchli-Park","Nemis «Enigma» shifrini ochishda yetakchi rol o'ynadi.",52.00,-0.74],
["1954","vaf","Uilmslou","Uilmslouda vafot etdi.",53.33,-2.23]]},
{n:"Al-Idrisiy",y:"1100–1165",s:"k",k:"ESP",w:[
["1100","tug","Seuta","Seutada tug'ildi.",35.89,-5.32],
["XII asr","tal","Kordova","Kordovada tahsil oldi.",37.88,-4.78],
["1154","kash","Palermo","Sitsiliya qiroli Rojer II uchun mashhur dunyo xaritasi va geografiya kitobini tuzdi.",38.12,13.36]]},
{n:"Ibn Rushd (Averroes)",y:"1126–1198",s:"i",k:"ESP",w:[
["1126","tug","Kordova","Kordovada tug'ildi.",37.88,-4.78],
["1169","hok","Sevilya","Sevilyada qozi bo'ldi; Arastu asarlariga sharhlar yoza boshladi.",37.39,-5.98],
["1182","hok","Marrakesh","Al-Muvahhidlar saroyida tabib bo'ldi.",31.63,-8.00],
["1198","vaf","Marrakesh","Marrakeshda vafot etdi.",31.63,-7.99]]},
{n:"Migel de Servantes",y:"1547–1616",s:"a",k:"ESP",w:[
["1547","tug","Alkala-de-Enares","Alkala-de-Enaresda tug'ildi.",40.48,-3.36],
["1571","jang","Lepanto","Lepanto dengiz jangida qatnashib, chap qo'lidan yaralandi.",38.3,21.1],
["1575–1580","saf","Jazoir","Besh yil asirlikda bo'ldi.",36.75,3.06],
["1605","ijod","Madrid","«Don Kixot»ning birinchi qismi nashr etildi.",40.42,-3.70],
["1616","vaf","Madrid","Madridda vafot etdi.",40.41,-3.70]]},
{n:"Vasko da Gama",y:"1460–1524 (taxm.)",s:"k",k:"PRT",w:[
["1460 (taxm.)","tug","Sines","Sinesda tug'ildi.",37.96,-8.87],
["1497","saf","Lissabon","Hindistonga dengiz yo'lini izlab suzib ketdi.",38.70,-9.21],
["1498","kash","Kalikut","Afrikani aylanib o'tib Hindistonga yetib keldi.",11.25,75.78],
["1524","vaf","Koxin","Hindiston noibi sifatida Koxinda vafot etdi.",9.93,76.27]]},
{n:"Fernan Magellan",y:"1480–1521 (taxm.)",s:"k",k:"PRT",w:[
["1519","saf","San-Lukar","Ispaniya bayrog'i ostida besh kemada jo'nab ketdi.",36.78,-6.35],
["1520","kash","Magellan bo'g'ozi","Janubiy Amerikaning janubidagi bo'g'ozdan o'tib, Tinch okeaniga chiqdi.",-53.5,-70.9],
["1521","vaf","Maktan oroli","Filippinda mahalliy aholi bilan jangda halok bo'ldi; ekspeditsiya 1522-yilda dunyoni aylanib qaytdi.",10.31,124.0]]},
{n:"Abel Tasman",y:"1603–1659",s:"k",k:"NLD",w:[
["1603","tug","Lutegast","Niderlandiyada tug'ildi.",53.23,6.33],
["1642","kash","Tasmaniya","Tasmaniya orolini kashf etdi.",-42.8,147.3],
["1642","kash","Yangi Zelandiya","Yangi Zelandiyaga yetib borgan birinchi yevropalik bo'ldi.",-40.8,172.6],
["1659","vaf","Bataviya (Jakarta)","Bataviyada vafot etdi.",-6.13,106.81]]},
{n:"Gerard Merkator",y:"1512–1594",s:"k",k:"BEL",w:[
["1512","tug","Rupelmonde","Rupelmondeda tug'ildi.",51.13,4.29],
["1530-yillar","tal","Leven","Leven universitetida matematika va geografiyani o'rgandi.",50.88,4.70],
["1569","kash","Duysburg","Mashhur proyeksiyadagi dunyo xaritasini nashr etdi.",51.43,6.76],
["1594","vaf","Duysburg","Duysburgda vafot etdi.",51.43,6.77]]},
{n:"Volfgang Amadey Motsart",y:"1756–1791",s:"s",k:"AUT",w:[
["1756","tug","Zalsburg","Zalsburgda tug'ildi.",47.80,13.04],
["1762–1773","saf","Yevropa saroylari","Bolaligida Myunxen, Parij, London va Italiyada konsertlar berdi.",48.86,2.35],
["1781","ijod","Vena","Venaga ko'chib, «Sehrli nay» kabi operalarni yaratdi.",48.21,16.37],
["1791","vaf","Vena","35 yoshida Venada vafot etdi.",48.21,16.38]]},
{n:"Nikolay Kopernik",y:"1473–1543",s:"i",k:"POL",w:[
["1473","tug","Torun","Torunda tug'ildi.",53.01,18.60],
["1491","tal","Krakov","Krakov universitetida o'qidi.",50.06,19.94],
["1496","tal","Bolonya","Italiyada huquq va astronomiyani o'rgandi.",44.49,11.34],
["1543","kash","Frombork","«Osmon sferalarining aylanishi haqida» kitobi nashr etildi va shu yili vafot etdi.",54.36,19.68]]},
{n:"Mariya Sklodovska-Kyuri",y:"1867–1934",s:"i",k:"POL",w:[
["1867","tug","Varshava","Varshavada tug'ildi.",52.23,21.01],
["1891","tal","Parij","Sorbonnada o'qishni boshladi.",48.85,2.34],
["1898","kash","Parij","Poloniy va radiy elementlarini kashf etdi; 1903 va 1911-yillarda Nobel mukofotini oldi.",48.84,2.34],
["1934","vaf","Passi (Fransiya)","Fransiya Alp tog'laridagi sanatoriyda vafot etdi.",45.93,6.69]]},
{n:"Armin Vamberi",y:"1832–1913",s:"k",k:"HUN",w:[
["1832","tug","Svyati-Yur","Svyati-Yurda (hozirgi Slovakiya) tug'ildi.",48.25,17.20],
["1857","saf","Istanbul","Istanbulda yashab, turkiy tillarni o'rgandi.",41.01,28.98],
["1863","saf","Xiva","Darvesh qiyofasida Xivaga yetib keldi.",41.38,60.36],
["1863","saf","Buxoro va Samarqand","Buxoro va Samarqandda bo'lib, ular haqida mashhur kitob yozdi.",39.65,66.96],
["1913","vaf","Budapesht","Budapesht universiteti professori sifatida vafot etdi.",47.50,19.04]]},
{n:"Nikola Tesla",y:"1856–1943",s:"i",k:"HRV",w:[
["1856","tug","Smilyan","Smilyanda tug'ildi.",44.57,15.32],
["1875","tal","Grats","Grats politexnikasida o'qidi.",47.07,15.44],
["1884","ijod","Nyu-York","AQShga ko'chib, o'zgaruvchan tok tizimlarini yaratdi.",40.71,-74.01],
["1943","vaf","Nyu-York","Nyu-Yorkdagi mehmonxonada vafot etdi.",40.75,-73.99]]},
{n:"Alfred Nobel",y:"1833–1896",s:"i",k:"SWE",w:[
["1833","tug","Stokgolm","Stokgolmda tug'ildi.",59.33,18.07],
["1867","kash","Gamburg yaqini","Dinamitni patentladi.",53.43,10.40],
["1895","ijod","Parij","Vasiyatnomasida Nobel mukofotini ta'sis etdi.",48.86,2.35],
["1896","vaf","San-Remo","San-Remoda vafot etdi.",43.82,7.78]]},
{n:"Fritof Nansen",y:"1861–1930",s:"k",k:"NOR",w:[
["1861","tug","Xristianiya (Oslo)","Oslo yaqinida tug'ildi.",59.91,10.75],
["1888","kash","Grenlandiya","Grenlandiyani chang'ida birinchi bo'lib kesib o'tdi.",64.17,-51.73],
["1895","kash","Shimoliy muz okeani","«Fram» ekspeditsiyasida o'sha davrdagi eng shimoliy nuqtaga yetdi.",86.2,95.0],
["1930","vaf","Lisaker","Uyida vafot etdi; 1922-yilda Nobel tinchlik mukofotini olgan.",59.92,10.60]]},
{n:"Rual Amundsen",y:"1872–1928",s:"k",k:"NOR",w:[
["1872","tug","Borge","Norvegiyada tug'ildi.",59.24,10.98],
["1911","kash","Janubiy qutb","14-dekabr kuni Janubiy qutbga birinchi bo'lib yetib bordi.",-89.9,0],
["1928","vaf","Barens dengizi","Halokatga uchragan ekspeditsiyani qidirish chog'ida bedarak yo'qoldi.",74.0,25.0]]},
{n:"Vitus Bering",y:"1681–1741",s:"k",k:"DNK",w:[
["1681","tug","Xorsens","Daniyaning Xorsens shahrida tug'ildi.",55.86,9.85],
["1728","kash","Bering bo'g'ozi","Osiyo va Amerika orasidagi bo'g'ozdan o'tdi.",65.75,-169.0],
["1741","vaf","Bering oroli","Ekspeditsiya chog'ida shu orolda vafot etdi.",55.2,165.98]]},
{n:"Karl Gustav Mannergeym",y:"1867–1951",s:"k",k:"FIN",w:[
["1867","tug","Askaynen","Finlandiyada tug'ildi.",60.58,21.86],
["1906","saf","Toshkent","Osiyo bo'ylab otliq ekspeditsiyasini Toshkentdan boshladi.",41.31,69.28],
["1906–1907","saf","Qashqar","Qashqar orqali Xitoy ichkarisiga yo'l oldi.",39.47,75.99],
["1908","saf","Pekin","Ikki yillik ekspeditsiyani Pekinda yakunladi.",39.90,116.40],
["1944","hok","Xelsinki","Finlandiya prezidenti bo'ldi.",60.17,24.94],
["1951","vaf","Lozanna","Shveysariyada vafot etdi.",46.52,6.63]]},
{n:"Leyf Eriksson",y:"970–1020 (taxm.)",s:"k",k:"ISL",w:[
["970 (taxm.)","tug","Islandiya","Islandiyada tug'ildi.",64.15,-21.94],
["X asr oxiri","saf","Grenlandiya","Otasi Erik Qizil asos solgan Grenlandiya manzilgohida yashadi.",61.15,-45.5],
["1000 (taxm.)","kash","Vinland (Nyufaundlend)","Shimoliy Amerikaga yetib bordi; u yerdagi viking manzilgohi qoldiqlari topilgan.",51.6,-55.53]]},
{n:"Pyotr I",y:"1672–1725",s:"h",k:"RUS",w:[
["1672","tug","Moskva","Moskvada tug'ildi.",55.75,37.62],
["1697–1698","saf","Amsterdam","«Buyuk elchilik» bilan Yevropaga borib, kemasozlikni o'rgandi.",52.37,4.90],
["1703","ijod","Sankt-Peterburg","Neva bo'yida yangi poytaxt — Sankt-Peterburgga asos soldi.",59.94,30.31],
["1709","jang","Poltava","Poltava jangida Shvetsiya qo'shinini yengdi.",49.59,34.55],
["1725","vaf","Sankt-Peterburg","Sankt-Peterburgda vafot etdi.",59.95,30.32]]},
{n:"Mixail Lomonosov",y:"1711–1765",s:"i",k:"RUS",w:[
["1711","tug","Xolmogori yaqini","Shimoliy Rossiyada baliqchi oilasida tug'ildi.",64.22,41.65],
["1731","tal","Moskva","Piyoda Moskvaga kelib, akademiyaga o'qishga kirdi.",55.76,37.62],
["1736","tal","Marburg","Germaniyada kimyo va fizikani o'rgandi.",50.81,8.77],
["1755","ijod","Moskva","Moskva universitetiga asos solishda yetakchi bo'ldi.",55.70,37.53],
["1765","vaf","Sankt-Peterburg","Sankt-Peterburgda vafot etdi.",59.94,30.31]]},
{n:"Aleksandr Pushkin",y:"1799–1837",s:"a",k:"RUS",w:[
["1799","tug","Moskva","Moskvada tug'ildi.",55.76,37.66],
["1811–1817","tal","Sarskoye Selo","Litseyda o'qidi.",59.72,30.40],
["1820–1824","saf","Kishinyov va Odessa","Janubga surgun qilindi.",47.01,28.86],
["1837","vaf","Sankt-Peterburg","Duelda yaralanib vafot etdi.",59.94,30.32]]},
{n:"Fyodor Dostoyevskiy",y:"1821–1881",s:"a",k:"RUS",w:[
["1821","tug","Moskva","Moskvada tug'ildi.",55.79,37.61],
["1850–1854","saf","Omsk","Katorgaga surgun qilindi.",54.99,73.37],
["1866","ijod","Sankt-Peterburg","«Jinoyat va jazo» romanini nashr etdi.",59.93,30.31],
["1881","vaf","Sankt-Peterburg","Sankt-Peterburgda vafot etdi.",59.92,30.35]]},
{n:"Lev Tolstoy",y:"1828–1910",s:"a",k:"RUS",w:[
["1828","tug","Yasnaya Polyana","Tula yaqinidagi mulkda tug'ildi.",54.07,37.52],
["1854–1855","jang","Sevastopol","Qrim urushida ofitser sifatida qatnashdi.",44.60,33.52],
["1863–1869","ijod","Yasnaya Polyana","«Urush va tinchlik»ni yozdi.",54.07,37.53],
["1910","vaf","Astapovo","Uydan ketib, yo'lda Astapovo stansiyasida vafot etdi.",53.25,39.45]]},
{n:"Dmitriy Mendeleyev",y:"1834–1907",s:"i",k:"RUS",w:[
["1834","tug","Tobolsk","Sibirdagi Tobolskda tug'ildi.",58.20,68.26],
["1869","kash","Sankt-Peterburg","Kimyoviy elementlar davriy jadvalini yaratdi.",59.94,30.30],
["1907","vaf","Sankt-Peterburg","Sankt-Peterburgda vafot etdi.",59.92,30.32]]},
{n:"Nikolay Prjevalskiy",y:"1839–1888",s:"k",k:"RUS",w:[
["1839","tug","Smolensk viloyati","Smolensk viloyatida tug'ildi.",54.78,32.05],
["1867–1869","saf","Ussuri o'lkasi","Birinchi ekspeditsiyasini o'tkazdi.",45.0,134.0],
["1870–1885","kash","Mo'g'uliston va Tibet","Markaziy Osiyoga to'rt katta ekspeditsiya qildi; yovvoyi otni ilmga tanishtirdi.",36.0,95.0],
["1888","vaf","Qoraqo'l (Issiqko'l)","Yangi ekspeditsiya oldidan vafot etdi.",42.49,78.39]]},
{n:"Pyotr Chaykovskiy",y:"1840–1893",s:"s",k:"RUS",w:[
["1840","tug","Votkinsk","Votkinskda tug'ildi.",57.05,54.0],
["1866–1878","ijod","Moskva","Konservatoriyada dars berdi; «Oqqush ko'li»ni yaratdi.",55.76,37.60],
["1893","vaf","Sankt-Peterburg","Sankt-Peterburgda vafot etdi.",59.93,30.33]]},
{n:"Yuriy Gagarin",y:"1934–1968",s:"k",k:"RUS",w:[
["1934","tug","Klushino","Smolensk viloyatida tug'ildi.",55.60,35.20],
["1961","kash","Boyqo'ng'ir","12-aprel kuni «Vostok-1» kemasida koinotga uchgan birinchi inson bo'ldi.",45.96,63.31],
["1968","vaf","Kirjach yaqini","Mashq parvozida halok bo'ldi.",56.05,38.90]]},
{n:"Jorj Vashington",y:"1732–1799",s:"h",k:"USA",w:[
["1732","tug","Virjiniya","Vestmorlend okrugida tug'ildi.",38.19,-76.92],
["1781","jang","Yorktaun","Yorktaun jangidagi g'alaba mustaqillik urushini hal qildi.",37.24,-76.51],
["1789","hok","Nyu-York","AQShning birinchi prezidenti sifatida qasamyod qildi.",40.71,-74.01],
["1799","vaf","Maunt-Vernon","Mulkida vafot etdi.",38.71,-77.09]]},
{n:"Avraam Linkoln",y:"1809–1865",s:"j",k:"USA",w:[
["1809","tug","Kentukki","Yog'och kulbada tug'ildi.",37.57,-85.74],
["1837","ijod","Springfild","Advokat va siyosatchi sifatida faoliyat boshladi.",39.80,-89.65],
["1863","ijod","Gettisberg","Mashhur Gettisberg nutqini so'zladi.",39.83,-77.23],
["1865","vaf","Vashington","Teatrda suiqasd qurboni bo'ldi.",38.90,-77.03]]},
{n:"Tomas Edison",y:"1847–1931",s:"i",k:"USA",w:[
["1847","tug","Milan (Ogayo)","Ogayo shtatida tug'ildi.",41.30,-82.60],
["1879","kash","Menlo-Park","Uzoq yonadigan cho'g'lanma lampani yaratdi.",40.56,-74.33],
["1887","ijod","Vest-Orinj","Katta laboratoriya qurdi.",40.79,-74.24],
["1931","vaf","Vest-Orinj","Uyida vafot etdi.",40.79,-74.25]]},
{n:"Martin Lyuter King",y:"1929–1968",s:"j",k:"USA",w:[
["1929","tug","Atlanta","Atlantada tug'ildi.",33.75,-84.39],
["1955","ijod","Montgomeri","Avtobus boykotiga rahbarlik qildi.",32.37,-86.30],
["1963","ijod","Vashington","«Mening orzuim bor» nutqini so'zladi.",38.89,-77.05],
["1968","vaf","Memfis","Memfisda o'ldirildi.",35.15,-90.05]]},
{n:"Nil Armstrong",y:"1930–2012",s:"k",k:"USA",w:[
["1930","tug","Vapakoneta","Ogayo shtatida tug'ildi.",40.57,-84.19],
["1969","kash","Kennedi burni","16-iyulda «Apollon-11» bilan Oyga uchdi; 20-iyulda Oyga qadam qo'ydi.",28.57,-80.65],
["2012","vaf","Sinsinnati","Sinsinnatida vafot etdi.",39.10,-84.51]]},
{n:"Simon Bolivar",y:"1783–1830",s:"h",k:"VEN",w:[
["1783","tug","Karakas","Karakasda tug'ildi.",10.49,-66.88],
["1819","jang","Boyaka","Boyaka jangidagi g'alaba Kolumbiyani ozod qildi.",5.46,-73.37],
["1819–1830","hok","Bogota","Buyuk Kolumbiya prezidenti bo'ldi.",4.71,-74.07],
["1830","vaf","Santa-Marta","Santa-Martada vafot etdi.",11.24,-74.20]]},
{n:"Pele",y:"1940–2022",s:"p",k:"BRA",w:[
["1940","tug","Tres-Korasoes","Braziliyada tug'ildi.",-21.70,-45.26],
["1956","ijod","Santus","«Santus» klubida o'ynay boshladi.",-23.96,-46.33],
["1958","kash","Stokgolm","17 yoshida jahon chempioni bo'ldi (keyin 1962 va 1970-yillarda ham).",59.36,18.0],
["2022","vaf","San-Paulu","San-Paulu shahrida vafot etdi.",-23.55,-46.63]]},
{n:"Lionel Messi",y:"1987-yil tug'ilgan",s:"p",k:"ARG",w:[
["1987","tug","Rosario","Rosarioda tug'ildi.",-32.95,-60.65],
["2000–2021","ijod","Barselona","13 yoshida Barselonaga ko'chib, klubning eng ko'p gol urgan futbolchisiga aylandi.",41.38,2.12],
["2022","kash","Lusail (Qatar)","Argentina terma jamoasi bilan jahon chempioni bo'ldi.",25.42,51.49]]},
{n:"Ernest Rezerford",y:"1871–1937",s:"i",k:"NZL",w:[
["1871","tug","Brayttuoter","Yangi Zelandiyada tug'ildi.",-41.38,173.09],
["1898–1907","ijod","Monreal","Radioaktivlikni o'rgandi; 1908-yilda Nobel mukofotini oldi.",45.50,-73.58],
["1911","kash","Manchester","Atom yadrosini kashf etdi.",53.47,-2.23],
["1937","vaf","Kembrij","Kembrijda vafot etdi.",52.21,0.12]]}
];
