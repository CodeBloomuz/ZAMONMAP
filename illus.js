// Tarix xaritasi — yodgorlik va joylar uchun chizilgan rasmlar (SVG).
// ILL.svg(kalit) — 320×180 o'lchamdagi tayyor <svg> qaytaradi.
// EVILL — har bir viloyat voqealari uchun rasm kalitlari (data.js dagi tartibda).
(function(){
const C={sky1:'#8fd3dc',sky2:'#fdf0d2',sun:'#ffd27a',g1:'#e6c891',g2:'#d4b078',br:'#d9b173',brD:'#b98a4f',brL:'#efd5a4',
  bl:'#1d5fa8',blD:'#163f75',tq:'#2fb3a6',tqL:'#86dcd2',tqD:'#1d7f76',ink:'#2b2219',wh:'#fffaf0',mt:'#9bb5b1',mtD:'#7d9995',
  gr:'#5a9a4a',grD:'#3f7a36',wa:'#3f8fc4',waL:'#9fd3ee',rd:'#c8372d'};
let uid=0;
const sky=(id,night)=>`<defs><linearGradient id="k${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night?'#1b2f4a':C.sky1}"/><stop offset="1" stop-color="${night?'#5a6f8a':C.sky2}"/></linearGradient></defs><rect width="320" height="180" fill="url(#k${id})"/>`;
const sun=(x=262,y=38)=>`<circle cx="${x}" cy="${y}" r="22" fill="${C.sun}" opacity=".35"/><circle cx="${x}" cy="${y}" r="14" fill="${C.sun}"/>`;
const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".85"><ellipse cx="0" cy="0" rx="18" ry="7"/><ellipse cx="12" cy="-5" rx="12" ry="8"/><ellipse cx="-10" cy="-3" rx="9" ry="6"/></g>`;
const ground=(c1=C.g1,c2=C.g2)=>`<path d="M0 148Q160 138 320 148V180H0Z" fill="${c1}"/><path d="M0 163Q160 155 320 165V180H0Z" fill="${c2}"/>`;
const birds=(x,y)=>`<path d="M${x} ${y}q4-4 8 0q4-4 8 0M${x+22} ${y-8}q3-3 6 0q3-3 6 0" fill="none" stroke="${C.ink}" stroke-width="1.4" opacity=".6"/>`;
const arch=(cx,b,w,h,f)=>{const l=cx-w/2,r=cx+w/2,t=b-h,s=t+w*.55;return `<path d="M${l} ${b}V${s}Q${l} ${t+w*.12} ${cx} ${t}Q${r} ${t+w*.12} ${r} ${s}V${b}Z" fill="${f}"/>`};
function portal(cx,b,w,h,o={}){const x=cx-w/2,t=b-h;
  return `<rect x="${x}" y="${t}" width="${w}" height="${h}" fill="${o.c||C.br}"/>
  <rect x="${x+4}" y="${t+4}" width="${w-8}" height="${h-4}" fill="none" stroke="${C.tq}" stroke-width="3"/>
  <rect x="${x}" y="${t}" width="${w}" height="5" fill="${C.tqD}"/>
  ${arch(cx,b,w*.6,h*.8,C.bl)}${arch(cx,b,w*.4,h*.52,C.blD)}
  <path d="M${cx-w*.3} ${b-h*.8+w*.33}h${w*.6}" stroke="${C.tqL}" stroke-width="1.2" opacity=".7"/>
  <rect x="${cx}" y="${t}" width="${w/2}" height="${h}" fill="#000" opacity=".07"/>`}
function dome(cx,b,w,h,f=C.tq,rib=true){const l=cx-w/2,r=cx+w/2,t=b-h;
  let s=`<path d="M${l} ${b}C${l} ${b-h*.78} ${cx-w*.16} ${b-h*.9} ${cx} ${t}C${cx+w*.16} ${b-h*.9} ${r} ${b-h*.78} ${r} ${b}Z" fill="${f}"/>`;
  if(rib)for(let i=-3;i<=3;i++)s+=`<path d="M${cx+i*w/7} ${b}Q${cx+i*w/11} ${b-h*.75} ${cx} ${t}" fill="none" stroke="#0b3d3a" stroke-width="1" opacity=".28"/>`;
  s+=`<path d="M${l+w*.12} ${b-2}C${l+w*.1} ${b-h*.6} ${cx-w*.2} ${b-h*.82} ${cx-w*.05} ${t+h*.1}" fill="none" stroke="#fff" stroke-width="${Math.max(2,w*.06)}" opacity=".28" stroke-linecap="round"/>`;
  s+=`<path d="M${cx} ${t}v-${h*.18}" stroke="${C.ink}" stroke-width="1.5"/><circle cx="${cx}" cy="${t-h*.2}" r="2" fill="${C.sun}"/>`;
  return s}
function drum(cx,b,w,h){return `<rect x="${cx-w/2}" y="${b-h}" width="${w}" height="${h}" fill="${C.bl}"/><rect x="${cx-w/2}" y="${b-h*.62}" width="${w}" height="${h*.3}" fill="${C.tqD}"/>`+
  Array.from({length:Math.floor(w/7)},(_,i)=>`<rect x="${cx-w/2+3+i*7}" y="${b-h*.56}" width="4" height="${h*.18}" fill="${C.wh}" opacity=".85"/>`).join('')}
function minaret(cx,b,w,h,o={}){const t=b-h,tw=w*.7,wAt=y=>w-(w-tw)*(b-y)/h;
  let s=`<path d="M${cx-w/2} ${b}L${cx-tw/2} ${t}H${cx+tw/2}L${cx+w/2} ${b}Z" fill="${o.c||C.br}"/>`;
  const bands=o.bands||[.18,.38,.58,.78];
  for(const f of bands){const y=b-h*f,ww=wAt(y);s+=`<rect x="${cx-ww/2}" y="${y-3}" width="${ww}" height="${o.thick||5}" fill="${o.band||C.tq}"/>`}
  s+=`<path d="M${cx} ${b}L${cx+tw/2} ${t}L${cx+w/2} ${b}Z" fill="#000" opacity=".08"/>`;
  s+=`<rect x="${cx-tw/2-3}" y="${t-4}" width="${tw+6}" height="5" fill="${C.brD}"/><rect x="${cx-tw/2}" y="${t-14}" width="${tw}" height="10" fill="${C.br}"/>`;
  for(let i=0;i<3;i++)s+=`<rect x="${cx-tw/2+2+i*tw/3}" y="${t-12}" width="${Math.max(1,tw/3-4)}" height="7" rx="2" fill="${C.blD}"/>`;
  s+=o.cap==='dome'?dome(cx,t-14,tw+2,tw*.7,C.tq,false):`<path d="M${cx-tw/2-2} ${t-14}H${cx+tw/2+2}L${cx} ${t-14-tw*.5}Z" fill="${C.brD}"/>`;
  return s}
const tree=(x,b,s=1)=>`<g transform="translate(${x} ${b}) scale(${s})"><rect x="-2" y="-16" width="4" height="16" fill="#7a5a36"/><circle cx="0" cy="-24" r="13" fill="${C.gr}"/><circle cx="-6" cy="-28" r="7" fill="${C.grD}" opacity=".5"/></g>`;
const mountains=(c1=C.mt,c2=C.mtD,snow=true)=>`<path d="M0 128L48 70L86 104L132 52L184 112L228 66L280 110L320 84V150H0Z" fill="${c1}"/>`+(snow?`<path d="M132 52L120 66L130 64L138 70L146 64ZM228 66L218 78L228 76L236 80L240 76ZM48 70L40 80L50 78L56 80Z" fill="#fff"/>`:'')+`<path d="M0 140L60 108L120 132L190 100L250 128L320 106V150H0Z" fill="${c2}"/>`;
const wrap=(inner,o={})=>{const id=++uid;return `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid slice">${sky(id,o.night)}${o.nosun?'':sun(o.sx,o.sy)}${inner}</svg>`};

const S={
registon:()=>wrap(cloud(60,30)+dome(40,72,34,30)+dome(84,72,34,30)+dome(214,76,46,40,C.tq)+
  minaret(14,150,12,112)+minaret(306,150,12,112)+minaret(106,150,10,96)+minaret(214,150,10,96)+
  portal(60,150,80,86)+portal(260,150,80,86)+portal(160,150,98,106)+ground()),
minora:()=>wrap(cloud(250,60,.8)+birds(220,36)+dome(98,98,46,34)+portal(70,150,74,62)+
  minaret(184,150,34,122,{bands:[.12,.24,.36,.48,.6,.72,.84],band:C.brD,thick:4})+ground()),
kalta:()=>{let s='',y=150;const bands=[[10,C.brD],[16,C.tq],[5,C.wh],[12,C.bl],[16,C.tq],[5,C.wh],[12,C.bl],[14,C.tq]];
  for(const[h,c]of bands){const t=y-h,w1=96-(150-y)*.12,w2=96-(150-t)*.12;s+=`<path d="M${150-w1/2} ${y}L${150-w2/2} ${t}H${150+w2/2}L${150+w1/2} ${y}Z" fill="${c}"/>`;y=t}
  s+=`<path d="M150 150L${150+ (96-(150-y)*.12)/2} ${y}L198 150Z" fill="#000" opacity=".1"/>`;
  for(let i=0;i<9;i++)s+=`<path d="M${108+i*10} ${132}l5-6l5 6" fill="none" stroke="${C.wh}" stroke-width="1.2"/>`;
  return wrap(cloud(70,40)+portal(268,150,58,58)+dome(268,92,30,22)+s+ground())},
maqbara:()=>wrap(cloud(60,34,.9)+minaret(130,150,9,74)+minaret(250,150,9,74)+
  `<rect x="140" y="104" width="100" height="46" fill="${C.br}"/>`+Array.from({length:5},(_,i)=>arch(156+i*17,146,10,24,C.blD)).join('')+
  drum(190,106,66,28)+dome(190,80,82,66,C.tq)+portal(84,150,66,86)+ground()),
somoniy:()=>{let s=`<defs><pattern id="bp${++uid}" width="8" height="6" patternUnits="userSpaceOnUse"><rect width="8" height="6" fill="${C.br}"/><rect x="1" y="1" width="3" height="2" fill="${C.brD}"/><rect x="5" y="4" width="2" height="2" fill="${C.brL}"/></pattern></defs>`;
  s+=dome(160,74,64,28,C.brL,false)+`<rect x="105" y="72" width="110" height="78" fill="url(#bp${uid})"/>`;
  for(let i=0;i<10;i++)s+=arch(112+i*10.6,86,7,10,C.brD);
  s+=`<rect x="103" y="72" width="9" height="78" rx="4" fill="${C.brD}"/><rect x="208" y="72" width="9" height="78" rx="4" fill="${C.brD}"/>`+arch(160,150,34,56,C.ink)+arch(160,150,24,42,'#4a3a28')+
    `<rect x="160" y="72" width="57" height="78" fill="#000" opacity=".08"/>`+[108,212].map(x=>dome(x,72,14,10,C.brL,false)).join('');
  return wrap(cloud(60,40)+tree(46,152,1.2)+tree(274,152,1.3)+s+ground())},
masjid:()=>wrap(cloud(270,70,.8)+dome(230,96,80,66,C.bl)+dome(86,96,50,38,C.tq)+
  `<rect x="36" y="96" width="248" height="54" fill="${C.br}"/>`+Array.from({length:12},(_,i)=>arch(48+i*20,146,11,28,C.blD)).join('')+
  minaret(108,150,13,118)+minaret(212,150,13,118)+portal(160,150,88,104)+ground(),{sx:36,sy:34}),
peshtoq:()=>{const pat=`<defs><pattern id="mz${++uid}" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="${C.bl}"/><path d="M6 0L12 6L6 12L0 6Z" fill="${C.tq}"/><circle cx="6" cy="6" r="1.6" fill="${C.wh}"/></pattern></defs>`;
  return wrap(cloud(160,34)+pat+`<path d="M78 150V40l8-6 6 4 8-8 10 6 8-4 10 8 4 6V150Z" fill="${C.br}"/><rect x="118" y="50" width="16" height="100" fill="url(#mz${uid})"/>
  <path d="M184 150V54l6-4 8 6 10-8 8 6 10-2 8 6V150Z" fill="${C.br}"/><rect x="186" y="62" width="16" height="88" fill="url(#mz${uid})"/>
  <rect x="78" y="40" width="10" height="110" fill="#000" opacity=".06"/><rect x="226" y="52" width="8" height="98" fill="#000" opacity=".12"/>
  <path d="M118 150Q140 112 160 104Q178 112 202 150" fill="none" stroke="${C.brD}" stroke-width="3" stroke-dasharray="4 5" opacity=".6"/>`+ground()+
  `<g fill="${C.brD}"><ellipse cx="146" cy="152" rx="8" ry="3"/><ellipse cx="170" cy="155" rx="6" ry="2.5"/><ellipse cx="62" cy="156" rx="5" ry="2"/></g>`)},
qala:()=>{let s=minaret(236,110,14,84,{cap:'dome'})+dome(104,100,30,24);
  s+=`<path d="M14 150L20 104H300L306 150Z" fill="${C.brL}"/><path d="M14 150L20 104H300L306 150Z" fill="${C.br}" opacity=".35"/>`;
  for(let x=24;x<298;x+=10)s+=`<rect x="${x}" y="98" width="6" height="7" fill="${C.brL}"/>`;
  for(const x of [34,96,224,286]){s+=`<path d="M${x-15} 150L${x-12} 92H${x+12}L${x+15} 150Z" fill="${C.br}"/><path d="M${x} 150L${x+12} 92L${x+15} 150Z" fill="#000" opacity=".08"/>`;for(let i=-12;i<12;i+=6)s+=`<rect x="${x+i}" y="86" width="4" height="7" fill="${C.br}"/>`}
  s+=`<rect x="132" y="80" width="56" height="70" fill="${C.br}"/>${[136,176].map(x=>`<rect x="${x}" y="74" width="8" height="8" fill="${C.br}"/>`).join('')}`+arch(160,150,30,54,C.ink)+arch(160,150,22,44,'#6b4a2a');
  return wrap(cloud(80,40)+s+ground())},
chorminor:()=>{let s='';for(const[x,h,c]of [[140,98,C.brL],[180,98,C.brL]])s+=`<rect x="${x-9}" y="${150-h}" width="18" height="${h}" fill="${c}"/>`+dome(x,150-h,22,16,C.tq,false);
  s+=`<rect x="114" y="92" width="92" height="58" fill="${C.br}"/>`+arch(160,150,30,42,C.blD)+dome(160,92,36,14,C.brL,false);
  for(const x of [118,202])s+=`<rect x="${x-11}" y="66" width="22" height="84" fill="${C.br}"/><rect x="${x-11}" y="88" width="22" height="4" fill="${C.tq}"/><rect x="${x-11}" y="110" width="22" height="3" fill="${C.wh}"/>`+dome(x,66,26,20,C.tq,false);
  return wrap(cloud(60,40)+tree(56,152,1.1)+tree(268,152,1.2)+s+ground())},
rasad:()=>{const st=(x,y,r)=>`<path d="M${x} ${y-r}L${x+r*.3} ${y-r*.3}L${x+r} ${y}L${x+r*.3} ${y+r*.3}L${x} ${y+r}L${x-r*.3} ${y+r*.3}L${x-r} ${y}L${x-r*.3} ${y-r*.3}Z" fill="#fff"/>`;
  return wrap([[40,30,5],[78,52,3],[120,24,4],[196,36,3],[300,60,4]].map(a=>st(...a)).join('')+`<path d="M20 150Q160 96 300 150Z" fill="${C.g2}"/>
  <rect x="96" y="104" width="128" height="40" fill="${C.br}"/>${Array.from({length:7},(_,i)=>arch(108+i*17,140,10,22,C.blD)).join('')}
  <path d="M150 150V60A92 92 0 0 1 238 150" fill="none" stroke="${C.brD}" stroke-width="14"/><path d="M150 150V60A92 92 0 0 1 238 150" fill="none" stroke="${C.wh}" stroke-width="2" stroke-dasharray="2 6"/>
  <path d="M150 150V60" stroke="${C.ink}" stroke-width="2" opacity=".5"/>`+ground(),{night:true,nosun:true})},
arx:()=>wrap(cloud(70,36)+`<path d="M10 150Q90 76 190 86Q270 92 312 150Z" fill="${C.g2}"/>
  <path d="M110 150V112H220V150Z" fill="#a37b48"/>${['#b98a4f','#8f6a3c','#c9a06a','#7d5a32'].map((c,i)=>`<rect x="110" y="${112+i*9.5}" width="110" height="9.5" fill="${c}"/>`).join('')}
  <path d="M126 112v-12h16v12M178 112v-16h22v16" fill="${C.brL}"/><path d="M106 112V96M226 112V96M106 98H226" stroke="${C.ink}" stroke-width="1.2" opacity=".6"/>
  <path d="M244 150q-12-2-12-14q0-10 8-14h-2v-6h12v6h-2q8 4 8 14q0 12-12 14Z" fill="#b5653a"/><path d="M234 132h24" stroke="${C.wh}" stroke-width="1.5" opacity=".7"/>
  <path d="M70 152l26-18M92 132l8-4-2 7Z" stroke="${C.ink}" stroke-width="2.5" fill="${C.ink}"/>`+ground()),
gor:()=>{const ibex=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${C.brL}" stroke-width="2.2" stroke-linecap="round"><path d="M0 0h22M2 0l-2 10M6 0l1 10M17 0l-1 10M21 0l2 10M22 0l6-6M28-6l2 2M26-6q-10-14 6-18"/></g>`;
  return wrap(mountains(C.mt,C.mtD,false)+`<path d="M30 150Q40 70 140 62Q236 58 290 150Z" fill="#8a6a4d"/><path d="M30 150Q40 70 140 62" fill="none" stroke="#6d5139" stroke-width="3"/>
  <ellipse cx="112" cy="128" rx="34" ry="24" fill="#2e2219"/><ellipse cx="112" cy="132" rx="26" ry="16" fill="#1b130d"/>`+ibex(170,96,1)+ibex(212,112,.8)+ibex(186,128,.7)+
  `<g stroke="${C.brL}" stroke-width="2" fill="none" stroke-linecap="round"><path d="M246 88v16M246 94l-6 6M246 94l6 4M246 104l-4 10M246 104l4 10"/><circle cx="246" cy="84" r="3"/><path d="M254 90q8 6 0 14M254 97h-12"/></g>`+ground('#cfb07c','#b8955f'))},
budda:()=>wrap(mountains()+`<rect x="70" y="128" width="180" height="22" fill="${C.brL}"/><rect x="96" y="112" width="128" height="18" fill="${C.br}"/>
  <path d="M110 112Q110 58 160 56Q210 58 210 112Z" fill="${C.brL}"/><path d="M160 56Q210 58 210 112H160Z" fill="#000" opacity=".08"/>
  <rect x="150" y="44" width="20" height="12" fill="${C.br}"/><path d="M160 44V20" stroke="${C.brD}" stroke-width="3"/>${[24,30,36].map(y=>`<ellipse cx="160" cy="${y}" rx="${10-(36-y)/3}" ry="2" fill="${C.brD}"/>`).join('')}
  <path d="M30 150v-20h16v8h8v12M262 150v-14h12v-8h14v22" fill="${C.br}"/>`+ground()),
olim:()=>{const st=(x,y)=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`;
  return wrap([[30,26],[60,48],[100,20],[140,40],[180,18],[220,44],[300,30],[270,70]].map(a=>st(...a)).join('')+
  `<rect x="0" y="128" width="320" height="52" fill="#6b4a2a"/><rect x="0" y="128" width="320" height="6" fill="#8a6237"/>
  <path d="M86 132Q120 120 158 128V76Q120 66 86 80Z" fill="${C.wh}"/><path d="M230 132Q196 120 162 128V76Q196 66 230 80Z" fill="#f3e7cc"/><path d="M158 76h4v54h-4z" fill="${C.brD}"/>
  ${[86,94,102,110].map(y=>`<path d="M98 ${y}Q122 ${y-6} 150 ${y-2}M170 ${y-2}Q196 ${y-6} 220 ${y}" stroke="${C.ink}" stroke-width="1.2" opacity=".45" fill="none"/>`).join('')}
  <path d="M108 120q14-10 30 0" stroke="${C.bl}" stroke-width="2" fill="none"/><circle cx="196" cy="112" r="8" fill="none" stroke="${C.bl}" stroke-width="1.6"/>
  <g transform="translate(268 96)"><circle r="30" fill="#c99a3c"/><circle r="25" fill="#e8c26a"/><circle r="17" fill="none" stroke="#a5781f" stroke-width="1.4"/><path d="M-25 0H25M0-25V25M-18-18L18 18" stroke="#a5781f" stroke-width="1.2"/><path d="M-6-20L14 10L-14 6Z" fill="none" stroke="${C.ink}" stroke-width="1.4"/><circle r="3" fill="${C.ink}"/><circle cy="-33" r="4" fill="none" stroke="#a5781f" stroke-width="2"/></g>
  <path d="M40 128h22v-8q0-8-11-8t-11 8Z" fill="${C.ink}"/><path d="M52 112L76 54" stroke="${C.wh}" stroke-width="3"/><path d="M76 54q-10 18-18 50q14-26 18-50Z" fill="${C.wh}"/>`,{night:true,nosun:true})},
hukm:()=>wrap(cloud(220,40)+`<path d="M0 150Q90 108 200 120Q270 126 320 150Z" fill="${C.g2}"/>
  <path d="M150 128Q150 98 190 96Q230 98 230 128Z" fill="${C.wh}"/><rect x="150" y="126" width="80" height="24" fill="${C.wh}"/>
  <path d="M150 128Q150 98 190 96Q230 98 230 128" fill="none" stroke="${C.rd}" stroke-width="3"/><path d="M150 134h80" stroke="${C.rd}" stroke-width="3"/><path d="M182 150v-18h16v18" fill="${C.rd}"/>
  ${Array.from({length:9},(_,i)=>`<path d="M${154+i*9} 136l4 12" stroke="${C.brD}" stroke-width="1"/>`).join('')}
  <path d="M84 150V30" stroke="${C.ink}" stroke-width="3"/><path d="M78 26a6 6 0 1 0 12 0a4.5 4.5 0 1 1-12 0" fill="${C.sun}"/>
  <path d="M84 36q-10 20 -4 46q-6-20 4-40q4 22 -2 44q10-22 2-50Z" fill="#3a2a20"/><path d="M84 40l40 8-40 10Z" fill="${C.bl}"/><path d="M84 60l30 6-30 8Z" fill="${C.rd}"/>`+ground()),
jang:()=>wrap(`<path d="M0 150Q80 112 160 124Q240 112 320 150Z" fill="${C.g2}"/>`+[[60,120],[250,116],[200,132]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="30" ry="12" fill="#e9d9bd" opacity=".8"/>`).join('')+
  `<g transform="translate(160 96)"><path d="M-70 40Q-20 0 46-58l6 4Q-6-2-62 48Z" fill="#cfd6d8"/><path d="M-66 44l-12 12M-74 36l14 14" stroke="${C.ink}" stroke-width="5"/>
  <path d="M70 40Q20 0-46-58l-6 4Q6-2 62 48Z" fill="#dfe5e6"/><path d="M66 44l12 12M74 36l-14 14" stroke="${C.ink}" stroke-width="5"/>
  <circle r="34" fill="${C.brD}"/><circle r="29" fill="#a33b2a"/><circle r="29" fill="none" stroke="${C.sun}" stroke-width="2" stroke-dasharray="3 4"/><circle r="9" fill="${C.sun}"/><circle r="4" fill="${C.brD}"/></g>`+ground()),
shahar:()=>{let s=`<path d="M58 150L64 40H70L76 150Z" fill="#b9c3c7"/><ellipse cx="67" cy="60" rx="12" ry="6" fill="#9aa7ac"/><path d="M67 40V14" stroke="#9aa7ac" stroke-width="2"/><path d="M48 150L67 96L86 150" fill="none" stroke="#9aa7ac" stroke-width="3"/>`;
  for(const[x,w,h,c]of [[92,40,70,'#d9e1e3'],[136,30,96,'#c3ced2'],[170,46,60,'#e6ecee'],[220,34,84,'#cdd7da'],[258,48,52,'#dfe6e8']]){s+=`<rect x="${x}" y="${150-h}" width="${w}" height="${h}" fill="${c}"/>`;
    for(let yy=150-h+8;yy<144;yy+=10)for(let xx=x+5;xx<x+w-5;xx+=8)s+=`<rect x="${xx}" y="${yy}" width="4" height="5" fill="${C.wa}" opacity=".55"/>`}
  s+=dome(193,90,30,22,C.tq);return wrap(cloud(140,30)+s+tree(30,154)+tree(300,154)+ground('#c9d3c0','#b5c2a8'))},
sanoat:()=>{let s=`<path d="M232 150Q240 112 236 64H276Q272 112 280 150Z" fill="#c7cdd0"/><path d="M236 64H276" stroke="#a9b1b5" stroke-width="3"/>`;
  s+=`<rect x="40" y="100" width="150" height="50" fill="#b9a487"/>`+Array.from({length:5},(_,i)=>`<path d="M${40+i*30} 100l30-16v16" fill="#a08b6e"/>`).join('');
  s+=`<rect x="70" y="40" width="10" height="60" fill="#8a7a66"/><rect x="100" y="54" width="10" height="46" fill="#8a7a66"/><rect x="70" y="50" width="10" height="4" fill="${C.rd}"/><rect x="100" y="62" width="10" height="4" fill="${C.rd}"/>`;
  s+=[[75,30,10],[86,20,13],[105,44,8],[114,34,11]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e7e5e0" opacity=".9"/>`).join('');
  s+=`<path d="M204 150V70" stroke="#6f7478" stroke-width="4"/><path d="M204 70q-8-12 0-24q8 12 0 24Z" fill="#f29b2c"/><path d="M204 66q-4-6 0-12q4 6 0 12Z" fill="${C.sun}"/><path d="M190 128h44M190 136h44" stroke="#6f7478" stroke-width="3"/>`;
  for(let x=46;x<186;x+=14)s+=`<rect x="${x}" y="118" width="8" height="10" fill="${C.wa}" opacity=".5"/>`;
  return wrap(s+ground('#cbbd9e','#b3a37f'))},
suv:()=>wrap(mountains()+`<path d="M0 130Q100 118 200 124L236 150H0Z" fill="${C.wa}"/><path d="M20 134h60M110 128h50M40 142h70" stroke="${C.waL}" stroke-width="2" opacity=".8"/>
  <path d="M200 124L236 150H320V118Q260 112 200 124Z" fill="#c9cfd1"/><path d="M200 124Q260 112 320 118" stroke="#9fa8ab" stroke-width="4" fill="none"/><path d="M252 150V128h14V150" fill="${C.waL}"/>`+
  `<path d="M0 150H320V180H0Z" fill="${C.g2}"/>`+tree(280,150,.9)+tree(300,152,1)),
orol:()=>wrap(`<path d="M0 132Q80 118 160 128Q240 138 320 124V180H0Z" fill="#e8d7b0"/><path d="M0 150Q100 140 200 152Q270 158 320 148V180H0Z" fill="#d9c495"/>
  ${[[30,160],[90,166],[150,158],[220,170],[280,162]].map(([x,y])=>`<path d="M${x} ${y}l10-4l8 6M${x+10} ${y-4}l2-8" stroke="#b99f6c" stroke-width="1.2" fill="none"/>`).join('')}
  <g transform="rotate(-8 160 130)"><path d="M90 128H236L222 152H104Z" fill="#8f4a2c"/><path d="M90 128H236L232 134H94Z" fill="#a85d36"/><rect x="136" y="104" width="54" height="24" fill="#b98466"/><rect x="152" y="86" width="10" height="18" fill="#7a3d24"/>
  ${[110,124,200,214].map(x=>`<circle cx="${x}" cy="140" r="3" fill="#3d2216"/>`).join('')}<path d="M104 152h118" stroke="#5c2e1c" stroke-width="2"/></g>
  <path d="M264 150q-4-14 2-24M264 138q-8-4-12-12M266 132q8-4 10-12" stroke="#8a7350" stroke-width="2" fill="none"/>`,{sx:250,sy:42}),
tabiat:()=>{let s=mountains();for(const[x,s1]of [[40,1.1],[70,.9],[250,1.2],[284,1],[112,.8]])s+=`<g transform="translate(${x} 156) scale(${s1})"><rect x="-2" y="-10" width="4" height="10" fill="#6b4a2a"/><path d="M0-52L14-14H-14Z" fill="${C.grD}"/><path d="M0-40L12-8H-12Z" fill="${C.gr}"/></g>`;
  return wrap(birds(150,40)+s+`<path d="M150 150Q170 160 160 180H190Q196 160 176 150Z" fill="${C.waL}"/>`+`<path d="M0 156Q160 148 320 156V180H0Z" fill="#8fae6a"/>`)},
hunar:()=>{let p='';for(let i=0;i<12;i++){const a=i*30;p+=`<path d="M0 0L-6 -34Q0 -40 6 -34Z" fill="${i%2?C.tq:C.bl}" transform="rotate(${a})"/>`}
  let ik='';const cols=['#d23c6a','#f2b134','#2fb3a6','#5b3f9e','#f2b134','#d23c6a'];
  cols.forEach((c,i)=>{ik+=`<rect x="${180+i*20}" y="20" width="20" height="160" fill="${c}"/>`;for(let y=30;y<180;y+=26)ik+=`<path d="M${190+i*20} ${y}l8 10-8 10-8-10Z" fill="${C.wh}" opacity=".75"/>`});
  return wrap(`<rect width="320" height="180" fill="#f4e6c8"/>`+ik+`<path d="M180 20Q186 100 176 180" stroke="#0002" stroke-width="6" fill="none"/>`+
  `<g transform="translate(96 96)"><circle r="66" fill="#e9eef0"/><circle r="62" fill="${C.wh}"/><circle r="58" fill="none" stroke="${C.bl}" stroke-width="5"/><circle r="50" fill="none" stroke="${C.tq}" stroke-width="2" stroke-dasharray="6 4"/>${p}<circle r="12" fill="${C.bl}"/><circle r="6" fill="${C.tqL}"/></g>`,{nosun:true})},
hujjat:()=>wrap(`<rect width="320" height="180" fill="#e9dcc0"/><path d="M60 30H262V150H60Z" fill="#f8efd9"/><rect x="48" y="22" width="226" height="14" rx="7" fill="#d9c29a"/><rect x="48" y="144" width="226" height="14" rx="7" fill="#d9c29a"/>
  ${[52,64,76,88,100,112].map((y,i)=>`<path d="M80 ${y}H${i===5?180:244}" stroke="${C.ink}" stroke-width="2" opacity=".35" stroke-dasharray="${i%2?'14 4 22 5':'26 5 10 4'}"/>`).join('')}
  <path d="M206 128l-6 26 10-6 8 8 2-26Z" fill="${C.bl}"/><circle cx="214" cy="124" r="16" fill="${C.rd}"/><circle cx="214" cy="124" r="10" fill="none" stroke="#8f1f18" stroke-width="2"/>
  <path d="M260 60L292 20" stroke="${C.ink}" stroke-width="3"/><path d="M292 20q-6 16-24 30q12-18 24-30Z" fill="${C.wh}" stroke="#b9a57c"/>`,{nosun:true}),
maydon:()=>{let s=`<rect x="40" y="60" width="240" height="12" fill="${C.wh}"/><rect x="40" y="72" width="240" height="4" fill="${C.tq}"/>`;
  for(let i=0;i<9;i++)s+=`<rect x="${46+i*28}" y="76" width="8" height="74" fill="${C.wh}"/><rect x="${46+i*28}" y="76" width="8" height="74" fill="#000" opacity=".05"/>`;
  const stork=(x,y,f)=>`<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M0 0q10-8 22-2q-8 2-10 8Z" fill="#fff"/><path d="M18-2l10-8" stroke="#fff" stroke-width="2"/><path d="M28-10l6 1" stroke="${C.rd}" stroke-width="2"/><path d="M4 0q6-10 16-6" fill="none" stroke="${C.ink}" stroke-width="2"/></g>`;
  for(let i=0;i<7;i++)s+=stork(52+i*36,60,i%2?1:-1);
  return wrap(cloud(70,30)+s+`<ellipse cx="160" cy="156" rx="60" ry="8" fill="${C.waL}"/>`+tree(20,156)+tree(300,156)+ground('#c9d3c0','#b5c2a8'))},
zilzila:()=>wrap(`<g transform="rotate(-6 90 150)"><rect x="50" y="70" width="70" height="80" fill="#cfd3cf"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${58+c*20}" y="${80+r*22}" width="12" height="12" fill="${C.wa}" opacity=".45"/>`).join('')).join('')}</g>
  <g transform="translate(196 76)"><rect width="64" height="64" fill="#7a7f82"/><path d="M28 0l6 18-8 14 10 32" stroke="#3b3f42" stroke-width="3" fill="none"/><circle cx="32" cy="32" r="16" fill="#e9e5d8"/><path d="M32 32V18M32 32l-12 7" stroke="${C.ink}" stroke-width="2.5" stroke-linecap="round"/></g>
  <path d="M0 150H320V180H0Z" fill="${C.g2}"/><path d="M40 150l20 8-6 6 22 6-4 10M190 150l-10 10 14 6-6 14" stroke="#4a3a26" stroke-width="3" fill="none"/>
  ${[[30,140],[136,144],[290,146]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="22" ry="7" fill="#e2d6c0" opacity=".85"/>`).join('')}`),
metro:()=>{let s=`<rect width="320" height="180" fill="#e9e1d0"/><path d="M0 96Q160 -10 320 96V0H0Z" fill="#cdbf9f"/><path d="M0 96Q160 4 320 96" fill="none" stroke="#a88c5a" stroke-width="5"/>`;
  for(const x of [40,120,200,280])s+=`<rect x="${x-8}" y="70" width="16" height="78" fill="#f4efe4"/><rect x="${x-11}" y="66" width="22" height="8" fill="#d2b77c"/><rect x="${x-11}" y="142" width="22" height="8" fill="#d2b77c"/>`;
  for(const x of [80,160,240])s+=`<path d="M${x} 30v14" stroke="#7a6640"/><circle cx="${x}" cy="50" r="8" fill="#fff4c9"/><circle cx="${x}" cy="50" r="14" fill="#fff4c9" opacity=".35"/>`;
  s+=`<rect x="0" y="148" width="320" height="32" fill="#7d7468"/><rect x="0" y="148" width="320" height="4" fill="${C.sun}"/><rect x="190" y="104" width="130" height="44" rx="10" fill="${C.bl}"/><rect x="200" y="112" width="40" height="18" rx="3" fill="${C.waL}"/><circle cx="208" cy="138" r="4" fill="${C.sun}"/>`;
  return `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid slice">${s}</svg>`},
muzey:()=>{let s=`<rect width="320" height="180" fill="#efe9de"/><rect x="0" y="150" width="320" height="30" fill="#b99a6e"/>`;
  const fr=(x,y,w,h,inner)=>`<rect x="${x-5}" y="${y-5}" width="${w+10}" height="${h+10}" fill="#7a5a36"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fbf6ea"/>${inner}`;
  s+=fr(30,40,90,70,`<circle cx="62" cy="70" r="18" fill="${C.rd}"/><path d="M80 98L110 50L112 104Z" fill="${C.bl}"/><rect x="38" y="90" width="40" height="10" fill="${C.sun}"/>`);
  s+=fr(150,30,70,90,`<path d="M150 120L185 60L220 120Z" fill="${C.tq}"/><circle cx="196" cy="52" r="10" fill="${C.sun}"/><rect x="160" y="40" width="18" height="40" fill="${C.ink}" opacity=".8"/>`);
  s+=fr(246,50,52,60,`<path d="M246 110q26-50 52-30V110Z" fill="#c26a1a"/><circle cx="262" cy="70" r="8" fill="${C.bl}"/>`);
  return `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid slice">${s}</svg>`},
saroy:()=>{let s=`<rect x="30" y="70" width="260" height="80" fill="${C.brL}"/><rect x="30" y="64" width="260" height="10" fill="#7a5a36"/><rect x="30" y="74" width="260" height="8" fill="${C.tq}"/>`;
  for(let i=0;i<8;i++){const x=46+i*33;s+=`<rect x="${x}" y="82" width="5" height="64" fill="#8a6237"/><path d="M${x-4} 82h13l-4 6h-5Z" fill="#6b4a2a"/><rect x="${x-3}" y="140" width="11" height="10" fill="#c7ab7a"/>`}
  s+=`<rect x="36" y="82" width="248" height="64" fill="#000" opacity=".12"/>`+portal(160,146,64,60);
  for(let x=40;x<290;x+=12)s+=`<path d="M${x} 64l6-8 6 8" fill="${C.tq}"/>`;
  return wrap(cloud(250,34)+s+tree(16,156)+tree(306,156)+ground())},
karvon:()=>{let s=`<rect x="20" y="92" width="280" height="58" fill="${C.br}"/>`;for(let x=24;x<120;x+=8)s+=`<rect x="${x}" y="92" width="5" height="58" fill="${C.brD}" opacity=".6"/>`;for(let x=200;x<296;x+=8)s+=`<rect x="${x}" y="92" width="5" height="58" fill="${C.brD}" opacity=".6"/>`;
  s+=`<rect x="120" y="60" width="80" height="90" fill="${C.br}"/>`+arch(160,150,46,74,C.brD)+arch(160,150,30,52,C.ink);
  const camel=(x,f=1)=>`<g transform="translate(${x} 150) scale(${f} 1)" fill="#a0703f"><path d="M-22-22q2-16 12-14q8-14 16-2q6-6 10 2q6-2 10 6l10-14q6-6 10 0l2 4-6 2-8 16q-2 6-8 6l-4 0q-20 6-44-6Z"/><path d="M-18-12v12M-12-12v12M8-12v12M14-12v12" stroke="#a0703f" stroke-width="3.5"/></g>`;
  return wrap(cloud(60,36)+s+ground()+camel(70)+camel(250,-1)+camel(286,-1))},
ot:()=>wrap(mountains()+`<path d="M0 150Q160 132 320 150V180H0Z" fill="#9fbf74"/>
  <g transform="translate(160 150) scale(1.15)"><g stroke="#7a431d" stroke-width="6" stroke-linecap="round"><path d="M30 -42L35 -1M21 -42L18 -1M-30 -44Q-38 -24 -36 -1M-22 -42L-17 -1"/></g>
  <path d="M-40 -50C-40 -64 -20 -66 0 -64C14 -63 24 -64 30 -70L44 -96C46 -100 52 -100 54 -97L66 -80C68 -76 64 -73 60 -75L50 -82C46 -74 42 -64 40 -52C38 -44 30 -40 24 -40L-30 -40C-38 -40 -42 -44 -40 -50Z" fill="#8a4f24"/>
  <path d="M-40 -54C-54 -50 -58 -36 -56 -18C-52 -34 -48 -44 -40 -48Z" fill="#4a2a12"/><path d="M30 -70L44 -96L50 -99L38 -94L26 -68Z" fill="#4a2a12"/><path d="M50 -99l2-7 3 7z" fill="#8a4f24"/>
  <circle cx="54" cy="-89" r="1.8" fill="#fff"/><path d="M-30 -40H24" stroke="#000" stroke-opacity=".12" stroke-width="4"/></g>`),
dala:()=>{let s=`<path d="M0 100H320V180H0Z" fill="#8fae6a"/>`;for(let i=0;i<9;i++){const y=104+i*9;s+=`<path d="M0 ${y}H320" stroke="${C.grD}" stroke-width="4"/>`;for(let x=(i%2)*10;x<320;x+=20)s+=`<circle cx="${x}" cy="${y-2}" r="2.6" fill="#fff"/>`}
  s+=`<path d="M200 100L150 180H180L222 100Z" fill="${C.wa}"/><path d="M206 110l-6 10M196 130l-8 14" stroke="${C.waL}" stroke-width="2"/>`;
  return wrap(cloud(80,36)+`<path d="M0 100Q160 84 320 100Z" fill="${C.mt}"/>`+s)},
hovuz:()=>wrap(tree(40,120,1.6)+tree(282,120,1.7)+portal(160,120,110,86)+
  `<rect x="0" y="118" width="320" height="62" fill="#cbb58a"/><rect x="40" y="124" width="240" height="46" fill="#bfa77a"/><rect x="48" y="130" width="224" height="34" fill="${C.wa}"/>
  <rect x="110" y="134" width="100" height="26" fill="${C.bl}" opacity=".5"/><path d="M70 140h40M200 150h50M90 156h30" stroke="${C.waL}" stroke-width="2"/>`)
};
const keys=Object.keys(S);
window.ILL={svg:k=>(S[k]||S.registon)(),keys};

window.EVILL={
"UZ-QA":["arx","hukm","maqbara","peshtoq","qala","masjid","masjid","rasad","peshtoq","sanoat"],
"UZ-SA":["arx","jang","muzey","hujjat","maqbara","maqbara","hukm","masjid","maqbara","registon","rasad","jang","shahar","registon","hujjat"],
"UZ-BU":["qala","jang","olim","somoniy","olim","minora","jang","maqbara","hovuz","chorminor","saroy","qala","minora"],
"UZ-XO":["olim","masjid","jang","maqbara","qala","saroy","kalta","hujjat","minora","qala","kalta"],
"UZ-QR":["arx","qala","qala","qala","olim","maqbara","hujjat","muzey","orol"],
"UZ-TK":["arx","masjid","masjid","jang","shahar","hujjat","zilzila","metro","maydon","hujjat","maydon","masjid"],
"UZ-TO":["gor","maqbara","sanoat","tabiat","sanoat","suv","tabiat"],
"UZ-SI":["dala","shahar","sanoat","suv"],
"UZ-JI":["gor","jang","jang","tabiat","suv"],
"UZ-NW":["gor","qala","somoniy","karvon","sanoat","shahar"],
"UZ-SU":["gor","arx","qala","budda","arx","maqbara","maqbara","maqbara","hunar"],
"UZ-FA":["ot","budda","olim","qala","saroy","jang","hujjat","hunar","hunar"],
"UZ-AN":["arx","hukm","jang","zilzila","sanoat"],
"UZ-NG":["arx","qala","qala","olim","masjid"]};
window.HERO={"UZ-QA":"peshtoq","UZ-SA":"registon","UZ-BU":"minora","UZ-XO":"kalta","UZ-QR":"qala","UZ-TK":"maydon","UZ-TO":"tabiat","UZ-SI":"dala","UZ-JI":"gor","UZ-NW":"karvon","UZ-SU":"budda","UZ-FA":"hunar","UZ-AN":"hukm","UZ-NG":"masjid"};
})();
