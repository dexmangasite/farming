import{c as Jv}from"./chunk-YVSA2ZOB.js";var En={width:1343,height:1171,left:-167.5,north:-146.25,scale:4},An=r=>(r-En.left)*En.scale,Cn=r=>(r-En.north)*En.scale,He=[[-41,-49],[-50,31],[47,-26],[-106,32],[102,-65]],ef=[26,8],Ju=[[[-8,-171],[3,-140],[5,-127],[-23,-104],[-19,-97],[5,-89],[36,-84],[60,-73],[68,-59],[61,-44],[44,-36],[17,-29],[-12,-27],[-36,-26],[-54,-23],[-65,-13],[-67,-2],[-62,9],[-49,17],[-29,24],[-10,27],[20,28],[42,26],[65,30],[86,42],[96,57],[92,78],[75,105],[49,125],[38,163]],[[42,26],[55,17],[62,-6],[66,-14],[80,-23],[117,-25],[145,-31],[180,-34]]],Ku=[[-86,21,10,5],[-88,113,14,6],[-66,104,7,4],[-43,119,9,5]],zl=[[-103,-33],[14,-67],[0,0],[106,-11],[32,64]],nn={market:ef,common:[0,9],west:[-28,7],ferry:[-36,-7],south:[-29,42],ford:[-36,-32],east:[48,-6],eastbank:[77,-6],north:[12,-58],creek:[-100,-23],delta:[105,2],grove:[31,74],lake:[-85,32],marsh:[-60,98],cave:[103,-89],pass:[75,-39],ridge:[-87,-75],sluice:[-50,48],willow:[-106,49],plains:[-22,70],...Object.fromEntries(He.map(([r,e],t)=>["home"+t,[r,e+17]]))},kl=[];function Qe(r,e,...t){kl.push({a:r,b:e,line:[nn[r],...t,nn[e]]})}Qe("market","common",[17,11],[8,10]);Qe("common","west",[-12,13]);Qe("west","ferry",[-36,2]);Qe("ferry","ford",[-36,-15],[-36,-32]);Qe("ford","home0",[-38,-32]);Qe("home0","creek",[-59,-30],[-74,-23],[-86,-20]);Qe("creek","ridge",[-85,-22],[-81,-48],[-92,-60]);Qe("home0","north",[-24,-42],[-6,-51]);Qe("west","south",[-29,14],[-29,35]);Qe("south","sluice",[-39,46]);Qe("sluice","lake",[-64,42],[-77,34]);Qe("lake","willow",[-97,37]);Qe("willow","marsh",[-93,59],[-82,81]);Qe("south","plains",[-20,51]);Qe("plains","marsh",[-43,83]);Qe("plains","grove",[1,72],[18,78]);Qe("market","east",[38,6],[44,1]);Qe("east","eastbank",[54,-6],[70,-6]);Qe("eastbank","delta",[90,-3]);Qe("east","pass",[58,-20],[68,-27]);Qe("pass","cave",[85,-54],[85,-72],[91,-83]);Qe("pass","home4",[88,-45]);Qe("north","pass",[37,-60],[55,-57],[77,-57]);Qe("willow","home3");Qe("sluice","home1");Qe("home2","east");for(let r=0;r<5;r++){let[e,t]=He[r];nn["door"+r]=[e,t+2.65],Qe("door"+r,"home"+r)}var Kv=[[-36,-26,0,15],[-29,24,0,18],[62,-6,1,16],[68,-57,1,18]],$v=(r,e)=>Kv.some(([t,n,i,s])=>Math.abs(r-t)<(i?s/2:2.22)&&Math.abs(e-n)<(i?2.22:s/2));function tf(r,e,t){let n=1/0;for(let i=1;i<t.length;i++){let[s,a]=t[i-1],o=t[i][0]-s,c=t[i][1]-a,l=Math.min(1,Math.max(0,((r-s)*o+(e-a)*c)/(o*o+c*c||1)));n=Math.min(n,(r-s-o*l)**2+(e-a-c*l)**2)}return Math.sqrt(n)}function as(r,e){return $v(r,e)?!1:Ju.some((t,n)=>tf(r,e,t)<(n?3.55:5.3))||Ku.some(([t,n,i,s])=>((r-t)/i)**2+((e-n)/s)**2<1)}var os=(r,e)=>Math.min(...kl.map(t=>tf(r,e,t.line)));function $u(r,e){if(r>73&&e<-75)return"Hang \u0110\xE1";if(e>83&&r<-26)return"\u0110\u1EA7m L\u1EA7y Hoang";if(r<-62&&e<-55)return"R\u1EEBng n\xFAi Ba V\xEC";if(Math.hypot(r+86,e-21)<16)return"H\u1ED3 Sen";if(Math.hypot(r-26,e-8)<12)return"Ch\u1EE3 phi\xEAn";for(let[t,[n,i]]of zl.entries())if(Math.hypot(r-n,e-i)<26)return["Su\u1ED1i Trong","Ph\xF9 Sa","Trung T\xE2m","\u0110\xF4ng Ng\u1EA1n","R\u1EEBng Xanh"][t];return"Thung l\u0169ng S\xF4ng Lam"}var vr=[...He.map(([r,e])=>[r-7.35,e+.78]),[-7.35,1],[35,3],[96,-93],[110,-93],...zl.filter((r,e)=>e!==2).flatMap(([r,e])=>[[r-10,e+4],[r+10,e+4]])],Ta=r=>vr.findIndex(([e,t])=>Math.abs(r.x-e)<1.28&&r.z-t>1.68&&r.z-t<3.49&&r.y<.55),nf=Object.fromEntries(vr.map(([r,e],t)=>["tower"+t,[r,e+2.76]])),ls={...Object.fromEntries(He.map(([r,e],t)=>["yard"+t,[r,e+7]])),market:ef,marsh:[-60,89],cave:[104,-77],ridge:nn.ridge,north:nn.north,lake:nn.lake,delta:nn.delta,grove:nn.grove,creek:nn.creek};var Kn={clear:{label:"N\u1EAFng nh\u1EB9",growth:1.1,wet:!1,hint:"C\xE2y l\u1EDBn nhanh h\u01A1n 10%."},rain:{label:"M\u01B0a",growth:1.25,wet:!0,hint:"T\u1EF1 t\u01B0\u1EDBi v\xE0 t\u0103ng 25% t\u1ED1c \u0111\u1ED9 l\u1EDBn."},storm:{label:"D\xF4ng b\xE3o",growth:.55,wet:!0,hint:"T\u1EF1 t\u01B0\u1EDBi nh\u01B0ng gi\u1EA3m 45% t\u1ED1c \u0111\u1ED9 l\u1EDBn."},dry:{label:"Kh\xF4 h\u1EA1n",growth:.4,wet:!1,hint:"Gi\u1EA3m 60% t\u1ED1c \u0111\u1ED9 l\u1EDBn."}};function rf(r=Date.now()){return{dawn:r,weatherStart:r,seed:Math.floor(Math.random()*4294967296)}}function Qv(r,e){if(e===0)return"clear";let t=Math.imul(e+1^r.seed,73244475);t=Math.imul(t^t>>>16,73244475);let n=((t^t>>>16)>>>0)%100;return n<16?"storm":n<45||e%4===2?"rain":n<72?"dry":"clear"}function e_(r,e){return Math.max(0,Math.floor((e-r.weatherStart)/15e4))}function Qu(r,e){let t=Math.max(0,e-r.dawn),n=t%12e5,i=n>=6e5,s=12e5-n,a=Math.floor(n%6e5/1e3),o=(360+Math.floor(n*1440/12e5))%1440,c=[Math.floor(o/60),o%60].map(h=>String(h).padStart(2,"0")).join(":"),l=n<575e3?0:n<625e3?(n-6e5+25e3)/(2*25e3):Math.min(1,s/25e3);return{night:i,day:1+Math.floor(t/12e5),clockText:c,progress:a/(6e5/1e3),darkness:l,untilDawn:s,weather:Qv(r,e_(r,e))}}function sf(r,e){let{night:t,untilDawn:n}=Qu(r,e);return t?(r.dawn-=n,!0):!1}var hi=[["L\xFAa m\xEC",48,10,4],["C\xE0 r\u1ED1t",78,25,8],["B\xED ng\xF4",120,50,15],["H\u01B0\u1EDBng d\u01B0\u01A1ng",95,36,12],["\u1EDAt \u0111\u1ECF",64,18,6],["B\u1EAFp c\u1EA3i",86,30,10]],af=[["\u0110\u1ED3ng c\u1ECF S\xF4ng Lam",0,7,"Th\xE1p canh, nh\xE0 kho v\xE0 b\xE3i b\xF2"],["R\u1EEBng \u0110om \u0110\xF3m",-33,-3,"\u0110om \u0111\xF3m v\xE0 h\u1ED3 n\u01B0\u1EDBc gi\u1EEFa r\u1EEBng"],["\u0110\u1ED3ng Hoa B\xEAn Su\u1ED1i",39,-3,"C\u1EA7u g\u1ED7, hoa d\u1EA1i v\xE0 b\u1EDD \u0111\xF4ng"],["\u0110\u1ED3i C\u1ED5 T\xEDch",0,-31,"V\xF2ng \u0111\xE1 v\xE0 pha l\xEA tr\xEAn \u0111\u1ED3i"],["Thung l\u0169ng S\xF4ng Lam",0,49,"N\u0103m c\u0103n nh\xE0 d\u1ECDc \u0111\u01B0\u1EDDng l\xE0ng"],["Khu Ru\u1ED9ng Ri\xEAng",0,45,"N\u0103m ru\u1ED9ng c\xF3 64 \xF4 m\u1ED7i ru\u1ED9ng"]],of=["B\u1EBFn Ph\xF9 Sa","B\u1EDD Nam","B\u1EBFn \u0110\xF4ng","H\u1ED3 Sen","\u0110\u01B0\u1EDDng Hang \u0110\xE1"],lf=[16094576,8107745,13211098,16369493,7720330],ed=[5,8,12,18,25,32,40,50,65,80],dn=He.flatMap(([r])=>[r-6.25,r+6.25]),ui=r=>He[r>>1][1]+9.6,di=(r,e)=>({x:dn[r]+(e%8-3.5)*1.25,z:ui(r)+(Math.floor(e/8)-3.5)*1.25}),t_=()=>Object.fromEntries(Array.from({length:8},(r,e)=>[e,{k:0,g:1,wet:!0,boost:!1,hp:26}]));function cf(r,e){let t=dn.findIndex((n,i)=>r>=n-5&&r<n+5&&e>=ui(i)-5&&e<ui(i)+5);return t<0?null:{slot:t,id:Math.floor((e-ui(t)+5)/1.25)*8+Math.floor((r-dn[t]+5)/1.25)}}var gt=(r,e)=>Math.hypot(r.x-e.x,r.z-e.z);function Ea(r,e){return e>12?4:e<-19?3:r<-15?1:r>15?2:0}function td(r,e){return Math.abs(r)<=161&&Math.abs(e)<=138&&!as(r,e)}function hf(){let r=dn.map((e,t)=>t%2?Object.fromEntries(Array.from({length:8},(n,i)=>[i+56,{k:2,g:1,wet:!0,boost:!1,hp:26}])):t_());return{gold:100,seeds:[10,3,2,2,3,3],rare:0,harvest:0,wet:0,planted:0,slot:0,fields:r,seed:0,env:rf(0),clock:0,seen:[0],wave:0,raid:null,chests:[],defended:0}}function nd(r){let e=(t,n=1e9)=>Number.isInteger(t)&&t>=0&&t<=n;return!r||!e(r.slot,4)||!e(r.seed,5)||!e(r.gold)||!e(r.wave,10)||!e(r.rare)||!e(r.defended,10)||!Array.isArray(r.seeds)||r.seeds.length!==6||!r.seeds.every(t=>e(t))||!Number.isFinite(r.clock)||!Number.isFinite(r.env?.dawn)||!Number.isFinite(r.env?.weatherStart)||!e(r.env?.seed,4294967295)||!Array.isArray(r.seen)||!Array.isArray(r.chests)||!Array.isArray(r.fields)||r.fields.length!==10||!r.fields.every(t=>t&&Object.entries(t).every(([n,i])=>e(+n,63)&&e(i?.k,5)&&Number.isFinite(i.g)&&i.g>=0&&i.g<=1&&Number.isFinite(i.hp)))?!1:!r.raid||r.wave>0&&Array.isArray(r.raid.list)&&r.raid.list.every(t=>e(t.id)&&Number.isFinite(t.hp)&&Number.isFinite(t.x)&&Number.isFinite(t.z))}var pi=r=>Qu(r.land.env,r.land.clock),hs=r=>gt(r.p,{x:He[r.land.slot][0]+7.65,z:He[r.land.slot][1]+3.35})<2.25;function uf(r){return!hs(r)||r.land.raid?!1:sf(r.land.env,r.land.clock)}function df(r,e){let t=r.land;return!hi[e]||t.gold<hi[e][3]?!1:(t.seeds[e]++,t.gold-=hi[e][3],!0)}function pf(r,e,t,n=2*r.land.slot){let i=r.land,s=i.fields[n],a=i.seed;if(!s||!Number.isInteger(n)||n>>1!==i.slot)return"\u0110\xE2y l\xE0 ru\u1ED9ng c\u1EE7a ng\u01B0\u1EDDi kh\xE1c";let o=s[e];if(!Number.isInteger(e)||e<0||e>=64||gt(r.p,di(n,e))>15.5)return"\u0110\u1EBFn g\u1EA7n \xF4 \u0111\u1EA5t h\u01A1n";if(t==="seed"){if(o)return"\xD4 \u0111\xE3 c\xF3 c\xE2y";if(i.seeds[a]<1)return"H\u1EBFt h\u1EA1t \xB7 M\u1EDF ch\u1EE3 h\u1EA1t gi\u1ED1ng";i.seeds[a]--,i.planted++,s[e]={k:a,g:0,wet:Kn[pi(r).weather].wet,boost:!1,hp:26}}else{if(!o)return"\xD4 tr\u1ED1ng \xB7 Gieo h\u1EA1t tr\u01B0\u1EDBc";if(t==="harvest"){if(o.g<1)return"\u0110ang l\u1EDBn \xB7 "+Math.floor(o.g*100)+"%";o.boost&&r.crop.bonusHarvests++,Math.random()<(o.boost?.12:.05)&&i.rare++,i.gold+=hi[o.k][2],i.seeds[o.k]++,i.harvest++,delete s[e]}else{if(o.g===1)return"C\xE2y \u0111\xE3 ch\xEDn \xB7 H\xE3y thu ho\u1EA1ch";if(t==="irrigate"){if(o.wet)return"\xD4 \u0111\xE3 \u1EA9m";o.wet=!0,i.wet++}else if(t==="boost"){if(o.boost)return"\u0110\xE3 b\xF3n nh\u1EDBt";if(!r.gel)return"H\u1EA1 Slime r\u1ED3i nh\u1EB7t nh\u1EDBt";o.boost=!0,r.gel--}else return"Ch\u1ECDn c\xF4ng c\u1EE5"}}return r.workPose={name:t,left:.37},""}function mf(r,e=4.8){let t=r.land;for(let n of[2*t.slot,2*t.slot+1])for(let[i,s]of Object.entries(t.fields[n]))!s.wet&&gt(di(n,+i),r.p)<e&&(s.wet=!0,t.wet++)}function Gl(r,e){let t=r.land;t.clock+=e*1e3,r.workPose&&(r.workPose.left-=e)<=0&&(r.workPose=null);let n=Kn[pi(r).weather];for(let s of t.fields.slice(t.slot*2,t.slot*2+2))for(let a of Object.values(s))a.g>=1||(n.wet&&!a.wet&&(a.wet=!0,t.wet++),a.g=Math.min(1,a.g+e*n.growth*(a.wet?1:.46)*(a.boost?2:1)/hi[a.k][1]));hs(r)&&(r.p.hp=Math.min(r.p.maxHp,r.p.hp+28*e),r.p.mp=Math.min(r.p.maxMp,r.p.mp+19*e));let i=Ea(r.p.x,r.p.z);t.seen.includes(i)||(t.seen.push(i),t.gold+=5)}function cs(r,e,t){Object.assign(r.p,{x:e,z:t,y:0,vy:0});for(let n of[r.cat,r.cam])Object.assign(n,{x:e,z:t,vx:0,vz:0});return r.disc=r.flame=r.blast=null,r.effects=[],!0}function ff(r,e){if(!Number.isInteger(e)||e<0||e>9||r.land.raid||e===3&&!r.win||r.p.cool>0||r.enemies.some(t=>t.hp&&gt(t,r.p)<3.3))return!1;if(e===9)return cs(r,26+(r.land.slot-2)*1.64,8);if(e>=4){let[t,n]=He[e-4];return cs(r,t,n+7)}return cs(r,af[e][1],af[e][2])}function gf(r){let e=r.land,[t,n]=He[e.slot];return e.raid||e.wave>=10||gt(r.p,{x:t,z:n+8})>12?!1:(e.wave++,e.raid={timer:15,count:0,list:[],lost:0,owner:e.slot},!0)}function Hl(r,e){let t=r.land,n=t.raid;if(!n)return;n.timer-=e,n.list=n.list.filter(s=>s.hp>0);let i=ed[t.wave-1];if(n.count>=i&&!n.list.length)return t.gold+=25*t.wave,t.defended++,t.raid=null,!0;if(n.timer<=0&&n.count<i&&n.list.length<12){let s=n.count++,a=s===0&&t.wave%5===0,o=a?t.wave===10?"king":"sky":["green","fire","ice"][s%3],c=He[t.slot][0]+(s%2?6:-6)+s*3.3%5-2,l=He[t.slot][1]+16,h=a?t.wave===10?260:100:17+3*t.wave;n.list.push({id:5+t.slot*100+s,owner:t.slot,type:o,name:a?"Th\u1EE7 l\u0129nh":"Slime",level:t.wave,x:c,z:l,home:{x:c,z:l},hp:h,maxHp:h,atk:9+t.wave*2,def:t.wave,speed:1.12+t.wave*.075,range:a?2:1.12,cool:0,wind:0,hit:0,raid:!0,boss:a}),n.timer=Math.max(.57,1.32-t.wave*.065)}return!1}function vf(r,e,t){let n=r.land,i=e.owner,s=1/0,a,o,c;for(let h=i*2;h<i*2+2;h++)for(let u of Object.keys(n.fields[h])){let d=di(h,+u),p=gt(e,d);p<s&&(s=p,a=d,o=h,c=u)}if(gt(e,r.p)<3.3||!a&&gt(e,r.p)<8)return!1;e.wind=0,a??={x:He[i][0],z:He[i][1]+10};let l=gt(a,e);if(l>.84)e.x+=(a.x-e.x)/l*e.speed*t,e.z+=(a.z-e.z)/l*e.speed*t;else if(o!=null&&!e.cool){let h=n.fields[o];h[c].hp-=e.boss?13:5,e.cool=1.75,h[c].hp<=0&&(delete h[c],r.owners[i].land.raid.lost++)}return!0}var _f;function xf(r){_f=r}var id=r=>"#"+lf[r].toString(16),yf=r=>He.findIndex(([e,t])=>Math.abs(r.p.x-e)<15&&r.p.z>t-4&&r.p.z<t+18);function Mf(r,e=!1){let t=r.land,n=t.slot,i=pi(r),[s,a]=He[n];return`<div class="journey"><div class="chart">
 ${sd("valley","",r.land.slot,e)}</div><div class="legend">
 <div class="row"><b id="online"></b><small>${i.clockText} \xB7 ${Kn[i.weather].label}</small></div>
 <h3>${e?"\u2726 Ch\u1ECDn n\u01A1i d\u1ECBch chuy\u1EC3n":"\u0110i b\u1ED9 theo \u0111\u01B0\u1EDDng l\xE0ng"}</h3>
 <div id="villagers">${r.users.map((o,c)=>'<button data-walk="yard'+c+'"><b style="background:'+id(c)+'">'+(c+1)+"</b> "+o+(c===n?" \xB7 B\u1EA1n":"")+"<span></span></button>").join("")}</div>
 <div class="dest"><button class="upgrade" data-walk="market">Ch\u1EE3 phi\xEAn</button><button data-walk="lake">H\u1ED3 Sen</button><button data-walk="cave">Hang \u0110\xE1</button><button data-walk="marsh">\u0110\u1EA7m l\u1EA7y</button><button data-walk="north">Ph\xF9 Sa</button><button data-walk="ridge">N\xFAi Ba V\xEC</button></div>
 <p>${e?"Ch\u1EA1m m\u1ED9t n\xF4ng tr\u1EA1i \u0111\u1EC3 \u0111\u1EBFn s\xE2n nh\xE0 ho\u1EB7c ch\u1ECDn m\u1ED9t \u0111\u1ECBa \u0111i\u1EC3m \u0111\u1EC3 \u0111\u1EBFn ngay.":"Ch\u1ECDn \u0111\u1ECBa \u0111i\u1EC3m \u0111\u1EC3 t\u1EF1 \u0111i. D\xF9ng c\u1EA7n \u0111i\u1EC1u khi\u1EC3n ho\u1EB7c ph\xEDm di chuy\u1EC3n \u0111\u1EC3 ng\u1EEBng."}</p>
 ${e?'<div class="dest"><button data-walk="creek">Su\u1ED1i Trong</button><button data-walk="delta">\u0110\xF4ng Ng\u1EA1n</button><button data-walk="grove">R\u1EEBng Xanh</button></div>':""}
 <h3>Di chuy\u1EC3n nhanh</h3>
 <div class="dest"><button data-go="${4+n}">V\u1EC1 nh\xE0</button><button data-go="9">H\u1EB9n \u1EDF ch\u1EE3</button><button data-go="0">B\xE3i b\xF2</button><button id="wave" ${t.raid||t.wave>=10||gt(r.p,{x:s,z:a+8})>12?"disabled":""}>\u0110\u1EE3t Slime ${Math.min(10,t.wave+1)}</button></div>
 <small>${Kn[i.weather].hint} \xB7 Thu ${t.harvest} c\xE2y</small>
 <div class="row"><button id="sleep" ${hs(r)&&i.night&&!t.raid&&r.peers.length===1?"":"disabled"}>Ng\u1EE7</button><button id="openSave">B\u1EA3n l\u01B0u</button></div>
 </div></div>`}function rd(r){document.querySelector("#online").textContent="Ch\u01A1i \u0111\u01A1n",ad(r,document.querySelector("#valley")),document.querySelectorAll("#villagers span").forEach((e,t)=>{let n=r.peers.find(i=>i.i===t);e.textContent=n?"\u25CF "+Math.round(gt(r.p,n.p))+" m":"N\xF4ng tr\u1EA1i",e.style.color=n?"#a4f78e":"#c3bbab"})}var n_=[["ridge","N\xFAi Ba V\xEC",0,-34],["cave","Hang \u0110\xE1",0,-67],["north","Ph\xF9 Sa",8,-108],["creek","Su\u1ED1i Trong",-12,-106],["delta","\u0110\xF4ng Ng\u1EA1n",4,-116],["grove","R\u1EEBng Xanh",4,53],["common","Trung T\xE2m",0,-99],["lake","H\u1ED3 Sen",-15,-82],["marsh","\u0110\u1EA7m L\u1EA7y Hoang",0,85],["market","Ch\u1EE3 phi\xEAn",48,61]];function i_(r,e){return n_.map(([t,n,i,s])=>{let[a,o]=t==="market"?[26+(r-2)*2,8+Math.abs(r-2)]:e&&ls[t]?ls[t]:nn[t],c=n.length*13+28,l=t==="common"&&e?'data-go="0"':'data-walk="'+t+'"';return`<g class="landmark" transform="translate(${An(a)} ${Cn(o)})">
   <path d="M0 0L${i} ${s}" pointer-events="none" stroke="#201c14" stroke-width="4"/><path d="M0 0L${i} ${s}" stroke="#f9de96" stroke-width="2"/>
   <circle r="4.5" fill="#fff3bc" stroke="#302619" stroke-width="2" pointer-events="none"/>
   <g transform="translate(${i} ${s})"><g class="scaleLabel" ${l}><rect x="${-c/2}" y="-19" width="${c}" height="38" rx="6"/>
   <text text-anchor="middle" y="8">${n}</text></g></g><circle ${l} r="13" fill="transparent"/></g>`}).join("")}function r_(){return dn.map((r,e)=>`<g transform="translate(${An(r)-20} ${Cn(ui(e))-20})">
 <rect width="40" height="40" fill="#b47746" stroke="#492a19" stroke-width="2"/>
 <path d="${Array.from({length:7},(t,n)=>"M"+(n+1)*5+" 0v40M0 "+(n+1)*5+"h40").join("")}" stroke="#724126" stroke-width=".75"/></g>`).join("")}function sd(r,e="",t=0,n=!1){let{width:i,height:s}=En;return`<svg id="${r}" preserveAspectRatio="xMidYMid meet" viewBox="0 0 ${i} ${s}" aria-label="B\u1EA3n \u0111\u1ED3 S\xF4ng Lam tr\u1EF1c ti\u1EBFp">
 <image width="${i}" height="${s}" href="${_f}" preserveAspectRatio="none"/>
 <g pointer-events="none">${r_()}<g class="plants"></g></g>
 ${i_(t,n)}
 ${He.map(([a,o],c)=>`<g class="homestead" data-walk="yard${c}" transform="translate(${An(a)} ${Cn(o)})">
 <title>N\xF4ng tr\u1EA1i ${c+1}</title><rect x="-46" y="-17" width="92" height="76" fill="transparent"/>
 <g transform="translate(0 -29)"><g class="scaleLabel"><path d="M-18 -6L0 -22 18 -6V15H-18Z" fill="${id(c)}" stroke="#281d12" stroke-width="3"/><text text-anchor="middle" y="8" fill="#211c13" font-size="23" font-weight="900">${c+1}</text></g></g></g>`).join("")}
 <g class="way" pointer-events="none"></g>${e}<g class="people" pointer-events="none"></g>
 </svg>`}var Vl=new WeakMap;function s_(r,e){let t=e.querySelector(".plants");if(Vl.has(t)&&Vl.get(t).fields===r.land.fields)return;let n=[];for(let[s,a]of r.land.fields.entries())for(let[o,c]of Object.entries(a)){let{x:l,z:h}=di(s,+o),u=c.g>=1?["#ffdd63","#ff8c32","#fc9326","#ffdf39","#ef412c","#aadc63"][c.k]:c.boost?"#8afa85":"#81b947";n.push('<rect x="'+(An(l)-2.18)+'" y="'+(Cn(h)-2.18)+'" width="4.36" height="4.36" fill="'+(c.wet?"#734c36":"#b47746")+'"/><circle cx="'+An(l)+'" cy="'+Cn(h)+'" r="'+(c.g>=1?2.2:c.g>.38?1.6:1)+'" fill="'+u+'"/>')}let i=n.join("");Vl.get(t)?.sig!==i&&(t.innerHTML=i),Vl.set(t,{sig:i,fields:r.land.fields})}function ad(r,e){s_(r,e);let t=[];e.querySelector(".people").innerHTML=r.peers.map(({i,p:s})=>{let a=i===r.land.slot?r.p:s,o=An(a.x),c=Cn(a.z),l=o,h=c;for(;t.some(([u,d])=>Math.hypot(u-l,d-h)<39);)h+=c<220?41:-41;return t.push([l,h]),'<circle cx="'+o+'" cy="'+c+'" r="5" stroke="#2f2215" stroke-width="2" fill="#fff"/><path stroke="#f7e9bd" stroke-width="3" d="M'+o+" "+c+"L"+l+" "+h+'"/><g transform="translate('+l+" "+h+')"><g class="scaleLabel"><circle r="18" stroke-width="5" fill="'+id(i)+'" stroke="'+(i===r.land.slot?"white":"#202117")+'"/><text text-anchor="middle" font-size="25" font-weight="bold" y="9" fill="#201813">'+(i+1)+"</text></g></g>"}).join("");let n=[[r.p.x,r.p.z],...r.path].map(([i,s])=>An(i)+","+Cn(s)).join(" ");e.querySelector(".way").innerHTML='<polyline fill="none" stroke="#391c16" stroke-width="11" points="'+n+'"/><polyline fill="none" stroke="#ffdc5f" stroke-dasharray="13 5" stroke-width="7" points="'+n+'"/>'}function bf(r){let e=vr.map(([v,y],S)=>`<g class="beacon" data-walk="tower${S}" transform="translate(${An(v)} ${Cn(y)})">
 <title>\u0110i t\u1EDBi th\xE1p d\u1ECBch chuy\u1EC3n</title><circle r="20" fill="#143c38" stroke="#7fffe4" stroke-width="3"/>
 <path d="M0 -15L4 -4 15 0 4 4 0 15 -4 4 -15 0 -4 -4Z" fill="#9cfff2"/></g>`).join("");document.body.insertAdjacentHTML("beforeend",`
 <div id="aerial" hidden>
  ${sd("vista",'<g id="beacons" style="display:none">'+e+"</g>",r.land.slot)}
  <div id="mapScale">
   <button type="button" id="closer" aria-label="Ph\xF3ng to">+</button>
   <button type="button" id="fit" aria-label="Xem to\xE0n b\u1EA3n \u0111\u1ED3">1\xD7</button>
   <button type="button" id="farther" aria-label="Thu nh\u1ECF">\u2212</button>
  </div>
  <div id="mapbar">
   <button id="mapMenu" title="M\u1EDF b\u1EA3n \u0111\u1ED3 v\xE0 danh s\xE1ch ng\u01B0\u1EDDi ch\u01A1i">S\xF4ng Lam \xB7 M</button>
   <button id="showTowers" aria-pressed="false">\u2726 Hi\u1EC7n th\xE1p</button>
  </div>
 </div><button id="zoom">To\xE0n c\u1EA3nh \xB7 V</button>`);let t=document.querySelector("#aerial"),n=document.querySelector("#vista"),i=document.querySelector("#zoom"),s=document.querySelector("#showTowers"),a=document.querySelector("#beacons"),{width:o,height:c}=En,l=t.querySelector("#fit"),h=1,u=o/2,d=c/2,p=null,m=!1;function _(){let v=o/(2*h),y=c/(2*h);u=Math.max(v,Math.min(o-v,u)),d=Math.max(y,Math.min(c-y,d)),n.setAttribute("viewBox",[u-v,d-y,2*v,2*y].join(" ")),n.style.setProperty("--badge",1/Math.pow(h,.7)),l.textContent=h+"\xD7",t.querySelector("#closer").disabled=h>=4,t.querySelector("#farther").disabled=h<=1}function f(v,y,S){let M=h;h=Math.max(1,Math.min(4,h+v)),y!=null?(u=y+(u-y)*M/h,d=S+(d-S)*M/h):M===1&&(u=An(r.p.x),d=Cn(r.p.z)),_()}t.querySelector("#closer").onclick=()=>f(1),t.querySelector("#farther").onclick=()=>f(-1),l.onclick=()=>f(-4),n.onwheel=v=>{v.preventDefault();let y=new DOMPoint(v.clientX,v.clientY).matrixTransform(n.getScreenCTM().inverse());f(-Math.sign(v.deltaY),y.x,y.y)},n.onpointerdown=v=>{m=!1,h>1&&v.isPrimary&&(p={id:v.pointerId,x:v.clientX,y:v.clientY,cx:u,cy:d,ratio:n.getScreenCTM().a})},n.onpointermove=v=>{if(!p||p.id!==v.pointerId)return;let y=v.clientX-p.x,S=v.clientY-p.y;!m&&Math.hypot(y,S)<5||(m||n.setPointerCapture(v.pointerId),m=!0,u=p.cx-y/p.ratio,d=p.cy-S/p.ratio,_())},n.onpointerup=n.onpointercancel=n.onlostpointercapture=()=>{p=null};let g=0;function x(){ad(r,n),g=performance.now()+65}return i.onclick=()=>{t.hidden=!t.hidden,document.body.classList.toggle("overlook",!t.hidden),i.textContent=t.hidden?"To\xE0n c\u1EA3nh \xB7 V":"C\u1EADn c\u1EA3nh \xB7 V",t.hidden||(f(-4),x())},s.onclick=()=>{let v=s.getAttribute("aria-pressed")!=="true";s.setAttribute("aria-pressed",String(v)),s.textContent=v?"\u2726 \u1EA8n th\xE1p":"\u2726 Hi\u1EC7n th\xE1p",a.style.display=v?"":"none"},document.querySelector("#mapMenu").onclick=()=>document.querySelector("#place").click(),n.onclick=v=>{if(m)return;let y=v.target.closest("[data-walk]");y&&r.send("walk",y.dataset.walk)},addEventListener("keydown",v=>{v.repeat||document.querySelector("dialog[open]")||(v.code==="KeyV"||!t.hidden&&v.code==="Escape")&&i.click()}),()=>t.hidden?!1:(performance.now()>=g&&x(),!0)}function Sf(r){let e=document.createElement("canvas");e.width=e.height=2048;let t=e.getContext("2d");t.scale(5,5),t.translate(204.8,204.8),t.fillStyle="#000",t.fillRect(-205,-205,410,410),t.lineCap="round",t.lineJoin="round";function n(a,o,c){t.beginPath();for(let[l,h]of a)t.lineTo(l,h);t.lineWidth=o,t.strokeStyle=c,t.stroke()}function i(a,o,c,l,h){t.fillStyle=h,t.beginPath(),t.ellipse(a,o,c,l,0,0,Math.PI*2),t.fill()}for(let[a,o]of zl){for(let c=24;c>9;c-=2.5)i(a,o,c,c*.77,"#000040"),i(a,o,c-.47,c*.77-.45,c%5<2?"#000099":"#0000d6");i(a,o,11,8,"#c60000")}for(let[a,o]of He)n([[a-7.35,o+2.8],[a,o+3.5],[a+7.65,o+3.42]],1.75,"#d90000"),i(a,o+1,3.35,2.7,"#bb0000");for(let{line:a}of kl)n(a,3.4,"#840000"),n(a,2.94,"#ff0000");n([[0,-18],[0,9]],2,"#ff0000"),n([[-14,-2.7],[14,-2.7]],2,"#ff0000"),i(26,8,7.4,6.5,"#ff0000");for(let[a,o]of[[2.9,"#004300"],[1.4,"#006d00"],[0,"#00ac00"],[-1.6,"#00d600"],[-3.4,"#00ff00"]]){Ju.forEach((c,l)=>n(c,(l?7.1:10.6)+a,o));for(let[c,l,h,u]of Ku)i(c,l,h+a*.5,u+a*.5,o)}let s=new r.CanvasTexture(e);return s.flipY=!1,s}function wf(r,e){let t=[],n=[],i=777,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,a=new r.Color;function o(u,d,p,m){a.setHex(m).multiplyScalar(.82+s()*.22),t.push(...u,...d,...p);for(let _=0;_<3;_++)n.push(a.r,a.g,a.b)}function c(u,d,p,m){let _=[];for(let f=0;f<4;f++){let g=[];for(let x=0;x<9;x++){let v=x*Math.PI*2/9,y=(.83+s()*.33)*p*[.74,.5,.21,0][f];g.push([u+y*Math.cos(v)+f*.25,f===0?-.48:p*([0,.32,.72,1][f]+(f===3?0:s()*.1)),d+y*Math.sin(v)])}_.push(g)}for(let f=0;f<3;f++)for(let g=0;g<9;g++){let x=(g+1)%9,v=_[f],y=_[f+1],S=m?[6705997,5457218,9909033][f]:[4612160,7567722,p>12?14739676:9868151][f];o(v[g],y[g],v[x],S),o(v[x],y[g],y[x],S)}}for(let u=0;u<335;u++){let d=s()*348-174,p=s()*292-146;(Math.abs(d)>156||Math.abs(p)>133||p<-88&&d<-32||p<-108||d>108&&p<-72)&&os(d,p)>12&&!as(d,p)&&c(d,p,7+s()*16,d>83&&p<-72)}for(let u=0;u<18;u++)c(103+(s()-.5)*25,-96-s()*10,6+s()*8,!0);let l=new r.BufferGeometry;l.setAttribute("position",new r.Float32BufferAttribute(t,3)),l.setAttribute("color",new r.Float32BufferAttribute(n,3)),l.computeVertexNormals();let h=new r.Mesh(l,new r.MeshLambertMaterial({vertexColors:!0,side:r.DoubleSide,flatShading:!0}));h.castShadow=h.receiveShadow=!0,e.add(h)}function a_(r){let{left:e,north:t,width:n,height:i,scale:s}=En,a=.99,o=n/s,c=i/s,l=new r.OrthographicCamera(-o/2,o/2,c*Math.sin(a)/2,-c*Math.sin(a)/2,1,800),h=new r.Vector3(e+o/2,0,t+c/2);return l.position.copy(h).add(new r.Vector3(0,400*Math.sin(a),400*Math.cos(a))),l.lookAt(h),l.updateMatrixWorld(),l}async function Tf(r,e,t,n){let{width:i,height:s}=En,a=a_(r),o=e.getSize(new r.Vector2),c=t.fog,l=n.position.clone(),h=n.shadow.camera,u={left:h.left,right:h.right,top:h.top,bottom:h.bottom,far:h.far},d=Math.min(2,e.capabilities.maxTextureSize/i,innerWidth<700?1.5:2);try{e.setSize(Math.round(i*d),Math.round(s*d),!1),t.fog=null,n.position.set(-205,340,132),Object.assign(h,{left:-235,right:235,top:235,bottom:-235,far:850}),h.updateProjectionMatrix(),e.setRenderTarget(null),e.render(t,a);let p=await new Promise(m=>e.domElement.toBlob(m,"image/png"));if(!p)throw Error("Kh\xF4ng th\u1EC3 ch\u1EE5p \u0111\u1ECBa h\xECnh");return URL.createObjectURL(p)}finally{n.position.copy(l),Object.assign(h,u),h.updateProjectionMatrix(),t.fog=c,e.setSize(o.x,o.y,!1)}}var pn=325,od=pn*279,ld=(r,e)=>Math.round(r)+162+(Math.round(e)+139)*pn,o_=r=>[r%pn-162,Math.floor(r/pn)-139],Aa=[1,-1,pn,-pn,pn+1,pn-1,1-pn,-1-pn],cd={...nf,...nn,...Object.fromEntries(He.map((r,e)=>["meet"+e,[26+(e-2)*2,8+Math.abs(e-2)]])),...Object.fromEntries(He.map(([r,e],t)=>["yard"+t,[r,e+8]]))};function Ef(r){let e=new Uint8Array(od);for(let i=-138;i<=138;i++)for(let s=-161;s<=161;s++)as(s,i)||r.some(a=>Math.abs(s-a.x)<a.w*.5+.59&&Math.abs(i-a.z)<a.d*.5+.59)||(e[ld(s,i)]=os(s,i)<1.53?1:4);let t=new Map;function n(i,s){if(!Object.hasOwn(cd,s))return[];let a=ld(...cd[s]);if(!e[a])return[];if(!t.has(a)){let h=new Int32Array(od),u=new Float64Array(od).fill(1/0),d=[[a]];u[a]=0;for(let p=0;p<d.length;p++)for(let m of d[p]||[])if(u[m]===p)for(let _=0;_<Aa.length;_++){let f=m+Aa[_];if(!e[f])continue;let g=p+(_<4?5:7)*e[f];g>=u[f]||_>=4&&(!e[m+Math.sign(Aa[_])*pn]||!e[f-Math.sign(Aa[_])*pn])||(u[f]=g,h[f]=m,(d[g]??=[]).push(f))}t.size>9&&t.delete(t.keys().next().value),t.set(a,h)}let o=t.get(a),c=ld(i.x,i.z);if(e[c]||(c=Aa.map(h=>c+h).find(h=>o[h])),!c||!o[c]&&c!==a)return[];let l=[];for(let h=0;c&&l.length<700;){let u=o[c];u-c!==h&&(l.push(o_(c)),h=u-c),c=u}return l.length>1&&Math.hypot(i.x-l[0][0],i.z-l[0][1])<.7&&l.shift(),s.startsWith("tower")&&l.push(cd[s]),l}return n}var lt=(r,e)=>Math.hypot(r.x-e.x,r.z-e.z),Ui=20,Wl=5,mi={x:3.28,z:3.93},Ca=r=>36+14*(r-1),Af=r=>({maxHp:100+12*(r-1),maxMp:60+5*(r-1),atk:12+3*(r-1),def:3+2*(r-1)}),Rn={cast:["Boomerang","J","N\xE9m r\u1ED3i thu v\u1EC1, nh\u1EB7t \u0111\u01B0\u1EE3c ng\u1ECDc v\xE0 nh\u1EDBt."],fire:["H\u1ECFa c\u1EA7u","K","N\u1ED5 trong 2,6 m v\xE0 thi\xEAu \u0111\u1ED1t trong 3 gi\xE2y."],slash:["Ch\xE9m","1","\u0110\xE1nh g\u1EA7n, kh\xF4ng t\u1ED1n mana."],water:["Th\u1EE7y tri\u1EC1u","3","\u0110\u1EA9y l\xF9i, l\xE0m \u01B0\u1EDBt qu\xE1i v\xE0 t\u01B0\u1EDBi \u0111\u1EA5t xung quanh."],lightning:["S\xE9t li\xEAn ho\xE0n","4","N\u1EA3y qua t\u1ED1i \u0111a 4 qu\xE1i, t\u0103ng 20% tr\xEAn m\u1EE5c ti\xEAu \u01B0\u1EDBt."],wind:["L\u1ED1c gi\xF3","5","H\xFAt qu\xE1i quanh t\xE2m l\u1ED1c trong 1,6 gi\xE2y."],earth:["\u0110\u1ECBa ch\u1EA5n","6","L\xE0m cho\xE1ng qu\xE1i trong v\xF9ng 1,6 gi\xE2y."]};function In(r,e,t=r.skills[e]){let n={slash:[1.05,0,.48],water:[1.4,20,6],lightning:[1.6,25,7],wind:[1.22,14,4],earth:[1.72,19,5]}[e];if(n)return{power:Math.round(r.p.atk*n[0]*(1+.22*(t-1))),cost:Math.max(0,n[1]-(t-1)),cd:+(n[2]*(1-.07*(t-1))).toFixed(2)};let i=e==="fire";return{power:Math.round(r.p.atk*(i?1.65:1)*(1+.22*(t-1))),cost:i?18-t:0,cd:+((i?2.8:1.22)-(t-1)*(i?.33:.08)).toFixed(2)}}var Ra=(r,e)=>Math.max(1,Math.round(r*30/(30+e))),l_=[["green","Slime \u0111\u1ED3ng",1,-1.25,-3.75],["fire","Slime l\u1EEDa",2,1.4,-5.35],["ice","Slime b\u0103ng",3,-.35,-9],["sky","Ho\xE0ng t\u1EED Slime",4,.72,-11.95],["king","Vua Slime",5,.25,-14.55]];function Cf(r){return l_.map(([e,t,n,i,s],a)=>{let o=Math.min(24,n+2*r),c=a===4,l=Math.round((20+9*(o-1))*(c?2:a===3?1.42:1));return{id:a,type:e,name:t,level:o,x:i,z:s,home:{x:i,z:s},hp:l,maxHp:l,atk:11+4*o+(c?6:0),def:2*o,speed:1.38+.12*n,range:c?2.5:a===3?2.35:1.27,hit:0,cool:.4,wind:0}})}var Zt=[["Vi\xEAn ng\u1ECDc th\u1EA5t l\u1EA1c","B\xE1c gi\u1EEF kho \u0111\xE1nh r\u01A1i ng\u1ECDc tr\xEAn \u0111\u01B0\u1EDDng giao l\xFAa. Nh\u1EB7t m\u1ED9t vi\xEAn m\xE0u lam tr\xEAn l\u1ED1i \u0111i, ho\u1EB7c d\xF9ng Boomerang k\xE9o v\u1EC1.","Nh\u1EB7t 1 ng\u1ECDc lam tr\xEAn \u0111\u01B0\u1EDDng",12,1,r=>r.found>0],["B\xEAn kia h\xE0ng r\xE0o","M\xE8o M\u1EF1c \u0111\xE3 \u0111\xE1nh h\u01A1i th\u1EA5y Slime. T\u1EDBi s\xE1t r\xE0o gi\u1EEFa th\xE1p v\xE0 kho, gi\u1EEF h\u01B0\u1EDBng b\u1EAFc r\u1ED3i nh\u1EA3y sang b\xE3i b\xF2.","Sang \u0111\u1ED3ng c\u1ECF ph\xEDa b\u1EAFc",16,1,r=>r.crossed],["C\u1EE9u \u0111\xE0n b\xF2","Hai Slime \u0111ang qu\u1EA5y \u0111\xE0n b\xF2. \u0110\u1EE9ng y\xEAn trong t\u1EA7m \u0111\u1EC3 t\u1EF1 ng\u1EAFm, d\xF9ng J v\xE0 K. B\u01B0\u1EDBc ra kh\u1ECFi v\xF2ng \u0111\u1ECF tr\u01B0\u1EDBc khi ch\xFAng \u0111\xE1nh.","H\u1EA1 Slime \u0111\u1ED3ng v\xE0 Slime l\u1EEDa",25,2,r=>r.kills>=2],["K\u1EBB gi\u1EEF khe r\u1EEBng","Theo l\u1ED1i gi\u1EEFa hai \u0111o\u1EA1n r\xE0o ph\xEDa b\u1EAFc. H\u1EA1 Slime b\u0103ng r\u1ED3i thu nh\u1EDBt r\u01A1i b\u1EB1ng c\xE1ch t\u1EDBi g\u1EA7n ho\u1EB7c n\xE9m Boomerang.","H\u1EA1 Slime b\u0103ng \u1EDF khe r\u1EEBng",32,3,r=>r.kills>=3],["V\u01B0\u01A1ng mi\u1EC7n xanh","Ho\xE0ng t\u1EED Slime xanh da tr\u1EDDi \u0111\u1ED9i v\u01B0\u01A1ng mi\u1EC7n canh l\u1ED1i v\xE0o r\u1EEBng. R\u1EDDi v\xF2ng \u0111\u1ECF tr\u01B0\u1EDBc khi n\xF3 gi\xE1ng \u0111\xF2n, r\u1ED3i ph\u1EA3n c\xF4ng b\u1EB1ng H\u1ECFa c\u1EA7u.","H\u1EA1 Ho\xE0ng t\u1EED Slime xanh",38,4,r=>r.kills>=4],["V\u01B0\u01A1ng mi\u1EC7n t\xEDm","Vua Slime ch\u1EB7n l\u1ED1i ngu\u1ED3n n\u01B0\u1EDBc. Nh\u1EA3y ho\u1EB7c l\xF9i kh\u1ECFi v\xF9ng \u0111\u1ECF. Khi h\u1EA1 vua, \u0111i ti\u1EBFp l\xEAn ph\xEDa b\u1EAFc v\xE0o m\xE0n s\u01B0\u01A1ng.","H\u1EA1 Vua Slime r\u1ED3i v\xE0o r\u1EEBng",52,5,r=>r.win],["M\xF9a v\xE0ng tr\u1EDF l\u1EA1i","Tr\u1EDF v\u1EC1 lu\u1ED1ng c\xE2y s\xE1t h\xE0ng r\xE0o b\xEAn ph\u1EA3i l\u1ED1i v\xE0o \u0111\u1ED3ng c\u1ECF. B\xF3n nh\u1EDBt \u0111\u1EC3 c\xE2y l\u1EDBn nhanh r\u1ED3i thu ho\u1EA1ch. C\xF3 th\u1EC3 d\xF9ng Boomerang thu nh\u1EDBt tr\xEAn \u0111\u01B0\u1EDDng v\u1EC1.","B\xF3n nh\u1EDBt v\xE0 thu ho\u1EA1ch c\u1EA1nh r\xE0o",38,4,r=>r.crop.bonusHarvests>0]],Ia=[["D\u1EA5u ch\xE2n \u0111\u1EA7u ti\xEAn","Qua r\xE0o b\u1EB1ng c\xFA nh\u1EA3y",2,r=>r.jumped],["R\u1EE7ng r\u1EC9nh","Nh\u1EB7t \u0111\u1EE7 b\u1ED1n vi\xEAn ng\u1ECDc tr\xEAn \u0111\u01B0\u1EDDng",3,r=>r.found>=4],["Ng\u01B0\u1EDDi ch\u0103n b\xF2","H\u1EA1 hai Slime \u0111\u1EA7u ti\xEAn",2,r=>r.kills>=2],["\u0110\u01B0\u1EDDng v\u1EC1","Thu v\u1EADt ph\u1EA9m b\u1EB1ng Boomerang",2,r=>r.remote],["L\u1EEDa \u0111\u1EA7u m\xF9a","H\u1EA1 m\u1ED9t Slime b\u1EB1ng H\u1ECFa c\u1EA7u",3,r=>r.fireKill],["V\u01B0\u01A1ng mi\u1EC7n tr\xEAn m\xE2y","H\u1EA1 Ho\xE0ng t\u1EED Slime xanh",4,r=>r.kills>=4],["Qua mi\u1EC1n s\u01B0\u01A1ng","M\u1EDF l\u1ED1i v\xE0o r\u1EEBng",5,r=>r.win],["Nh\xE0 n\xF4ng","Thu ho\u1EA1ch c\xE2y \u0111\xE3 b\xF3n nh\u1EDBt",4,r=>r.crop.bonusHarvests>0],["B\u1EADc th\u1EA7y","N\xE2ng m\u1ED9t k\u1EF9 n\u0103ng l\xEAn c\u1EA5p 5",5,r=>Math.max(...Object.values(r.skills))===5],["Ng\u01B0\u1EDDi tu\u1EA7n r\u1EEBng","Ho\xE0n th\xE0nh th\xEAm m\u1ED9t l\u01B0\u1EE3t s\u0103n",8,r=>r.round>=1&&r.enemies.every(e=>!e.hp)]];function Rf(r){Object.assign(r,{lv:1,xp:0,points:0,skills:{cast:1,fire:1},cd:{cast:0,fire:0},quest:0,won:[],round:0,kills:0,found:0,gel:0,events:[],pops:[],drops:[],enemies:Cf(0),crop:{time:0,boost:!1,bonusHarvests:0},flame:null,blast:null}),r.land=hf(),r.effects=[],r.lastElement=null;for(let e of Object.keys(Rn))r.skills[e]=1,r.cd[e]=0;Object.assign(r.p,Af(1),{hp:100,mp:60})}function et(r,e){r.events.push({text:e,left:1.8}),r.events.length>5&&r.events.shift()}function Ni(r,e){if(r.lv!==Ui){for(r.xp+=e;r.lv<Ui&&r.xp>=Ca(r.lv);)r.xp-=Ca(r.lv),r.lv++,r.points++,Object.assign(r.p,Af(r.lv)),r.p.hp=r.p.maxHp,r.p.mp=r.p.maxMp,et(r,"L\xEAn c\u1EA5p "+r.lv+" \xB7 H\u1ED3i \u0111\u1EA7y HP v\xE0 MP");r.lv===Ui&&(r.xp=0)}}function jl(r){for(;r.quest<Zt.length&&Zt[r.quest][5](r);){let[e,,,t,n]=Zt[r.quest++];Ni(r,t),r.money+=n,et(r,e+" \xB7 +"+t+" EXP \xB7 +"+n+" ng\u1ECDc")}Ia.forEach(([e,,t,n],i)=>{!r.won.includes(i)&&n(r)&&(r.won.push(i),r.money+=t,et(r,"\u2605 "+e+" \xB7 +"+t+" ng\u1ECDc"))})}function If(r,e){return!Object.hasOwn(Rn,e)||r.points<1||r.skills[e]>=Wl?!1:(r.skills[e]++,r.points--,jl(r),!0)}function Pf(r){return r.land.raid||r.quest<Zt.length||r.enemies.some(e=>e.hp>0)?!1:(r.enemies=Cf(++r.round),hd(r),et(r,"L\u01B0\u1EE3t s\u0103n "+r.round+" \xB7 \u0110\xE3 v\u1EC1 ru\u1ED9ng"),!0)}function hd(r){let[e,t]=He[r.land.slot],n=t+7;Object.assign(r.p,{hp:r.p.maxHp,mp:r.p.maxMp,x:e,z:n,y:0,vy:0,cool:1.75});for(let i of[r.cam,r.cat])Object.assign(i,{x:e,z:n,vx:0,vz:0});r.disc=r.flame=r.blast=null,r.cd.cast=r.cd.fire=0}function Lf(r){let e=r.crop,t=r.p;return lt(t,mi)>2.15?!1:e.time>=60?(e.boost&&e.bonusHarvests++,e.boost=!1,e.time=0,r.money+=2,Ni(r,8),t.hp=Math.min(t.maxHp,t.hp+30),et(r,"Thu ho\u1EA1ch \xB7 +2 ng\u1ECDc \xB7 +8 EXP"),jl(r),!0):!e.boost&&r.gel>0?(e.boost=!0,r.gel--,et(r,"\u0110\xE3 b\xF3n nh\u1EDBt \xB7 C\xE2y l\u1EDBn nhanh g\u1EA5p 4"),!0):!1}var rn=(r,e)=>e>=5||e<2||e===2&&r.enemies.slice(0,2).every(t=>!t.hp)||e>=3&&!r.enemies[e-1].hp;function Xl(r){return r.quest===2?"B\u1EA3o v\u1EC7 \u0111\xE0n b\xF2 \xB7 "+r.enemies.slice(0,2).filter(e=>!e.hp).length+"/2":r.quest===5&&!r.enemies[4].hp?"\u0110i v\u1EC1 ph\xEDa b\u1EAFc v\xE0o m\xE0n s\u01B0\u01A1ng":r.quest===6?r.crop.time>=60?"V\u1EC1 lu\u1ED1ng c\xE2y \u0111\u1EC3 thu ho\u1EA1ch":r.crop.boost?"Thu ho\u1EA1ch c\u1EA1nh h\xE0ng r\xE0o":r.gel?"V\u1EC1 ph\xEDa nam b\xF3n nh\u1EDBt cho lu\u1ED1ng c\xE2y":"Nh\u1EB7t gi\u1ECDt nh\u1EDBt Slime":r.quest===7?r.enemies.some(e=>e.hp)?"L\u01B0\u1EE3t s\u0103n "+r.round+" \xB7 "+r.enemies.filter(e=>!e.hp).length+"/5":"\u0110\xE3 xong \xB7 M\u1EDF s\u1ED5 \u0111\u1EC3 s\u0103n ti\u1EBFp":Zt[r.quest][2]}var ud=["fire","water","lightning","wind","earth"],ds=[["water","lightning","S\xF3ng s\xE9t"],["fire","water","B\xF9ng h\u01A1i"],["fire","lightning","C\u1EA7u l\u1EEDa t\xEDch \u0111i\u1EC7n"],["fire","wind","L\u1ED1c l\u1EEDa"],["water","wind","V\xF2i r\u1ED3ng"],["earth","fire","Dung nham"],["earth","water","S\xF3ng b\xF9n"],["wind","lightning","Xo\xE1y s\xE9t"],["earth","lightning","\u0110\u1ECBa l\xF4i"],["earth","wind","L\u1ED1c \u0111\xE1"]],mn=r=>r.raiders?r.enemies.concat(r.raiders):r.land.raid?r.enemies.concat(r.land.raid.list):r.enemies,Oi=(r,e,t)=>mn(r).filter(n=>n.hp>0&&rn(r,n.id)&&lt(n,e)<=t).sort((n,i)=>lt(n,e)-lt(i,e));function us(r,e,t,n=3){r.effects.push({key:e,x:t.x,z:t.z,size:n,t:0})}function ql(r,e,t){e==="fire"&&(r.burn=3,r.nextBurn=1),e==="water"&&(r.wet=5),e==="earth"&&(r.stun=1.6,r.wind=0),e==="wind"&&(r.pull={x:t.x,z:t.z,t:1.6})}function dd(r,e,t){if(!ud.includes(e))return;let n=r.lastElement;if(r.lastElement={k:e,time:r.time},!n||n.k===e||r.time-n.time>3)return;let i=ds.findIndex(a=>a.includes(n.k)&&a.includes(e));if(i<0)return;r.lastElement=null;let s=Oi(r,r.p,8)[0]||{x:r.p.x+r.p.dx*2,z:r.p.z+r.p.dz*2};us(r,"pair"+(i+1)+"_",s,5.5),et(r,"\u2726 "+ds[i][2]),r.combo={name:ds[i][2],end:r.time+1.6};for(let a of Oi(r,s,3.8))ql(a,n.k,s),ql(a,e,s),t(r,a,e,.68*(ds[i].includes("lightning")?1.2:1))}function Df(r,e,t){let n=r.p,i=In(r,e);if(r.cd[e]>0)return;if(n.mp<i.cost){et(r,"Kh\xF4ng \u0111\u1EE7 mana");return}r.cd[e]=i.cd,n.mp-=i.cost;let s=Oi(r,n,8)[0],a=s||{x:n.x+n.dx*2.2,z:n.z+n.dz*2.2};if(e==="slash"){us(r,e,Oi(r,n,2.7)[0]||{x:n.x+n.dx,z:n.z+n.dz},2.7);for(let o of Oi(r,n,2.68))t(r,o,e)}else if(e==="water"){mf(r),us(r,e,n,6.4);for(let o of Oi(r,n,4.8)){let c=lt(n,o)||1;o.x+=(o.x-n.x)/c*.85,o.z+=(o.z-n.z)/c*.85,ql(o,e,n),t(r,o,e)}}else if(e==="lightning"){let o=new Set,c=n;for(let l=0;l<4;l++){let h=Oi(r,c,l?5:8).find(u=>!o.has(u));if(!h)break;us(r,e,h,3.1),o.add(h),t(r,h,e,(1-l*.12)*(h.wet>0?1.2:1)),h.wet=0,c=h}o.size||us(r,e,a)}else{us(r,e,a,4.5);for(let o of Oi(r,a,3.5))ql(o,e,a),t(r,o,e)}dd(r,e,t)}function Uf(r,e,t,n){for(let i of["stun","wet"])e[i]>0&&(e[i]-=t);return e.burn>0&&(e.burn-=t,e.nextBurn-=t,e.nextBurn<=0&&(e.nextBurn+=1,n(r,e,"fire",.19))),e.pull?.t>0&&(e.pull.t-=t,e.x+=(e.pull.x-e.x)*t*2.5,e.z+=(e.pull.z-e.z)*t*2.5),!e.hp||e.stun>0}var Yl=(r,e,t,n)=>r.pops.push({x:e.x,z:e.z,text:t,kind:n,left:.8});function Pa(r,e,t,n=1){if(e.hp<=0||!rn(r,e.id))return;let i=Ra(In(r,t).power*n*(1+.025*Math.min(r.land.rare,10)),e.def);if(e.hp=Math.max(0,e.hp-i),e.hit=.17,Yl(r,e,"\u2212"+i,t),e.hp===0){let s=e.raid?e.boss?22:4:10+5*e.level+(e.id>=3?18:0);e.raid||(r.kills++,r.credit?.(e)),r.land.gold+=e.raid?2+r.land.wave:2,r.fireKill||=t==="fire",r.drops.push({x:e.x,z:e.z,count:e.raid?e.boss?4:1:e.id>=3?3:1}),r.money+=e.raid?1:1+e.id,Ni(r,s),et(r,e.name+" \xB7 +"+s+" EXP")}}function c_(r,e){let t=r.p,n=In(r,e);if(r.cd[e]>0||e==="cast"&&r.disc||e==="fire"&&r.flame)return;if(t.mp<n.cost){et(r,"Kh\xF4ng \u0111\u1EE7 mana \xB7 D\xF9ng Boomerang");return}let i=t.dx,s=t.dz,a=mn(r).filter(o=>o.hp&&rn(r,o.id)&&lt(t,o)<(e==="cast"?6.75:8)).sort((o,c)=>lt(o,t)-lt(c,t))[0];if(!t.walk&&a){let o=lt(a,t)||1;i=(a.x-t.x)/o,s=(a.z-t.z)/o}t.mp-=n.cost,r.cd[e]=n.cd,dd(r,e,Pa),r[e==="fire"?"flame":"disc"]={x:t.x,z:t.z,dx:i,dz:s,t:0,hits:[]}}function Nf(r,e,t){let n=r.p;n.mp=Math.min(n.maxMp,n.mp+e*5),(n.z>3.5||r.land&&Math.abs(n.x-He[r.land.slot][0])<12&&Math.abs(n.z-He[r.land.slot][1]-8)<9)&&(n.hp=Math.min(n.maxHp,n.hp+e*3)),!r.shared&&Hl(r,e)&&et(r,"B\u1EA3o v\u1EC7 th\xE0nh c\xF4ng \xB7 +"+25*r.land.wave+" v\xE0ng"),r.effects=r.effects.filter(i=>(i.t+=e)<.76);for(let i of["slash","water","lightning","wind","earth"])r.cd[i]=Math.max(0,r.cd[i]-e),t[i]&&Df(r,i,Pa),t[i]=!1;for(let i of["cast","fire"])r.cd[i]=Math.max(0,r.cd[i]-e),t[i]&&c_(r,i),t[i]=!1;if(t.tend&&Lf(r),t.tend=!1,r.disc){let i=r.disc;if(i.t+=e,i.t<.45)i.x+=i.dx*e*14,i.z+=i.dz*e*14;else{let s=lt(n,i);s<.42?r.disc=null:(i.x+=(n.x-i.x)*e*17/s,i.z+=(n.z-i.z)*e*17/s)}for(let s of mn(r))s.hp&&rn(r,s.id)&&lt(i,s)<1.11&&!i.hits.includes(s.id)&&(Pa(r,s,"cast"),i.hits.push(s.id))}if(r.blast&&(r.blast.left-=e)<=0&&(r.blast=null),r.flame){let i=r.flame;if(i.t+=e,i.x+=i.dx*e*13,i.z+=i.dz*e*13,i.t>.61||mn(r).some(s=>s.hp&&rn(r,s.id)&&lt(i,s)<.96)){let s=mn(r).filter(a=>a.hp&&rn(r,a.id)&&lt(i,a)<=2.6);for(let a of s)a.burn=3,a.nextBurn=1,Pa(r,a,"fire");r.blast={x:i.x,z:i.z,left:.26},r.flame=null}}for(let i of[...r.gems,...r.drops]){if(i.got)continue;let s=lt(n,i)<1.15;!s&&!(r.disc&&lt(i,r.disc)<1.05)||(i.got=!0,r.remote||=!s,i.count?(r.gel+=i.count,Yl(r,n,"+"+i.count+" nh\u1EDBt","loot")):(r.found++,r.money++,Ni(r,5),Yl(r,n,"+1 ng\u1ECDc","loot")))}for(let i=r.drops.length-1;i>=0;i--)r.drops[i].got&&r.drops.splice(i,1);for(let i of mn(r))r.shared||!i.hp||!rn(r,i.id)||pd(r,i,e);r.crossed||=Math.abs(n.x)<6&&n.z<2.68&&n.z>-17,r.jumped||=n.y>.87&&Math.abs(n.z-3)<.3&&Math.abs(n.x)<4.92,r.win||=Math.abs(n.x)<10&&n.z<-14.2&&n.z>-23&&!r.enemies[4].hp,r.crop.time=Math.min(60,r.crop.time+e*(r.crop.boost?4:1)),r.events.length&&(r.events[0].left-=e)<0&&r.events.shift(),r.pops=r.pops.filter(i=>(i.left-=e)>0),jl(r)}function pd(r,e,t){let n=r.p,i=lt(n,e);if(e.hit=Math.max(0,e.hit-t),e.cool=Math.max(0,e.cool-t),!(Uf(r,e,t,Pa)||e.raid&&!e.wild&&vf(r,e,t)))if(e.wind>0){if(e.wind=Math.max(0,e.wind-t),!e.wind&&(e.cool=e.id>=3?1.1:1.6,i<e.range&&!n.cool&&n.y<.68)){let s=Ra(e.atk,n.def);if(n.hp=Math.max(0,n.hp-s),n.cool=1.05,Yl(r,n,"\u2212"+s,"hurt"),!n.hp){hd(r),et(r,"M\u1EF1c \u0111\xE3 \u0111\u01B0a b\u1EA1n v\u1EC1 ru\u1ED9ng");return}}}else(e.raid||n.z<2.6)&&i<7.6&&(!e.wild||lt(e.home,n)<12)?i<e.range*.86&&!e.cool?e.wind=e.id>=3?.94:.62:i>e.range*.62&&!e.hit&&(e.x+=(n.x-e.x)*e.speed*t/i,e.z+=(n.z-e.z)*e.speed*t/i):(e.x+=(e.home.x-e.x)*t*1.25,e.z+=(e.home.z-e.z)*t*1.25)}var Ht=(r,e,t)=>Math.min(t,Math.max(r,e)),h_=Math.hypot;function u_(r,e){let t=Math.min(Math.abs(r),Math.abs(e)),n=Ht((t-.1)/(Math.sin(Math.PI/8)-.1),0,1);return 1+.5*n*n*(3-2*n)}function Of(r,e,t,n){for(let i of["x","z"]){let s="v"+i,a=r[i]-e[i],o=(r[s]+t*a)*n,c=Math.exp(-t*n);r[s]=(r[s]-t*o)*c,r[i]=e[i]+(a+o)*c}}function Zl(r){let e={x:0,z:7,y:0,vy:0,dx:0,dz:1,hp:3,cool:0,walk:!1},t={x:0,z:7,vx:0,vz:0},n={x:-1,z:7.38,vx:0,vz:0},i=[[-3.1,-1.2],[3,-.7],[-.1,-4.7],[4.55,-4.3]].map(([l,h],u)=>({x:l,z:h,state:u%3,face:u%2?1:-1,timer:u+.7})),s=[[-1.42,5.1],[.3,1.45],[-1.4,-3.4],[2,-6.2]].map(([l,h])=>({x:l,z:h})),a={p:e,cat:n,cam:t,cows:i,gems:s,money:0,disc:null,time:0,win:!1,jumps:0};Rf(a);function o(l,h,u){return r.some(d=>Math.abs(l-d.x)<d.w*.5+.25&&Math.abs(h-d.z)<d.d*.5+.25&&d.h>u)}function c(l,h){let{p:u,cam:d,cat:p,cows:m}=a;a.time+=l,Gl(a,l);let _=h_(h.x,h.z);_>.05&&(u.dx=h.x/_,u.dz=h.z/_),u.walk=_>.05,u.cool=Math.max(0,u.cool-l),h.jump&&u.y===0&&(u.vy=7.7,a.jumps++),h.jump=!1,u.vy-=19*l;let f=Math.max(0,u.y+u.vy*l);if(!o(u.x,u.z,f))u.y=f;else if(u.vy<0&&(u.vy=0,!u.walk)){let g=r.find(v=>Math.abs(u.x-v.x)<v.w*.5+.25&&Math.abs(u.z-v.z)<v.d*.5+.25&&v.h>f),x=g.z+(u.z>=g.z?1:-1)*(g.d*.5+.26);o(u.x,x,0)||(u.z=x)}if(u.y||(u.vy=0),a.dash=Math.max(0,(a.dash||0)-l),a.evade=Math.max(0,(a.evade||0)-l),h.dash&&!a.evade&&(a.dash=.21,a.evade=1.6,u.cool=Math.max(.27,u.cool)),h.dash=!1,u.walk){let g=Math.hypot(u.x,u.z)>16&&os(u.x,u.z)<2?9.6:5.45,x=l*(a.dash>0?17:g*u_(u.dx,u.dz))*Math.min(1,_),v=Ht(u.x+u.dx*x,-161,161),y=Ht(u.z+u.dz*x,-138,138);td(v,u.z)&&!o(v,u.z,u.y)&&(u.x=v),td(u.x,y)&&!o(u.x,y,u.y)&&(u.z=y)}if(Of(d,u,8.7,l),Of(p,{x:u.x-u.dx*1.22-(Math.abs(u.dx)>.4?0:1.06),z:u.z-u.dz*.69+.36},6.9,l),!a.shared||a.leader){for(let g of m)if(g.timer-=l,g.timer<=0&&(g.state=(g.state+1+Math.floor(Math.random()*2))%3,g.timer=1.8+Math.random()*3,g.face=Math.random()<.5?-1:1,g.dz=Math.random()-.5),g.state===2){let x=g.x+l*g.face*.62,v=g.z+l*(g.dz||0);Math.abs(x)>5.25||o(x,v,0)?g.face*=-1:(g.x=x,g.z=Ht(v,-5.4,.42))}}Nf(a,l,h)}return{s:a,step:c,blocked:o}}var d_=["jump","dash","tend",...Object.keys(Rn)],_r=(r,e)=>Object.fromEntries(e.split(" ").map(t=>[t,r[t]])),Ff="p cat lv xp points money skills quest won round kills gel crop gems found remote jumped fireKill win crossed jumps",Bf="gold seeds rare harvest wet planted slot seed seen wave raid chests defended",md="time cows enemies drops";function fd(r,e,t){let n=Ef(r),i=e.map(()=>Zl(r)),s=i.map(g=>g.s),a=s[0],o=s.map(()=>({x:0,z:0})),c=new Set;if(t){if(t.v!==1||t.who.join("|")!==e.join("|")||t.fields.length!==10)throw Error("Sai b\u1EA3n l\u01B0u Wi-Fi");Object.assign(a,t.common),Object.assign(a.land,{fields:t.fields,env:t.env,clock:t.clock})}let l=t?.wild||[[-65,93],[-54,96],[-61,101],[-50,104],[97,-87],[109,-87],[102,-93],[104,-81]].map(([g,x],v)=>{let y=v===2||v===6,S=(v<4?6:11)+(y?3:0),M=S*(y?17:9);return{id:600+v,type:y?v===6?"king":"sky":v<4?"green":"fire",name:y?v<4?"Ch\xFAa \u0111\u1EA7m l\u1EA7y":"Vua hang \u0111\xE1":v<4?"Slime r\xEAu":"Slime dung nham",level:S,x:g,z:x,home:{x:g,z:x},hp:M,maxHp:M,atk:8+S*2,def:S+2,speed:1.92,range:y?2.1:1.21,cool:0,wind:0,hit:0,raid:!0,boss:y,wild:!0}}),h=[],u=1;for(let[g,x]of s.entries()){t&&(Object.assign(x,t.players[g].data),Object.assign(x.land,t.players[g].land)),Object.assign(x,{..._r(a,md),shared:!0,owners:s,raiders:h}),Object.assign(x.land,{slot:g,env:a.land.env,clock:a.land.clock,fields:a.land.fields});let[v,y]=He[g];if(t?.region!=="lam"){if(cs(x,v,y+7),x.land.raid)for(let S of x.land.raid.list)S.x=v,S.z=y+16,S.home={x:S.x,z:S.z}}else Object.assign(x.cam,{x:x.p.x,z:x.p.z});x.credit=S=>{for(let M of s)M!==x&&(M.kills++,c.has(M.land.slot)&&gt(M.p,S)<10&&Ni(M,5+S.level))}}function d(){return{v:1,region:"lam",wild:l,who:e,common:_r(a,md),env:a.land.env,clock:a.land.clock,fields:a.land.fields,players:s.map(g=>({data:_r(g,Ff),land:_r(g.land,Bf)}))}}function p(g){c.delete(g),o[g]={x:0,z:0},s[g].p.walk=!1,s[g].path=null,s[g].effects=[],s[g].disc=s[g].flame=null}function m(g){if(!c.size)return;let x=[...c].map(v=>s[v]);h.length=0;for(let v of l)v.hp||(v.wait=(v.wait??(v.boss?150:65))-g,v.wait<=0&&Object.assign(v,v.home,{hp:v.maxHp,wait:null,wind:0,burn:0,stun:0,pull:null})),x.some(y=>gt(y.p,v.home)<30)&&h.push(v);for(let v of s)Hl(v,g)&&et(v,"B\u1EA3o v\u1EC7 th\xE0nh c\xF4ng \xB7 +"+25*v.land.wave+" v\xE0ng"),v.land.raid&&h.push(...v.land.raid.list);for(let[v,y]of s.entries())if(y.leader=y===x[0],c.has(v)){y.time>(o[v].until||0)&&(o[v].x=o[v].z=0);let S=o[v],M=y.p;if(y.path?.length){let[I,P]=y.path[0];if(Math.hypot(I-M.x,P-M.z)<.32&&y.path.shift(),!y.path.length)S.x=S.z=0,y.path=null,et(y,"\u0110\xE3 \u0111\u1EBFn n\u01A1i");else{let[L,z]=y.path[0],N=Math.hypot(L-M.x,z-M.z)||1;S.x=(L-M.x)/N,S.z=(z-M.z)/N,N<(y.lastRange??1e6)-.015&&(y.movingAt=y.time),y.lastRange=N,y.time-y.movingAt>1.2&&(y.path=null,S.x=S.z=0,et(y,"L\u1ED1i b\u1ECB ch\u1EB7n \xB7 H\xE3y \u0111i v\xF2ng qua"))}}i[v].step(g,S),[[-3,0],[103,-89],[-85,32],[-60,98],[26,8]].forEach(([I,P],L)=>{!y.land.chests.includes(L)&&gt(y.p,{x:I,z:P})<1.32&&(y.land.chests.push(L),y.money+=3,y.land.gold+=10,et(y,"Pha l\xEA \xB7 +3 ng\u1ECDc \xB7 +10 v\xE0ng"))})}else y.time+=g,Gl(y,g);for(let v of mn(a)){if(!v.hp||!rn(a,v.id))continue;let y=x.reduce((S,M)=>gt(S.p,v)<gt(M.p,v)?S:M);pd(y,v,g)}if(x.some(v=>v.win))for(let v of s)v.win=!0}function _(g,x){if(!c.has(g)||!x||typeof x!="object")return;let v=s[g],y=v.land,S=o[g],M=x.k;if(x.op==="move"){for(let R of["x","z"])S[R]=Number.isFinite(x[R])?Math.max(-1,Math.min(x[R],1)):0;(S.x||S.z)&&(v.path=null),S.until=v.time+.55;for(let R of d_)x[R]===!0&&(S[R]=!0)}else if(x.op==="walk"&&typeof M=="string"&&M.length<20)v.path=M==="stop"?null:n(v.p,M==="market"?"meet"+g:M),v.movingAt=v.time,v.lastRange=1/0,S.x=S.z=0,v.path&&!v.path.length&&et(v,"H\xE3y di chuy\u1EC3n ra kho\u1EA3ng tr\u1ED1ng");else if(x.op==="portal"&&typeof M=="string"&&Object.hasOwn(ls,M)){if(Ta(v.p)<0||y.raid||v.p.cool>0||mn(v).some(P=>P.hp&&gt(P,v.p)<3.3)){et(v,"C\u1EA7n \u0111\u1EE9ng \u1EDF c\u1EEDa th\xE1p v\xE0 r\u1EDDi giao tranh");return}let[R,I]=ls[M];v.path=null,S.x=S.z=0,cs(v,R+(M==="market"?(g-2)*2:0),I+(M==="market"?Math.abs(g-2):0)),v.effects.push({key:"water",x:v.p.x,z:v.p.z,t:0,size:3.7}),et(v,"\u0110\xE3 d\u1ECBch chuy\u1EC3n")}else if(x.op==="farm"){if(!["seed","irrigate","boost","harvest"].includes(M)||!Array.isArray(x.cells))return;let R=0,I="";for(let P of new Set(x.cells.slice(0,128))){if(!Number.isInteger(P)||P<0||P>=640)continue;let L=pf(v,P%64,M,Math.floor(P/64));L?I=L:(R++,u++,M==="harvest"&&Ni(v,6))}!R&&I&&v.events.at(-1)?.text!==I&&et(v,I)}else if(x.op==="seed"&&Number.isInteger(M)&&M>=0&&M<6)y.seed=M;else if(x.op==="buy"&&Number.isInteger(M)&&M>=0&&M<6)df(v,M);else if(x.op==="travel"&&[0,1,2,3,4+g,9].includes(M))v.path=null,S.x=S.z=0,ff(v,M)||et(v,"Ch\u01B0a th\u1EC3 di chuy\u1EC3n nhanh");else if(x.op==="train"&&Object.hasOwn(Rn,M))If(v,M);else if(x.op==="hunt"&&s.every(R=>!R.land.raid)&&Pf(v))for(let R of s)R.enemies=v.enemies,R.round=v.round;else x.op==="wave"?gf(v)||et(v,"H\xE3y v\u1EC1 ru\u1ED9ng c\u1EE7a m\xECnh \u0111\u1EC3 g\u1ECDi Slime"):x.op==="sleep"&&(c.size!==1||s.some(R=>R.land.raid)||!uf(v))&&et(v,"Ch\u1EC9 ng\u1EE7 qua \u0111\xEAm khi b\u1EA1n \u1EDF m\u1ED9t m\xECnh v\xE0 kh\xF4ng c\xF3 \u0111\u1EE3t Slime")}function f(g,x=!1){let v=s[g];return{path:v.path||[],..._r(v,md+" "+Ff+" cd pops events workPose disc flame blast"),workPose:v.workPose||null,effects:[...c].flatMap(y=>s[y].effects),raiders:h,land:{..._r(v.land,Bf),clock:v.land.clock,env:v.land.env,fields:x?v.land.fields:void 0},peers:[...c].map(y=>({i:y,..._r(s[y],"p lv workPose disc flame blast")})),users:e}}return{online:c,leave:p,command:_,tick:m,frame:f,save:d,get revision(){return u}}}function zf(r,e,t){let n=document.querySelector("#saves"),i=n.querySelector("article"),s=l=>n.querySelector(l),a,o=!1;n.addEventListener("keydown",l=>l.stopPropagation()),s("#back").onclick=()=>n.close();function c(){let l=a?.user();i.innerHTML='<h3>Tr\xEAn thi\u1EBFt b\u1ECB</h3><p id="notice"></p><button id="download">T\u1EA3i b\u1EA3n l\u01B0u</button> <button id="upload">M\u1EDF t\u1EC7p \u0111\xE3 l\u01B0u</button><input type="file" id="choose" accept=".json" hidden>'+("<hr><h3>Neon \xB7 L\u01B0u tr\xEAn m\u1EA1ng</h3>"+(l?'<p id="who"></p><button id="push">L\u01B0u l\xEAn Neon</button> <button id="pull">Kh\xF4i ph\u1EE5c</button> <button id="logout">\u0110\u0103ng xu\u1EA5t</button>':'<p>\u0110\u0103ng nh\u1EADp \u0111\u1EC3 l\u01B0u ho\u1EB7c kh\xF4i ph\u1EE5c n\xF4ng tr\u1EA1i. B\u1EA3n tr\xEAn m\xE1y ch\u1EC9 thay \u0111\u1ED5i khi b\u1EA1n x\xE1c nh\u1EADn kh\xF4i ph\u1EE5c.</p><form id="credentials"><input required type="email" autocomplete="email" aria-label="Email" placeholder="Email"><input required type="password" minlength="8" autocomplete="current-password" placeholder="M\u1EADt kh\u1EA9u t\u1EEB 8 k\xFD t\u1EF1" aria-label="M\u1EADt kh\u1EA9u"><button>\u0110\u0103ng nh\u1EADp</button> <button value="signup">T\u1EA1o t\xE0i kho\u1EA3n</button></form>'))+'<p role="status" class="done"></p>',s("#notice").textContent=t()||"T\u1EF1 l\u01B0u sau m\u1ED7i 3 gi\xE2y trong tr\xECnh duy\u1EC7t n\xE0y. T\u1EA3i b\u1EA3n l\u01B0u \u0111\u1EC3 gi\u1EEF ti\u1EBFn \u0111\u1ED9 khi \u0111\u1ED5i m\xE1y ho\u1EB7c x\xF3a d\u1EEF li\u1EC7u web.";let h=s("[role=status]"),u=async d=>{if(!o){o=!0,h.textContent="\u0110ang x\u1EED l\xFD\u2026";try{let p=await d();p!=null&&(s("[role=status]").textContent=p)}catch(p){s("[role=status]").textContent={INVALID_EMAIL_OR_PASSWORD:"Email ho\u1EB7c m\u1EADt kh\u1EA9u kh\xF4ng \u0111\xFAng.",USER_ALREADY_EXISTS:"Email \u0111\xE3 \u0111\u0103ng k\xFD. H\xE3y \u0111\u0103ng nh\u1EADp.",429:"B\u1EA1n \u0111\xE3 th\u1EED qu\xE1 nhi\u1EC1u l\u1EA7n. H\xE3y \u0111\u1EE3i m\u1ED9t l\xE1t.",PASSWORD_TOO_SHORT:"H\xE3y ch\u1ECDn m\u1EADt kh\u1EA9u m\u1EA1nh h\u01A1n."}[p.code]||"Kh\xF4ng ho\xE0n t\u1EA5t \u0111\u01B0\u1EE3c thao t\xE1c. Ki\u1EC3m tra k\u1EBFt n\u1ED1i, t\xE0i kho\u1EA3n ho\u1EB7c t\u1EC7p r\u1ED3i th\u1EED l\u1EA1i."}finally{o=!1}}};if(s("#download").onclick=()=>{let d=document.createElement("a");d.href=URL.createObjectURL(new Blob([r()],{type:"application/json"})),d.download="song-lam-"+Date.now()+".json",d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),5e3)},s("#upload").onclick=()=>s("#choose").click(),s("#choose").onchange=d=>u(async()=>{let p=d.target.files[0];if(!p||p.size>3e5)return"T\u1EC7p kh\xF4ng ph\xF9 h\u1EE3p.";let m=await p.text();return confirm("Thay ti\u1EBFn \u0111\u1ED9 tr\xEAn m\xE1y b\u1EB1ng b\u1EA3n l\u01B0u \u0111\xE3 ch\u1ECDn?")&&e(m),""}),!l){s("form").onsubmit=d=>{d.preventDefault(),u(async()=>{if(!a)throw Error();return await a.enter(s("input[type=email]").value.trim(),s("input[type=password]").value,d.submitter?.value==="signup"),c(),"\u0110\xE3 \u0111\u0103ng nh\u1EADp. Ch\u1ECDn L\u01B0u l\xEAn Neon ho\u1EB7c Kh\xF4i ph\u1EE5c."})};return}s("#who").textContent=l.email,s("#logout").onclick=()=>u(async()=>(await a.exit(),c(),"\u0110\xE3 \u0111\u0103ng xu\u1EA5t. B\u1EA3n tr\xEAn m\xE1y v\u1EABn \u0111\u01B0\u1EE3c gi\u1EEF.")),s("#push").onclick=()=>u(async()=>confirm("D\xF9ng n\xF4ng tr\u1EA1i hi\u1EC7n t\u1EA1i \u0111\u1EC3 thay b\u1EA3n l\u01B0u Neon c\u1EE7a b\u1EA1n?")?(await a.push(r()),"\u0110\xE3 l\u01B0u l\xEAn Neon."):""),s("#pull").onclick=()=>u(async()=>{let d=await a.pull();return d?(confirm("Kh\xF4i ph\u1EE5c b\u1EA3n ng\xE0y "+new Date(d.updated_at).toLocaleString("vi-VN")+" v\xE0 thay ti\u1EBFn \u0111\u1ED9 tr\xEAn m\xE1y?")&&e(d.state),""):"T\xE0i kho\u1EA3n n\xE0y ch\u01B0a c\xF3 b\u1EA3n l\u01B0u."})}return async()=>{if(n.showModal(),!a){i.textContent="\u0110ang k\u1EBFt n\u1ED1i Neon\u2026";try{a=await(await import("./cloud-FDXPORTI.js")).init()}catch{c(),s("[role=status]").textContent="Ch\u01B0a k\u1EBFt n\u1ED1i \u0111\u01B0\u1EE3c Neon. H\xE3y th\u1EED l\u1EA1i sau.";return}}c()}}var Jl=["Player","Player 1","Player 2","Player 3","Player 4"],gd="dexmangasite.farming.world.v1",vd=r=>document.querySelector(r);function kf(r){if(typeof r!="string"||r.length>3e5||/[<>]/.test(r))throw Error("B\u1EA3n l\u01B0u kh\xF4ng h\u1EE3p l\u1EC7");let e=JSON.parse(r,(t,n)=>{if(["__proto__","constructor","prototype"].includes(t))throw Error("L\u1ED7i d\u1EEF li\u1EC7u");return n});if(e.v!==1||e.region!=="lam"||e.who?.join("|")!==Jl.join("|")||e.players?.length!==5||!e.players.every(({data:t,land:n},i)=>n.slot===i&&nd({...n,fields:e.fields,env:e.env,clock:e.clock})&&Number.isFinite(t.p.x)&&Number.isFinite(t.p.z)&&Number.isInteger(t.lv)))throw Error("B\u1EA3n l\u01B0u kh\xF4ng h\u1EE3p l\u1EC7");return e}async function Gf(r,e){let t,n="",i=!0;try{let p=localStorage.getItem(gd);p&&(t=kf(p))}catch{n="Kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c b\u1EA3n l\u01B0u tr\xEAn m\xE1y. \u0110\xE3 t\u1EAFt t\u1EF1 l\u01B0u \u0111\u1EC3 b\u1EA3o v\u1EC7 d\u1EEF li\u1EC7u.",i=!1}let s=fd(e,Jl,t);s.online.add(0);let a=()=>{let{land:p,...m}=s.frame(0,!0);Object.assign(r.land,p),Object.assign(r,m)};a(),Object.assign(r.cam,{x:r.p.x,z:r.p.z}),vd("#life .name").firstChild.textContent=Jl[0];let o=0,c=0,l=()=>JSON.stringify(s.save());function h(){if(i)try{localStorage.setItem(gd,l())}catch{n="Tr\xECnh duy\u1EC7t kh\xF4ng l\u01B0u \u0111\u01B0\u1EE3c. H\xE3y ki\u1EC3m tra dung l\u01B0\u1EE3ng ho\u1EB7c quy\u1EC1n l\u01B0u tr\u1EEF."}}function u(p){let m=kf(p),_=fd(e,Jl,m);_.online.add(0),_.tick(1/30),localStorage.setItem(gd,p),i=!1,location.reload()}r.openSave=zf(l,u,()=>n),vd("#saveShortcut").onclick=()=>{r.send("walk","stop"),r.openSave()},r.send=(p,m,_)=>s.command(0,{op:p,k:m,cells:_}),r.paint=(p,m)=>r.send("farm",p,[m]),addEventListener("pagehide",h),document.addEventListener("visibilitychange",()=>{document.hidden&&h()});let d=vd("#wide");return d.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{r.events.unshift({text:"Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng h\u1ED7 tr\u1EE3 to\xE0n m\xE0n h\xECnh",left:3})}},document.addEventListener("fullscreenchange",()=>{d.title=document.fullscreenElement?"Tho\xE1t to\xE0n m\xE0n h\xECnh":"To\xE0n m\xE0n h\xECnh",d.setAttribute("aria-label",d.title),d.classList.toggle("expanded",!!document.fullscreenElement)}),(p,m,_)=>{let f={op:"move",x:_?0:p.x,z:_?0:p.z};for(let g in p)g!=="x"&&g!=="z"&&(f[g]=!_&&!!p[g],p[g]=!1);for(s.command(0,f),o+=m;o>=1/30;)s.tick(1/30),o-=1/30;a();for(let g of["x","z"])r.cam[g]+=(r.p[g]-r.cam[g])*(Math.abs(r.p[g]-r.cam[g])>6?1:1-Math.exp(-m*11));c+=m,c>=3&&(h(),c=0)}}function Hf(r,e,t,n,i,s,a,o){let c=new r.MeshLambertMaterial({map:i.dirt});c.onBeforeCompile=W=>{W.fragmentShader=W.fragmentShader.replace("#include <map_fragment>",`
   vec3 soilPixel=texture2D(map,vMapUv).rgb;
   float grit=fract(sin(dot(floor(vMapUv*22.),vec2(32.174,77.63)))*7391.73);
   float rim=min(min(vMapUv.x,1.-vMapUv.x),min(vMapUv.y,1.-vMapUv.y));
   diffuseColor.rgb*=mix(vec3(.72,.52,.34),soilPixel,.21)*(.94+grit*.09)*(rim<.042?.83:1.);
  `)};let l=new r.InstancedMesh(new r.BoxGeometry(1.19,.09,1.19),c,64*dn.length),h=new r.InstancedMesh(new r.BoxGeometry(10,.04,10),new r.MeshLambertMaterial({color:4730146}),dn.length),u=new r.Matrix4,d=new r.Color;l.receiveShadow=!0,t.add(l,h);let p=[],m=[];for(let W=0;W<dn.length;W++){h.setMatrixAt(W,u.makeTranslation(dn[W],.025,ui(W)));for(let se=0;se<64;se++){let q=di(W,se);l.setMatrixAt(W*64+se,u.makeRotationY((se*17+Math.floor(se/8)*3)%4*Math.PI/2).setPosition(q.x,.061,q.z))}}let _=new r.BufferGeometry,f=new Float32Array(3*450);for(let W=0;W<f.length;W+=3)f[W]=Math.random()*34-17,f[W+1]=Math.random()*14,f[W+2]=Math.random()*33-16.5;_.setAttribute("position",new r.BufferAttribute(f,3));let g=new r.Points(_,new r.PointsMaterial({color:12972031,size:.073,transparent:!0,opacity:.76}));t.add(g);let x=new r.BufferGeometry,v=[];for(let W=0;W<200;W++)v.push(-112+Math.random()*48,Math.random()*2.4,Math.random()*33+83);x.setAttribute("position",new r.Float32BufferAttribute(v,3));let y=new r.Points(x,new r.PointsMaterial({color:16449409,size:.115}));t.add(y);let S=[[-3,0],[103,-89],[-85,32],[-60,98],[26,8]].map(([W,se],q)=>{let ne=new r.Mesh(new r.OctahedronGeometry(q===1?1.14:.56),new r.MeshStandardMaterial({color:3407822,emissive:962455}));return ne.position.set(W,1,se),t.add(ne),ne.castShadow=!0,ne}),M=new r.PointLight(16764802,0,10);t.add(M);let R=He.map(([W,se])=>{let q=new r.PointLight(16751415,0,6);return q.position.set(W+7.65,2,se+3.3),t.add(q),q}),I=new r.Mesh(new r.PlaneGeometry(1.16,1.16),new r.MeshBasicMaterial({color:16772492,transparent:!0,opacity:.4,depthWrite:!1}));I.rotation.x=-Math.PI/2,t.add(I),I.visible=!1;let P=new r.Raycaster,L=new r.Plane(new r.Vector3(0,1,0),-.11),z=new r.Vector3;function N(W,se){return P.setFromCamera({x:W/innerWidth*2-1,y:1-se/innerHeight*2},n),P.ray.intersectPlane(L,z)?cf(z.x,z.z):null}function J(W){if(I.visible=!!W,W){let se=di(W.slot,W.id);I.position.set(se.x,.118,se.z)}}let G=He.map((W,se)=>{let q=document.createElement("div");return q.className="tag estate",document.querySelector("#overlay").append(q),q}),Y=vr.map(([W,se],q)=>{let ne=new r.Mesh(new r.RingGeometry(.82,.96,36),new r.MeshBasicMaterial({color:8519669,transparent:!0,depthWrite:!1}));ne.rotation.x=-Math.PI/2,ne.position.set(W,.15,se+2.38),t.add(ne);let he=document.createElement("button");return he.className="portalLabel",he.textContent="\u2726 Th\xE1p d\u1ECBch chuy\u1EC3n",he.title="\u0110i t\u1EDBi c\u1EEDa th\xE1p",he.onclick=()=>e.send("walk","tower"+q),document.querySelector("#overlay").append(he),{label:he,ring:ne}}),j=new r.Vector3;function re(){let W=e.land,se=e.p,q=e.time,ne=pi(e),he=ne.darkness,$=Kn[ne.weather],ie=0;for(let[ce,T]of W.fields.entries())if(!(Math.abs(se.x-dn[ce])>24||Math.abs(se.z-ui(ce))>24))for(let w=0;w<64;w++){let B=T[w];if(d.setHex(B?.wet?7360851:(w%2+Math.floor(w/8))%2?11698263:12750178),B?.boost&&d.lerp(new r.Color(9155964),.29),l.setColorAt(64*ce+w,d),!B)continue;let{x:U,z:b}=di(ce,w),C=B.g>=1?2:B.g>.38?1:0,O=p[ie]??(p[ie]=s("plant0",1,1));ie++,O.visible=!0,O.material.map=i["plant"+(B.k*3+C)],O.material.emissive.setHex(C===2?6504979:1581072);let D=Math.max(0,1-Math.hypot(U-se.x,b-se.z)),Z=D*Math.sign(U-se.x);O.scale.set(1.1,1.06-.3*D,1),O.position.set(U,.128,b),O.rotation.z=-Z*.48+Math.sin(q*2+U+b)*.045}for(l.instanceColor&&(l.instanceColor.needsUpdate=!0);ie<p.length;ie++)p[ie].visible=!1;e.effects.forEach((ce,T)=>{let w=m[T]??(m[T]=s("slash1",1,1)),B=i[ce.key+Math.min(4,1+Math.floor(ce.t/.19))];w.material.map=B,w.material.emissiveMap=B,w.material.emissive.setRGB(.8,.8,.8),w.material.alphaTest=.11,w.castShadow=!1,w.visible=!0,w.position.set(ce.x,.3,ce.z),w.scale.set(ce.size,ce.size*.78,1)});for(let ce=e.effects.length;ce<m.length;ce++)m[ce].visible=!1;let te=Ea(se.x,se.z);G.forEach((ce,T)=>{let[w,B]=He[T];if(j.set(w+7.65,2.44,B+2.57).project(n),ce.hidden=Math.abs(j.x)>.91||Math.abs(j.y)>.88,!ce.hidden){ce.style.transform="translate(-50%,-50%) translate("+Math.round((1+j.x)*innerWidth/2)+"px,"+Math.round((1-j.y)*innerHeight/2)+"px)";let U=W.slot===T?"Nh\xE0 c\u1EE7a b\u1EA1n":"Nh\xE0 "+e.users[T]+(e.peers.some(b=>b.i===T)?" \xB7 \u25CF":"");ce.textContent!==U&&(ce.textContent=U)}}),Y.forEach(({label:ce,ring:T},w)=>{T.material.opacity=.75+.24*Math.sin(q*4),T.scale.setScalar(1+.08*Math.sin(q*4));let[B,U]=vr[w];j.set(B,2.29,U+1.53).project(n),ce.hidden=Math.abs(j.x)>.9||Math.abs(j.y)>.9,ce.hidden||(ce.style.transform="translate(-50%,-50%) translate("+Math.round((1+j.x)*innerWidth/2)+"px,"+Math.round((1-j.y)*innerHeight/2)+"px)")}),S.forEach((ce,T)=>{ce.position.y=1.3+Math.sin(q*2+T)*.16,ce.rotation.y=q,ce.visible=!W.chests.includes(T)}),a.target.position.set(se.x,0,se.z),a.position.set(se.x-16,25,se.z+10),o.intensity=1.82-he*.99-($.wet?.28:0),o.color.setHex(he>.5?8630015:16774366),a.intensity=2.37-he*1.98-($.wet?.29:0),ne.weather==="storm"&&q%9<.12&&(a.intensity+=3.4);let ve=he*6;for(let ce of R)ce.intensity=ve;if(M.position.set(se.x,2,se.z),M.intensity=ve,g.visible=$.wet,g.visible){g.position.set(se.x,0,se.z);for(let ce=1;ce<f.length;ce+=3)f[ce]=(f[ce]+14-(e.delta||0)*(ne.weather==="storm"?14:9))%14;_.attributes.position.needsUpdate=!0}y.position.y=.4*Math.sin(q),y.position.x=.66*Math.cos(q*.6)}return{pick:N,select:J,draw:re}}var Ot=r=>document.querySelector(r),_d=["seed","irrigate","boost","harvest"],ps=["slash",...ud],xd=["Gieo","T\u01B0\u1EDBi","B\xF3n nh\u1EDBt","Thu ho\u1EA1ch"],La=(r,e)=>{r.textContent!==e&&(r.textContent=e)};function Vf(r,e,t,n,i,s,a){let o=r.land;document.body.insertAdjacentHTML("beforeend",`
 <button id="place" title="B\u1EA3n \u0111\u1ED3 (M)"><span></span><small></small></button>
 <div id="dock"><div id="hint"></div><div id="tools">
 <button id="swap" title="\u0110\u1ED5i b\u1ED9 c\xF4ng c\u1EE5 (B)"></button><div id="slots"></div>
 <button id="more"></button></div></div>
 <button id="walking" hidden></button><button id="dash" title="Di chuy\u1EC3n v\xE0 nh\u1EA5n Shift">N\xE9</button>
 <dialog id="atlas"><header><strong></strong><button aria-label="\u0110\xF3ng" id="leave">\xD7</button></header><article></article></dialog>`);let c=!1,l=0,h=null,u=null,d,p,m,_,f,g=Ot("#atlas"),x=Ot("#atlas article"),v=Ot("#slots"),y=q=>'<img alt="" draggable="false" src="'+e[q].image.src+'">',S=()=>g.open||n.dialog.open;function M(){Ot("#swap").innerHTML=c?"\u21C4 B<br>Tr\u1ED3ng":"\u21C4 B<br>\u0110\xE1nh",Ot("#more").innerHTML=c?"Gh\xE9p<br>h\u1EC7":"Ch\u1EE3<br>h\u1EA1t";let q=["plant"+(o.seed*3+2),"water2","slime-green","hoe4"];v.innerHTML=(c?ps:_d).map((ne,he)=>'<button data-slot="'+he+'" title="'+(c?Rn[ne][0]:xd[he])+'"><kbd>'+(he+1)+"</kbd>"+y(c?ne+"2":q[he])+"<b></b><small>"+(c?["Ch\xE9m","L\u1EEDa","N\u01B0\u1EDBc","S\xE9t","Gi\xF3","\u0110\u1EA5t"][he]:xd[he])+"</small></button>").join("")}function R(q){u===null&&(c?ps[q]&&(t[ps[q]]=!0):_d[q]&&(l=q))}function I(){u===null&&(c=!c,M(),i.select(null),h=null)}v.onclick=q=>{let ne=q.target.closest("button");ne&&R(+ne.dataset.slot)},Ot("#swap").onclick=I,Ot("#walking").onclick=()=>r.send("walk","stop"),Ot("#dash").onclick=()=>t.dash=!0;let P=!1,L=!1;function z(q){L=q===0&&Ta(r.p)>=0,g.classList.toggle("mapOpen",q===0),f=q,a(),h=null,i.select(null);let ne=pi(r),he=Ea(r.p.x,r.p.z);Ot("#atlas strong").textContent=[L?"B\u1EA3n \u0111\u1ED3 S\xF4ng Lam \xB7 Th\xE1p d\u1ECBch chuy\u1EC3n":"B\u1EA3n \u0111\u1ED3 S\xF4ng Lam","Ch\u1EE3 h\u1EA1t gi\u1ED1ng","Ph\u1ED1i h\u1EE3p nguy\xEAn t\u1ED1"][f],f===0?(x.innerHTML=Mf(r,L),rd(r)):f===1?x.innerHTML='<div class="callout">'+o.gold+" v\xE0ng \xB7 Thu ho\u1EA1ch nh\u1EADn v\xE0ng v\xE0 1 h\u1EA1t gi\u1ED1ng.<br>Ch\u1ECDn c\xE2y r\u1ED3i k\xE9o tr\xEAn c\xE1c \xF4 \u0111\u1EA5t tr\u1ED1ng.</div>"+hi.map(([$,ie,te,ve],ce)=>'<div class="row">'+y("plant"+(3*ce+2))+"<div><b>"+$+" \xD7 "+o.seeds[ce]+"</b><br><small>"+ie+" gi\xE2y \xB7 B\xE1n "+te+' v\xE0ng</small></div><button data-buy="'+ce+'" '+(o.gold<ve?"disabled":"")+">Mua "+ve+' v\xE0ng</button><button class="'+(o.seed===ce?"upgrade":"")+'" data-seed="'+ce+'">Gieo</button></div>').join(""):x.innerHTML='<div class="callout">D\xF9ng hai h\u1EC7 kh\xE1c nhau trong 3 gi\xE2y. C\xF3 th\u1EC3 \u0111\u1EA3o th\u1EE9 t\u1EF1. Nh\u1EA5n L \u0111\u1EC3 xem v\xE0 n\xE2ng c\u1EA5p chi\xEAu.</div>'+ds.map(([$,ie,te],ve)=>'<div class="row">'+y("pair"+(ve+1)+"_2")+"<div><b>"+te+"</b><br>"+Rn[$][0]+" + "+Rn[ie][0]+"</div><small>"+(ps.indexOf($)+1)+" + "+(ps.indexOf(ie)+1)+"</small></div>").join(""),g.open||(g.showModal(),x.scrollTop=0)}g.onclose=()=>{a(),n.save()},g.onclick=q=>{if(q.target===g||q.target.id==="leave"){g.close();return}let ne=q.target.closest("button,[data-walk],[data-go]");if(!ne||ne.disabled)return;let he=ne.dataset;if(ne.id==="openSave"){g.close(),r.openSave();return}if(he.walk){r.send(L?"portal":"walk",he.walk),g.close();return}if(he.buy!=null){r.send("buy",+he.buy);return}he.seed!=null?(r.send("seed",+he.seed),l=0):he.go!=null?r.send("travel",+he.go):ne.id==="sleep"?r.send("sleep"):ne.id==="wave"&&(r.send("wave"),c||I()),g.close()},Ot("#place").onclick=()=>z(0),Ot("#more").onclick=()=>z(c?2:1),addEventListener("keydown",q=>{if(!(u!==null||q.repeat||q.ctrlKey||q.metaKey||q.altKey||n.dialog.open)){if(q.code==="KeyM"){g.open?g.close():z(0);return}g.open||(q.code==="KeyB"&&I(),q.code==="KeyR"&&z(c?2:1),q.key==="Shift"&&(t.dash=!0),/^[1-6]$/.test(q.key)&&R(+q.key-1))}});function N(q){if(!q||c||S())return;let ne=q.slot*64+q.id;if(!p.has(ne)){if(p.add(ne),q.slot>>1!==o.slot){_="B\u1EA1n \u0111ang th\u0103m nh\xE0 "+r.users[q.slot>>1];return}r.paint(_d[l],ne),m++}}function J(q){if(c||S()||u!==null&&u!==q.pointerId)return;let ne=q.clientX,he=q.clientY;if(h=i.pick(ne,he),i.select(h),u===q.pointerId){let $=Math.max(1,Math.ceil(Math.hypot(ne-d.x,he-d.y)/6));for(let ie=1;ie<=$;ie++)N(i.pick(d.x+(ne-d.x)*ie/$,d.y+(he-d.y)*ie/$));d={x:ne,y:he}}}s.onpointerdown=q=>{q.button||u!==null||S()||c||(u=q.pointerId,d={x:q.clientX,y:q.clientY},p=new Set,m=0,_="",s.setPointerCapture(u),J(q))},s.onpointermove=J,s.onpointerup=q=>{u===q.pointerId&&J(q)},s.onlostpointercapture=q=>{u===q.pointerId&&(u=null,_&&(j=_,re=r.time+2),q.pointerType!=="mouse"&&(h=null,i.select(null)))},s.onpointerleave=()=>{u===null&&(h=null,i.select(null))},M();let G,Y,j="",re=0,W=0;function se(){let q=Ta(r.p)>=0;q&&!P&&!S()&&!r.path.length&&(P=!0,r.send("walk","stop"),z(0)),q||(P=!1),o.seed!==Y&&(M(),Y=o.seed),g.open&&f===1&&G!==o.gold&&z(1),G=o.gold,g.open&&f===0&&r.time>=W&&(W=r.time+.15,rd(r));let ne=yf(r);if(Ot("#walking").hidden=!r.path.length,r.path.length){let te=0,ve=r.p.x,ce=r.p.z;for(let[T,w]of r.path)te+=Math.hypot(ve-T,ce-w),ve=T,ce=w;La(Ot("#walking"),"\u0110ang \u0111i \xB7 "+Math.ceil(te)+" m  \xD7")}let he=pi(r),$=o.raid;La(Ot("#place span"),(ne<0?$u(r.p.x,r.p.z):ne===o.slot?of[o.slot]:"Nh\xE0 "+r.users[ne])+" \u25BE"),La(Ot("#place small"),(he.night?"\u263E ":"\u2600 ")+he.clockText+" \xB7 "+Kn[he.weather].label+" \xB7 "+o.gold+" v\xE0ng");for(let[te,ve]of Array.from(v.children).entries()){let ce=ps[te],T=c?r.cd[ce]>.04?r.cd[ce].toFixed(1):r.p.mp<In(r,ce).cost?"MP":"":te===0?o.seeds[o.seed]:te===2?r.gel:"";La(ve.querySelector("b"),String(T)),ve.classList.toggle("chosen",!c&&l===te)}let ie=c?"D\xF9ng 2 h\u1EC7 trong 3 gi\xE2y \u0111\u1EC3 k\u1EBFt h\u1EE3p":xd[l]+(l===0?" "+hi[o.seed][0].toLowerCase():"")+" \xB7 K\xE9o qua c\xE1c \xF4 ru\u1ED9ng";if(h){let te=o.fields[h.slot][h.id];ie=(h.slot>>1!==o.slot?r.users[h.slot>>1]:h.slot%2?"Ph\u1EA3i":"Tr\xE1i")+" \xB7 "+(1+Math.floor(h.id/8))+"\xD7"+(1+h.id%8)+" \xB7 "+(te?hi[te.k][0]+(te.g>=1?" ch\xEDn":" "+Math.floor(te.g*100)+"%"+(te.wet?" \xB7 \u1EA8m":" \xB7 Kh\xF4")+(te.boost?" \xD72":"")):"\xD4 tr\u1ED1ng")}$u(r.p.x,r.p.z)==="Ch\u1EE3 phi\xEAn"&&!c&&(ie="Ch\u1EE3 phi\xEAn \xB7 M\u1EDF Ch\u1EE3 h\u1EA1t \u0111\u1EC3 ch\u1ECDn gi\u1ED1ng"),$?ie="\u0110\u1EE3t "+o.wave+" \xB7 "+($.count===0?"C\xF2n "+Math.ceil($.timer)+" gi\xE2y":ed[o.wave-1]-$.count+$.list.length+" Slime \xB7 M\u1EA5t "+$.lost+" c\xE2y"):hs(r)&&(ie="\u0110ang h\u1ED3i HP v\xE0 MP"+(he.night?" \xB7 M\u1EDF b\u1EA3n \u0111\u1ED3 \u0111\u1EC3 ng\u1EE7":"")),La(Ot("#hint"),r.time<re?j:ie)}return{draw:se,dialog:g}}function p_(r,e,t){let n={};for(let[i,[s,a,o,c]]of Object.entries(t)){let l=document.createElement("canvas");l.width=o,l.height=c;let h=l.getContext("2d",{willReadFrequently:!0});h.drawImage(e.image,s,a,o,c,0,0,o,c);let u=h.getImageData(0,0,o,c),d=u.data;for(let m=0;m<d.length;m+=4){let _=Math.max(d[m],d[m+1],d[m+2]);d[m+3]=Math.min(d[m+3],Math.max(0,Math.round((_-56)*4)))}h.putImageData(u,0,0);let p=new r.CanvasTexture(l);p.colorSpace=r.SRGBColorSpace,n[i]=p}return n}function Wf(r,e,t,n,i,s,a){let o=p_(r,n["slime-sky"],t["slime-sky"].frames),c=document.querySelector("#overlay");function l(M){let R=document.createElement("div");return R.className=M,c.append(R),R}let h=new r.Vector3;function u(M,R,I){h.set(R.x,I,R.z).project(s);let P=(h.x+1)*innerWidth/2,L=(1-h.y)*innerHeight/2;M.hidden=P<0||P>innerWidth||L<50||L>innerHeight,M.hidden||(M.style.transform="translate("+Math.round(Math.max(67,Math.min(innerWidth-67,P)))+"px,"+Math.round(L)+"px) translate(-50%,-100%)")}function d(M){let R=new r.Mesh(new r.RingGeometry(.88,1,56),new r.MeshBasicMaterial({color:M,transparent:!0,opacity:.86,depthWrite:!1}));return R.rotation.x=-Math.PI/2,a.add(R),R}function p(M,R){let I=[1.7,1.8,2,2.44,2.76][M.id]??(M.boss?2.6:1.55),P=i("slime-"+M.type,I,I),L=l("tag"),z=d(16728614);return R>=5||R===3||R===2?P.material=new r.MeshBasicMaterial({map:o.prince,alphaTest:.3,side:r.DoubleSide,fog:!1}):P.material.emissive.setRGB(.035,.025,.02),{body:P,tag:L,ring:z,size:I}}let m=e.enemies.map(p),_=i("flame",1.38,1.93),f=[],g=[],x=i("sprout",1,1),v=d(16768620);v.position.set(mi.x,.045,mi.z),v.scale.setScalar(.56);let y=l("plant");y.id="plantLabel";function S(){s.updateMatrixWorld();let M=e.time,R=mn(e);for(let L=R.length;L<m.length;L++)m[L].body.visible=m[L].ring.visible=!1,m[L].tag.hidden=!0;R.forEach((L,z)=>{m[z]||m.push(p(L,z));let{body:N,tag:J,ring:G}=m[z],Y=L.raid?L.boss?2.65:1.62:m[z].size;if(L.raid&&(N.material.map=n["slime-"+L.type]),N.visible=!!L.hp&&rn(e,z),G.visible=N.visible&&L.wind>0,!N.visible){J.hidden=!0;return}let j=L.wind>0,re=Y,W=Y;if(L.type==="sky"){let ne=j?"angry":L.hit>0?"hurt":"prince";N.material.map=o[ne],N.userData.pose=ne,re=W*o[ne].image.height/o[ne].image.width}else L.type==="ice"?(N.material.map=o.ice,re=Y*.64):j&&(re*=.75,W*=1.18);let se=j?0:Math.abs(Math.sin(M*4+L.id))*.21;N.scale.set(W,re*(1+Math.sin(M*5)*.03),1),N.position.set(L.x+(j?.035*Math.sin(M*52):0),se+(L.raid?.135:.04),L.z),N.material.color.setHex(L.hit&&!j?16755370:L.stun>0?16768598:L.wet>0?7785727:L.burn>0?16748640:16777215),G.position.set(L.x,L.raid?.125:.038,L.z),G.scale.setScalar(L.range),j&&G.scale.setScalar(L.range*(.92+.08*Math.cos(M*16))),G.material.opacity=.67+.3*Math.cos(M*19);let q=[L.type,L.hp,L.level,j].join("-");J.dataset.state!==q&&(J.dataset.state=q,J.innerHTML="<small>"+(j?"N\xE9! ":"")+"C."+L.level+"</small> "+L.name+'<i style="--hp:'+100*L.hp/L.maxHp+'%"></i>'+L.hp+" / "+L.maxHp,J.classList.toggle("warn",j)),u(J,L,(z<2?re*.69:re*1.15)+se+.43),Math.hypot(L.x-e.p.x,L.z-e.p.z)>8.6&&(J.hidden=!0)});let I=e.flame||e.blast;if(_.visible=!!I,I){_.position.set(I.x,.62,I.z);let L=e.blast?1+(1-I.left/.26)*.55:1;_.scale.set(1.93*L*(I.dx<0?-1:1),1.38*L,1),_.rotation.z=e.flame?-Math.atan2(I.dz,Math.abs(I.dx))*.69:M*17}for(;f.length<e.drops.length;)f.push(i("slime-green",.77,.77));for(f.forEach((L,z)=>{let N=e.drops[z];L.visible=!!N,N&&(L.position.set(N.x,.13+.11*Math.sin(M*4),N.z),L.material.emissive.setHex(1543506))});g.length<e.pops.length;)g.push(l("float"));g.forEach((L,z)=>{let N=e.pops[z];if(!N){L.hidden=!0;return}L.className="float "+N.kind,L.textContent!==N.text&&(L.textContent=N.text),L.style.opacity=Math.min(1,N.left*3),u(L,N,1.9+(.8-N.left)*2)});let P=e.crop.time>=60;x.material.map=P?n.wheat:n.sprout,x.position.set(mi.x,.06,mi.z),x.scale.set(1.2,.76+e.crop.time/85,1),v.material.color.setHex(P?16768321:e.crop.boost?4320424:15192216),e.quest===6?(u(y,mi,1.87),y.textContent=P?"Thu ho\u1EA1ch":"Lu\u1ED1ng c\xE2y"):y.hidden=!0}return{draw:S,mobs:m,cards:o}}var St=r=>document.querySelector(r),m_=["Nh\xE2n v\u1EADt","K\u1EF9 n\u0103ng","Nhi\u1EC7m v\u1EE5","Th\xE0nh t\u1EF1u"];function jf(r,e,t,n){let i=St("#book"),s=St("article"),a=0,o="",c="",l=!1,h=0,u=r.p;function d(){}St("#face").src=e.idle1.image.src,St("#fire img").src=e.flame.image.src;function p(){let g=i.querySelector("article");St("#tabs").innerHTML=m_.map((y,S)=>'<button data-tab="'+S+'" class="'+(S===a?"on":"")+'">'+y+(S===1&&r.points?" \u2022":"")+"</button>").join("");let x=(y,S,M="")=>'<div class="row"><div><b>'+y+'</b><div class="sub">'+S+"</div></div>"+M+"</div>",v=r.quest===Zt.length&&r.enemies.every(y=>!y.hp);if(a===0){let y=r.enemies.find(S=>S.hp);g.innerHTML="<h3>Nh\xE2n v\u1EADt \xB7 C\u1EA5p "+r.lv+'</h3><div class="stats">'+[["Sinh l\u1EF1c",Math.ceil(u.hp)+" / "+u.maxHp],["Mana",Math.floor(u.mp)+" / "+u.maxMp],["T\u1EA5n c\xF4ng",u.atk],["Ph\xF2ng th\u1EE7",u.def],["Kinh nghi\u1EC7m",r.lv===Ui?"T\u1ED1i \u0111a":r.xp+" / "+Ca(r.lv)],["Slime \u0111\xE3 h\u1EA1",r.kills],["Ng\u1ECDc lam",r.money],["Nh\u1EDBt Slime",r.gel]].map(([S,M])=>"<div>"+S+" <b>"+M+"</b></div>").join("")+"</div><p>H\u1ED3i 5 MP m\u1ED7i gi\xE2y. Tr\u1EDF v\u1EC1 ru\u1ED9ng ph\xEDa nam \u0111\u1EC3 h\u1ED3i 3 HP m\u1ED7i gi\xE2y.</p>"+(y?'<div class="callout">\u0110\u1ED1i th\u1EE7 ti\u1EBFp theo<br><b>'+y.name+" \xB7 C\u1EA5p "+y.level+"</b><br>HP "+y.hp+"/"+y.maxHp+" \xB7 C\xF4ng "+y.atk+" \xB7 Th\u1EE7 "+y.def+"<br>M\u1ED7i \u0111\xF2n tr\xFAng b\u1EA1n m\u1EA5t "+Ra(y.atk,u.def)+" HP.</div>":"")+x("K\u1EF9 n\u0103ng",r.points+" \u0111i\u1EC3m ch\u01B0a d\xF9ng",'<button data-tab="1">N\xE2ng c\u1EA5p</button>')+x("Ti\u1EBFn \u0111\u1ED9",r.quest+"/"+Zt.length+" nhi\u1EC7m v\u1EE5 \xB7 "+r.won.length+"/"+Ia.length+" th\xE0nh t\u1EF1u",'<button data-tab="2">Xem s\u1ED5</button>')}else a===1?g.innerHTML="<h3>"+r.points+" \u0111i\u1EC3m k\u1EF9 n\u0103ng</h3><p>5 h\u1EC7 \xB7 L\u1EEDa, N\u01B0\u1EDBc, \u0110i\u1EC7n, Gi\xF3, \u0110\u1EA5t. D\xF9ng hai h\u1EC7 kh\xE1c nhau trong 3 gi\xE2y \u0111\u1EC3 k\u1EBFt h\u1EE3p. M\u1ED7i c\u1EA5p nh\xE2n v\u1EADt cho 1 \u0111i\u1EC3m, m\u1ED7i k\u1EF9 n\u0103ng t\u1ED1i \u0111a c\u1EA5p 5.</p>"+Object.entries(Rn).map(([y,[S,M,R]])=>{let I=r.skills[y],P=In(r,y),L=In(r,y,I+1);return x(S+" \xB7 C\u1EA5p "+I+" / 5 \xB7 "+M,R+"<br>S\u1EE9c m\u1EA1nh "+P.power+" \xB7 "+P.cost+" MP \xB7 H\u1ED3i "+P.cd+" gi\xE2y"+(I<Wl?"<br>C\u1EA5p sau \xB7 "+L.power+" s\u1EE9c m\u1EA1nh \xB7 "+L.cost+" MP \xB7 "+L.cd+" gi\xE2y":""),I===Wl?"T\u1ED1i \u0111a":'<button class="upgrade" data-skill="'+y+'" '+(r.points?"":"disabled")+">+1 c\u1EA5p</button>")}).join("")+x("Nh\u1EA3y \xB7 Space","Nh\u1EA3y n\xE9 \u0111\xF2n khi Slime b\xE1o v\xF2ng \u0111\u1ECF. Kh\xF4ng t\u1ED1n MP v\xE0 kh\xF4ng c\u1EA7n n\xE2ng c\u1EA5p."):a===2?g.innerHTML="<h3>V\u01B0\u01A1ng mi\u1EC7n tr\xEAn m\xE2y \xB7 "+r.quest+"/"+Zt.length+"</h3>"+(r.quest<Zt.length?'<div class="callout"><b>'+Zt[r.quest][0]+"</b><p>"+Zt[r.quest][1]+"</p>"+Xl(r)+"</div>":"<p>\u0110\u1ED3ng l\xFAa \u0111\xE3 an to\xE0n. M\u1ED7i l\u01B0\u1EE3t s\u0103n m\u1EDBi t\u0103ng 2 c\u1EA5p cho c\u1EA3 \u0111\xE0n, t\u1ED1i \u0111a c\u1EA5p 24.</p>")+(v?'<button id="hunt" class="upgrade">B\u1EAFt \u0111\u1EA7u l\u01B0\u1EE3t s\u0103n '+(r.round+1)+"</button>":"")+Zt.map(([y,S,,M,R],I)=>x(I+1+". "+y,"+"+M+" EXP \xB7 +"+R+" ng\u1ECDc",I<r.quest?'<span class="done">\u0110\xE3 nh\u1EADn</span>':I===r.quest?"\u0110ang l\xE0m":"Ch\u01B0a m\u1EDF")).join(""):g.innerHTML="<h3>Th\xE0nh t\u1EF1u \xB7 "+r.won.length+" / "+Ia.length+"</h3>"+Ia.map(([y,S,M],R)=>x((r.won.includes(R)?"\u2605 ":"\u2606 ")+y,S,r.won.includes(R)?'<span class="done">\u0110\xE3 nh\u1EADn +'+M+"</span>":"+"+M+" ng\u1ECDc")).join("");a===0&&v&&(g.innerHTML+='<button id="hunt" class="upgrade">B\u1EAFt \u0111\u1EA7u l\u01B0\u1EE3t s\u0103n '+(r.round+1)+"</button>"),St("footer").textContent="Ch\u01A1i \u0111\u01A1n \xB7 M\u1EDF b\u1EA3n \u0111\u1ED3 \u0111\u1EC3 qu\u1EA3n l\xFD b\u1EA3n l\u01B0u",g.scrollTop=0}function m(g){a=g,n(),p(),i.open||i.showModal()}i.onclick=g=>{let{tab:x,skill:v}=g.target.dataset;x!=null&&m(Number(x)),v&&(r.send("train",v),setTimeout(p,200)),g.target.id==="hunt"&&(r.send("hunt"),i.close()),(g.target.id==="close"||g.target===i)&&i.close()},i.onclose=()=>{n(),St("#life").blur(),St("#guide").blur()};for(let[g,x]of[["life",0],["guide",2]])St("#"+g).onclick=()=>m(x),St("#"+g).onkeydown=v=>{v.key==="Enter"&&m(x)};St("#tend").onclick=()=>t.tend=!0,addEventListener("keydown",g=>{let x=["KeyC","KeyL","KeyQ","KeyT"].indexOf(g.code);x<0||g.repeat||document.querySelector("#atlas[open]")||(g.preventDefault(),i.open&&a===x?i.close():m(x))}),addEventListener("pagehide",d),document.addEventListener("visibilitychange",()=>{document.hidden&&(n(),void 0)});let _=(g,x)=>{let v=St(g);v.textContent!==x&&(v.textContent=x)};function f(){r.time>=h&&(h=r.time+.75,void 0);let g=[r.lv,r.points,Math.ceil(u.hp),Math.floor(u.mp),r.xp,r.money,r.gel,r.quest,Xl(r),r.events[0]?.text].join("|");if(g!==o){o=g,_("#level","C\u1EA5p "+r.lv),_("#count b",String(r.money).padStart(2,"0")),_("#gel","Nh\u1EDBt "+r.gel),_("#point",r.points?"+"+r.points+" \u0111i\u1EC3m":"");for(let[x,v,y]of[["hp",Math.ceil(u.hp),u.maxHp],["mp",Math.floor(u.mp),u.maxMp],["xp",r.lv===Ui?1:r.xp,r.lv===Ui?1:Ca(r.lv)]])St("."+x+" i").style.width=v/y*100+"%",_("."+x+" span",x==="xp"&&r.lv===Ui?"T\u1ED1i \u0111a":(x==="xp"?"EXP":x.toUpperCase())+"  "+v+" / "+y);document.querySelectorAll("#hearts svg").forEach((x,v)=>x.classList.toggle("empty",v>=Math.ceil(3*u.hp/u.maxHp))),St("#guide").innerHTML="<small>"+(r.quest<Zt.length?"NV "+(r.quest+1)+"/7":"S\u1ED5")+"</small>"+Xl(r),_("#note",r.events[0]?.text||"")}for(let x of["cast","fire"]){let v=St("#"+x),y=r.cd[x]>.02?r.cd[x].toFixed(1):u.mp<In(r,x).cost?"MP":"";y&&v.dataset.wait!==y?v.dataset.wait=y:!y&&v.dataset.wait&&delete v.dataset.wait}if(St("#jump").classList.toggle("busy",u.y>0),St("#tend").hidden=lt(u,mi)>2.15,!St("#tend").hidden){let x=r.crop;_("#tend",x.time>=60?"Thu ho\u1EA1ch \xB7 E":x.boost?"C\xE2y l\u1EDBn nhanh \xB7 "+Math.ceil((60-x.time)/4)+"s":r.gel?"B\xF3n nh\u1EDBt \xB7 E":"C\u1EA7n nh\u1EDBt \xB7 "+Math.ceil(60-x.time)+"s")}}return{render:f,save:d,dialog:i}}var ns={};Jv(ns,{ACESFilmicToneMapping:()=>Xp,AddEquation:()=>Yr,AddOperation:()=>Hp,AdditiveAnimationBlendMode:()=>Iu,AdditiveBlending:()=>qh,AgXToneMapping:()=>Yp,AlphaFormat:()=>$p,AlwaysCompare:()=>hm,AlwaysDepth:()=>ll,AlwaysStencilFunc:()=>L0,AmbientLight:()=>Yo,AnimationAction:()=>sl,AnimationClip:()=>or,AnimationLoader:()=>rh,AnimationMixer:()=>gh,AnimationObjectGroup:()=>fh,AnimationUtils:()=>ih,ArcCurve:()=>go,ArrayCamera:()=>tl,ArrowHelper:()=>kh,AttachedBindMode:()=>zc,Audio:()=>il,AudioAnalyser:()=>mh,AudioContext:()=>ha,AudioListener:()=>dh,AudioLoader:()=>hh,AxesHelper:()=>Gh,BackSide:()=>en,BasicDepthPacking:()=>f0,BasicShadowMap:()=>i0,BatchedMesh:()=>oo,Bone:()=>js,BooleanKeyframeTrack:()=>ei,Box2:()=>Ah,Box3:()=>vt,Box3Helper:()=>Bh,BoxGeometry:()=>Hn,BoxHelper:()=>Fh,BufferAttribute:()=>Ze,BufferGeometry:()=>Le,BufferGeometryLoader:()=>el,ByteType:()=>Jh,Cache:()=>Bn,Camera:()=>Br,CameraHelper:()=>Oh,CanvasTexture:()=>th,CapsuleGeometry:()=>uo,CatmullRomCurve3:()=>vo,CineonToneMapping:()=>jp,CircleGeometry:()=>po,ClampToEdgeWrapping:()=>zn,Clock:()=>nl,Color:()=>ue,ColorKeyframeTrack:()=>aa,ColorManagement:()=>Ve,CompressedArrayTexture:()=>Qc,CompressedCubeTexture:()=>eh,CompressedTexture:()=>Hr,CompressedTextureLoader:()=>sh,ConeGeometry:()=>Js,ConstantAlphaFactor:()=>Bp,ConstantColorFactor:()=>Op,Controls:()=>Vh,CubeCamera:()=>Qa,CubeReflectionMapping:()=>Ii,CubeRefractionMapping:()=>cr,CubeTexture:()=>Ji,CubeTextureLoader:()=>ah,CubeUVReflectionMapping:()=>pa,CubicBezierCurve:()=>Ks,CubicBezierCurve3:()=>_o,CubicInterpolant:()=>Ho,CullFaceBack:()=>jh,CullFaceFront:()=>xp,CullFaceFrontBack:()=>n0,CullFaceNone:()=>_p,Curve:()=>Qt,CurvePath:()=>yo,CustomBlending:()=>yp,CustomToneMapping:()=>qp,CylinderGeometry:()=>Zs,Cylindrical:()=>Th,Data3DTexture:()=>Or,DataArrayTexture:()=>Nr,DataTexture:()=>ln,DataTextureLoader:()=>oh,DataUtils:()=>Hc,DecrementStencilOp:()=>M0,DecrementWrapStencilOp:()=>S0,DefaultLoadingManager:()=>vm,DepthFormat:()=>fa,DepthStencilFormat:()=>ga,DepthTexture:()=>qs,DetachedBindMode:()=>Jp,DirectionalLight:()=>qr,DirectionalLightHelper:()=>Nh,DiscreteInterpolant:()=>Vo,DodecahedronGeometry:()=>mo,DoubleSide:()=>tn,DstAlphaFactor:()=>Pp,DstColorFactor:()=>Dp,DynamicCopyUsage:()=>z0,DynamicDrawUsage:()=>D0,DynamicReadUsage:()=>O0,EdgesGeometry:()=>fo,EllipseCurve:()=>Vr,EqualCompare:()=>am,EqualDepth:()=>hl,EqualStencilFunc:()=>A0,EquirectangularReflectionMapping:()=>fl,EquirectangularRefractionMapping:()=>gl,Euler:()=>$t,EventDispatcher:()=>cn,ExternalTexture:()=>Ys,ExtrudeGeometry:()=>wo,FileLoader:()=>_n,Float16BufferAttribute:()=>Yc,Float32BufferAttribute:()=>fe,FloatType:()=>Xt,Fog:()=>to,FogExp2:()=>kr,FramebufferTexture:()=>$c,FrontSide:()=>Ci,Frustum:()=>Ti,FrustumArray:()=>ao,GLBufferAttribute:()=>Mh,GLSL1:()=>G0,GLSL3:()=>Lu,GreaterCompare:()=>om,GreaterDepth:()=>dl,GreaterEqualCompare:()=>cm,GreaterEqualDepth:()=>ul,GreaterEqualStencilFunc:()=>P0,GreaterStencilFunc:()=>R0,GridHelper:()=>Dh,Group:()=>Fn,HalfFloatType:()=>Jr,HemisphereLight:()=>Xr,HemisphereLightHelper:()=>Lh,IcosahedronGeometry:()=>To,ImageBitmapLoader:()=>ch,ImageLoader:()=>lr,ImageUtils:()=>$a,IncrementStencilOp:()=>y0,IncrementWrapStencilOp:()=>b0,InstancedBufferAttribute:()=>wi,InstancedBufferGeometry:()=>Qo,InstancedInterleavedBuffer:()=>yh,InstancedMesh:()=>Qi,Int16BufferAttribute:()=>Xc,Int32BufferAttribute:()=>qc,Int8BufferAttribute:()=>Vc,IntType:()=>_l,InterleavedBuffer:()=>Gr,InterleavedBufferAttribute:()=>$i,Interpolant:()=>ir,InterpolateDiscrete:()=>Ns,InterpolateLinear:()=>Ka,InterpolateSmooth:()=>qa,InterpolationSamplingMode:()=>W0,InterpolationSamplingType:()=>V0,InvertStencilOp:()=>w0,KeepStencilOp:()=>Wi,KeyframeTrack:()=>jt,LOD:()=>io,LatheGeometry:()=>Eo,Layers:()=>Fr,LessCompare:()=>sm,LessDepth:()=>cl,LessEqualCompare:()=>Pu,LessEqualDepth:()=>da,LessEqualStencilFunc:()=>C0,LessStencilFunc:()=>E0,Light:()=>Wn,LightProbe:()=>Ko,Line:()=>Vn,Line3:()=>Ch,LineBasicMaterial:()=>Tt,LineCurve:()=>$s,LineCurve3:()=>xo,LineDashedMaterial:()=>Go,LineLoop:()=>lo,LineSegments:()=>hn,LinearFilter:()=>Rt,LinearInterpolant:()=>sa,LinearMipMapLinearFilter:()=>o0,LinearMipMapNearestFilter:()=>a0,LinearMipmapLinearFilter:()=>xn,LinearMipmapNearestFilter:()=>vl,LinearSRGBColorSpace:()=>Zi,LinearToneMapping:()=>Vp,LinearTransfer:()=>Fs,Loader:()=>Lt,LoaderUtils:()=>ca,LoadingManager:()=>oa,LoopOnce:()=>c0,LoopPingPong:()=>u0,LoopRepeat:()=>h0,MOUSE:()=>e0,Material:()=>_t,MaterialLoader:()=>$o,MathUtils:()=>j0,Matrix2:()=>Eh,Matrix3:()=>Ie,Matrix4:()=>Ee,MaxEquation:()=>wp,Mesh:()=>$e,MeshBasicMaterial:()=>Gn,MeshDepthMaterial:()=>nr,MeshDistanceMaterial:()=>ra,MeshLambertMaterial:()=>tr,MeshMatcapMaterial:()=>ko,MeshNormalMaterial:()=>zo,MeshPhongMaterial:()=>Fo,MeshPhysicalMaterial:()=>Oo,MeshStandardMaterial:()=>Ai,MeshToonMaterial:()=>Bo,MinEquation:()=>Sp,MirroredRepeatWrapping:()=>Yi,MixOperation:()=>Gp,MultiplyBlending:()=>Zh,MultiplyOperation:()=>kp,NearestFilter:()=>Pt,NearestMipMapLinearFilter:()=>s0,NearestMipMapNearestFilter:()=>r0,NearestMipmapLinearFilter:()=>ma,NearestMipmapNearestFilter:()=>Kp,NeutralToneMapping:()=>Zp,NeverCompare:()=>rm,NeverDepth:()=>ol,NeverStencilFunc:()=>T0,NoBlending:()=>Ri,NoColorSpace:()=>hr,NoToneMapping:()=>ri,NormalAnimationBlendMode:()=>tm,NormalBlending:()=>ua,NotEqualCompare:()=>lm,NotEqualDepth:()=>pl,NotEqualStencilFunc:()=>I0,NumberKeyframeTrack:()=>rr,Object3D:()=>je,ObjectLoader:()=>lh,ObjectSpaceNormalMap:()=>im,OctahedronGeometry:()=>er,OneFactor:()=>Ep,OneMinusConstantAlphaFactor:()=>zp,OneMinusConstantColorFactor:()=>Fp,OneMinusDstAlphaFactor:()=>Lp,OneMinusDstColorFactor:()=>Up,OneMinusSrcAlphaFactor:()=>Ip,OneMinusSrcColorFactor:()=>Cp,OrthographicCamera:()=>ii,PCFShadowMap:()=>Xh,PCFSoftShadowMap:()=>al,PMREMGenerator:()=>Rl,Path:()=>Wr,PerspectiveCamera:()=>mt,Plane:()=>Un,PlaneGeometry:()=>vn,PlaneHelper:()=>zh,PointLight:()=>qo,PointLightHelper:()=>Ph,Points:()=>co,PointsMaterial:()=>Xs,PolarGridHelper:()=>Uh,PolyhedronGeometry:()=>Ei,PositionalAudio:()=>ph,PropertyBinding:()=>Je,PropertyMixer:()=>rl,QuadraticBezierCurve:()=>Qs,QuadraticBezierCurve3:()=>ea,Quaternion:()=>It,QuaternionKeyframeTrack:()=>sr,QuaternionLinearInterpolant:()=>Wo,RED_GREEN_RGTC2_Format:()=>Cu,RED_RGTC1_Format:()=>Eu,REVISION:()=>vp,RGBADepthPacking:()=>El,RGBAFormat:()=>qt,RGBAIntegerFormat:()=>tu,RGBA_ASTC_10x10_Format:()=>yu,RGBA_ASTC_10x5_Format:()=>vu,RGBA_ASTC_10x6_Format:()=>_u,RGBA_ASTC_10x8_Format:()=>xu,RGBA_ASTC_12x10_Format:()=>Mu,RGBA_ASTC_12x12_Format:()=>bu,RGBA_ASTC_4x4_Format:()=>cu,RGBA_ASTC_5x4_Format:()=>hu,RGBA_ASTC_5x5_Format:()=>uu,RGBA_ASTC_6x5_Format:()=>du,RGBA_ASTC_6x6_Format:()=>pu,RGBA_ASTC_8x5_Format:()=>mu,RGBA_ASTC_8x6_Format:()=>fu,RGBA_ASTC_8x8_Format:()=>gu,RGBA_BPTC_Format:()=>Su,RGBA_ETC2_EAC_Format:()=>lu,RGBA_PVRTC_2BPPV1_Format:()=>su,RGBA_PVRTC_4BPPV1_Format:()=>ru,RGBA_S3TC_DXT1_Format:()=>Sl,RGBA_S3TC_DXT3_Format:()=>wl,RGBA_S3TC_DXT5_Format:()=>Tl,RGBDepthPacking:()=>g0,RGBFormat:()=>Qp,RGBIntegerFormat:()=>l0,RGB_BPTC_SIGNED_Format:()=>wu,RGB_BPTC_UNSIGNED_Format:()=>Tu,RGB_ETC1_Format:()=>au,RGB_ETC2_Format:()=>ou,RGB_PVRTC_2BPPV1_Format:()=>iu,RGB_PVRTC_4BPPV1_Format:()=>nu,RGB_S3TC_DXT1_Format:()=>bl,RGDepthPacking:()=>v0,RGFormat:()=>em,RGIntegerFormat:()=>eu,RawShaderMaterial:()=>No,Ray:()=>Si,Raycaster:()=>bh,RectAreaLight:()=>Zo,RedFormat:()=>Ml,RedIntegerFormat:()=>va,ReinhardToneMapping:()=>Wp,RenderTarget:()=>Gs,RenderTarget3D:()=>vh,RepeatWrapping:()=>qi,ReplaceStencilOp:()=>x0,ReverseSubtractEquation:()=>bp,RingGeometry:()=>Ao,SIGNED_RED_GREEN_RGTC2_Format:()=>Ru,SIGNED_RED_RGTC1_Format:()=>Au,SRGBColorSpace:()=>Ct,SRGBTransfer:()=>Ke,Scene:()=>Ki,ShaderChunk:()=>Ue,ShaderLib:()=>qn,ShaderMaterial:()=>kt,ShadowMaterial:()=>Uo,Shape:()=>ni,ShapeGeometry:()=>Co,ShapePath:()=>Hh,ShapeUtils:()=>gn,ShortType:()=>Kh,Skeleton:()=>so,SkeletonHelper:()=>Ih,SkinnedMesh:()=>ro,Source:()=>On,Sphere:()=>ft,SphereGeometry:()=>ia,Spherical:()=>wh,SphericalHarmonics3:()=>Jo,SplineCurve:()=>ta,SpotLight:()=>Xo,SpotLightHelper:()=>Rh,Sprite:()=>no,SpriteMaterial:()=>Ws,SrcAlphaFactor:()=>Rp,SrcAlphaSaturateFactor:()=>Np,SrcColorFactor:()=>Ap,StaticCopyUsage:()=>B0,StaticDrawUsage:()=>Bs,StaticReadUsage:()=>N0,StereoCamera:()=>uh,StreamCopyUsage:()=>k0,StreamDrawUsage:()=>U0,StreamReadUsage:()=>F0,StringKeyframeTrack:()=>ti,SubtractEquation:()=>Mp,SubtractiveBlending:()=>Yh,TOUCH:()=>t0,TangentSpaceNormalMap:()=>nm,TetrahedronGeometry:()=>Ro,Texture:()=>ht,TextureLoader:()=>la,TextureUtils:()=>Wh,Timer:()=>Sh,TimestampQuery:()=>H0,TorusGeometry:()=>Io,TorusKnotGeometry:()=>Po,Triangle:()=>Nn,TriangleFanDrawMode:()=>m0,TriangleStripDrawMode:()=>p0,TrianglesDrawMode:()=>d0,TubeGeometry:()=>Lo,UVMapping:()=>ml,Uint16BufferAttribute:()=>Hs,Uint32BufferAttribute:()=>Vs,Uint8BufferAttribute:()=>Wc,Uint8ClampedBufferAttribute:()=>jc,Uniform:()=>_h,UniformsGroup:()=>xh,UniformsLib:()=>de,UniformsUtils:()=>mm,UnsignedByteType:()=>Xn,UnsignedInt101111Type:()=>Qh,UnsignedInt248Type:()=>Kr,UnsignedInt5999Type:()=>$h,UnsignedIntType:()=>Pi,UnsignedShort4444Type:()=>xl,UnsignedShort5551Type:()=>yl,UnsignedShortType:()=>Zr,VSMShadowMap:()=>jn,Vector2:()=>Q,Vector3:()=>A,Vector4:()=>We,VectorKeyframeTrack:()=>ar,VideoFrameTexture:()=>Kc,VideoTexture:()=>ho,WebGL3DRenderTarget:()=>Gc,WebGLArrayRenderTarget:()=>kc,WebGLCoordinateSystem:()=>kn,WebGLCubeRenderTarget:()=>eo,WebGLRenderTarget:()=>Yt,WebGLRenderer:()=>Il,WebGLUtils:()=>Rv,WebGPUCoordinateSystem:()=>Dr,WebXRController:()=>zr,WireframeGeometry:()=>Do,WrapAroundEnding:()=>Os,ZeroCurvatureEnding:()=>ji,ZeroFactor:()=>Tp,ZeroSlopeEnding:()=>Xi,ZeroStencilOp:()=>_0,createCanvasElement:()=>dm});var vp="180",e0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_p=0,jh=1,xp=2,n0=3,i0=0,Xh=1,al=2,jn=3,Ci=0,en=1,tn=2,Ri=0,ua=1,qh=2,Yh=3,Zh=4,yp=5,Yr=100,Mp=101,bp=102,Sp=103,wp=104,Tp=200,Ep=201,Ap=202,Cp=203,Rp=204,Ip=205,Pp=206,Lp=207,Dp=208,Up=209,Np=210,Op=211,Fp=212,Bp=213,zp=214,ol=0,ll=1,cl=2,da=3,hl=4,ul=5,dl=6,pl=7,kp=0,Gp=1,Hp=2,ri=0,Vp=1,Wp=2,jp=3,Xp=4,qp=5,Yp=6,Zp=7,zc="attached",Jp="detached",ml=300,Ii=301,cr=302,fl=303,gl=304,pa=306,qi=1e3,zn=1001,Yi=1002,Pt=1003,Kp=1004,r0=1004,ma=1005,s0=1005,Rt=1006,vl=1007,a0=1007,xn=1008,o0=1008,Xn=1009,Jh=1010,Kh=1011,Zr=1012,_l=1013,Pi=1014,Xt=1015,Jr=1016,xl=1017,yl=1018,Kr=1020,$h=35902,Qh=35899,$p=1021,Qp=1022,qt=1023,fa=1026,ga=1027,Ml=1028,va=1029,em=1030,eu=1031,l0=1032,tu=1033,bl=33776,Sl=33777,wl=33778,Tl=33779,nu=35840,iu=35841,ru=35842,su=35843,au=36196,ou=37492,lu=37496,cu=37808,hu=37809,uu=37810,du=37811,pu=37812,mu=37813,fu=37814,gu=37815,vu=37816,_u=37817,xu=37818,yu=37819,Mu=37820,bu=37821,Su=36492,wu=36494,Tu=36495,Eu=36283,Au=36284,Cu=36285,Ru=36286,c0=2200,h0=2201,u0=2202,Ns=2300,Ka=2301,qa=2302,ji=2400,Xi=2401,Os=2402,tm=2500,Iu=2501,d0=0,p0=1,m0=2,f0=3200,El=3201,g0=3202,v0=3203,nm=0,im=1,hr="",Ct="srgb",Zi="srgb-linear",Fs="linear",Ke="srgb",_0=0,Wi=7680,x0=7681,y0=7682,M0=7683,b0=34055,S0=34056,w0=5386,T0=512,E0=513,A0=514,C0=515,R0=516,I0=517,P0=518,L0=519,rm=512,sm=513,am=514,Pu=515,om=516,lm=517,cm=518,hm=519,Bs=35044,D0=35048,U0=35040,N0=35045,O0=35049,F0=35041,B0=35046,z0=35050,k0=35042,G0="100",Lu="300 es",kn=2e3,Dr=2001,H0={COMPUTE:"compute",RENDER:"render"},V0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},W0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xf=1234567,Lr=Math.PI/180,Ur=180/Math.PI;function on(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Ft[255&r]+Ft[r>>8&255]+Ft[r>>16&255]+Ft[r>>24&255]+"-"+Ft[255&e]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[63&t|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[255&n]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Te(r,e,t){return Math.max(e,Math.min(t,r))}function sp(r,e){return(r%e+e)%e}function Ya(r,e,t){return(1-t)*r+t*e}function Wt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function De(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var j0={DEG2RAD:Lr,RAD2DEG:Ur,generateUUID:on,clamp:Te,euclideanModulo:sp,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Ya,damp:function(r,e,t,n){return Ya(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(sp(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Xf=r);let e=Xf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Lr},radToDeg:function(r){return r*Ur},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*u,c*d,o*l);break;case"YZY":r.set(c*d,o*h,c*u,o*l);break;case"ZXZ":r.set(c*u,c*d,o*h,o*l);break;case"XZX":r.set(o*h,c*m,c*p,o*l);break;case"YXY":r.set(c*p,o*h,c*m,o*l);break;case"ZYZ":r.set(c*m,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:De,denormalize:Wt},Q=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Te(this.x,e.x,t.x),this.y=Te(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Te(this.x,e,t),this.y=Te(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Te(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],m=s[a+2],_=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=_);if(u!==_||c!==d||l!==p||h!==m){let f=1-o,g=c*d+l*p+h*m+u*_,x=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let S=Math.sqrt(v),M=Math.atan2(S,g*x);f=Math.sin(f*M)/S,o=Math.sin(o*M)/S}let y=o*x;if(c=c*f+d*y,l=l*f+p*y,h=h*f+m*y,u=u*f+_*y,f===1-o){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-o*p,e[t+2]=l*m+h*p+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),p=c(i/2),m=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Te(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Te(this.x,e.x,t.x),this.y=Te(this.y,e.y,t.y),this.z=Te(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Te(this.x,e,t),this.y=Te(this.y,e,t),this.z=Te(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yd.copy(this).projectOnVector(e),this.sub(yd)}reflect(e){return this.sub(yd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Te(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yd=new A,qf=new It,Ie=class r{constructor(e,t,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],_=i[0],f=i[3],g=i[6],x=i[1],v=i[4],y=i[7],S=i[2],M=i[5],R=i[8];return s[0]=a*_+o*x+c*S,s[3]=a*f+o*v+c*M,s[6]=a*g+o*y+c*R,s[1]=l*_+h*x+u*S,s[4]=l*f+h*v+u*M,s[7]=l*g+h*y+u*R,s[2]=d*_+p*x+m*S,s[5]=d*f+p*v+m*M,s[8]=d*g+p*y+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,p=l*s-a*c,m=t*u+n*d+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(i*l-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*c)*_,e[5]=(i*s-o*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Md.makeScale(e,t)),this}rotate(e){return this.premultiply(Md.makeRotation(-e)),this}translate(e,t){return this.premultiply(Md.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Md=new Ie;function um(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var f_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Ds(r,e){return new f_[r](e)}function zs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function dm(){let r=zs("canvas");return r.style.display="block",r}var Yf={};function ks(r){r in Yf||(Yf[r]=!0,console.warn(r))}function X0(r,e,t){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}var Zf=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g_(){let r={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===Ke&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ke&&(i.r=Us(i.r),i.g=Us(i.g),i.b=Us(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Fs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Zi]:{primaries:e,whitePoint:n,transfer:Fs,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:Ke,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),r}var Ve=g_();function bi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Us(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var ms,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=zs("canvas")),ms.width=e.width,ms.height=e.height;let i=ms.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*bi(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*bi(t[n]/255)):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},v_=0,On=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(bd(i[a].image)):s.push(bd(i[a]))}else s=bd(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function bd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?$a.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var __=0,Sd=new A,ht=class r extends cn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=on(),this.name="",this.source=new On(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sd).x}get height(){return this.source.getSize(Sd).y}get depth(){return this.source.getSize(Sd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Yi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Yi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ht.DEFAULT_IMAGE=null,ht.DEFAULT_MAPPING=ml,ht.DEFAULT_ANISOTROPY=1;var We=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],_=c[2],f=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(p+1)/2,S=(g+1)/2,M=(h+d)/4,R=(u+_)/4,I=(m+f)/4;return v>y&&v>S?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=M/n,s=R/n):y>S?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=M/i,s=I/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=R/s,i=I/s),this.set(n,i,s,t),this}let x=Math.sqrt((f-m)*(f-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(f-m)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Te(this.x,e.x,t.x),this.y=Te(this.y,e.y,t.y),this.z=Te(this.z,e.z,t.z),this.w=Te(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Te(this.x,e,t),this.y=Te(this.y,e,t),this.z=Te(this.z,e,t),this.w=Te(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gs=class extends cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new We(0,0,e,t),this.scissorTest=!1,this.viewport=new We(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new ht(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new On(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends Gs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nr=class extends ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},kc=class extends Yt{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Nr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Or=class extends ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gc=class extends Yt{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Or(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},vt=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(s,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kl.copy(n.boundingBox)),Kl.applyMatrix4(e.matrixWorld),this.union(Kl)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Da),$l.subVectors(this.max,Da),fs.subVectors(e.a,Da),gs.subVectors(e.b,Da),vs.subVectors(e.c,Da),Fi.subVectors(gs,fs),Bi.subVectors(vs,gs),xr.subVectors(fs,vs);let t=[0,-Fi.z,Fi.y,0,-Bi.z,Bi.y,0,-xr.z,xr.y,Fi.z,0,-Fi.x,Bi.z,0,-Bi.x,xr.z,0,-xr.x,-Fi.y,Fi.x,0,-Bi.y,Bi.x,0,-xr.y,xr.x,0];return!!wd(t,fs,gs,vs,$l)&&(t=[1,0,0,0,1,0,0,0,1],!!wd(t,fs,gs,vs,$l)&&(Ql.crossVectors(Fi,Bi),t=[Ql.x,Ql.y,Ql.z],wd(t,fs,gs,vs,$l)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Pn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new A,new A,new A,new A,new A,new A,new A,new A],Pn=new A,Kl=new vt,fs=new A,gs=new A,vs=new A,Fi=new A,Bi=new A,xr=new A,Da=new A,$l=new A,Ql=new A,yr=new A;function wd(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){yr.fromArray(r,s);let o=i.x*Math.abs(yr.x)+i.y*Math.abs(yr.y)+i.z*Math.abs(yr.z),c=e.dot(yr),l=t.dot(yr),h=n.dot(yr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var x_=new vt,Ua=new A,Td=new A,ft=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):x_.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ua.subVectors(e,this.center);let t=Ua.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Ua,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ua.copy(e.center).add(Td)),this.expandByPoint(Ua.copy(e.center).sub(Td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gi=new A,Ed=new A,ec=new A,zi=new A,Ad=new A,tc=new A,Cd=new A,Si=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ed.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(Ed);let s=.5*e.distanceTo(t),a=-this.direction.dot(ec),o=zi.dot(this.direction),c=-zi.dot(ec),l=zi.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*c-o,d=a*o-c,m=s*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ed).addScaledVector(ec,d),p}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),i=gi.dot(gi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i?null:((o>n||n!=n)&&(n=o),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,i,s){Ad.subVectors(t,e),tc.subVectors(n,e),Cd.crossVectors(Ad,tc);let a,o=this.direction.dot(Cd);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}zi.subVectors(this.origin,e);let c=a*this.direction.dot(tc.crossVectors(zi,tc));if(c<0)return null;let l=a*this.direction.dot(Ad.cross(zi));if(l<0||c+l>o)return null;let h=-a*zi.dot(Cd);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class r{constructor(e,t,n,i,s,a,o,c,l,h,u,d,p,m,_,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,u,d,p,m,_,f)}set(e,t,n,i,s,a,o,c,l,h,u,d,p,m,_,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=_,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/_s.setFromMatrixColumn(e,0).length(),s=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,m=l*h,_=l*u;t[0]=d+_*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,m=l*h,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,_=o*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,m=o*c,_=o*l;t[0]=c*h,t[4]=_-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*c,p=a*l,m=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y_,e,M_)}lookAt(e,t,n){let i=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ki.crossVectors(n,sn),ki.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ki.crossVectors(n,sn)),ki.normalize(),nc.crossVectors(sn,ki),i[0]=ki.x,i[4]=nc.x,i[8]=sn.x,i[1]=ki.y,i[5]=nc.y,i[9]=sn.y,i[2]=ki.z,i[6]=nc.z,i[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],_=n[6],f=n[10],g=n[14],x=n[3],v=n[7],y=n[11],S=n[15],M=i[0],R=i[4],I=i[8],P=i[12],L=i[1],z=i[5],N=i[9],J=i[13],G=i[2],Y=i[6],j=i[10],re=i[14],W=i[3],se=i[7],q=i[11],ne=i[15];return s[0]=a*M+o*L+c*G+l*W,s[4]=a*R+o*z+c*Y+l*se,s[8]=a*I+o*N+c*j+l*q,s[12]=a*P+o*J+c*re+l*ne,s[1]=h*M+u*L+d*G+p*W,s[5]=h*R+u*z+d*Y+p*se,s[9]=h*I+u*N+d*j+p*q,s[13]=h*P+u*J+d*re+p*ne,s[2]=m*M+_*L+f*G+g*W,s[6]=m*R+_*z+f*Y+g*se,s[10]=m*I+_*N+f*j+g*q,s[14]=m*P+_*J+f*re+g*ne,s[3]=x*M+v*L+y*G+S*W,s[7]=x*R+v*z+y*Y+S*se,s[11]=x*I+v*N+y*j+S*q,s[15]=x*P+v*J+y*re+S*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-i*l*u-s*o*d+n*l*d+i*o*p-n*c*p)+e[7]*(+t*c*p-t*l*d+s*a*d-i*a*p+i*l*h-s*c*h)+e[11]*(+t*l*u-t*o*p-s*a*u+n*a*p+s*o*h-n*l*h)+e[15]*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],_=e[13],f=e[14],g=e[15],x=u*f*l-_*d*l+_*c*p-o*f*p-u*c*g+o*d*g,v=m*d*l-h*f*l-m*c*p+a*f*p+h*c*g-a*d*g,y=h*_*l-m*u*l+m*o*p-a*_*p-h*o*g+a*u*g,S=m*u*c-h*_*c-m*o*d+a*_*d+h*o*f-a*u*f,M=t*x+n*v+i*y+s*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=x*R,e[1]=(_*d*s-u*f*s-_*i*p+n*f*p+u*i*g-n*d*g)*R,e[2]=(o*f*s-_*c*s+_*i*l-n*f*l-o*i*g+n*c*g)*R,e[3]=(u*c*s-o*d*s-u*i*l+n*d*l+o*i*p-n*c*p)*R,e[4]=v*R,e[5]=(h*f*s-m*d*s+m*i*p-t*f*p-h*i*g+t*d*g)*R,e[6]=(m*c*s-a*f*s-m*i*l+t*f*l+a*i*g-t*c*g)*R,e[7]=(a*d*s-h*c*s+h*i*l-t*d*l-a*i*p+t*c*p)*R,e[8]=y*R,e[9]=(m*u*s-h*_*s-m*n*p+t*_*p+h*n*g-t*u*g)*R,e[10]=(a*_*s-m*o*s+m*n*l-t*_*l-a*n*g+t*o*g)*R,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*p-t*o*p)*R,e[12]=S*R,e[13]=(h*_*i-m*u*i+m*n*d-t*_*d-h*n*f+t*u*f)*R,e[14]=(m*o*i-a*_*i-m*n*c+t*_*c+a*n*f-t*o*f)*R,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,p=s*h,m=s*u,_=a*h,f=a*u,g=o*u,x=c*l,v=c*h,y=c*u,S=n.x,M=n.y,R=n.z;return i[0]=(1-(_+g))*S,i[1]=(p+y)*S,i[2]=(m-v)*S,i[3]=0,i[4]=(p-y)*M,i[5]=(1-(d+g))*M,i[6]=(f+x)*M,i[7]=0,i[8]=(m+v)*R,i[9]=(f-x)*R,i[10]=(1-(d+_))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=_s.set(i[0],i[1],i[2]).length(),a=_s.set(i[4],i[5],i[6]).length(),o=_s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Ln.copy(this);let c=1/s,l=1/a,h=1/o;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=l,Ln.elements[5]*=l,Ln.elements[6]*=l,Ln.elements[8]*=h,Ln.elements[9]*=h,Ln.elements[10]*=h,t.setFromRotationMatrix(Ln),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),m,_;if(c)m=s/(a-s),_=a*s/(a-s);else if(o===kn)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else{if(o!==Dr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),_=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),m,_;if(c)m=1/(a-s),_=a/(a-s);else if(o===kn)m=-2/(a-s),_=-(a+s)/(a-s);else{if(o!==Dr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(a-s),_=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_s=new A,Ln=new Ee,y_=new A(0,0,0),M_=new A(1,1,1),ki=new A,nc=new A,sn=new A,Kf=new Ee,$f=new It,$t=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $f.setFromEuler(this),this.setFromQuaternion($f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},b_=0,Qf=new A,xs=new It,vi=new Ee,ic=new A,Na=new A,S_=new A,w_=new It,eg=new A(1,0,0),tg=new A(0,1,0),ng=new A(0,0,1),ig={type:"added"},T_={type:"removed"},ys={type:"childadded",child:null},Rd={type:"childremoved",child:null},je=class r extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=on(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new A,t=new $t,n=new It,i=new A(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Ie}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(eg,e)}rotateY(e){return this.rotateOnAxis(tg,e)}rotateZ(e){return this.rotateOnAxis(ng,e)}translateOnAxis(e,t){return Qf.copy(e).applyQuaternion(this.quaternion),this.position.add(Qf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eg,e)}translateY(e){return this.translateOnAxis(tg,e)}translateZ(e){return this.translateOnAxis(ng,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ic.copy(e):ic.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Na,ic,this.up):vi.lookAt(ic,Na,this.up),this.quaternion.setFromRotationMatrix(vi),i&&(vi.extractRotation(i.matrixWorld),xs.setFromRotationMatrix(vi),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ig),ys.child=e,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T_),Rd.child=e,this.dispatchEvent(Rd),Rd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ig),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,e,S_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,w_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};je.DEFAULT_UP=new A(0,1,0),je.DEFAULT_MATRIX_AUTO_UPDATE=!0,je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new A,_i=new A,Id=new A,xi=new A,Ms=new A,bs=new A,rg=new A,Pd=new A,Ld=new A,Dd=new A,Ud=new We,Nd=new We,Od=new We,Nn=class r{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Dn.subVectors(e,t),i.cross(Dn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Dn.subVectors(i,t),_i.subVectors(n,t),Id.subVectors(e,t);let a=Dn.dot(Dn),o=Dn.dot(_i),c=Dn.dot(Id),l=_i.dot(_i),h=_i.dot(Id),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,m=(a*h-o*c)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,xi)!==null&&xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,xi.x),c.addScaledVector(a,xi.y),c.addScaledVector(o,xi.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return Ud.setScalar(0),Nd.setScalar(0),Od.setScalar(0),Ud.fromBufferAttribute(e,t),Nd.fromBufferAttribute(e,n),Od.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ud,s.x),a.addScaledVector(Nd,s.y),a.addScaledVector(Od,s.z),a}static isFrontFacing(e,t,n,i){return Dn.subVectors(n,t),_i.subVectors(e,t),Dn.cross(_i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),.5*Dn.cross(_i).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Ms.subVectors(i,n),bs.subVectors(s,n),Pd.subVectors(e,n);let c=Ms.dot(Pd),l=bs.dot(Pd);if(c<=0&&l<=0)return t.copy(n);Ld.subVectors(e,i);let h=Ms.dot(Ld),u=bs.dot(Ld);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ms,a);Dd.subVectors(e,s);let p=Ms.dot(Dd),m=bs.dot(Dd);if(m>=0&&p<=m)return t.copy(s);let _=p*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(bs,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return rg.subVectors(s,i),o=(u-h)/(u-h+(p-m)),t.copy(i).addScaledVector(rg,o);let g=1/(f+_+d);return a=_*g,o=d*g,t.copy(n).addScaledVector(Ms,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},rc={h:0,s:0,l:0};function Fd(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ve.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ve.workingColorSpace){if(e=sp(e,1),t=Te(t,0,1),n=Te(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Fd(a,s,e+1/3),this.g=Fd(a,s,e),this.b=Fd(a,s,e-1/3)}return Ve.colorSpaceToWorking(this,i),this}setStyle(e,t=Ct){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=q0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return Ve.workingToColorSpace(Bt.copy(this),e),65536*Math.round(Te(255*Bt.r,0,255))+256*Math.round(Te(255*Bt.g,0,255))+Math.round(Te(255*Bt.b,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.workingToColorSpace(Bt.copy(this),t);let n=Bt.r,i=Bt.g,s=Bt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Ct){Ve.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,i=Bt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(rc);let n=Ya(Gi.h,rc.h,t),i=Ya(Gi.s,rc.s,t),s=Ya(Gi.l,rc.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new ue;ue.NAMES=q0;var E_=0,_t=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=on(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gn=class extends _t{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mi=A_();function A_(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,i[c]=-l-1,i[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,i[c]=13,i[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function Kt(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Te(r,-65504,65504),Mi.floatView[0]=r;let e=Mi.uint32View[0],t=e>>23&511;return Mi.baseTable[t]+((8388607&e)>>Mi.shiftTable[t])}function ja(r){let e=r>>10;return Mi.uint32View[0]=Mi.mantissaTable[Mi.offsetTable[e]+(1023&r)]+Mi.exponentTable[e],Mi.floatView[0]}var Hc=class{static toHalfFloat(e){return Kt(e)}static fromHalfFloat(e){return ja(e)}},pt=new A,sc=new Q,C_=0,Ze=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bs,this.updateRanges=[],this.gpuType=Xt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix3(e),this.setXY(t,sc.x,sc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=De(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wt(t,this.array)),t}setX(e,t){return this.normalized&&(t=De(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wt(t,this.array)),t}setY(e,t){return this.normalized&&(t=De(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=De(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wt(t,this.array)),t}setW(e,t){return this.normalized&&(t=De(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=De(t,this.array),n=De(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=De(t,this.array),n=De(n,this.array),i=De(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=De(t,this.array),n=De(n,this.array),i=De(i,this.array),s=De(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bs&&(e.usage=this.usage),e}},Vc=class extends Ze{constructor(e,t,n){super(new Int8Array(e),t,n)}},Wc=class extends Ze{constructor(e,t,n){super(new Uint8Array(e),t,n)}},jc=class extends Ze{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Xc=class extends Ze{constructor(e,t,n){super(new Int16Array(e),t,n)}},Hs=class extends Ze{constructor(e,t,n){super(new Uint16Array(e),t,n)}},qc=class extends Ze{constructor(e,t,n){super(new Int32Array(e),t,n)}},Vs=class extends Ze{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Yc=class extends Ze{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=ja(this.array[e*this.itemSize]);return this.normalized&&(t=Wt(t,this.array)),t}setX(e,t){return this.normalized&&(t=De(t,this.array)),this.array[e*this.itemSize]=Kt(t),this}getY(e){let t=ja(this.array[e*this.itemSize+1]);return this.normalized&&(t=Wt(t,this.array)),t}setY(e,t){return this.normalized&&(t=De(t,this.array)),this.array[e*this.itemSize+1]=Kt(t),this}getZ(e){let t=ja(this.array[e*this.itemSize+2]);return this.normalized&&(t=Wt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=De(t,this.array)),this.array[e*this.itemSize+2]=Kt(t),this}getW(e){let t=ja(this.array[e*this.itemSize+3]);return this.normalized&&(t=Wt(t,this.array)),t}setW(e,t){return this.normalized&&(t=De(t,this.array)),this.array[e*this.itemSize+3]=Kt(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=De(t,this.array),n=De(n,this.array)),this.array[e+0]=Kt(t),this.array[e+1]=Kt(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=De(t,this.array),n=De(n,this.array),i=De(i,this.array)),this.array[e+0]=Kt(t),this.array[e+1]=Kt(n),this.array[e+2]=Kt(i),this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=De(t,this.array),n=De(n,this.array),i=De(i,this.array),s=De(s,this.array)),this.array[e+0]=Kt(t),this.array[e+1]=Kt(n),this.array[e+2]=Kt(i),this.array[e+3]=Kt(s),this}},fe=class extends Ze{constructor(e,t,n){super(new Float32Array(e),t,n)}},R_=0,fn=new Ee,Bd=new je,Ss=new A,an=new vt,Oa=new vt,wt=new A,Le=class r extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R_++}),this.uuid=on(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(um(e)?Vs:Hs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ie().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return Bd.lookAt(e),Bd.updateMatrix(),this.applyMatrix4(Bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];an.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ft);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Oa.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(an.min,Oa.min),an.expandByPoint(wt),wt.addVectors(an.max,Oa.max),an.expandByPoint(wt)):(an.expandByPoint(Oa.min),an.expandByPoint(Oa.max))}an.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)wt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(wt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)wt.fromBufferAttribute(o,l),c&&(Ss.fromBufferAttribute(e,l),wt.add(Ss)),i=Math.max(i,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new A,c[I]=new A;let l=new A,h=new A,u=new A,d=new Q,p=new Q,m=new Q,_=new A,f=new A;function g(I,P,L){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,L),d.fromBufferAttribute(s,I),p.fromBufferAttribute(s,P),m.fromBufferAttribute(s,L),h.sub(l),u.sub(l),p.sub(d),m.sub(d);let z=1/(p.x*m.y-m.x*p.y);isFinite(z)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(z),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(z),o[I].add(_),o[P].add(_),o[L].add(_),c[I].add(f),c[P].add(f),c[L].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let I=0,P=x.length;I<P;++I){let L=x[I],z=L.start;for(let N=z,J=z+L.count;N<J;N+=3)g(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new A,y=new A,S=new A,M=new A;function R(I){S.fromBufferAttribute(i,I),M.copy(S);let P=o[I];v.copy(P),v.sub(S.multiplyScalar(S.dot(P))).normalize(),y.crossVectors(M,P);let L=y.dot(c[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,L)}for(let I=0,P=x.length;I<P;++I){let L=x[I],z=L.start;for(let N=z,J=z+L.count;N<J;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new A,s=new A,a=new A,o=new A,c=new A,l=new A,h=new A,u=new A;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let _=0,f=c.length;_<f;_++){p=o.isInterleavedBufferAttribute?c[_]*o.data.stride+o.offset:c[_]*h;for(let g=0;g<h;g++)d[m++]=l[p++]}return new Ze(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=e(i[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sg=new Ee,Mr=new Si,ac=new ft,ag=new A,oc=new A,lc=new A,cc=new A,zd=new A,hc=new A,og=new A,uc=new A,$e=class extends je{constructor(e=new Le,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){hc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(zd.fromBufferAttribute(u,e),a?hc.addScaledVector(zd,h):hc.addScaledVector(zd.sub(t),h))}t.add(hc)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(s),Mr.copy(e.ray).recast(e.near),ac.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(ac,ag)===null||Mr.origin.distanceToSquared(ag)>(e.far-e.near)**2))return;sg.copy(s).invert(),Mr.copy(e.ray).applyMatrix4(sg),n.boundingBox!==null&&Mr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Mr)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let f=d[m],g=a[f.materialIndex];for(let x=Math.max(f.start,p.start),v=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));x<v;x+=3)i=dc(this,g,e,n,l,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);m<_;m+=3)i=dc(this,a,e,n,l,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let f=d[m],g=a[f.materialIndex];for(let x=Math.max(f.start,p.start),v=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));x<v;x+=3)i=dc(this,g,e,n,l,h,u,x,x+1,x+2),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);m<_;m+=3)i=dc(this,a,e,n,l,h,u,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function dc(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,oc),r.getVertexPosition(c,lc),r.getVertexPosition(l,cc);let h=(function(u,d,p,m,_,f,g,x){let v;if(v=d.side===1?m.intersectTriangle(g,f,_,!0,x):m.intersectTriangle(_,f,g,d.side===0,x),v===null)return null;uc.copy(x),uc.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(uc);return y<p.near||y>p.far?null:{distance:y,point:uc.clone(),object:u}})(r,e,t,n,oc,lc,cc,og);if(h){let u=new A;Nn.getBarycoord(og,oc,lc,cc,u),i&&(h.uv=Nn.getInterpolatedAttribute(i,o,c,l,u,new Q)),s&&(h.uv1=Nn.getInterpolatedAttribute(s,o,c,l,u,new Q)),a&&(h.normal=Nn.getInterpolatedAttribute(a,o,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new A,materialIndex:0};Nn.getNormal(oc,lc,cc,d.normal),h.face=d,h.barycoord=u}return h}var Hn=class r extends Le{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function m(_,f,g,x,v,y,S,M,R,I,P){let L=y/R,z=S/I,N=y/2,J=S/2,G=M/2,Y=R+1,j=I+1,re=0,W=0,se=new A;for(let q=0;q<j;q++){let ne=q*z-J;for(let he=0;he<Y;he++){let $=he*L-N;se[_]=$*x,se[f]=ne*v,se[g]=G,l.push(se.x,se.y,se.z),se[_]=0,se[f]=0,se[g]=M>0?1:-1,h.push(se.x,se.y,se.z),u.push(he/R),u.push(1-q/I),re+=1}}for(let q=0;q<I;q++)for(let ne=0;ne<R;ne++){let he=d+ne+Y*q,$=d+ne+Y*(q+1),ie=d+(ne+1)+Y*(q+1),te=d+(ne+1)+Y*q;c.push(he,$,te),c.push($,ie,te),W+=6}o.addGroup(p,W,P),p+=W,d+=re}m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $r(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Gt(r){let e={};for(let t=0;t<r.length;t++){let n=$r(r[t]);for(let i in n)e[i]=n[i]}return e}function pm(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}var mm={clone:$r,merge:Gt},kt=class extends _t{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Br=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new A,lg=new Q,cg=new Q,mt=class extends Br{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ur*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Lr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ur*Math.atan(Math.tan(.5*Lr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,lg,cg),t.subVectors(cg,lg)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Lr*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ws=-90,Qa=class extends je{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mt(ws,1,e,t);i.layers=this.layers,this.add(i);let s=new mt(ws,1,e,t);s.layers=this.layers,this.add(s);let a=new mt(ws,1,e,t);a.layers=this.layers,this.add(a);let o=new mt(ws,1,e,t);o.layers=this.layers,this.add(o);let c=new mt(ws,1,e,t);c.layers=this.layers,this.add(c);let l=new mt(ws,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Dr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ji=class extends ht{constructor(e=[],t=301,n,i,s,a,o,c,l,h){super(e,t,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eo=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ji(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Hn(5,5,5),s=new kt({name:"CubemapFromEquirect",uniforms:$r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new $e(i,s),o=t.minFilter;return t.minFilter===xn&&(t.minFilter=Rt),new Qa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Fn=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},I_={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),g=this._getHandJoint(l,_);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(I_)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kr=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ue(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},to=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ue(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ki=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bs,this.updateRanges=[],this.version=0,this.uuid=on()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=on()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=on()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vt=new A,$i=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Wt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=De(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=De(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=De(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=De(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=De(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=De(t,this.array),n=De(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=De(t,this.array),n=De(n,this.array),i=De(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=De(t,this.array),n=De(n,this.array),i=De(i,this.array),s=De(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ze(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ws=class extends _t{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ts,Fa=new A,Es=new A,As=new A,Cs=new Q,Ba=new Q,Y0=new Ee,pc=new A,za=new A,mc=new A,hg=new Q,kd=new Q,ug=new Q,no=class extends je{constructor(e=new Ws){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new Le;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gr(t,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new $i(n,3,0,!1)),Ts.setAttribute("uv",new $i(n,2,3,!1))}this.geometry=Ts,this.material=e,this.center=new Q(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),Y0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-As.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;fc(pc.set(-.5,-.5,0),As,a,Es,i,s),fc(za.set(.5,-.5,0),As,a,Es,i,s),fc(mc.set(.5,.5,0),As,a,Es,i,s),hg.set(0,0),kd.set(1,0),ug.set(1,1);let o=e.ray.intersectTriangle(pc,za,mc,!1,Fa);if(o===null&&(fc(za.set(-.5,.5,0),As,a,Es,i,s),kd.set(0,1),o=e.ray.intersectTriangle(pc,mc,za,!1,Fa),o===null))return;let c=e.ray.origin.distanceTo(Fa);c<e.near||c>e.far||t.push({distance:c,point:Fa.clone(),uv:Nn.getInterpolation(Fa,pc,za,mc,hg,kd,ug,new Q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function fc(r,e,t,n,i,s){Cs.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Ba.x=s*Cs.x-i*Cs.y,Ba.y=i*Cs.x+s*Cs.y):Ba.copy(Cs),r.copy(e),r.x+=Ba.x,r.y+=Ba.y,r.applyMatrix4(Y0)}var gc=new A,dg=new A,io=class extends je{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,s;for(s=0;s<i.length&&!(t<i[s].distance);s++);return i.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){gc.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(gc);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){gc.setFromMatrixPosition(e.matrixWorld),dg.setFromMatrixPosition(this.matrixWorld);let n=gc.distanceTo(dg)/e.zoom,i,s;for(t[0].object.visible=!0,i=1,s=t.length;i<s;i++){let a=t[i].distance;if(t[i].object.visible&&(a-=a*t[i].hysteresis),!(n>=a))break;t[i-1].object.visible=!1,t[i].object.visible=!0}for(this._currentLevel=i-1;i<s;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,s=n.length;i<s;i++){let a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},pg=new A,mg=new We,fg=new We,P_=new A,gg=new Ee,vc=new A,Gd=new ft,vg=new Ee,Hd=new Si,ro=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zc,this.bindMatrix=new Ee,this.bindMatrixInverse=new Ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vc),this.boundingBox.expandByPoint(vc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ft),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vc),this.boundingSphere.expandByPoint(vc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gd.copy(this.boundingSphere),Gd.applyMatrix4(i),e.ray.intersectsSphere(Gd)!==!1&&(vg.copy(i).invert(),Hd.copy(e.ray).applyMatrix4(vg),this.boundingBox!==null&&Hd.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Hd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new We,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;mg.fromBufferAttribute(i.attributes.skinIndex,e),fg.fromBufferAttribute(i.attributes.skinWeight,e),pg.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=fg.getComponent(s);if(a!==0){let o=mg.getComponent(s);gg.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(P_.copy(pg).applyMatrix4(gg),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},js=class extends je{constructor(){super(),this.isBone=!0,this.type="Bone"}},ln=class extends ht{constructor(e=null,t=1,n=1,i,s,a,o,c,l=1003,h=1003,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_g=new Ee,L_=new Ee,so=class r{constructor(e=[],t=[]){this.uuid=on(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ee)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ee;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:L_;_g.multiplyMatrices(o,t[s]),_g.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ln(t,e,e,qt,Xt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new js),this.bones.push(a),this.boneInverses.push(new Ee().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},wi=class extends Ze{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rs=new Ee,xg=new Ee,_c=[],yg=new vt,D_=new Ee,ka=new $e,Ga=new ft,Qi=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,D_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),yg.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(yg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ft),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),Ga.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(Ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ka.geometry=this.geometry,ka.material=this.material,ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(n),e.ray.intersectsSphere(Ga)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Rs),xg.multiplyMatrices(n,Rs),ka.matrixWorld=xg,ka.raycast(e,_c);for(let a=0,o=_c.length;a<o;a++){let c=_c[a];c.instanceId=s,c.object=this,t.push(c)}_c.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ln(new Float32Array(i*this.count),i,this.count,Ml,Xt));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vd=new A,U_=new A,N_=new Ie,Un=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Vd.subVectors(n,t).cross(U_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vd),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||N_.getNormalMatrix(e),i=this.coplanarPoint(Vd).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},br=new ft,O_=new Q(.5,.5),xc=new A,Ti=class{constructor(e=new Un,t=new Un,n=new Un,i=new Un,s=new Un,a=new Un){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],m=s[8],_=s[9],f=s[10],g=s[11],x=s[12],v=s[13],y=s[14],S=s[15];if(i[0].setComponents(l-a,p-h,g-m,S-x).normalize(),i[1].setComponents(l+a,p+h,g+m,S+x).normalize(),i[2].setComponents(l+o,p+u,g+_,S+v).normalize(),i[3].setComponents(l-o,p-u,g-_,S-v).normalize(),n)i[4].setComponents(c,d,f,y).normalize(),i[5].setComponents(l-c,p-d,g-f,S-y).normalize();else if(i[4].setComponents(l-c,p-d,g-f,S-y).normalize(),t===kn)i[5].setComponents(l+c,p+d,g+f,S+y).normalize();else{if(t!==Dr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(c,d,f,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=O_.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(xc.x=i.normal.x>0?e.max.x:e.min.x,xc.y=i.normal.y>0?e.max.y:e.min.y,xc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$n=new Ee,Qn=new Ti,ao=class r{constructor(){this.coordinateSystem=kn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if($n.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Qn.setFromProjectionMatrix($n,i.coordinateSystem,i.reversedDepth),Qn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if($n.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Qn.setFromProjectionMatrix($n,i.coordinateSystem,i.reversedDepth),Qn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if($n.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Qn.setFromProjectionMatrix($n,i.coordinateSystem,i.reversedDepth),Qn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if($n.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Qn.setFromProjectionMatrix($n,i.coordinateSystem,i.reversedDepth),Qn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if($n.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Qn.setFromProjectionMatrix($n,i.coordinateSystem,i.reversedDepth),Qn.containsPoint(e))return!0}return!1}clone(){return new r}};function Wd(r,e){return r-e}function F_(r,e){return r.z-e.z}function B_(r,e){return e.z-r.z}var ap=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Jt=new Ee,z_=new ue(1,1,1),Mg=new Ti,k_=new ao,yc=new vt,Sr=new ft,Ha=new A,bg=new A,G_=new A,jd=new ap,zt=new $e,Mc=[];function H_(r,e,t=0){let n=e.itemSize;if(r.isInterleavedBufferAttribute||r.array.constructor!==e.array.constructor){let i=r.count;for(let s=0;s<i;s++)for(let a=0;a<n;a++)e.setComponent(s+t,a,r.getComponent(s,a))}else e.array.set(r.array,t*n);e.needsUpdate=!0}function wr(r,e){if(r.constructor!==e.constructor){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++)e[n]=r[n]}else{let t=Math.min(r.length,e.length);e.set(new r.constructor(r.buffer,0,t))}}var oo=class extends $e{constructor(e,t,n=2*t,i){super(new Le,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(4*this._maxInstanceCount);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new ln(t,e,e,qt,Xt);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new ln(t,e,e,va,Pi);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new ln(t,e,e,qt,Xt);n.colorSpace=Ve.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let a=e.getAttribute(s),{array:o,itemSize:c,normalized:l}=a,h=new o.constructor(n*c),u=new Ze(h,c,l);t.setAttribute(s,u)}if(e.getIndex()!==null){let s=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new Ze(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,Jt),this.getBoundingBoxAt(s,yc).applyMatrix4(Jt),e.union(yc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ft);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,Jt),this.getBoundingSphereAt(s,Sr).applyMatrix4(Jt),e.union(Sr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let t={visible:!0,active:!0,geometryIndex:e},n=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Wd),n=this._availableInstanceIds.shift(),this._instanceInfo[n]=t):(n=this._instanceInfo.length,this._instanceInfo.push(t));let i=this._matricesTexture;Jt.identity().toArray(i.image.data,16*n),i.needsUpdate=!0;let s=this._colorsTexture;return s&&(z_.toArray(s.image.data,4*n),s.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let o;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Wd),o=this._availableGeometryIds.shift(),s[o]=i):(o=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(o,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,o}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=o.vertexStart,l=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),d=n.getAttribute(h);H_(u,d,c);let p=u.itemSize;for(let m=u.count,_=l;m<_;m++){let f=c+m;for(let g=0;g<p;g++)d.setComponent(f,g,0)}d.needsUpdate=!0,d.addUpdateRange(c*p,l*p)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let d=0;d<a.count;d++)s.setX(h+d,c+a.getX(d));for(let d=a.count,p=u;d<p;d++)s.setX(h+d,c);s.needsUpdate=!0,s.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),s=this.geometry;for(let a=0,o=n.length;a<o;a++){let c=i[a],l=n[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=l,p=s.index,m=p.array,_=e-u;for(let f=h;f<h+d;f++)m[f]=m[f]+_;p.array.copyWithin(t,h,h+d),p.addUpdateRange(t,d),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=l,d=s.attributes;for(let p in d){let m=d[p],{array:_,itemSize:f}=m;_.copyWithin(e*f,h*f,(h+u)*f),m.addUpdateRange(e*f,u*f)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let s=new vt,a=n.index,o=n.attributes.position;for(let c=i.start,l=i.start+i.count;c<l;c++){let h=c;a&&(h=a.getX(h)),s.expandByPoint(Ha.fromBufferAttribute(o,h))}i.boundingBox=s}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let s=new ft;this.getBoundingBoxAt(e,yc),yc.getCenter(s.center);let a=n.index,o=n.attributes.position,c=0;for(let l=i.start,h=i.start+i.count;l<h;l++){let u=l;a&&(u=a.getX(u)),Ha.fromBufferAttribute(o,u),c=Math.max(c,s.center.distanceToSquared(Ha))}s.radius=Math.sqrt(c),i.boundingSphere=s}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,16*e),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,16*e)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,4*e),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,4*e)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t||(this._instanceInfo[e].visible=t,this._visibilityChanged=!0),this}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Wd);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),s=new Int32Array(e);wr(this._multiDrawCounts,i),wr(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s,this._maxInstanceCount=e;let a=this._indirectTexture,o=this._matricesTexture,c=this._colorsTexture;a.dispose(),this._initIndirectTexture(),wr(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),wr(o.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),wr(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(a=>a.indexStart+a.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let i=this.geometry;i.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Le,this._initializeGeometry(i));let s=this.geometry;i.index&&wr(i.index.array,s.index.array);for(let a in i.attributes)wr(i.attributes[a].array,s.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,a=this.geometry;zt.material=this.material,zt.geometry.index=a.index,zt.geometry.attributes=a.attributes,zt.geometry.boundingBox===null&&(zt.geometry.boundingBox=new vt),zt.geometry.boundingSphere===null&&(zt.geometry.boundingSphere=new ft);for(let o=0,c=n.length;o<c;o++){if(!n[o].visible||!n[o].active)continue;let l=n[o].geometryIndex,h=i[l];zt.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,zt.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,zt.geometry.boundingBox),this.getBoundingSphereAt(l,zt.geometry.boundingSphere),zt.raycast(e,Mc);for(let u=0,d=Mc.length;u<d;u++){let p=Mc[u];p.object=this,p.batchId=o,t.push(p)}Mc.length=0}zt.material=null,zt.geometry.index=null,zt.geometry.attributes={},zt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=i.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,d=this.perObjectFrustumCulled,p=this._indirectTexture,m=p.image.data,_=n.isArrayCamera?k_:Mg;d&&!n.isArrayCamera&&(Jt.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Mg.setFromProjectionMatrix(Jt,n.coordinateSystem,n.reversedDepth));let f=0;if(this.sortObjects){Jt.copy(this.matrixWorld).invert(),Ha.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Jt),bg.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Jt);for(let v=0,y=c.length;v<y;v++)if(c[v].visible&&c[v].active){let S=c[v].geometryIndex;this.getMatrixAt(v,Jt),this.getBoundingSphereAt(S,Sr).applyMatrix4(Jt);let M=!1;if(d&&(M=!_.intersectsSphere(Sr,n)),!M){let R=u[S],I=G_.subVectors(Sr.center,Ha).dot(bg);jd.push(R.start,R.count,I,v)}}let g=jd.list,x=this.customSort;x===null?g.sort(s.transparent?B_:F_):x.call(this,g,n);for(let v=0,y=g.length;v<y;v++){let S=g[v];l[f]=S.start*o,h[f]=S.count,m[f]=S.index,f++}jd.reset()}else for(let g=0,x=c.length;g<x;g++)if(c[g].visible&&c[g].active){let v=c[g].geometryIndex,y=!1;if(d&&(this.getMatrixAt(g,Jt),this.getBoundingSphereAt(v,Sr).applyMatrix4(Jt),y=!_.intersectsSphere(Sr,n)),!y){let S=u[v];l[f]=S.start*o,h[f]=S.count,m[f]=g,f++}}p.needsUpdate=!0,this._multiDrawCount=f,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,s,a){this.onBeforeRender(e,null,i,s,a)}},Tt=class extends _t{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zc=new A,Jc=new A,Sg=new Ee,Va=new Si,bc=new ft,Xd=new A,wg=new A,Vn=class extends je{constructor(e=new Le,t=new Tt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Zc.fromBufferAttribute(t,i-1),Jc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Zc.distanceTo(Jc);e.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(i),bc.radius+=s,e.ray.intersectsSphere(bc)===!1)return;Sg.copy(i).invert(),Va.copy(e.ray).applyMatrix4(Sg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let m=d,_=p-1;m<_;m+=l){let f=h.getX(m),g=h.getX(m+1),x=Sc(this,e,Va,c,f,g,m);x&&t.push(x)}if(this.isLineLoop){let m=h.getX(p-1),_=h.getX(d),f=Sc(this,e,Va,c,m,_,p-1);f&&t.push(f)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,_=p-1;m<_;m+=l){let f=Sc(this,e,Va,c,m,m+1,m);f&&t.push(f)}if(this.isLineLoop){let m=Sc(this,e,Va,c,p-1,d,p-1);m&&t.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Sc(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(Zc.fromBufferAttribute(o,i),Jc.fromBufferAttribute(o,s),t.distanceSqToSegment(Zc,Jc,Xd,wg)>n)return;Xd.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Xd);return c<e.near||c>e.far?void 0:{distance:c,point:wg.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Tg=new A,Eg=new A,hn=class extends Vn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Tg.fromBufferAttribute(t,i),Eg.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Tg.distanceTo(Eg);e.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},lo=class extends Vn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xs=class extends _t{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ag=new Ee,op=new Si,wc=new ft,Tc=new A,co=class extends je{constructor(e=new Le,t=new Xs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(i),wc.radius+=s,e.ray.intersectsSphere(wc)===!1)return;Ag.copy(i).invert(),op.copy(e.ray).applyMatrix4(Ag);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null)for(let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);u<d;u++){let p=l.getX(u);Tc.fromBufferAttribute(h,p),Cg(Tc,p,c,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Tc.fromBufferAttribute(h,u),Cg(Tc,u,c,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Cg(r,e,t,n,i,s,a){let o=op.distanceSqToPoint(r);if(o<t){let c=new A;op.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ho=class extends ht{constructor(e,t,n,i,s=1006,a=1006,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!("requestVideoFrameCallback"in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},Kc=class extends ho{constructor(e,t,n,i,s,a,o,c){super({},e,t,n,i,s,a,o,c),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},$c=class extends ht{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Pt,this.minFilter=Pt,this.generateMipmaps=!1,this.needsUpdate=!0}},Hr=class extends ht{constructor(e,t,n,i,s,a,o,c,l,h,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Qc=class extends Hr{constructor(e,t,n,i,s,a){super(e,t,n,s,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=zn,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},eh=class extends Hr{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Ii),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},th=class extends ht{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},qs=class extends ht{constructor(e,t,n=1014,i,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==fa&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new On(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ys=class extends ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},uo=class r extends Le{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,m=2*n+s,_=i+1,f=new A,g=new A;for(let x=0;x<=m;x++){let v=0,y=0,S=0,M=0;if(x<=n){let P=x/n,L=P*Math.PI/2;y=-h-e*Math.cos(L),S=e*Math.sin(L),M=-e*Math.cos(L),v=P*u}else if(x<=n+s){let P=(x-n)/s;y=P*t-h,S=e,M=0,v=u+P*d}else{let P=(x-n-s)/n,L=P*Math.PI/2;y=h+e*Math.sin(L),S=e*Math.cos(L),M=e*Math.sin(L),v=u+d+P*u}let R=Math.max(0,Math.min(1,v/p)),I=0;x===0?I=.5/i:x===m&&(I=-.5/i);for(let P=0;P<=i;P++){let L=P/i,z=L*Math.PI*2,N=Math.sin(z),J=Math.cos(z);g.x=-S*J,g.y=y,g.z=S*N,o.push(g.x,g.y,g.z),f.set(-S*J,M,S*N),f.normalize(),c.push(f.x,f.y,f.z),l.push(L+I,R)}if(x>0){let P=(x-1)*_;for(let L=0;L<i;L++){let z=P+L,N=P+L+1,J=x*_+L,G=x*_+L+1;a.push(z,N,J),a.push(N,G,J)}}}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},po=class r extends Le{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new A,h=new Q;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zs=class r extends Le{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],m=0,_=[],f=n/2,g=0;function x(v){let y=m,S=new Q,M=new A,R=0,I=v===!0?e:t,P=v===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,f*P,0),d.push(0,P,0),p.push(.5,.5),m++;let L=m;for(let z=0;z<=i;z++){let N=z/i*c+o,J=Math.cos(N),G=Math.sin(N);M.x=I*G,M.y=f*P,M.z=I*J,u.push(M.x,M.y,M.z),d.push(0,P,0),S.x=.5*J+.5,S.y=.5*G*P+.5,p.push(S.x,S.y),m++}for(let z=0;z<i;z++){let N=y+z,J=L+z;v===!0?h.push(J,J+1,N):h.push(J+1,J,N),R+=3}l.addGroup(g,R,v===!0?1:2),g+=R}(function(){let v=new A,y=new A,S=0,M=(t-e)/n;for(let R=0;R<=s;R++){let I=[],P=R/s,L=P*(t-e)+e;for(let z=0;z<=i;z++){let N=z/i,J=N*c+o,G=Math.sin(J),Y=Math.cos(J);y.x=L*G,y.y=-P*n+f,y.z=L*Y,u.push(y.x,y.y,y.z),v.set(G,M,Y).normalize(),d.push(v.x,v.y,v.z),p.push(N,1-P),I.push(m++)}_.push(I)}for(let R=0;R<i;R++)for(let I=0;I<s;I++){let P=_[I][R],L=_[I+1][R],z=_[I+1][R+1],N=_[I][R+1];(e>0||I!==0)&&(h.push(P,L,N),S+=3),(t>0||I!==s-1)&&(h.push(L,z,N),S+=3)}l.addGroup(g,S,0),g+=S})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Js=class r extends Zs{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ei=class r extends Le{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,m,_,f){let g=f+1,x=[];for(let v=0;v<=g;v++){x[v]=[];let y=p.clone().lerp(_,v/g),S=m.clone().lerp(_,v/g),M=g-v;for(let R=0;R<=M;R++)x[v][R]=R===0&&v===g?y:y.clone().lerp(S,R/M)}for(let v=0;v<g;v++)for(let y=0;y<2*(g-v)-1;y++){let S=Math.floor(y/2);y%2==0?(c(x[v][S+1]),c(x[v+1][S]),c(x[v][S])):(c(x[v][S+1]),c(x[v+1][S+1]),c(x[v+1][S]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,m){let _=3*p;m.x=e[_+0],m.y=e[_+1],m.z=e[_+2]}function h(p,m,_,f){f<0&&p.x===1&&(a[m]=p.x-1),_.x===0&&_.z===0&&(a[m]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let m=new A,_=new A,f=new A;for(let g=0;g<t.length;g+=3)l(t[g+0],m),l(t[g+1],_),l(t[g+2],f),o(m,_,f,p)})(i),(function(p){let m=new A;for(let _=0;_<s.length;_+=3)m.x=s[_+0],m.y=s[_+1],m.z=s[_+2],m.normalize().multiplyScalar(p),s[_+0]=m.x,s[_+1]=m.y,s[_+2]=m.z})(n),(function(){let p=new A;for(let m=0;m<s.length;m+=3){p.x=s[m+0],p.y=s[m+1],p.z=s[m+2];let _=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(_,1-f)}(function(){let m=new A,_=new A,f=new A,g=new A,x=new Q,v=new Q,y=new Q;for(let S=0,M=0;S<s.length;S+=9,M+=6){m.set(s[S+0],s[S+1],s[S+2]),_.set(s[S+3],s[S+4],s[S+5]),f.set(s[S+6],s[S+7],s[S+8]),x.set(a[M+0],a[M+1]),v.set(a[M+2],a[M+3]),y.set(a[M+4],a[M+5]),g.copy(m).add(_).add(f).divideScalar(3);let R=u(g);h(x,M+0,m,R),h(v,M+2,_,R),h(y,M+4,f,R)}})(),(function(){for(let m=0;m<a.length;m+=6){let _=a[m+0],f=a[m+2],g=a[m+4],x=Math.max(_,f,g),v=Math.min(_,f,g);x>.9&&v<.1&&(_<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),g<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(s.slice(),3)),this.setAttribute("uv",new fe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},mo=class r extends Ei{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ec=new A,Ac=new A,qd=new A,Cc=new Nn,fo=class extends Le{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Lr*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:_,b:f,c:g}=Cc;if(_.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),Cc.getNormal(qd),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let v=(x+1)%3,y=u[x],S=u[v],M=Cc[h[x]],R=Cc[h[v]],I=`${y}_${S}`,P=`${S}_${y}`;P in d&&d[P]?(qd.dot(d[P].normal)<=s&&(p.push(M.x,M.y,M.z),p.push(R.x,R.y,R.z)),d[P]=null):I in d||(d[I]={index0:l[x],index1:l[v],normal:qd.clone()})}}for(let m in d)if(d[m]){let{index0:_,index1:f}=d[m];Ec.fromBufferAttribute(o,_),Ac.fromBufferAttribute(o,f),p.push(Ec.x,Ec.y,Ec.z),p.push(Ac.x,Ac.y,Ac.z)}this.setAttribute("position",new fe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Qt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(i=Math.floor(c+(l-c)/2),o=n[i]-a,o<0)c=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new Q:new A);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new A,i=[],s=[],a=[],o=new A,c=new Ee;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new A)}s[0]=new A,a[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Te(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(Te(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(i[m],p*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vr=class extends Qt{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Q){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},go=class extends Vr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fm(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Rc=new A,Yd=new fm,Zd=new fm,Jd=new fm,vo=class extends Qt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new A){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=i[(l-1)%s]:(Rc.subVectors(i[0],i[1]).add(i[0]),o=Rc);let u=i[l%s],d=i[(l+1)%s];if(this.closed||l+2<s?c=i[(l+2)%s]:(Rc.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Rc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);_<1e-4&&(_=1),m<1e-4&&(m=_),f<1e-4&&(f=_),Yd.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,m,_,f),Zd.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,m,_,f),Jd.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,m,_,f)}else this.curveType==="catmullrom"&&(Yd.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),Zd.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),Jd.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return n.set(Yd.calc(h),Zd.calc(h),Jd.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new A().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rg(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function Za(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function Ja(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Ks=class extends Qt{constructor(e=new Q,t=new Q,n=new Q,i=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Q){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ja(e,i.x,s.x,a.x,o.x),Ja(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends Qt{constructor(e=new A,t=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new A){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ja(e,i.x,s.x,a.x,o.x),Ja(e,i.y,s.y,a.y,o.y),Ja(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$s=class extends Qt{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends Qt{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends Qt{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Za(e,i.x,s.x,a.x),Za(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends Qt{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Za(e,i.x,s.x,a.x),Za(e,i.y,s.y,a.y),Za(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends Qt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Rg(o,c.x,l.x,h.x,u.x),Rg(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Q().fromArray(i))}return this}},nh=Object.freeze({__proto__:null,ArcCurve:go,CatmullRomCurve3:vo,CubicBezierCurve:Ks,CubicBezierCurve3:_o,EllipseCurve:Vr,LineCurve:$s,LineCurve3:xo,QuadraticBezierCurve:Qs,QuadraticBezierCurve3:ea,SplineCurve:ta}),yo=class extends Qt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new nh[i.type]().fromJSON(i))}return this}},Wr=class extends yo{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $s(this.currentPoint.clone(),new Q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Qs(this.currentPoint.clone(),new Q(e,t),new Q(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Ks(this.currentPoint.clone(),new Q(e,t),new Q(n,i),new Q(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ta(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){let l=new Vr(e,t,n,i,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ni=class extends Wr{constructor(e){super(e),this.uuid=on(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Wr().fromJSON(i))}return this}};function V_(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Ig(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=(function(h,u,d,p){let m=[];for(let _=0,f=u.length;_<f;_++){let g=Ig(h,u[_]*p,_<f-1?u[_+1]*p:h.length,p,!1);g===g.next&&(g.steiner=!0),m.push(K_(g))}m.sort(Y_);for(let _=0;_<m.length;_++)d=Z_(m[_],d);return d})(r,e,s,t)),r.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let p=r[d],m=r[d+1];p<o&&(o=p),m<c&&(c=m),p>h&&(h=p),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Mo(s,a,t,o,c,l,0),a}function Ig(r,e,t,n,i){let s;if(i===(function(a,o,c,l){let h=0;for(let u=o,d=c-l;u<c;u+=l)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=Pg(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Pg(a/n|0,r[a],r[a+1],s);return s&&na(s,s.next)&&(So(s),s=s.next),s}function jr(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!na(n,n.next)&&st(n.prev,n,n.next)!==0)n=n.next;else{if(So(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Mo(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(c,l,h,u){let d=c;do d.z===0&&(d.z=lp(d.x,d.y,l,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let m,_=1;do{let f,g=p;p=null;let x=null;for(m=0;g;){m++;let v=g,y=0;for(let M=0;M<_&&(y++,v=v.nextZ,v);M++);let S=_;for(;y>0||S>0&&v;)y!==0&&(S===0||!v||g.z<=v.z)?(f=g,g=g.nextZ,y--):(f=v,v=v.nextZ,S--),x?x.nextZ=f:p=f,f.prevZ=x,x=f;g=v}x.nextZ=null,_*=2}while(m>1)})(d)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?j_(r,n,i,s):W_(r))e.push(c.i,r.i,l.i),So(r),r=l.next,o=l.next;else if((r=l)===o){a?a===1?Mo(r=X_(jr(r),e),e,t,n,i,s,2):a===2&&q_(r,e,t,n,i,s):Mo(jr(r),e,t,n,i,s,1);break}}}function W_(r){let e=r.prev,t=r,n=r.next;if(st(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,s,a),u=Math.min(o,c,l),d=Math.max(i,s,a),p=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Xa(i,o,s,c,a,l,m.x,m.y)&&st(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function j_(r,e,t,n){let i=r.prev,s=r,a=r.next;if(st(i,s,a)>=0)return!1;let o=i.x,c=s.x,l=a.x,h=i.y,u=s.y,d=a.y,p=Math.min(o,c,l),m=Math.min(h,u,d),_=Math.max(o,c,l),f=Math.max(h,u,d),g=lp(p,m,e,t,n),x=lp(_,f,e,t,n),v=r.prevZ,y=r.nextZ;for(;v&&v.z>=g&&y&&y.z<=x;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=f&&v!==i&&v!==a&&Xa(o,h,c,u,l,d,v.x,v.y)&&st(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=_&&y.y>=m&&y.y<=f&&y!==i&&y!==a&&Xa(o,h,c,u,l,d,y.x,y.y)&&st(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=f&&v!==i&&v!==a&&Xa(o,h,c,u,l,d,v.x,v.y)&&st(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=f&&y!==i&&y!==a&&Xa(o,h,c,u,l,d,y.x,y.y)&&st(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function X_(r,e){let t=r;do{let n=t.prev,i=t.next.next;!na(n,i)&&J0(n,t,t.next,i)&&bo(n,i)&&bo(i,n)&&(e.push(n.i,t.i,i.i),So(t),So(t.next),t=r=i),t=t.next}while(t!==r);return jr(t)}function q_(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$_(a,o)){let c=K0(a,o);return a=jr(a,a.next),c=jr(c,c.next),Mo(a,e,t,n,i,s,0),void Mo(c,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function Y_(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Z_(r,e){let t=(function(i,s){let a=s,o=i.x,c=i.y,l,h=-1/0;if(na(i,a))return a;do{if(na(i,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let _=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(_<=o&&_>h&&(h=_,l=a.x<a.next.x?a:a.next,_===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,d=l.x,p=l.y,m=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&Z0(c<p?o:h,c,d,p,c<p?h:o,c,a.x,a.y)){let _=Math.abs(c-a.y)/(o-a.x);bo(a,i)&&(_<m||_===m&&(a.x>l.x||a.x===l.x&&J_(l,a)))&&(l=a,m=_)}a=a.next}while(a!==u);return l})(r,e);if(!t)return e;let n=K0(t,r);return jr(n,n.next),jr(t,t.next)}function J_(r,e){return st(r.prev,r,e.prev)<0&&st(e.next,r,r.next)<0}function lp(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function K_(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Z0(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Xa(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&Z0(r,e,t,n,i,s,a,o)}function $_(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&J0(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(bo(r,e)&&bo(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(st(r.prev,r,e.prev)||st(r,e.prev,e))||na(r,e)&&st(r.prev,r,r.next)>0&&st(e.prev,e,e.next)>0)}function st(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function na(r,e){return r.x===e.x&&r.y===e.y}function J0(r,e,t,n){let i=Pc(st(r,e,t)),s=Pc(st(r,e,n)),a=Pc(st(t,n,r)),o=Pc(st(t,n,e));return i!==s&&a!==o||!(i!==0||!Ic(r,t,e))||!(s!==0||!Ic(r,n,e))||!(a!==0||!Ic(t,r,n))||!(o!==0||!Ic(t,e,n))}function Ic(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Pc(r){return r>0?1:r<0?-1:0}function bo(r,e){return st(r.prev,r,r.next)<0?st(r,e,r.next)>=0&&st(r,r.prev,e)>=0:st(r,e,r.prev)<0||st(r,r.next,e)<0}function K0(r,e){let t=cp(r.i,r.x,r.y),n=cp(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Pg(r,e,t,n){let i=cp(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function So(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function cp(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var hp=class{static triangulate(e,t,n=2){return V_(e,t,n)}},gn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Lg(e),Dg(n,e);let a=e.length;t.forEach(Lg);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,Dg(n,t[c]);let o=hp.triangulate(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Lg(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Dg(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var wo=class r extends Le{constructor(e=new ni([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Q_,v,y,S,M,R,I=!1;g&&(v=g.getSpacedPoints(h),I=!0,d=!1,y=g.computeFrenetFrames(h,!1),S=new A,M=new A,R=new A),d||(f=0,p=0,m=0,_=0);let P=o.extractPoints(l),L=P.shape,z=P.holes;if(!gn.isClockWise(L)){L=L.reverse();for(let U=0,b=z.length;U<b;U++){let C=z[U];gn.isClockWise(C)&&(z[U]=C.reverse())}}function N(U){let b=10000000000000001e-36,C=U[0];for(let O=1;O<=U.length;O++){let D=O%U.length,Z=U[D],k=Z.x-C.x,H=Z.y-C.y,oe=k*k+H*H,pe=Math.max(Math.abs(Z.x),Math.abs(Z.y),Math.abs(C.x),Math.abs(C.y));oe<=b*pe*pe?(U.splice(D,1),O--):C=Z}}N(L),z.forEach(N);let J=z.length,G=L;for(let U=0;U<J;U++){let b=z[U];L=L.concat(b)}function Y(U,b,C){return b||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(b,C)}let j=L.length;function re(U,b,C){let O,D,Z,k=U.x-b.x,H=U.y-b.y,oe=C.x-U.x,pe=C.y-U.y,le=k*k+H*H,_e=k*pe-H*oe;if(Math.abs(_e)>Number.EPSILON){let Me=Math.sqrt(le),Se=Math.sqrt(oe*oe+pe*pe),Be=b.x-H/Me,Xe=b.y+k/Me,qe=((C.x-pe/Se-Be)*pe-(C.y+oe/Se-Xe)*oe)/(k*pe-H*oe);O=Be+k*qe-U.x,D=Xe+H*qe-U.y;let me=O*O+D*D;if(me<=2)return new Q(O,D);Z=Math.sqrt(me/2)}else{let Me=!1;k>Number.EPSILON?oe>Number.EPSILON&&(Me=!0):k<-Number.EPSILON?oe<-Number.EPSILON&&(Me=!0):Math.sign(H)===Math.sign(pe)&&(Me=!0),Me?(O=-H,D=k,Z=Math.sqrt(le)):(O=k,D=H,Z=Math.sqrt(le/2))}return new Q(O/Z,D/Z)}let W=[];for(let U=0,b=G.length,C=b-1,O=U+1;U<b;U++,C++,O++)C===b&&(C=0),O===b&&(O=0),W[U]=re(G[U],G[C],G[O]);let se=[],q,ne,he=W.concat();for(let U=0,b=J;U<b;U++){let C=z[U];q=[];for(let O=0,D=C.length,Z=D-1,k=O+1;O<D;O++,Z++,k++)Z===D&&(Z=0),k===D&&(k=0),q[O]=re(C[O],C[Z],C[k]);se.push(q),he=he.concat(q)}if(f===0)ne=gn.triangulateShape(G,z);else{let U=[],b=[];for(let C=0;C<f;C++){let O=C/f,D=p*Math.cos(O*Math.PI/2),Z=m*Math.sin(O*Math.PI/2)+_;for(let k=0,H=G.length;k<H;k++){let oe=Y(G[k],W[k],Z);ve(oe.x,oe.y,-D),O===0&&U.push(oe)}for(let k=0,H=J;k<H;k++){let oe=z[k];q=se[k];let pe=[];for(let le=0,_e=oe.length;le<_e;le++){let Me=Y(oe[le],q[le],Z);ve(Me.x,Me.y,-D),O===0&&pe.push(Me)}O===0&&b.push(pe)}}ne=gn.triangulateShape(U,b)}let $=ne.length,ie=m+_;for(let U=0;U<j;U++){let b=d?Y(L[U],he[U],ie):L[U];I?(M.copy(y.normals[0]).multiplyScalar(b.x),S.copy(y.binormals[0]).multiplyScalar(b.y),R.copy(v[0]).add(M).add(S),ve(R.x,R.y,R.z)):ve(b.x,b.y,0)}for(let U=1;U<=h;U++)for(let b=0;b<j;b++){let C=d?Y(L[b],he[b],ie):L[b];I?(M.copy(y.normals[U]).multiplyScalar(C.x),S.copy(y.binormals[U]).multiplyScalar(C.y),R.copy(v[U]).add(M).add(S),ve(R.x,R.y,R.z)):ve(C.x,C.y,u/h*U)}for(let U=f-1;U>=0;U--){let b=U/f,C=p*Math.cos(b*Math.PI/2),O=m*Math.sin(b*Math.PI/2)+_;for(let D=0,Z=G.length;D<Z;D++){let k=Y(G[D],W[D],O);ve(k.x,k.y,u+C)}for(let D=0,Z=z.length;D<Z;D++){let k=z[D];q=se[D];for(let H=0,oe=k.length;H<oe;H++){let pe=Y(k[H],q[H],O);I?ve(pe.x,pe.y+v[h-1].y,v[h-1].x+C):ve(pe.x,pe.y,u+C)}}}function te(U,b){let C=U.length;for(;--C>=0;){let O=C,D=C-1;D<0&&(D=U.length-1);for(let Z=0,k=h+2*f;Z<k;Z++){let H=j*Z,oe=j*(Z+1);T(b+O+H,b+D+H,b+D+oe,b+O+oe)}}}function ve(U,b,C){c.push(U),c.push(b),c.push(C)}function ce(U,b,C){w(U),w(b),w(C);let O=i.length/3,D=x.generateTopUV(n,i,O-3,O-2,O-1);B(D[0]),B(D[1]),B(D[2])}function T(U,b,C,O){w(U),w(b),w(O),w(b),w(C),w(O);let D=i.length/3,Z=x.generateSideWallUV(n,i,D-6,D-3,D-2,D-1);B(Z[0]),B(Z[1]),B(Z[3]),B(Z[1]),B(Z[2]),B(Z[3])}function w(U){i.push(c[3*U+0]),i.push(c[3*U+1]),i.push(c[3*U+2])}function B(U){s.push(U.x),s.push(U.y)}(function(){let U=i.length/3;if(d){let b=0,C=j*b;for(let O=0;O<$;O++){let D=ne[O];ce(D[2]+C,D[1]+C,D[0]+C)}b=h+2*f,C=j*b;for(let O=0;O<$;O++){let D=ne[O];ce(D[0]+C,D[1]+C,D[2]+C)}}else{for(let b=0;b<$;b++){let C=ne[b];ce(C[2],C[1],C[0])}for(let b=0;b<$;b++){let C=ne[b];ce(C[0]+j*h,C[1]+j*h,C[2]+j*h)}}n.addGroup(U,i.length/3-U,0)})(),(function(){let U=i.length/3,b=0;te(G,b),b+=G.length;for(let C=0,O=z.length;C<O;C++){let D=z[C];te(D,b),b+=D.length}n.addGroup(U,i.length/3-U,1)})()}this.setAttribute("position",new fe(i,3)),this.setAttribute("uv",new fe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new nh[i.type]().fromJSON(i)),new r(n,e.options)}},Q_={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*i],h=e[3*i+1];return[new Q(s,a),new Q(o,c),new Q(l,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],m=e[3*i+2],_=e[3*s],f=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new Q(a,1-c),new Q(l,1-u),new Q(d,1-m),new Q(_,1-g)]:[new Q(o,1-c),new Q(h,1-u),new Q(p,1-m),new Q(f,1-g)]}},To=class r extends Ei{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Eo=class r extends Le{constructor(e=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Te(i,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new A,d=new Q,p=new A,m=new A,_=new A,f=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-f,p.z=0*g,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:f=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(m)}for(let x=0;x<=t;x++){let v=n+x*h*i,y=Math.sin(v),S=Math.cos(v);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*S,a.push(u.x,u.y,u.z),d.x=x/t,d.y=M/(e.length-1),o.push(d.x,d.y);let R=c[3*M+0]*y,I=c[3*M+1],P=c[3*M+0]*S;l.push(R,I,P)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let y=v+x*e.length,S=y,M=y+e.length,R=y+e.length+1,I=y+1;s.push(S,M,I),s.push(R,I,M)}this.setIndex(s),this.setAttribute("position",new fe(a,3)),this.setAttribute("uv",new fe(o,2)),this.setAttribute("normal",new fe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},er=class r extends Ei{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},vn=class r extends Le{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,p=[],m=[],_=[],f=[];for(let g=0;g<h;g++){let x=g*d-a;for(let v=0;v<l;v++){let y=v*u-s;m.push(y,-x,0),_.push(0,0,1),f.push(v/o),f.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let v=x+l*g,y=x+l*(g+1),S=x+1+l*(g+1),M=x+1+l*g;p.push(v,y,M),p.push(y,S,M)}this.setIndex(p),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ao=class r extends Le{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new A,m=new Q;for(let _=0;_<=i;_++){for(let f=0;f<=n;f++){let g=s+f/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<i;_++){let f=_*(n+1);for(let g=0;g<n;g++){let x=g+f,v=x,y=x+n+1,S=x+n+2,M=x+1;o.push(v,y,M),o.push(y,S,M)}}this.setIndex(o),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Co=class r extends Le{constructor(e=new ni([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;gn.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let x=m[f];gn.isClockWise(x)===!0&&(m[f]=x.reverse())}let _=gn.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let x=m[f];p=p.concat(x)}for(let f=0,g=p.length;f<g;f++){let x=p[f];i.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let f=0,g=_.length;f<g;f++){let x=_[f],v=x[0]+u,y=x[1]+u,S=x[2]+u;n.push(v,y,S),c+=3}}this.setIndex(n),this.setAttribute("position",new fe(i,3)),this.setAttribute("normal",new fe(s,3)),this.setAttribute("uv",new fe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},ia=class r extends Le{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new A,d=new A,p=[],m=[],_=[],f=[];for(let g=0;g<=n;g++){let x=[],v=g/n,y=0;g===0&&a===0?y=.5/t:g===n&&c===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let M=S/t;u.x=-e*Math.cos(i+M*s)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+M*s)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),f.push(M+y,1-v),x.push(l++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let v=h[g][x+1],y=h[g][x],S=h[g+1][x],M=h[g+1][x+1];(g!==0||a>0)&&p.push(v,y,M),(g!==n-1||c<Math.PI)&&p.push(y,S,M)}this.setIndex(p),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ro=class r extends Ei{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Io=class r extends Le{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new A,u=new A,d=new A;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let _=m/i*s,f=p/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(_),u.y=(e+t*Math.cos(f))*Math.sin(_),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let _=(i+1)*p+m-1,f=(i+1)*(p-1)+m-1,g=(i+1)*(p-1)+m,x=(i+1)*p+m;a.push(_,f,x),a.push(f,g,x)}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Po=class r extends Le{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],h=[],u=new A,d=new A,p=new A,m=new A,_=new A,f=new A,g=new A;for(let v=0;v<=n;++v){let y=v/n*s*Math.PI*2;x(y,s,a,e,p),x(y+.01,s,a,e,m),f.subVectors(m,p),g.addVectors(m,p),_.crossVectors(f,g),g.crossVectors(_,f),_.normalize(),g.normalize();for(let S=0;S<=i;++S){let M=S/i*Math.PI*2,R=-t*Math.cos(M),I=t*Math.sin(M);u.x=p.x+(R*g.x+I*_.x),u.y=p.y+(R*g.y+I*_.y),u.z=p.z+(R*g.z+I*_.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(v/n),h.push(S/i)}}for(let v=1;v<=n;v++)for(let y=1;y<=i;y++){let S=(i+1)*(v-1)+(y-1),M=(i+1)*v+(y-1),R=(i+1)*v+y,I=(i+1)*(v-1)+y;o.push(S,M,I),o.push(M,R,I)}function x(v,y,S,M,R){let I=Math.cos(v),P=Math.sin(v),L=S/y*v,z=Math.cos(L);R.x=M*(2+z)*.5*I,R.y=M*(2+z)*P*.5,R.z=M*Math.sin(L)*.5}this.setIndex(o),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Lo=class r extends Le{constructor(e=new ea(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,c=new A,l=new Q,h=new A,u=[],d=[],p=[],m=[];function _(f){h=e.getPointAt(f/t,h);let g=a.normals[f],x=a.binormals[f];for(let v=0;v<=i;v++){let y=v/i*Math.PI*2,S=Math.sin(y),M=-Math.cos(y);c.x=M*g.x+S*x.x,c.y=M*g.y+S*x.y,c.z=M*g.z+S*x.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)_(f);_(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=i;g++)l.x=f/t,l.y=g/i,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=i;g++){let x=(i+1)*(f-1)+(g-1),v=(i+1)*f+(g-1),y=(i+1)*f+g,S=(i+1)*(f-1)+g;m.push(x,v,S),m.push(v,y,S)}})()})(),this.setIndex(m),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new nh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Do=class extends Le{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new A,s=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let _=0;_<3;_++){let f=o.getX(p+_),g=o.getX(p+(_+1)%3);i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,g),Ug(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Ug(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new fe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Ug(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Ng=Object.freeze({__proto__:null,BoxGeometry:Hn,CapsuleGeometry:uo,CircleGeometry:po,ConeGeometry:Js,CylinderGeometry:Zs,DodecahedronGeometry:mo,EdgesGeometry:fo,ExtrudeGeometry:wo,IcosahedronGeometry:To,LatheGeometry:Eo,OctahedronGeometry:er,PlaneGeometry:vn,PolyhedronGeometry:Ei,RingGeometry:Ao,ShapeGeometry:Co,SphereGeometry:ia,TetrahedronGeometry:Ro,TorusGeometry:Io,TorusKnotGeometry:Po,TubeGeometry:Lo,WireframeGeometry:Do}),Uo=class extends _t{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ue(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},No=class extends kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ai=class extends _t{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oo=class extends Ai{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Fo=class extends _t{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ue(16777215),this.specular=new ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bo=class extends _t{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ue(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zo=class extends _t{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},tr=class extends _t{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nr=class extends _t{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ra=class extends _t{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ko=class extends _t{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ue(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},Go=class extends Tt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Pr(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function $0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Q0(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,i){return r[n]-r[i]}),t}function up(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i}function gm(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var ih=class{static convertArray(e,t){return Pr(e,t)}static isTypedArray(e){return $0(e)}static getKeyframeOrder(e){return Q0(e)}static sortedArray(e,t,n){return up(e,t,n)}static flattenJSON(e,t,n,i){gm(e,t,n,i)}static subclip(e,t,n,i,s=30){return(function(a,o,c,l,h=30){let u=a.clone();u.name=o;let d=[];for(let m=0;m<u.tracks.length;++m){let _=u.tracks[m],f=_.getValueSize(),g=[],x=[];for(let v=0;v<_.times.length;++v){let y=_.times[v]*h;if(!(y<c||y>=l)){g.push(_.times[v]);for(let S=0;S<f;++S)x.push(_.values[v*f+S])}}g.length!==0&&(_.times=Pr(g,_.times.constructor),_.values=Pr(x,_.values.constructor),d.push(_))}u.tracks=d;let p=1/0;for(let m=0;m<u.tracks.length;++m)p>u.tracks[m].times[0]&&(p=u.tracks[m].times[0]);for(let m=0;m<u.tracks.length;++m)u.tracks[m].shift(-1*p);return u.resetDuration(),u})(e,t,n,i,s)}static makeClipAdditive(e,t=0,n=e,i=30){return(function(s,a=0,o=s,c=30){c<=0&&(c=30);let l=o.tracks.length,h=a/c;for(let u=0;u<l;++u){let d=o.tracks[u],p=d.ValueTypeName;if(p==="bool"||p==="string")continue;let m=s.tracks.find(function(M){return M.name===d.name&&M.ValueTypeName===p});if(m===void 0)continue;let _=0,f=d.getValueSize();d.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(_=f/3);let g=0,x=m.getValueSize();m.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(g=x/3);let v=d.times.length-1,y;if(h<=d.times[0]){let M=_,R=f-_;y=d.values.slice(M,R)}else if(h>=d.times[v]){let M=v*f+_,R=M+f-_;y=d.values.slice(M,R)}else{let M=d.createInterpolant(),R=_,I=f-_;M.evaluate(h),y=M.resultBuffer.slice(R,I)}p==="quaternion"&&new It().fromArray(y).normalize().conjugate().toArray(y);let S=m.times.length;for(let M=0;M<S;++M){let R=M*x+g;if(p==="quaternion")It.multiplyQuaternionsFlat(m.values,R,y,0,m.values,R);else{let I=x-2*g;for(let P=0;P<I;++P)m.values[R+P]-=y[P]}}}return s.blendMode=Iu,s})(e,t,n,i)}},ir=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ho=class extends ir{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ji,endingEnd:ji}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xi:s=e,o=2*t-n;break;case Os:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xi:a=e,c=2*n-t;break;case Os:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),_=m*m,f=_*m,g=-d*f+2*d*_-d*m,x=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*m+1,v=(-1-p)*f+(1.5+p)*_+.5*m,y=p*f-p*_;for(let S=0;S!==o;++S)s[S]=g*a[h+S]+x*a[l+S]+v*a[c+S]+y*a[u+S];return s}},sa=class extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},Vo=class extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},jt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pr(t,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pr(e.times,Array),values:Pr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ho(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case Ka:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&$0(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qa,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};jt.prototype.ValueTypeName="",jt.prototype.TimeBufferType=Float32Array,jt.prototype.ValueBufferType=Float32Array,jt.prototype.DefaultInterpolation=Ka;var ei=class extends jt{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="bool",ei.prototype.ValueBufferType=Array,ei.prototype.DefaultInterpolation=Ns,ei.prototype.InterpolantFactoryMethodLinear=void 0,ei.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}};aa.prototype.ValueTypeName="color";var rr=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}};rr.prototype.ValueTypeName="number";var Wo=class extends ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)It.slerpFlat(s,0,a,l-o,a,l,c);return s}},sr=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}};sr.prototype.ValueTypeName="quaternion",sr.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends jt{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="string",ti.prototype.ValueBufferType=Array,ti.prototype.DefaultInterpolation=Ns,ti.prototype.InterpolantFactoryMethodLinear=void 0,ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}};ar.prototype.ValueTypeName="vector";var or=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=on(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ex(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(jt.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=Q0(c);c=up(c,1,h),l=up(l,1,h),i||c[0]!==0||(c.push(s),l.push(l[0])),a.push(new rr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,m){if(d.length!==0){let _=[],f=[];gm(d,_,f,p),_.length!==0&&m.push(new h(u,_,f))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let u=l[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let m=0;m<u[p].morphTargets.length;m++)d[u[p].morphTargets[m]]=-1;for(let m in d){let _=[],f=[];for(let g=0;g!==u[p].morphTargets.length;++g){let x=u[p];_.push(x.time),f.push(x.morphTarget===m?1:0)}i.push(new rr(".morphTargetInfluence["+m+"]",_,f))}c=d.length*a}else{let d=".bones["+t[h].name+"]";n(ar,d+".position",u,"pos",i),n(sr,d+".quaternion",u,"rot",i),n(ar,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ex(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rr;case"vector":case"vector2":case"vector3":case"vector4":return ar;case"color":return aa;case"quaternion":return sr;case"bool":case"boolean":return ei;case"string":return ti}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];gm(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Bn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},oa=class{constructor(e,t,n){let i=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vm=new oa,Lt=class{constructor(e){this.manager=e!==void 0?e:vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Lt.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi={},dp=class extends Error{constructor(e,t){super(e),this.response=t}},_n=class extends Lt{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Bn.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(yi[e]!==void 0)return void yi[e].push({onLoad:t,onProgress:n,onError:i});yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=yi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,m=p!==0,_=0,f=new ReadableStream({start(g){(function x(){u.read().then(({done:v,value:y})=>{if(v)g.close();else{_+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:p});for(let M=0,R=h.length;M<R;M++){let I=h[M];I.onProgress&&I.onProgress(S)}g.enqueue(y),x()}},v=>{g.error(v)})})()}});return new Response(f)}throw new dp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Bn.add(`file:${e}`,l);let h=yi[e];delete yi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=yi[e];if(h===void 0)throw this.manager.itemError(e),l;delete yi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},rh=class extends Lt{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new _n(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(s.parse(JSON.parse(o)))}catch(c){i?i(c):console.error(c),s.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=or.parse(e[n]);t.push(i)}return t}},sh=class extends Lt{constructor(e){super(e)}load(e,t,n,i){let s=this,a=[],o=new Hr,c=new _n(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(s.withCredentials);let l=0;function h(u){c.load(e[u],function(d){let p=s.parse(d,!0);a[u]={width:p.width,height:p.height,format:p.format,mipmaps:p.mipmaps},l+=1,l===6&&(p.mipmapCount===1&&(o.minFilter=Rt),o.image=a,o.format=p.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let u=0,d=e.length;u<d;++u)h(u);else c.load(e,function(u){let d=s.parse(u,!0);if(d.isCubemap){let p=d.mipmaps.length/d.mipmapCount;for(let m=0;m<p;m++){a[m]={mipmaps:[]};for(let _=0;_<d.mipmapCount;_++)a[m].mipmaps.push(d.mipmaps[m*d.mipmapCount+_]),a[m].format=d.format,a[m].width=d.width,a[m].height=d.height}o.image=a}else o.image.width=d.width,o.image.height=d.height,o.mipmaps=d.mipmaps;d.mipmapCount===1&&(o.minFilter=Rt),o.format=d.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}},Is=new WeakMap,lr=class extends Lt{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Bn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Is.get(a);u===void 0&&(u=[],Is.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=zs("img");function c(){h(),t&&t(this);let u=Is.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Is.delete(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),Bn.remove(`image:${e}`);let d=Is.get(this)||[];for(let p=0;p<d.length;p++){let m=d[p];m.onError&&m.onError(u)}Is.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Bn.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}},ah=class extends Lt{constructor(e){super(e)}load(e,t,n,i){let s=new Ji;s.colorSpace=Ct;let a=new lr(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function c(l){a.load(e[l],function(h){s.images[l]=h,o++,o===6&&(s.needsUpdate=!0,t&&t(s))},void 0,i)}for(let l=0;l<e.length;++l)c(l);return s}},oh=class extends Lt{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new ln,o=new _n(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(c){let l;try{l=s.parse(c)}catch(h){if(i===void 0)return void console.error(h);i(h)}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:zn,a.wrapT=l.wrapT!==void 0?l.wrapT:zn,a.magFilter=l.magFilter!==void 0?l.magFilter:Rt,a.minFilter=l.minFilter!==void 0?l.minFilter:Rt,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=xn),l.mipmapCount===1&&(a.minFilter=Rt),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,i),a}},la=class extends Lt{constructor(e){super(e)}load(e,t,n,i){let s=new ht,a=new lr(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Wn=class extends je{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Xr=class extends Wn{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kd=new Ee,Og=new A,Fg=new A,jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ti,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Og.setFromMatrixPosition(e.matrixWorld),t.position.copy(Og),Fg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fg),t.updateMatrixWorld(),Kd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kd,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pp=class extends jo{constructor(){super(new mt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Ur*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Xo=class extends Wn{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new pp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Bg=new Ee,Wa=new A,$d=new A,mp=class extends jo{constructor(){super(new mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new We(2,1,1,1),new We(0,1,1,1),new We(3,1,1,1),new We(1,1,1,1),new We(3,0,1,1),new We(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Wa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Wa),$d.copy(n.position),$d.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($d),n.updateMatrixWorld(),i.makeTranslation(-Wa.x,-Wa.y,-Wa.z),Bg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bg,n.coordinateSystem,n.reversedDepth)}},qo=class extends Wn{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new mp}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ii=class extends Br{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fp=class extends jo{constructor(){super(new ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Wn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new fp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Yo=class extends Wn{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Zo=class extends Wn{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Jo=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new A)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*s),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],n*i*1.092548),t.addScaledVector(a[5],i*s*1.092548),t.addScaledVector(a[6],.315392*(3*s*s-1)),t.addScaledVector(a[7],n*s*1.092548),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],1.023328*i),t.addScaledVector(a[2],1.023328*s),t.addScaledVector(a[3],1.023328*n),t.addScaledVector(a[4],.858086*n*i),t.addScaledVector(a[5],.858086*i*s),t.addScaledVector(a[6],.743125*s*s-.247708),t.addScaledVector(a[7],.858086*n*s),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+3*i);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+3*i);return e}static getBasisAt(e,t){let n=e.x,i=e.y,s=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-i*i)}},Ko=class extends Wn{constructor(e=new Jo,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},$o=class r extends Lt{constructor(e){super(e),this.textures={}}load(e,t,n,i){let s=this,a=new _n(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(o){try{t(s.parse(JSON.parse(o)))}catch(c){i?i(c):console.error(c),s.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(s){return t[s]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",s),t[s]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let s in e.uniforms){let a=e.uniforms[s];switch(i.uniforms[s]={},a.type){case"t":i.uniforms[s].value=n(a.value);break;case"c":i.uniforms[s].value=new ue().setHex(a.value);break;case"v2":i.uniforms[s].value=new Q().fromArray(a.value);break;case"v3":i.uniforms[s].value=new A().fromArray(a.value);break;case"v4":i.uniforms[s].value=new We().fromArray(a.value);break;case"m3":i.uniforms[s].value=new Ie().fromArray(a.value);break;case"m4":i.uniforms[s].value=new Ee().fromArray(a.value);break;default:i.uniforms[s].value=a.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)i.extensions[s]=e.extensions[s];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),i.normalScale=new Q().fromArray(s)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new Q().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return r.createMaterialFromType(e)}static createMaterialFromType(e){return new{ShadowMaterial:Uo,SpriteMaterial:Ws,RawShaderMaterial:No,ShaderMaterial:kt,PointsMaterial:Xs,MeshPhysicalMaterial:Oo,MeshStandardMaterial:Ai,MeshPhongMaterial:Fo,MeshToonMaterial:Bo,MeshNormalMaterial:zo,MeshLambertMaterial:tr,MeshDepthMaterial:nr,MeshDistanceMaterial:ra,MeshBasicMaterial:Gn,MeshMatcapMaterial:ko,LineDashedMaterial:Go,LineBasicMaterial:Tt,Material:_t}[e]}},ca=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Qo=class extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},el=class extends Lt{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new _n(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(o){try{t(s.parse(JSON.parse(o)))}catch(c){i?i(c):console.error(c),s.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(u,d){if(t[d]!==void 0)return t[d];let p=u.interleavedBuffers[d],m=(function(g,x){if(n[x]!==void 0)return n[x];let v=g.arrayBuffers,y=v[x],S=new Uint32Array(y).buffer;return n[x]=S,S})(u,p.buffer),_=Ds(p.type,m),f=new Gr(_,p.stride);return f.uuid=p.uuid,t[d]=f,f}let s=e.isInstancedBufferGeometry?new Qo:new Le,a=e.data.index;if(a!==void 0){let u=Ds(a.type,a.array);s.setIndex(new Ze(u,1))}let o=e.data.attributes;for(let u in o){let d=o[u],p;if(d.isInterleavedBufferAttribute){let m=i(e.data,d.data);p=new $i(m,d.itemSize,d.offset,d.normalized)}else{let m=Ds(d.type,d.array);p=new(d.isInstancedBufferAttribute?wi:Ze)(m,d.itemSize,d.normalized)}d.name!==void 0&&(p.name=d.name),d.usage!==void 0&&p.setUsage(d.usage),s.setAttribute(u,p)}let c=e.data.morphAttributes;if(c)for(let u in c){let d=c[u],p=[];for(let m=0,_=d.length;m<_;m++){let f=d[m],g;if(f.isInterleavedBufferAttribute){let x=i(e.data,f.data);g=new $i(x,f.itemSize,f.offset,f.normalized)}else{let x=Ds(f.type,f.array);g=new Ze(x,f.itemSize,f.normalized)}f.name!==void 0&&(g.name=f.name),p.push(g)}s.morphAttributes[u]=p}e.data.morphTargetsRelative&&(s.morphTargetsRelative=!0);let l=e.data.groups||e.data.drawcalls||e.data.offsets;if(l!==void 0)for(let u=0,d=l.length;u!==d;++u){let p=l[u];s.addGroup(p.start,p.count,p.materialIndex)}let h=e.data.boundingSphere;return h!==void 0&&(s.boundingSphere=new ft().fromJSON(h)),e.name&&(s.name=e.name),e.userData&&(s.userData=e.userData),s}},lh=class extends Lt{constructor(e){super(e)}load(e,t,n,i){let s=this,a=this.path===""?ca.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new _n(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){let l=null;try{l=JSON.parse(c)}catch(u){return i!==void 0&&i(u),void console.error("THREE:ObjectLoader: Can't parse "+e+".",u.message)}let h=l.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry")return i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),void console.error("THREE.ObjectLoader: Can't load "+e);s.parse(l,t)},n,i)}async loadAsync(e,t){let n=this.path===""?ca.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||n;let i=new _n(this.manager);i.setPath(this.path),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials);let s=await i.loadAsync(e,t),a=JSON.parse(s),o=a.metadata;if(o===void 0||o.type===void 0||o.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await this.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(l)}),o=this.parseTextures(e.textures,a),c=this.parseMaterials(e.materials,o),l=this.parseObject(e.object,s,c,o,n),h=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,h),this.bindLightTargets(l),t!==void 0){let u=!1;for(let d in a)if(a[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),s=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,s),o=this.parseMaterials(e.materials,a),c=this.parseObject(e.object,i,o,a,t),l=this.parseSkeletons(e.skeletons,c);return this.bindSkeletons(c,l),this.bindLightTargets(c),c}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let s=new ni().fromJSON(e[n]);t[s.uuid]=s}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(s){s.isBone&&(i[s.uuid]=s)}),e!==void 0)for(let s=0,a=e.length;s<a;s++){let o=new so().fromJSON(e[s],i);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new el;for(let s=0,a=e.length;s<a;s++){let o,c=e[s];switch(c.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(c);break;default:c.type in Ng?o=Ng[c.type].fromJSON(c,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${c.type}"`)}o.uuid=c.uuid,c.name!==void 0&&(o.name=c.name),c.userData!==void 0&&(o.userData=c.userData),n[c.uuid]=o}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let s=new $o;s.setTextures(t);for(let a=0,o=e.length;a<o;a++){let c=e[a];n[c.uuid]===void 0&&(n[c.uuid]=s.parse(c)),i[c.uuid]=n[c.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],s=or.parse(i);t[s.uuid]=s}return t}parseImages(e,t){let n=this,i={},s;function a(o){if(typeof o=="string"){let c=o;return(function(l){return n.manager.itemStart(l),s.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})})(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c)}return o.data?{data:Ds(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){let o=new oa(t);s=new lr(o),s.setCrossOrigin(this.crossOrigin);for(let c=0,l=e.length;c<l;c++){let h=e[c],u=h.url;if(Array.isArray(u)){let d=[];for(let p=0,m=u.length;p<m;p++){let _=a(u[p]);_!==null&&(_ instanceof HTMLImageElement?d.push(_):d.push(new ln(_.data,_.width,_.height)))}i[h.uuid]=new On(d)}else{let d=a(h.url);i[h.uuid]=new On(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function s(a){if(typeof a=="string"){let o=a,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(c)}return a.data?{data:Ds(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new lr(this.manager),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let c=e[a],l=c.url;if(Array.isArray(l)){let h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u],m=await s(p);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new ln(m.data,m.width,m.height)))}n[c.uuid]=new On(h)}else{let h=await s(c.url);n[c.uuid]=new On(h)}}}return n}parseTextures(e,t){function n(s,a){return typeof s=="number"?s:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",s),a[s])}let i={};if(e!==void 0)for(let s=0,a=e.length;s<a;s++){let o=e[s];o.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",o.image);let c=t[o.image],l=c.data,h;Array.isArray(l)?(h=new Ji,l.length===6&&(h.needsUpdate=!0)):(h=l&&l.data?new ln:new ht,l&&(h.needsUpdate=!0)),h.source=c,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,tx)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],zg),h.wrapT=n(o.wrap[1],zg)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,kg)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,kg)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(e,t,n,i,s){let a,o,c;function l(d){return t[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",d),t[d]}function h(d){if(d!==void 0){if(Array.isArray(d)){let p=[];for(let m=0,_=d.length;m<_;m++){let f=d[m];n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),p.push(n[f])}return p}return n[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",d),n[d]}}function u(d){return i[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",d),i[d]}switch(e.type){case"Scene":a=new Ki,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new ue(e.background):a.background=u(e.background)),e.environment!==void 0&&(a.environment=u(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new to(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new kr(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new mt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"OrthographicCamera":a=new ii(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"AmbientLight":a=new Yo(e.color,e.intensity);break;case"DirectionalLight":a=new qr(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new qo(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new Zo(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new Xo(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"";break;case"HemisphereLight":a=new Xr(e.color,e.groundColor,e.intensity);break;case"LightProbe":a=new Ko().fromJSON(e);break;case"SkinnedMesh":o=l(e.geometry),c=h(e.material),a=new ro(o,c),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":o=l(e.geometry),c=h(e.material),a=new $e(o,c);break;case"InstancedMesh":o=l(e.geometry),c=h(e.material);let d=e.count,p=e.instanceMatrix,m=e.instanceColor;a=new Qi(o,c,d),a.instanceMatrix=new wi(new Float32Array(p.array),16),m!==void 0&&(a.instanceColor=new wi(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":o=l(e.geometry),c=h(e.material),a=new oo(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,c),a.geometry=o,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(_=>{let f=null,g=null;return _.boundingBox!==void 0&&(f=new vt().fromJSON(_.boundingBox)),_.boundingSphere!==void 0&&(g=new ft().fromJSON(_.boundingSphere)),{..._,boundingBox:f,boundingSphere:g}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e._availableInstanceIds,a._availableGeometryIds=e._availableGeometryIds,a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=u(e.matricesTexture.uuid),a._indirectTexture=u(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=u(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new ft().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new vt().fromJSON(e.boundingBox));break;case"LOD":a=new io;break;case"Line":a=new Vn(l(e.geometry),h(e.material));break;case"LineLoop":a=new lo(l(e.geometry),h(e.material));break;case"LineSegments":a=new hn(l(e.geometry),h(e.material));break;case"PointCloud":case"Points":a=new co(l(e.geometry),h(e.material));break;case"Sprite":a=new no(h(e.material));break;case"Group":a=new Fn;break;case"Bone":a=new js;break;default:a=new je}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.up!==void 0&&a.up.fromArray(e.up),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let d=e.children;for(let p=0;p<d.length;p++)a.add(this.parseObject(d[p],t,n,i,s))}if(e.animations!==void 0){let d=e.animations;for(let p=0;p<d.length;p++){let m=d[p];a.animations.push(s[m])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate);let d=e.levels;for(let p=0;p<d.length;p++){let m=d[p],_=a.getObjectByProperty("uuid",m.object);_!==void 0&&a.addLevel(_,m.distance,m.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);t.target=i!==void 0?i:new je}})}},tx={UVMapping:ml,CubeReflectionMapping:Ii,CubeRefractionMapping:302,EquirectangularReflectionMapping:303,EquirectangularRefractionMapping:304,CubeUVReflectionMapping:306},zg={RepeatWrapping:qi,ClampToEdgeWrapping:zn,MirroredRepeatWrapping:Yi},kg={NearestFilter:Pt,NearestMipmapNearestFilter:1004,NearestMipmapLinearFilter:1005,LinearFilter:Rt,LinearMipmapNearestFilter:1007,LinearMipmapLinearFilter:xn},Qd=new WeakMap,ch=class extends Lt{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Bn.get(`image-bitmap:${e}`);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then(l=>{if(Qd.has(a)!==!0)return t&&t(l),s.manager.itemEnd(e),l;i&&i(Qd.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)}):(setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Bn.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Qd.set(c,l),Bn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Bn.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Lc,ha=class{static getContext(){return Lc===void 0&&(Lc=new(window.AudioContext||window.webkitAudioContext)),Lc}static setContext(e){Lc=e}},hh=class extends Lt{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new _n(this.manager);function o(c){i?i(c):console.error(c),s.manager.itemError(e)}a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{let l=c.slice(0);ha.getContext().decodeAudioData(l,function(h){t(h)}).catch(o)}catch(l){o(l)}},n,i)}},Gg=new Ee,Hg=new Ee,Tr=new Ee,uh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new mt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new mt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Tr.copy(e.projectionMatrix);let n=t.eyeSep/2,i=n*t.near/t.focus,s=t.near*Math.tan(Lr*t.fov*.5)/t.zoom,a,o;Hg.elements[12]=-n,Gg.elements[12]=n,a=-s*t.aspect+i,o=s*t.aspect+i,Tr.elements[0]=2*t.near/(o-a),Tr.elements[8]=(o+a)/(o-a),this.cameraL.projectionMatrix.copy(Tr),a=-s*t.aspect-i,o=s*t.aspect-i,Tr.elements[0]=2*t.near/(o-a),Tr.elements[8]=(o+a)/(o-a),this.cameraR.projectionMatrix.copy(Tr)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(Hg),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(Gg)}},tl=class extends mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},nl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Er=new A,ep=new It,nx=new A,Ar=new A,Cr=new A,dh=class extends je{constructor(){super(),this.type="AudioListener",this.context=ha.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new nl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Er,ep,nx),Ar.set(0,0,-1).applyQuaternion(ep),Cr.set(0,1,0).applyQuaternion(ep),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Er.x,n),t.positionY.linearRampToValueAtTime(Er.y,n),t.positionZ.linearRampToValueAtTime(Er.z,n),t.forwardX.linearRampToValueAtTime(Ar.x,n),t.forwardY.linearRampToValueAtTime(Ar.y,n),t.forwardZ.linearRampToValueAtTime(Ar.z,n),t.upX.linearRampToValueAtTime(Cr.x,n),t.upY.linearRampToValueAtTime(Cr.y,n),t.upZ.linearRampToValueAtTime(Cr.z,n)}else t.setPosition(Er.x,Er.y,Er.z),t.setOrientation(Ar.x,Ar.y,Ar.z,Cr.x,Cr.y,Cr.z)}},il=class extends je{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0)return void console.warn("THREE.Audio: Audio is already playing.");if(this.hasPlaybackControl===!1)return void console.warn("THREE.Audio: this Audio has no playback control.");this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl!==!1)return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this;console.warn("THREE.Audio: this Audio has no playback control.")}stop(e=0){if(this.hasPlaybackControl!==!1)return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this;console.warn("THREE.Audio: this Audio has no playback control.")}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl!==!1)return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this;console.warn("THREE.Audio: this Audio has no playback control.")}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl!==!1)return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this;console.warn("THREE.Audio: this Audio has no playback control.")}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Rr=new A,Vg=new It,ix=new A,Ir=new A,ph=class extends il{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Rr,Vg,ix),Ir.set(0,0,1).applyQuaternion(Vg);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Rr.x,n),t.positionY.linearRampToValueAtTime(Rr.y,n),t.positionZ.linearRampToValueAtTime(Rr.z,n),t.orientationX.linearRampToValueAtTime(Ir.x,n),t.orientationY.linearRampToValueAtTime(Ir.y,n),t.orientationZ.linearRampToValueAtTime(Ir.z,n)}else t.setPosition(Rr.x,Rr.y,Rr.z),t.setOrientation(Ir.x,Ir.y,Ir.z)}},mh=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},rl=class{constructor(e,t,n){let i,s,a;switch(this.binding=e,this.valueSize=n,t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){It.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let a=this._workIndex*s;It.multiplyQuaternionsFlat(e,a,e,t,e,n),It.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){let a=1-i;for(let o=0;o!==s;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},_m="\\[\\]\\.:\\/",rx=new RegExp("["+_m+"]","g"),tp="[^"+_m+"]",sx="[^"+_m.replace("\\.","")+"]",ax=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",tp)+/(WCOD+)?/.source.replace("WCOD",sx)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tp)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tp)+"$"),ox=["material","materials","bones","map"],Je=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rx,"")}static parseTrackName(e){let t=ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);ox.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=class{constructor(r,e,t){let n=t||Je.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray],Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=on(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,s=this._bindings,a=s.length,o,c=e.length,l=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],p=d.uuid,m=t[p];if(m===void 0){m=c++,t[p]=m,e.push(d);for(let _=0,f=a;_!==f;++_)s[_].push(new Je(d,n[_],i[_]))}else if(m<l){o=e[m];let _=--l,f=e[_];t[f.uuid]=m,e[m]=f,t[p]=_,e[_]=d;for(let g=0,x=a;g!==x;++g){let v=s[g],y=v[_],S=v[m];v[m]=y,S===void 0&&(S=new Je(d,n[g],i[g])),v[_]=S}}else e[m]!==o&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let c=arguments[a],l=c.uuid,h=t[l];if(h!==void 0&&h>=s){let u=s++,d=e[u];t[d.uuid]=h,e[h]=d,t[l]=u,e[u]=c;for(let p=0,m=i;p!==m;++p){let _=n[p],f=_[u],g=_[h];_[h]=f,_[u]=g}}}this.nCachedObjects_=s}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_,a=e.length;for(let o=0,c=arguments.length;o!==c;++o){let l=arguments[o].uuid,h=t[l];if(h!==void 0)if(delete t[l],h<s){let u=--s,d=e[u],p=--a,m=e[p];t[d.uuid]=h,e[h]=d,t[m.uuid]=u,e[u]=m,e.pop();for(let _=0,f=i;_!==f;++_){let g=n[_],x=g[u],v=g[p];g[h]=x,g[u]=v,g.pop()}}else{let u=--a,d=e[u];u>0&&(t[d.uuid]=h),e[h]=d,e.pop();for(let p=0,m=i;p!==m;++p){let _=n[p];_[h]=_[u],_.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],s=this._bindings;if(i!==void 0)return s[i];let a=this._paths,o=this._parsedPaths,c=this._objects,l=c.length,h=this.nCachedObjects_,u=new Array(l);i=s.length,n[e]=i,a.push(e),o.push(t),s.push(u);for(let d=h,p=c.length;d!==p;++d){let m=c[d];u[d]=new Je(m,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,s=this._parsedPaths,a=this._bindings,o=a.length-1,c=a[o];t[e[o]]=n,a[n]=c,a.pop(),s[n]=s[o],s.pop(),i[n]=i[o],i.pop()}}},sl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,a=s.length,o=new Array(a),c={endingStart:ji,endingEnd:ji};for(let l=0;l!==a;++l){let h=s[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled)return void this._updateWeight(e);let s=this._startTime;if(s!==null){let c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;if(this.blendMode===Iu)for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);else for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(i,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;n!==null&&(t*=n.evaluate(e)[0],e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,a=n===2202;if(e===0)return s===-1||!a||1&~s?i:t-i;if(n===2200){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else{if(!(i<0)){this.time=i;break e}i=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&!(1&~s))return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Xi,i.endingEnd=Xi):(i.endingStart=e?this.zeroSlopeAtStart?Xi:ji:Os,i.endingEnd=t?this.zeroSlopeAtEnd?Xi:ji:Os)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=s,c[0]=t,o[1]=s+e,c[1]=n,this}},lx=new Float32Array(1),gh=class extends cn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==s;++u){let d=i[u],p=d.name,m=h[p];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,p));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;m=new rl(Je.create(n,p,_),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,p),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null,delete o.actionByRoot[(e._localRoot||this._root).uuid],c.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new sa(new Float32Array(2),new Float32Array(2),1,lx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,a=typeof e=="string"?or.findByName(i,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(n=a!==null?a.blendMode:tm),c!==void 0){let u=c.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new sl(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?or.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,s,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let a=s.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let s in n){let a=n[s].actionByRoot[t];a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let i=this._bindingsByRootAndName[t];if(i!==void 0)for(let s in i){let a=i[s];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},vh=class extends Gs{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new Or(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},_h=class r{constructor(e){this.value=e}clone(){return new r(this.value.clone===void 0?this.value:this.value.clone())}},cx=0,xh=class extends cn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:cx++}),this.name="",this.usage=Bs,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let s=Array.isArray(t[n])?t[n]:[t[n]];for(let a=0;a<s.length;a++)this.uniforms.push(s[a].clone())}return this}clone(){return new this.constructor().copy(this)}},yh=class extends Gr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Mh=class{constructor(e,t,n,i,s,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=s,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Wg=new Ee,bh=class{constructor(e,t,n=0,i=1/0){this.ray=new Si(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wg),this}intersectObject(e,t=!0,n=[]){return gp(e,this,n,t),n.sort(jg),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)gp(e[i],this,n,t);return n.sort(jg),n}};function jg(r,e){return r.distance-e.distance}function gp(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)gp(s[a],e,t,!0)}}var Sh=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=hx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function hx(){this._document.hidden===!1&&this.reset()}var wh=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Te(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Th=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Eh=class r{constructor(e,t,n,i){r.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}},Xg=new Q,Ah=class{constructor(e=new Q(1/0,1/0),t=new Q(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xg.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xg).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},qg=new A,Dc=new A,Ps=new A,Ls=new A,np=new A,ux=new A,dx=new A,Ch=class{constructor(e=new A,t=new A){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){qg.subVectors(e,this.start),Dc.subVectors(this.end,this.start);let n=Dc.dot(Dc),i=Dc.dot(qg)/n;return t&&(i=Te(i,0,1)),i}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=ux,n=dx){let i=10000000000000001e-32,s,a,o=this.start,c=e.start,l=this.end,h=e.end;Ps.subVectors(l,o),Ls.subVectors(h,c),np.subVectors(o,c);let u=Ps.dot(Ps),d=Ls.dot(Ls),p=Ls.dot(np);if(u<=i&&d<=i)return t.copy(o),n.copy(c),t.sub(n),t.dot(t);if(u<=i)s=0,a=p/d,a=Te(a,0,1);else{let m=Ps.dot(np);if(d<=i)a=0,s=Te(-m/u,0,1);else{let _=Ps.dot(Ls),f=u*d-_*_;s=f!==0?Te((_*p-m*d)/f,0,1):0,a=(_*s+p)/d,a<0?(a=0,s=Te(-m/u,0,1)):a>1&&(a=1,s=Te((_-m)/u,0,1))}}return t.copy(o).add(Ps.multiplyScalar(s)),n.copy(c).add(Ls.multiplyScalar(a)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Yg=new A,Rh=class extends je{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new Le,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,c=32;a<c;a++,o++){let l=a/c*Math.PI*2,h=o/c*Math.PI*2;i.push(Math.cos(l),Math.sin(l),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new fe(i,3));let s=new Tt({fog:!1,toneMapped:!1});this.cone=new hn(n,s),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Yg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Yg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Vi=new A,Uc=new Ee,ip=new Ee,Ih=class extends hn{constructor(e){let t=ev(e),n=new Le,i=[],s=[];for(let c=0;c<t.length;c++){let l=t[c];l.parent&&l.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(0,0,0),s.push(0,0,0))}n.setAttribute("position",new fe(i,3)),n.setAttribute("color",new fe(s,3)),super(n,new Tt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0})),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new ue(255),o=new ue(65280);this.setColors(a,o)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");ip.copy(this.root.matrixWorld).invert();for(let s=0,a=0;s<t.length;s++){let o=t[s];o.parent&&o.parent.isBone&&(Uc.multiplyMatrices(ip,o.matrixWorld),Vi.setFromMatrixPosition(Uc),i.setXYZ(a,Vi.x,Vi.y,Vi.z),Uc.multiplyMatrices(ip,o.parent.matrixWorld),Vi.setFromMatrixPosition(Uc),i.setXYZ(a+1,Vi.x,Vi.y,Vi.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let n=this.geometry.getAttribute("color");for(let i=0;i<n.count;i+=2)n.setXYZ(i,e.r,e.g,e.b),n.setXYZ(i+1,t.r,t.g,t.b);return n.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function ev(r){let e=[];r.isBone===!0&&e.push(r);for(let t=0;t<r.children.length;t++)e.push(...ev(r.children[t]));return e}var Ph=class extends $e{constructor(e,t,n){super(new ia(t,4,2),new Gn({wireframe:!0,fog:!1,toneMapped:!1})),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},px=new A,Zg=new ue,Jg=new ue,Lh=class extends je{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new er(t);i.rotateY(.5*Math.PI),this.material=new Gn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let s=i.getAttribute("position"),a=new Float32Array(3*s.count);i.setAttribute("color",new Ze(a,3)),this.add(new $e(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Zg.copy(this.light.color),Jg.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let s=n<i/2?Zg:Jg;t.setXYZ(n,s.r,s.g,s.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(px.setFromMatrixPosition(this.light.matrixWorld).negate())}},Dh=class extends hn{constructor(e=10,t=10,n=4473924,i=8947848){n=new ue(n),i=new ue(i);let s=t/2,a=e/t,o=e/2,c=[],l=[];for(let u=0,d=0,p=-o;u<=t;u++,p+=a){c.push(-o,0,p,o,0,p),c.push(p,0,-o,p,0,o);let m=u===s?n:i;m.toArray(l,d),d+=3,m.toArray(l,d),d+=3,m.toArray(l,d),d+=3,m.toArray(l,d),d+=3}let h=new Le;h.setAttribute("position",new fe(c,3)),h.setAttribute("color",new fe(l,3)),super(h,new Tt({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Uh=class extends hn{constructor(e=10,t=16,n=8,i=64,s=4473924,a=8947848){s=new ue(s),a=new ue(a);let o=[],c=[];if(t>1)for(let h=0;h<t;h++){let u=h/t*(2*Math.PI),d=Math.sin(u)*e,p=Math.cos(u)*e;o.push(0,0,0),o.push(d,0,p);let m=1&h?s:a;c.push(m.r,m.g,m.b),c.push(m.r,m.g,m.b)}for(let h=0;h<n;h++){let u=1&h?s:a,d=e-e/n*h;for(let p=0;p<i;p++){let m=p/i*(2*Math.PI),_=Math.sin(m)*d,f=Math.cos(m)*d;o.push(_,0,f),c.push(u.r,u.g,u.b),m=(p+1)/i*(2*Math.PI),_=Math.sin(m)*d,f=Math.cos(m)*d,o.push(_,0,f),c.push(u.r,u.g,u.b)}}let l=new Le;l.setAttribute("position",new fe(o,3)),l.setAttribute("color",new fe(c,3)),super(l,new Tt({vertexColors:!0,toneMapped:!1})),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Kg=new A,Nc=new A,$g=new A,Nh=class extends je{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new Le;i.setAttribute("position",new fe([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let s=new Tt({fog:!1,toneMapped:!1});this.lightPlane=new Vn(i,s),this.add(this.lightPlane),i=new Le,i.setAttribute("position",new fe([0,0,0,0,0,1],3)),this.targetLine=new Vn(i,s),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Kg.setFromMatrixPosition(this.light.matrixWorld),Nc.setFromMatrixPosition(this.light.target.matrixWorld),$g.subVectors(Nc,Kg),this.lightPlane.lookAt(Nc),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Nc),this.targetLine.scale.z=$g.length()}},Oc=new A,ot=new Br,Oh=class extends hn{constructor(e){let t=new Le,n=new Tt({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],s=[],a={};function o(m,_){c(m),c(_)}function c(m){i.push(0,0,0),s.push(0,0,0),a[m]===void 0&&(a[m]=[]),a[m].push(i.length/3-1)}o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4"),t.setAttribute("position",new fe(i,3)),t.setAttribute("color",new fe(s,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let l=new ue(16755200),h=new ue(16711680),u=new ue(43775),d=new ue(16777215),p=new ue(3355443);this.setColors(l,h,u,d,p)}setColors(e,t,n,i,s){let a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,s.r,s.g,s.b),a.setXYZ(41,s.r,s.g,s.b),a.setXYZ(42,s.r,s.g,s.b),a.setXYZ(43,s.r,s.g,s.b),a.setXYZ(44,s.r,s.g,s.b),a.setXYZ(45,s.r,s.g,s.b),a.setXYZ(46,s.r,s.g,s.b),a.setXYZ(47,s.r,s.g,s.b),a.setXYZ(48,s.r,s.g,s.b),a.setXYZ(49,s.r,s.g,s.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n,i;if(ot.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)n=1,i=0;else if(this.camera.coordinateSystem===kn)n=-1,i=1;else{if(this.camera.coordinateSystem!==Dr)throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);n=0,i=1}ct("c",t,e,ot,0,0,n),ct("t",t,e,ot,0,0,i),ct("n1",t,e,ot,-1,-1,n),ct("n2",t,e,ot,1,-1,n),ct("n3",t,e,ot,-1,1,n),ct("n4",t,e,ot,1,1,n),ct("f1",t,e,ot,-1,-1,i),ct("f2",t,e,ot,1,-1,i),ct("f3",t,e,ot,-1,1,i),ct("f4",t,e,ot,1,1,i),ct("u1",t,e,ot,.7,1.1,n),ct("u2",t,e,ot,-.7,1.1,n),ct("u3",t,e,ot,0,2,n),ct("cf1",t,e,ot,-1,0,i),ct("cf2",t,e,ot,1,0,i),ct("cf3",t,e,ot,0,-1,i),ct("cf4",t,e,ot,0,1,i),ct("cn1",t,e,ot,-1,0,n),ct("cn2",t,e,ot,1,0,n),ct("cn3",t,e,ot,0,-1,n),ct("cn4",t,e,ot,0,1,n),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function ct(r,e,t,n,i,s,a){Oc.set(i,s,a).unproject(n);let o=e[r];if(o!==void 0){let c=t.getAttribute("position");for(let l=0,h=o.length;l<h;l++)c.setXYZ(o[l],Oc.x,Oc.y,Oc.z)}}var Fc=new vt,Fh=class extends hn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),s=new Le;s.setIndex(new Ze(n,1)),s.setAttribute("position",new Ze(i,3)),super(s,new Tt({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Fc.setFromObject(this.object),Fc.isEmpty())return;let e=Fc.min,t=Fc.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Bh=class extends hn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Le;i.setIndex(new Ze(n,1)),i.setAttribute("position",new fe([1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],3)),super(i,new Tt({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},zh=class extends Vn{constructor(e,t=1,n=16776960){let i=n,s=new Le;s.setAttribute("position",new fe([1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],3)),s.computeBoundingSphere(),super(s,new Tt({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=new Le;a.setAttribute("position",new fe([1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],3)),a.computeBoundingSphere(),this.add(new $e(a,new Gn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Qg=new A,Bc,rp,kh=class extends je{constructor(e=new A(0,0,1),t=new A(0,0,0),n=1,i=16776960,s=.2*n,a=.2*s){super(),this.type="ArrowHelper",Bc===void 0&&(Bc=new Le,Bc.setAttribute("position",new fe([0,0,0,0,1,0],3)),rp=new Js(.5,1,5,1),rp.translate(0,-.5,0)),this.position.copy(t),this.line=new Vn(Bc,new Tt({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new $e(rp,new Gn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,s,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Qg.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Qg,t)}}setLength(e,t=.2*e,n=.2*t){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Gh=class extends hn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=new Le;n.setAttribute("position",new fe(t,3)),n.setAttribute("color",new fe([1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],3)),super(n,new Tt({vertexColors:!0,toneMapped:!1})),this.type="AxesHelper"}setColors(e,t,n){let i=new ue,s=this.geometry.attributes.color.array;return i.set(e),i.toArray(s,0),i.toArray(s,3),i.set(t),i.toArray(s,6),i.toArray(s,9),i.set(n),i.toArray(s,12),i.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Hh=class{constructor(){this.type="ShapePath",this.color=new ue,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Wr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,s,a){return this.currentPath.bezierCurveTo(e,t,n,i,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(f,g){let x=g.length,v=!1;for(let y=x-1,S=0;S<x;y=S++){let M=g[y],R=g[S],I=R.x-M.x,P=R.y-M.y;if(Math.abs(P)>Number.EPSILON){if(P<0&&(M=g[S],I=-I,R=g[y],P=-P),f.y<M.y||f.y>R.y)continue;if(f.y===M.y){if(f.x===M.x)return!0}else{let L=P*(f.x-M.x)-I*(f.y-M.y);if(L===0)return!0;if(L<0)continue;v=!v}}else{if(f.y!==M.y)continue;if(R.x<=f.x&&f.x<=M.x||M.x<=f.x&&f.x<=R.x)return!0}}return v}let n=gn.isClockWise,i=this.subPaths;if(i.length===0)return[];let s,a,o,c=[];if(i.length===1)return a=i[0],o=new ni,o.curves=a.curves,c.push(o),c;let l=!n(i[0].getPoints());l=e?!l:l;let h=[],u=[],d,p,m=[],_=0;u[_]=void 0,m[_]=[];for(let f=0,g=i.length;f<g;f++)a=i[f],d=a.getPoints(),s=n(d),s=e?!s:s,s?(!l&&u[_]&&_++,u[_]={s:new ni,p:d},u[_].s.curves=a.curves,l&&_++,m[_]=[]):m[_].push({h:a,p:d[0]});if(!u[0])return(function(f){let g=[];for(let x=0,v=f.length;x<v;x++){let y=f[x],S=new ni;S.curves=y.curves,g.push(S)}return g})(i);if(u.length>1){let f=!1,g=0;for(let x=0,v=u.length;x<v;x++)h[x]=[];for(let x=0,v=u.length;x<v;x++){let y=m[x];for(let S=0;S<y.length;S++){let M=y[S],R=!0;for(let I=0;I<u.length;I++)t(M.p,u[I].p)&&(x!==I&&g++,R?(R=!1,h[I].push(M)):f=!0);R&&h[x].push(M)}}g>0&&f===!1&&(m=h)}for(let f=0,g=u.length;f<g;f++){o=u[f].s,c.push(o),p=m[f];for(let x=0,v=p.length;x<v;x++)o.holes.push(p[x].h)}return c}},Vh=class extends cn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){e!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=e):console.warn("THREE.Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function Du(r,e,t,n){let i=(function(s){switch(s){case Xn:case Jh:return{byteLength:1,components:1};case Zr:case Kh:case Jr:return{byteLength:2,components:1};case xl:case yl:return{byteLength:2,components:4};case Pi:case _l:case Xt:return{byteLength:4,components:1};case $h:case Qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return r*e;case Ml:case va:return r*e/i.components*i.byteLength;case 1030:case 1031:return r*e*2/i.components*i.byteLength;case 1022:return r*e*3/i.components*i.byteLength;case qt:case 1033:return r*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}var Wh=class{static contain(e,t){return(function(n,i){let s=n.image&&n.image.width?n.image.width/n.image.height:1;return s>i?(n.repeat.x=1,n.repeat.y=s/i,n.offset.x=0,n.offset.y=(1-n.repeat.y)/2):(n.repeat.x=i/s,n.repeat.y=1,n.offset.x=(1-n.repeat.x)/2,n.offset.y=0),n})(e,t)}static cover(e,t){return(function(n,i){let s=n.image&&n.image.width?n.image.width/n.image.height:1;return s>i?(n.repeat.x=i/s,n.repeat.y=1,n.offset.x=(1-n.repeat.x)/2,n.offset.y=0):(n.repeat.x=1,n.repeat.y=s/i,n.offset.x=0,n.offset.y=(1-n.repeat.y)/2),n})(e,t)}static fill(e){return(function(t){return t.repeat.x=1,t.repeat.y=1,t.offset.x=0,t.offset.y=0,t})(e)}static getByteLength(e,t,n,i){return Du(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function wv(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function mx(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(r.bindBuffer(o,s),l.length===0)r.bufferSubData(o,0,c);else{l.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];r.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var Ue={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},de={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},qn={basic:{uniforms:Gt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:Gt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ue(0)}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:Gt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:Gt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:Gt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new ue(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:Gt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:Gt([de.points,de.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:Gt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:Gt([de.common,de.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:Gt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:Gt([de.sprite,de.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distanceRGBA:{uniforms:Gt([de.common,de.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distanceRGBA_vert,fragmentShader:Ue.distanceRGBA_frag},shadow:{uniforms:Gt([de.lights,de.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};qn.physical={uniforms:Gt([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};var Uu={r:0,b:0,g:0},Qr=new $t,fx=new Ee;function gx(r,e,t,n,i,s,a){let o=new ue(0),c,l,h=s===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function _(f,g){f.getRGB(Uu,pm(r)),n.buffers.color.setClear(Uu.r,Uu.g,Uu.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,_(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,_(o,h)},render:function(f){let g=!1,x=m(f);x===null?_(o,h):x&&x.isColor&&(_(x,1),g=!0);let v=r.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,g){let x=m(g);x&&(x.isCubeTexture||x.mapping===pa)?(l===void 0&&(l=new $e(new Hn(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:$r(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,y,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),Qr.copy(g.backgroundRotation),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(Qr)),l.material.toneMapped=Ve.getTransfer(x.colorSpace)!==Ke,u===x&&d===x.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new $e(new vn(2,2),new kt({name:"BackgroundMaterial",uniforms:$r(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(x.colorSpace)!==Ke,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function vx(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=l(null),s=i,a=!1;function o(g){return r.bindVertexArray(g)}function c(g){return r.deleteVertexArray(g)}function l(g){let x=[],v=[],y=[];for(let S=0;S<t;S++)x[S]=0,v[S]=0,y[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:v,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let x=0,v=g.length;x<v;x++)g[x]=0}function u(g){d(g,0)}function d(g,x){let v=s.newAttributes,y=s.enabledAttributes,S=s.attributeDivisors;v[g]=1,y[g]===0&&(r.enableVertexAttribArray(g),y[g]=1),S[g]!==x&&(r.vertexAttribDivisor(g,x),S[g]=x)}function p(){let g=s.newAttributes,x=s.enabledAttributes;for(let v=0,y=x.length;v<y;v++)x[v]!==g[v]&&(r.disableVertexAttribArray(v),x[v]=0)}function m(g,x,v,y,S,M,R){R===!0?r.vertexAttribIPointer(g,x,v,S,M):r.vertexAttribPointer(g,x,v,y,S,M)}function _(){f(),a=!0,s!==i&&(s=i,o(s.object))}function f(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(g,x,v,y,S){let M=!1,R=(function(I,P,L){let z=L.wireframe===!0,N=n[I.id];N===void 0&&(N={},n[I.id]=N);let J=N[P.id];J===void 0&&(J={},N[P.id]=J);let G=J[z];return G===void 0&&(G=l(r.createVertexArray()),J[z]=G),G})(y,v,x);s!==R&&(s=R,o(s.object)),M=(function(I,P,L,z){let N=s.attributes,J=P.attributes,G=0,Y=L.getAttributes();for(let j in Y)if(Y[j].location>=0){let re=N[j],W=J[j];if(W===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),re===void 0||re.attribute!==W||W&&re.data!==W.data)return!0;G++}return s.attributesNum!==G||s.index!==z})(g,y,v,S),M&&(function(I,P,L,z){let N={},J=P.attributes,G=0,Y=L.getAttributes();for(let j in Y)if(Y[j].location>=0){let re=J[j];re===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(re=I.instanceColor));let W={};W.attribute=re,re&&re.data&&(W.data=re.data),N[j]=W,G++}s.attributes=N,s.attributesNum=G,s.index=z})(g,y,v,S),S!==null&&e.update(S,r.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(I,P,L,z){h();let N=z.attributes,J=L.getAttributes(),G=P.defaultAttributeValues;for(let Y in J){let j=J[Y];if(j.location>=0){let re=N[Y];if(re===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(re=I.instanceColor)),re!==void 0){let W=re.normalized,se=re.itemSize,q=e.get(re);if(q===void 0)continue;let ne=q.buffer,he=q.type,$=q.bytesPerElement,ie=he===r.INT||he===r.UNSIGNED_INT||re.gpuType===_l;if(re.isInterleavedBufferAttribute){let te=re.data,ve=te.stride,ce=re.offset;if(te.isInstancedInterleavedBuffer){for(let T=0;T<j.locationSize;T++)d(j.location+T,te.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let T=0;T<j.locationSize;T++)u(j.location+T);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let T=0;T<j.locationSize;T++)m(j.location+T,se/j.locationSize,he,W,ve*$,(ce+se/j.locationSize*T)*$,ie)}else{if(re.isInstancedBufferAttribute){for(let te=0;te<j.locationSize;te++)d(j.location+te,re.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let te=0;te<j.locationSize;te++)u(j.location+te);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let te=0;te<j.locationSize;te++)m(j.location+te,se/j.locationSize,he,W,se*$,se/j.locationSize*te*$,ie)}}else if(G!==void 0){let W=G[Y];if(W!==void 0)switch(W.length){case 2:r.vertexAttrib2fv(j.location,W);break;case 3:r.vertexAttrib3fv(j.location,W);break;case 4:r.vertexAttrib4fv(j.location,W);break;default:r.vertexAttrib1fv(j.location,W)}}}}p()})(g,x,v,y),S!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:_,resetDefaultState:f,dispose:function(){_();for(let g in n){let x=n[g];for(let v in x){let y=x[v];for(let S in y)c(y[S].object),delete y[S];delete x[v]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let x=n[g.id];for(let v in x){let y=x[v];for(let S in y)c(y[S].object),delete y[S];delete x[v]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let x in n){let v=n[x];if(v[g.id]===void 0)continue;let y=v[g.id];for(let S in y)c(y[S].object),delete y[S];delete v[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function _x(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,n,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)i(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];t.update(h,n,1)}}}function xx(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===qt||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Jr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Xn&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Xt&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function yx(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Un,o=new Ie,c={value:null,needsUpdate:!1};function l(h,u,d,p){let m=h!==null?h.length:0,_=null;if(m!==0){if(_=c.value,p!==!0||_===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(_===null||_.length<f)&&(_=new Float32Array(f));for(let x=0,v=d;x!==m;++x,v+=4)a.copy(h[x]).applyMatrix4(g,o),a.normal.toArray(_,v),_[v+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,_}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,_=h.clipShadows,f=r.get(h);if(!i||p===null||p.length===0||s&&!_)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=s?0:n,x=4*g,v=f.clippingState||null;c.value=v,v=l(p,u,x,d);for(let y=0;y!==x;++y)v[y]=t[y];f.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function Mx(r){let e=new WeakMap;function t(i,s){return s===fl?i.mapping=Ii:s===gl&&(i.mapping=cr),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===fl||s===gl){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new eo(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var tv=[.125,.215,.35,.446,.526,.582],Al=20,xm=new ii,nv=new ue,ym=null,Mm=0,bm=0,Sm=!1,ts=(1+Math.sqrt(5))/2,_a=1/ts,iv=[new A(-ts,_a,0),new A(ts,_a,0),new A(-_a,0,ts),new A(_a,0,ts),new A(0,ts,-_a),new A(0,ts,_a),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],bx=new A,Rl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=bx}=s;ym=this._renderer.getRenderTarget(),Mm=this._renderer.getActiveCubeFace(),bm=this._renderer.getActiveMipmapLevel(),Sm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=av(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ym,Mm,bm),this._renderer.xr.enabled=Sm,e.scissorTest=!1,Nu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ii||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ym=this._renderer.getRenderTarget(),Mm=this._renderer.getActiveCubeFace(),bm=this._renderer.getActiveMipmapLevel(),Sm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:Jr,format:qt,colorSpace:Zi,depthBuffer:!1},i=rv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rv(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+tv.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let m=1/p;d>a-4?m=tv[d-a+4-1]:d===0&&(m=0),l.push(m);let _=1/(p-2),f=-_,g=1+_,x=[f,f,g,f,g,g,f,f,g,g,f,g],v=6,y=6,S=3,M=2,R=1,I=new Float32Array(S*y*v),P=new Float32Array(M*y*v),L=new Float32Array(R*y*v);for(let N=0;N<v;N++){let J=N%3*2/3-1,G=N>2?0:-1,Y=[J,G,0,J+2/3,G,0,J+2/3,G+1,0,J,G,0,J+2/3,G+1,0,J,G+1,0];I.set(Y,S*y*N),P.set(x,M*y*N);let j=[N,N,N,N,N,N];L.set(j,R*y*N)}let z=new Le;z.setAttribute("position",new Ze(I,S)),z.setAttribute("uv",new Ze(P,M)),z.setAttribute("faceIndex",new Ze(L,R)),o.push(z),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(Al),h=new A(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:Al,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,xm)}_sceneToCubeUV(e,t,n,i,s){let a=new mt(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(nv),l.toneMapping=ri,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null));let d=new Gn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),p=new $e(new Hn,d),m=!1,_=e.background;_?_.isColor&&(d.color.copy(_),e.background=null,m=!0):(d.color.copy(nv),m=!0);for(let f=0;f<6;f++){let g=f%3;g===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[f],s.y,s.z)):g===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[f]));let x=this._cubeSize;Nu(i,g*x,f>2?x:0,x,x),l.setRenderTarget(i),m&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ii||e.mapping===cr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=av()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sv());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Nu(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,xm)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=iv[(i-s-1)%iv.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new $e(this._lodPlanes[i],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,m=s/p,_=isFinite(s)?1+Math.floor(3*m):Al;_>Al&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let f=[],g=0;for(let y=0;y<Al;++y){let S=y/m,M=Math.exp(-S*S/2);f.push(M),y===0?g+=M:y<_&&(g+=2*M)}for(let y=0;y<f.length;y++)f[y]=f[y]/g;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;let v=this._sizeLods[i];Nu(t,3*v*(i>x-4?i-x+4:0),4*(this._cubeSize-v),3*v,2*v),c.setRenderTarget(t),c.render(h,xm)}};function rv(r,e,t){let n=new Yt(r,e,t);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nu(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function sv(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function av(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Dm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Sx(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===fl||s===gl,o=s===Ii||s===cr;if(a||o){let c=e.get(i),l=c!==void 0?c.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==l)return t===null&&(t=new Rl(r)),c=a?t.fromEquirectangular(i,c):t.fromCubemap(i,c),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),c.texture;if(c!==void 0)return c.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Rl(r)),c=a?t.fromEquirectangular(i):t.fromCubemap(i),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),i.addEventListener("dispose",n),c.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function wx(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ks("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Tx(r,e,t,n){let i={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete i[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let _=h.array;d=h.version;for(let f=0,g=_.length;f<g;f+=3){let x=_[f+0],v=_[f+1],y=_[f+2];l.push(x,v,v,y,y,x)}}else{if(u===void 0)return;{let _=u.array;d=u.version;for(let f=0,g=_.length/3-1;f<g;f+=3){let x=f+0,v=f+1,y=f+2;l.push(x,v,v,y,y,x)}}}let p=new(um(l)?Vs:Hs)(l,1);p.version=d;let m=s.get(c);m&&e.remove(m),s.set(c,p)}return{get:function(c,l){return i[l.id]===!0||(l.addEventListener("dispose",a),i[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Ex(r,e,t){let n,i,s;function a(o,c,l){l!==0&&(r.drawElementsInstanced(n,c,i,o*s,l),t.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,c){r.drawElements(n,c,i,o*s),t.update(c,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,i,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,c,0,i,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,n,1)}}}function Ax(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Cx(r,e,t){let n=new WeakMap,i=new We;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==h){let I=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),m===!0&&(x=3);let v=a.attributes.position.count*x,y=1;v>e.maxTextureSize&&(y=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*y*4*h),M=new Nr(S,v,y,h);M.type=Xt,M.needsUpdate=!0;let R=4*x;for(let P=0;P<h;P++){let L=_[P],z=f[P],N=g[P],J=v*y*4*P;for(let G=0;G<L.count;G++){let Y=G*R;d===!0&&(i.fromBufferAttribute(L,G),S[J+Y+0]=i.x,S[J+Y+1]=i.y,S[J+Y+2]=i.z,S[J+Y+3]=0),p===!0&&(i.fromBufferAttribute(z,G),S[J+Y+4]=i.x,S[J+Y+5]=i.y,S[J+Y+6]=i.z,S[J+Y+7]=0),m===!0&&(i.fromBufferAttribute(N,G),S[J+Y+8]=i.x,S[J+Y+9]=i.y,S[J+Y+10]=i.z,S[J+Y+11]=N.itemSize===4?i.w:1)}}u={count:h,texture:M,size:new Q(v,y)},n.set(a,u),a.addEventListener("dispose",I)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function Rx(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return l},dispose:function(){i=new WeakMap}}}var Tv=new ht,ov=new qs(1,1),Ev=new Nr,Av=new Or,Cv=new Ji,lv=[],cv=[],hv=new Float32Array(16),uv=new Float32Array(9),dv=new Float32Array(4);function ya(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=lv[i];if(s===void 0&&(s=new Float32Array(i),lv[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function xt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function yt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Fu(r,e){let t=cv[e];t===void 0&&(t=new Int32Array(e),cv[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Ix(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Px(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;r.uniform2fv(this.addr,e),yt(t,e)}}function Lx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;r.uniform3fv(this.addr,e),yt(t,e)}}function Dx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;r.uniform4fv(this.addr,e),yt(t,e)}}function Ux(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;dv.set(n),r.uniformMatrix2fv(this.addr,!1,dv),yt(t,n)}}function Nx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;uv.set(n),r.uniformMatrix3fv(this.addr,!1,uv),yt(t,n)}}function Ox(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;hv.set(n),r.uniformMatrix4fv(this.addr,!1,hv),yt(t,n)}}function Fx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Bx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;r.uniform2iv(this.addr,e),yt(t,e)}}function zx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;r.uniform3iv(this.addr,e),yt(t,e)}}function kx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;r.uniform4iv(this.addr,e),yt(t,e)}}function Gx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Hx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;r.uniform2uiv(this.addr,e),yt(t,e)}}function Vx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;r.uniform3uiv(this.addr,e),yt(t,e)}}function Wx(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;r.uniform4uiv(this.addr,e),yt(t,e)}}function jx(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(ov.compareFunction=Pu,s=ov):s=Tv,t.setTexture2D(e||s,i)}function Xx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Av,i)}function qx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Cv,i)}function Yx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ev,i)}function Zx(r,e){r.uniform1fv(this.addr,e)}function Jx(r,e){let t=ya(e,this.size,2);r.uniform2fv(this.addr,t)}function Kx(r,e){let t=ya(e,this.size,3);r.uniform3fv(this.addr,t)}function $x(r,e){let t=ya(e,this.size,4);r.uniform4fv(this.addr,t)}function Qx(r,e){let t=ya(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function ey(r,e){let t=ya(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function ty(r,e){let t=ya(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ny(r,e){r.uniform1iv(this.addr,e)}function iy(r,e){r.uniform2iv(this.addr,e)}function ry(r,e){r.uniform3iv(this.addr,e)}function sy(r,e){r.uniform4iv(this.addr,e)}function ay(r,e){r.uniform1uiv(this.addr,e)}function oy(r,e){r.uniform2uiv(this.addr,e)}function ly(r,e){r.uniform3uiv(this.addr,e)}function cy(r,e){r.uniform4uiv(this.addr,e)}function hy(r,e,t){let n=this.cache,i=e.length,s=Fu(t,i);xt(n,s)||(r.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Tv,s[a])}function uy(r,e,t){let n=this.cache,i=e.length,s=Fu(t,i);xt(n,s)||(r.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Av,s[a])}function dy(r,e,t){let n=this.cache,i=e.length,s=Fu(t,i);xt(n,s)||(r.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Cv,s[a])}function py(r,e,t){let n=this.cache,i=e.length,s=Fu(t,i);xt(n,s)||(r.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Ev,s[a])}var Tm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Ix;case 35664:return Px;case 35665:return Lx;case 35666:return Dx;case 35674:return Ux;case 35675:return Nx;case 35676:return Ox;case 5124:case 35670:return Fx;case 35667:case 35671:return Bx;case 35668:case 35672:return zx;case 35669:case 35673:return kx;case 5125:return Gx;case 36294:return Hx;case 36295:return Vx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Yx}})(t.type)}},Em=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return Zx;case 35664:return Jx;case 35665:return Kx;case 35666:return $x;case 35674:return Qx;case 35675:return ey;case 35676:return ty;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return ry;case 35669:case 35673:return sy;case 5125:return ay;case 36294:return oy;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}})(t.type)}},Am=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},wm=/(\w+)(\])?(\[|\.)?/g;function pv(r,e){r.seq.push(e),r.map[e.id]=e}function my(r,e,t){let n=r.name,i=n.length;for(wm.lastIndex=0;;){let s=wm.exec(n),a=wm.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===i){pv(t,l===void 0?new Tm(o,r,e):new Em(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Am(o),pv(t,h)),t=h}}}var xa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);my(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function mv(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var fy=0,fv=new Ie;function gv(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=(r.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function gy(r,e){let t=(function(n){Ve._getMatrix(fv,Ve.workingColorSpace,n);let i=`mat3( ${fv.elements.map(s=>s.toFixed(4))} )`;switch(Ve.getTransfer(n)){case Fs:return[i,"LinearTransferOETF"];case Ke:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vy(r,e){let t;switch(e){case Vp:t="Linear";break;case Wp:t="Reinhard";break;case jp:t="Cineon";break;case Xp:t="ACESFilmic";break;case Yp:t="AgX";break;case Zp:t="Neutral";break;case qp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ou=new A;function _y(){return Ve.getLuminanceCoefficients(Ou),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ou.x.toFixed(4)}, ${Ou.y.toFixed(4)}, ${Ou.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cl(r){return r!==""}function vv(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _v(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cm(r){return r.replace(xy,My)}var yy=new Map;function My(r,e){let t=Ue[e];if(t===void 0){let n=yy.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Cm(t)}var by=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xv(r){return r.replace(by,Sy)}function Sy(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function yv(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function wy(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(z){let N="SHADOWMAP_TYPE_BASIC";return z.shadowMapType===Xh?N="SHADOWMAP_TYPE_PCF":z.shadowMapType===al?N="SHADOWMAP_TYPE_PCF_SOFT":z.shadowMapType===jn&&(N="SHADOWMAP_TYPE_VSM"),N})(t),l=(function(z){let N="ENVMAP_TYPE_CUBE";if(z.envMap)switch(z.envMapMode){case Ii:case cr:N="ENVMAP_TYPE_CUBE";break;case pa:N="ENVMAP_TYPE_CUBE_UV"}return N})(t),h=(function(z){let N="ENVMAP_MODE_REFLECTION";return z.envMap&&z.envMapMode===cr&&(N="ENVMAP_MODE_REFRACTION"),N})(t),u=(function(z){let N="ENVMAP_BLENDING_NONE";if(z.envMap)switch(z.combine){case kp:N="ENVMAP_BLENDING_MULTIPLY";break;case Gp:N="ENVMAP_BLENDING_MIX";break;case Hp:N="ENVMAP_BLENDING_ADD"}return N})(t),d=(function(z){let N=z.envMapCubeUVHeight;if(N===null)return null;let J=Math.log2(N)-2,G=1/N;return{texelWidth:1/(3*Math.max(Math.pow(2,J),112)),texelHeight:G,maxMip:J}})(t),p=(function(z){return[z.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",z.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cl).join(`
`)})(t),m=(function(z){let N=[];for(let J in z){let G=z[J];G!==!1&&N.push("#define "+J+" "+G)}return N.join(`
`)})(s),_=i.createProgram(),f,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Cl).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Cl).join(`
`),g.length>0&&(g+=`
`)):(f=[yv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cl).join(`
`),g=[yv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?Ue.tonemapping_pars_fragment:"",t.toneMapping!==ri?vy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,gy("linearToOutputTexel",t.outputColorSpace),_y(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cl).join(`
`)),a=Cm(a),a=vv(a,t),a=_v(a,t),o=Cm(o),o=vv(o,t),o=_v(o,t),a=xv(a),o=xv(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+f+a,y=x+g+o,S=mv(i,i.VERTEX_SHADER,v),M=mv(i,i.FRAGMENT_SHADER,y);function R(z){if(r.debug.checkShaderErrors){let N=i.getProgramInfoLog(_)||"",J=i.getShaderInfoLog(S)||"",G=i.getShaderInfoLog(M)||"",Y=N.trim(),j=J.trim(),re=G.trim(),W=!0,se=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,S,M);else{let q=gv(i,S,"vertex"),ne=gv(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+Y+`
`+q+`
`+ne)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):j!==""&&re!==""||(se=!1);se&&(z.diagnostics={runnable:W,programLog:Y,vertexShader:{log:j,prefix:f},fragmentShader:{log:re,prefix:g}})}i.deleteShader(S),i.deleteShader(M),I=new xa(i,_),P=(function(N,J){let G={},Y=N.getProgramParameter(J,N.ACTIVE_ATTRIBUTES);for(let j=0;j<Y;j++){let re=N.getActiveAttrib(J,j),W=re.name,se=1;re.type===N.FLOAT_MAT2&&(se=2),re.type===N.FLOAT_MAT3&&(se=3),re.type===N.FLOAT_MAT4&&(se=4),G[W]={type:re.type,location:N.getAttribLocation(J,W),locationSize:se}}return G})(i,_)}let I,P;i.attachShader(_,S),i.attachShader(_,M),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_),this.getUniforms=function(){return I===void 0&&R(this),I},this.getAttributes=function(){return P===void 0&&R(this),P};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(_,37297)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=M,this}var Ty=0,Rm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Im(e),t.set(e,n)),n}},Im=class{constructor(e){this.id=Ty++,this.code=e,this.usedTimes=0}};function Ey(r,e,t,n,i,s,a){let o=new Fr,c=new Rm,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,x,v,y){let S=v.fog,M=y.geometry,R=f.isMeshStandardMaterial?v.environment:null,I=(f.isMeshStandardMaterial?t:e).get(f.envMap||R),P=I&&I.mapping===pa?I.image.height:null,L=m[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let z=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,N=z!==void 0?z.length:0,J,G,Y,j,re=0;if(M.morphAttributes.position!==void 0&&(re=1),M.morphAttributes.normal!==void 0&&(re=2),M.morphAttributes.color!==void 0&&(re=3),L){let Nt=qn[L];J=Nt.vertexShader,G=Nt.fragmentShader}else J=f.vertexShader,G=f.fragmentShader,c.update(f),Y=c.getVertexShaderID(f),j=c.getFragmentShaderID(f);let W=r.getRenderTarget(),se=r.state.buffers.depth.getReversed(),q=y.isInstancedMesh===!0,ne=y.isBatchedMesh===!0,he=!!f.map,$=!!f.matcap,ie=!!I,te=!!f.aoMap,ve=!!f.lightMap,ce=!!f.bumpMap,T=!!f.normalMap,w=!!f.displacementMap,B=!!f.emissiveMap,U=!!f.metalnessMap,b=!!f.roughnessMap,C=f.anisotropy>0,O=f.clearcoat>0,D=f.dispersion>0,Z=f.iridescence>0,k=f.sheen>0,H=f.transmission>0,oe=C&&!!f.anisotropyMap,pe=O&&!!f.clearcoatMap,le=O&&!!f.clearcoatNormalMap,_e=O&&!!f.clearcoatRoughnessMap,Me=Z&&!!f.iridescenceMap,Se=Z&&!!f.iridescenceThicknessMap,Be=k&&!!f.sheenColorMap,Xe=k&&!!f.sheenRoughnessMap,qe=!!f.specularMap,me=!!f.specularColorMap,we=!!f.specularIntensityMap,Fe=H&&!!f.transmissionMap,Ut=H&&!!f.thicknessMap,ye=!!f.gradientMap,Ye=!!f.alphaMap,ze=f.alphaTest>0,bn=!!f.alphaHash,li=!!f.extensions,F=ri;f.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(F=r.toneMapping));let bt={shaderID:L,shaderType:f.type,shaderName:f.name,vertexShader:J,fragmentShader:G,defines:f.defines,customVertexShaderID:Y,customFragmentShaderID:j,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:ne,batchingColor:ne&&y._colorsTexture!==null,instancing:q,instancingColor:q&&y.instanceColor!==null,instancingMorph:q&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:W===null?r.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Zi,alphaToCoverage:!!f.alphaToCoverage,map:he,matcap:$,envMap:ie,envMapMode:ie&&I.mapping,envMapCubeUVHeight:P,aoMap:te,lightMap:ve,bumpMap:ce,normalMap:T,displacementMap:d&&w,emissiveMap:B,normalMapObjectSpace:T&&f.normalMapType===im,normalMapTangentSpace:T&&f.normalMapType===nm,metalnessMap:U,roughnessMap:b,anisotropy:C,anisotropyMap:oe,clearcoat:O,clearcoatMap:pe,clearcoatNormalMap:le,clearcoatRoughnessMap:_e,dispersion:D,iridescence:Z,iridescenceMap:Me,iridescenceThicknessMap:Se,sheen:k,sheenColorMap:Be,sheenRoughnessMap:Xe,specularMap:qe,specularColorMap:me,specularIntensityMap:we,transmission:H,transmissionMap:Fe,thicknessMap:Ut,gradientMap:ye,opaque:f.transparent===!1&&f.blending===ua&&f.alphaToCoverage===!1,alphaMap:Ye,alphaTest:ze,alphaHash:bn,combine:f.combine,mapUv:he&&_(f.map.channel),aoMapUv:te&&_(f.aoMap.channel),lightMapUv:ve&&_(f.lightMap.channel),bumpMapUv:ce&&_(f.bumpMap.channel),normalMapUv:T&&_(f.normalMap.channel),displacementMapUv:w&&_(f.displacementMap.channel),emissiveMapUv:B&&_(f.emissiveMap.channel),metalnessMapUv:U&&_(f.metalnessMap.channel),roughnessMapUv:b&&_(f.roughnessMap.channel),anisotropyMapUv:oe&&_(f.anisotropyMap.channel),clearcoatMapUv:pe&&_(f.clearcoatMap.channel),clearcoatNormalMapUv:le&&_(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&_(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&_(f.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&_(f.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&_(f.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&_(f.sheenRoughnessMap.channel),specularMapUv:qe&&_(f.specularMap.channel),specularColorMapUv:me&&_(f.specularColorMap.channel),specularIntensityMapUv:we&&_(f.specularIntensityMap.channel),transmissionMapUv:Fe&&_(f.transmissionMap.channel),thicknessMapUv:Ut&&_(f.thicknessMap.channel),alphaMapUv:Ye&&_(f.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(T||C),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!M.attributes.uv&&(he||Ye),fog:!!S,useFog:f.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:y.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:re,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&x.length>0,shadowMapType:r.shadowMap.type,toneMapping:F,decodeVideoTexture:he&&f.map.isVideoTexture===!0&&Ve.getTransfer(f.map.colorSpace)===Ke,decodeVideoTextureEmissive:B&&f.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(f.emissiveMap.colorSpace)===Ke,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===tn,flipSided:f.side===en,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:li&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(li&&f.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let x in f.defines)g.push(x),g.push(f.defines[x]);return f.isRawShaderMaterial===!1&&((function(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)})(g,f),(function(x,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),x.push(o.mask)})(g,f),g.push(r.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],x;if(g){let v=qn[g];x=mm.clone(v.uniforms)}else x=f.uniforms;return x},acquireProgram:function(f,g){let x;for(let v=0,y=h.length;v<y;v++){let S=h[v];if(S.cacheKey===g){x=S,++x.usedTimes;break}}return x===void 0&&(x=new wy(r,g,f,s),h.push(x)),x},releaseProgram:function(f){if(--f.usedTimes===0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function Ay(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Cy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Mv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function bv(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,c,l,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.unshift(d):c.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Cy),n.length>1&&n.sort(o||Mv),i.length>1&&i.sort(o||Mv)}}}function Ry(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new bv,r.set(e,[i])):t>=n.length?(i=new bv,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Iy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new ue};break;case"SpotLight":t={position:new A,direction:new A,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":t={color:new ue,position:new A,halfWidth:new A,halfHeight:new A}}return r[e.id]=t,t}}}var Py=0;function Ly(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Dy(r){let e=new Iy,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new A);let i=new A,s=new Ee,a=new Ee;return{setup:function(o){let c=0,l=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let u=0,d=0,p=0,m=0,_=0,f=0,g=0,x=0,v=0,y=0,S=0;o.sort(Ly);for(let R=0,I=o.length;R<I;R++){let P=o[R],L=P.color,z=P.intensity,N=P.distance,J=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=L.r*z,l+=L.g*z,h+=L.b*z;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],z);S++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,j=t.get(P);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,n.directionalShadow[u]=j,n.directionalShadowMap[u]=J,n.directionalShadowMatrix[u]=P.shadow.matrix,f++}n.directional[u]=G,u++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(L).multiplyScalar(z),G.distance=N,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[p]=G;let Y=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,Y.updateMatrices(P),P.castShadow&&y++),n.spotLightMatrix[p]=Y.matrix,P.castShadow){let j=t.get(P);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,n.spotShadow[p]=j,n.spotShadowMap[p]=J,x++}p++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(L).multiplyScalar(z),G.halfWidth.set(.5*P.width,0,0),G.halfHeight.set(0,.5*P.height,0),n.rectArea[m]=G,m++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let Y=P.shadow,j=t.get(P);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,j.shadowCameraNear=Y.camera.near,j.shadowCameraFar=Y.camera.far,n.pointShadow[d]=j,n.pointShadowMap[d]=J,n.pointShadowMatrix[d]=P.shadow.matrix,g++}n.point[d]=G,d++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(z),G.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[_]=G,_++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;let M=n.hash;M.directionalLength===u&&M.pointLength===d&&M.spotLength===p&&M.rectAreaLength===m&&M.hemiLength===_&&M.numDirectionalShadows===f&&M.numPointShadows===g&&M.numSpotShadows===x&&M.numSpotMaps===v&&M.numLightProbes===S||(n.directional.length=u,n.spot.length=p,n.rectArea.length=m,n.point.length=d,n.hemi.length=_,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=x+v-y,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=S,M.directionalLength=u,M.pointLength=d,M.spotLength=p,M.rectAreaLength=m,M.hemiLength=_,M.numDirectionalShadows=f,M.numPointShadows=g,M.numSpotShadows=x,M.numSpotMaps=v,M.numLightProbes=S,n.version=Py++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,m=c.matrixWorldInverse;for(let _=0,f=o.length;_<f;_++){let g=o[_];if(g.isDirectionalLight){let x=n.directional[l];x.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),l++}else if(g.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let x=n.rectArea[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(g.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(m),p++}}},state:n}}function Sv(r){let e=new Dy(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Uy(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Sv(r),e.set(t,[s])):n>=i.length?(s=new Sv(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}function Ny(r,e,t){let n=new Ti,i=new Q,s=new Q,a=new We,o=new nr({depthPacking:El}),c=new ra,l={},h=t.maxTextureSize,u={[Ci]:en,[en]:Ci,[tn]:tn},d=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Le;m.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $e(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let g=this.type;function x(M,R){let I=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Yt(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(R,null,I,d,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(R,null,I,p,_,null)}function v(M,R,I,P){let L=null,z=I.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(z!==void 0)L=z;else if(L=I.isPointLight===!0?c:o,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=L.uuid,J=R.uuid,G=l[N];G===void 0&&(G={},l[N]=G);let Y=G[J];Y===void 0&&(Y=L.clone(),G[J]=Y,R.addEventListener("dispose",S)),L=Y}return L.visible=R.visible,L.wireframe=R.wireframe,L.side=P===jn?R.shadowSide!==null?R.shadowSide:R.side:R.shadowSide!==null?R.shadowSide:u[R.side],L.alphaMap=R.alphaMap,L.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,L.map=R.map,L.clipShadows=R.clipShadows,L.clippingPlanes=R.clippingPlanes,L.clipIntersection=R.clipIntersection,L.displacementMap=R.displacementMap,L.displacementScale=R.displacementScale,L.displacementBias=R.displacementBias,L.wireframeLinewidth=R.wireframeLinewidth,L.linewidth=R.linewidth,I.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(r.properties.get(L).light=I),L}function y(M,R,I,P,L){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===jn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,M.matrixWorld);let N=e.update(M),J=M.material;if(Array.isArray(J)){let G=N.groups;for(let Y=0,j=G.length;Y<j;Y++){let re=G[Y],W=J[re.materialIndex];if(W&&W.visible){let se=v(M,W,P,L);M.onBeforeShadow(r,M,R,I,N,se,re),r.renderBufferDirect(I,null,N,se,M,re),M.onAfterShadow(r,M,R,I,N,se,re)}}}else if(J.visible){let G=v(M,J,P,L);M.onBeforeShadow(r,M,R,I,N,G,null),r.renderBufferDirect(I,null,N,G,M,null),M.onAfterShadow(r,M,R,I,N,G,null)}}let z=M.children;for(let N=0,J=z.length;N<J;N++)y(z[N],R,I,P,L)}function S(M){M.target.removeEventListener("dispose",S);for(let R in l){let I=l[R],P=M.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}this.render=function(M,R,I){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;let P=r.getRenderTarget(),L=r.getActiveCubeFace(),z=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Ri),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let J=g!==jn&&this.type===jn,G=g===jn&&this.type!==jn;for(let Y=0,j=M.length;Y<j;Y++){let re=M[Y],W=re.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let se=W.getFrameExtents();if(i.multiply(se),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/se.x),i.x=s.x*se.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/se.y),i.y=s.y*se.y,W.mapSize.y=s.y)),W.map===null||J===!0||G===!0){let ne=this.type!==jn?{minFilter:Pt,magFilter:Pt}:{};W.map!==null&&W.map.dispose(),W.map=new Yt(i.x,i.y,ne),W.map.texture.name=re.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();let q=W.getViewportCount();for(let ne=0;ne<q;ne++){let he=W.getViewport(ne);a.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),N.viewport(a),W.updateMatrices(re,ne),n=W.getFrustum(),y(R,I,W.camera,re,this.type)}W.isPointLightShadow!==!0&&this.type===jn&&x(W,I),W.needsUpdate=!1}g=this.type,f.needsUpdate=!1,r.setRenderTarget(P,L,z)}}var Oy={[ol]:ll,[cl]:dl,[hl]:pl,[da]:ul,[ll]:ol,[dl]:cl,[pl]:hl,[ul]:da};function Fy(r,e){let t=new function(){let b=!1,C=new We,O=null,D=new We(0,0,0,0);return{setMask:function(Z){O===Z||b||(r.colorMask(Z,Z,Z,Z),O=Z)},setLocked:function(Z){b=Z},setClear:function(Z,k,H,oe,pe){pe===!0&&(Z*=oe,k*=oe,H*=oe),C.set(Z,k,H,oe),D.equals(C)===!1&&(r.clearColor(Z,k,H,oe),D.copy(C))},reset:function(){b=!1,O=null,D.set(-1,0,0,0)}}},n=new function(){let b=!1,C=!1,O=null,D=null,Z=null;return{setReversed:function(k){if(C!==k){let H=e.get("EXT_clip_control");k?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT),C=k;let oe=Z;Z=null,this.setClear(oe)}},getReversed:function(){return C},setTest:function(k){k?ie(r.DEPTH_TEST):te(r.DEPTH_TEST)},setMask:function(k){O===k||b||(r.depthMask(k),O=k)},setFunc:function(k){if(C&&(k=Oy[k]),D!==k){switch(k){case ol:r.depthFunc(r.NEVER);break;case ll:r.depthFunc(r.ALWAYS);break;case cl:r.depthFunc(r.LESS);break;case da:r.depthFunc(r.LEQUAL);break;case hl:r.depthFunc(r.EQUAL);break;case ul:r.depthFunc(r.GEQUAL);break;case dl:r.depthFunc(r.GREATER);break;case pl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}D=k}},setLocked:function(k){b=k},setClear:function(k){Z!==k&&(C&&(k=1-k),r.clearDepth(k),Z=k)},reset:function(){b=!1,O=null,D=null,Z=null,C=!1}}},i=new function(){let b=!1,C=null,O=null,D=null,Z=null,k=null,H=null,oe=null,pe=null;return{setTest:function(le){b||(le?ie(r.STENCIL_TEST):te(r.STENCIL_TEST))},setMask:function(le){C===le||b||(r.stencilMask(le),C=le)},setFunc:function(le,_e,Me){O===le&&D===_e&&Z===Me||(r.stencilFunc(le,_e,Me),O=le,D=_e,Z=Me)},setOp:function(le,_e,Me){k===le&&H===_e&&oe===Me||(r.stencilOp(le,_e,Me),k=le,H=_e,oe=Me)},setLocked:function(le){b=le},setClear:function(le){pe!==le&&(r.clearStencil(le),pe=le)},reset:function(){b=!1,C=null,O=null,D=null,Z=null,k=null,H=null,oe=null,pe=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,_=null,f=null,g=null,x=null,v=null,y=new ue(0,0,0),S=0,M=!1,R=null,I=null,P=null,L=null,z=null,N=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,G=0,Y=r.getParameter(r.VERSION);Y.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Y)[1]),J=G>=1):Y.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),J=G>=2);let j=null,re={},W=r.getParameter(r.SCISSOR_BOX),se=r.getParameter(r.VIEWPORT),q=new We().fromArray(W),ne=new We().fromArray(se);function he(b,C,O,D){let Z=new Uint8Array(4),k=r.createTexture();r.bindTexture(b,k),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let H=0;H<O;H++)b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?r.texImage3D(C,0,r.RGBA,1,1,D,0,r.RGBA,r.UNSIGNED_BYTE,Z):r.texImage2D(C+H,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Z);return k}let $={};function ie(b){o[b]!==!0&&(r.enable(b),o[b]=!0)}function te(b){o[b]!==!1&&(r.disable(b),o[b]=!1)}$[r.TEXTURE_2D]=he(r.TEXTURE_2D,r.TEXTURE_2D,1),$[r.TEXTURE_CUBE_MAP]=he(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[r.TEXTURE_2D_ARRAY]=he(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),$[r.TEXTURE_3D]=he(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),ie(r.DEPTH_TEST),n.setFunc(da),w(!1),B(jh),ie(r.CULL_FACE),T(Ri);let ve={[Yr]:r.FUNC_ADD,[Mp]:r.FUNC_SUBTRACT,[bp]:r.FUNC_REVERSE_SUBTRACT};ve[Sp]=r.MIN,ve[wp]=r.MAX;let ce={[Tp]:r.ZERO,[Ep]:r.ONE,[Ap]:r.SRC_COLOR,[Rp]:r.SRC_ALPHA,[Np]:r.SRC_ALPHA_SATURATE,[Dp]:r.DST_COLOR,[Pp]:r.DST_ALPHA,[Cp]:r.ONE_MINUS_SRC_COLOR,[Ip]:r.ONE_MINUS_SRC_ALPHA,[Up]:r.ONE_MINUS_DST_COLOR,[Lp]:r.ONE_MINUS_DST_ALPHA,[Op]:r.CONSTANT_COLOR,[Fp]:r.ONE_MINUS_CONSTANT_COLOR,[Bp]:r.CONSTANT_ALPHA,[zp]:r.ONE_MINUS_CONSTANT_ALPHA};function T(b,C,O,D,Z,k,H,oe,pe,le){if(b!==Ri){if(d===!1&&(ie(r.BLEND),d=!0),b===yp)Z=Z||C,k=k||O,H=H||D,C===m&&Z===g||(r.blendEquationSeparate(ve[C],ve[Z]),m=C,g=Z),O===_&&D===f&&k===x&&H===v||(r.blendFuncSeparate(ce[O],ce[D],ce[k],ce[H]),_=O,f=D,x=k,v=H),oe.equals(y)!==!1&&pe===S||(r.blendColor(oe.r,oe.g,oe.b,pe),y.copy(oe),S=pe),p=b,M=!1;else if(b!==p||le!==M){if(m===Yr&&g===Yr||(r.blendEquation(r.FUNC_ADD),m=Yr,g=Yr),le)switch(b){case ua:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case qh:r.blendFunc(r.ONE,r.ONE);break;case Yh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Zh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case ua:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case qh:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Yh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}_=null,f=null,x=null,v=null,y.set(0,0,0),S=0,p=b,M=le}}else d===!0&&(te(r.BLEND),d=!1)}function w(b){R!==b&&(b?r.frontFace(r.CW):r.frontFace(r.CCW),R=b)}function B(b){b!==_p?(ie(r.CULL_FACE),b!==I&&(b===jh?r.cullFace(r.BACK):b===xp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):te(r.CULL_FACE),I=b}function U(b,C,O){b?(ie(r.POLYGON_OFFSET_FILL),L===C&&z===O||(r.polygonOffset(C,O),L=C,z=O)):te(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:ie,disable:te,bindFramebuffer:function(b,C){return c[b]!==C&&(r.bindFramebuffer(b,C),c[b]=C,b===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=C),b===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=C),!0)},drawBuffers:function(b,C){let O=h,D=!1;if(b){O=l.get(C),O===void 0&&(O=[],l.set(C,O));let Z=b.textures;if(O.length!==Z.length||O[0]!==r.COLOR_ATTACHMENT0){for(let k=0,H=Z.length;k<H;k++)O[k]=r.COLOR_ATTACHMENT0+k;O.length=Z.length,D=!0}}else O[0]!==r.BACK&&(O[0]=r.BACK,D=!0);D&&r.drawBuffers(O)},useProgram:function(b){return u!==b&&(r.useProgram(b),u=b,!0)},setBlending:T,setMaterial:function(b,C){b.side===tn?te(r.CULL_FACE):ie(r.CULL_FACE);let O=b.side===en;C&&(O=!O),w(O),b.blending===ua&&b.transparent===!1?T(Ri):T(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),t.setMask(b.colorWrite);let D=b.stencilWrite;i.setTest(D),D&&(i.setMask(b.stencilWriteMask),i.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),i.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),U(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?ie(r.SAMPLE_ALPHA_TO_COVERAGE):te(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:B,setLineWidth:function(b){b!==P&&(J&&r.lineWidth(b),P=b)},setPolygonOffset:U,setScissorTest:function(b){b?ie(r.SCISSOR_TEST):te(r.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=r.TEXTURE0+N-1),j!==b&&(r.activeTexture(b),j=b)},bindTexture:function(b,C,O){O===void 0&&(O=j===null?r.TEXTURE0+N-1:j);let D=re[O];D===void 0&&(D={type:void 0,texture:void 0},re[O]=D),D.type===b&&D.texture===C||(j!==O&&(r.activeTexture(O),j=O),r.bindTexture(b,C||$[b]),D.type=b,D.texture=C)},unbindTexture:function(){let b=re[j];b!==void 0&&b.type!==void 0&&(r.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,C){let O=a.get(C);O===void 0&&(O=new WeakMap,a.set(C,O));let D=O.get(b);D===void 0&&(D=r.getUniformBlockIndex(C,b.name),O.set(b,D))},uniformBlockBinding:function(b,C){let O=a.get(C).get(b);s.get(C)!==O&&(r.uniformBlockBinding(C,O,b.__bindingPointIndex),s.set(C,O))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){q.equals(b)===!1&&(r.scissor(b.x,b.y,b.z,b.w),q.copy(b))},viewport:function(b){ne.equals(b)===!1&&(r.viewport(b.x,b.y,b.z,b.w),ne.copy(b))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},j=null,re={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,_=null,f=null,g=null,x=null,v=null,y=new ue(0,0,0),S=0,M=!1,R=null,I=null,P=null,L=null,z=null,q.set(0,0,r.canvas.width,r.canvas.height),ne.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function By(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new Q,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,w){return p?new OffscreenCanvas(T,w):zs("canvas")}function _(T,w,B){let U=1,b=ce(T);if((b.width>B||b.height>B)&&(U=B/Math.max(b.width,b.height)),U<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let C=Math.floor(U*b.width),O=Math.floor(U*b.height);u===void 0&&(u=m(C,O));let D=w?m(C,O):u;return D.width=C,D.height=O,D.getContext("2d").drawImage(T,0,0,C,O),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+C+"x"+O+")."),D}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),T}return T}function f(T){return T.generateMipmaps}function g(T){r.generateMipmap(T)}function x(T){return T.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?r.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(T,w,B,U,b=!1){if(T!==null){if(r[T]!==void 0)return r[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let C=w;if(w===r.RED&&(B===r.FLOAT&&(C=r.R32F),B===r.HALF_FLOAT&&(C=r.R16F),B===r.UNSIGNED_BYTE&&(C=r.R8)),w===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(C=r.R8UI),B===r.UNSIGNED_SHORT&&(C=r.R16UI),B===r.UNSIGNED_INT&&(C=r.R32UI),B===r.BYTE&&(C=r.R8I),B===r.SHORT&&(C=r.R16I),B===r.INT&&(C=r.R32I)),w===r.RG&&(B===r.FLOAT&&(C=r.RG32F),B===r.HALF_FLOAT&&(C=r.RG16F),B===r.UNSIGNED_BYTE&&(C=r.RG8)),w===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(C=r.RG8UI),B===r.UNSIGNED_SHORT&&(C=r.RG16UI),B===r.UNSIGNED_INT&&(C=r.RG32UI),B===r.BYTE&&(C=r.RG8I),B===r.SHORT&&(C=r.RG16I),B===r.INT&&(C=r.RG32I)),w===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(C=r.RGB8UI),B===r.UNSIGNED_SHORT&&(C=r.RGB16UI),B===r.UNSIGNED_INT&&(C=r.RGB32UI),B===r.BYTE&&(C=r.RGB8I),B===r.SHORT&&(C=r.RGB16I),B===r.INT&&(C=r.RGB32I)),w===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(C=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(C=r.RGBA16UI),B===r.UNSIGNED_INT&&(C=r.RGBA32UI),B===r.BYTE&&(C=r.RGBA8I),B===r.SHORT&&(C=r.RGBA16I),B===r.INT&&(C=r.RGBA32I)),w===r.RGB&&(B===r.UNSIGNED_INT_5_9_9_9_REV&&(C=r.RGB9_E5),B===r.UNSIGNED_INT_10F_11F_11F_REV&&(C=r.R11F_G11F_B10F)),w===r.RGBA){let O=b?Fs:Ve.getTransfer(U);B===r.FLOAT&&(C=r.RGBA32F),B===r.HALF_FLOAT&&(C=r.RGBA16F),B===r.UNSIGNED_BYTE&&(C=O===Ke?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(C=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(C=r.RGB5_A1)}return C!==r.R16F&&C!==r.R32F&&C!==r.RG16F&&C!==r.RG32F&&C!==r.RGBA16F&&C!==r.RGBA32F||e.get("EXT_color_buffer_float"),C}function y(T,w){let B;return T?w===null||w===Pi||w===Kr?B=r.DEPTH24_STENCIL8:w===Xt?B=r.DEPTH32F_STENCIL8:w===Zr&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Pi||w===Kr?B=r.DEPTH_COMPONENT24:w===Xt?B=r.DEPTH_COMPONENT32F:w===Zr&&(B=r.DEPTH_COMPONENT16),B}function S(T,w){return f(T)===!0||T.isFramebufferTexture&&T.minFilter!==Pt&&T.minFilter!==Rt?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function M(T){let w=T.target;w.removeEventListener("dispose",M),(function(B){let U=n.get(B);if(U.__webglInit===void 0)return;let b=B.source,C=d.get(b);if(C){let O=C[U.__cacheKey];O.usedTimes--,O.usedTimes===0&&I(B),Object.keys(C).length===0&&d.delete(b)}n.remove(B)})(w),w.isVideoTexture&&h.delete(w)}function R(T){let w=T.target;w.removeEventListener("dispose",R),(function(B){let U=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(U.__webglFramebuffer[C]))for(let O=0;O<U.__webglFramebuffer[C].length;O++)r.deleteFramebuffer(U.__webglFramebuffer[C][O]);else r.deleteFramebuffer(U.__webglFramebuffer[C]);U.__webglDepthbuffer&&r.deleteRenderbuffer(U.__webglDepthbuffer[C])}else{if(Array.isArray(U.__webglFramebuffer))for(let C=0;C<U.__webglFramebuffer.length;C++)r.deleteFramebuffer(U.__webglFramebuffer[C]);else r.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&r.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&r.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let C=0;C<U.__webglColorRenderbuffer.length;C++)U.__webglColorRenderbuffer[C]&&r.deleteRenderbuffer(U.__webglColorRenderbuffer[C]);U.__webglDepthRenderbuffer&&r.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let b=B.textures;for(let C=0,O=b.length;C<O;C++){let D=n.get(b[C]);D.__webglTexture&&(r.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(b[C])}n.remove(B)})(w)}function I(T){let w=n.get(T);r.deleteTexture(w.__webglTexture);let B=T.source;delete d.get(B)[w.__cacheKey],a.memory.textures--}let P=0;function L(T,w){let B=n.get(T);if(T.isVideoTexture&&(function(U){let b=a.render.frame;h.get(U)!==b&&(h.set(U,b),U.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){let U=T.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(U.complete!==!1)return void re(B,T,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+w)}let z={[qi]:r.REPEAT,[zn]:r.CLAMP_TO_EDGE,[Yi]:r.MIRRORED_REPEAT},N={[Pt]:r.NEAREST,[Kp]:r.NEAREST_MIPMAP_NEAREST,[ma]:r.NEAREST_MIPMAP_LINEAR,[Rt]:r.LINEAR,[vl]:r.LINEAR_MIPMAP_NEAREST,[xn]:r.LINEAR_MIPMAP_LINEAR},J={[rm]:r.NEVER,[hm]:r.ALWAYS,[sm]:r.LESS,[Pu]:r.LEQUAL,[am]:r.EQUAL,[cm]:r.GEQUAL,[om]:r.GREATER,[lm]:r.NOTEQUAL};function G(T,w){if(w.type!==Xt||e.has("OES_texture_float_linear")!==!1||w.magFilter!==Rt&&w.magFilter!==vl&&w.magFilter!==ma&&w.magFilter!==xn&&w.minFilter!==Rt&&w.minFilter!==vl&&w.minFilter!==ma&&w.minFilter!==xn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(T,r.TEXTURE_WRAP_S,z[w.wrapS]),r.texParameteri(T,r.TEXTURE_WRAP_T,z[w.wrapT]),T!==r.TEXTURE_3D&&T!==r.TEXTURE_2D_ARRAY||r.texParameteri(T,r.TEXTURE_WRAP_R,z[w.wrapR]),r.texParameteri(T,r.TEXTURE_MAG_FILTER,N[w.magFilter]),r.texParameteri(T,r.TEXTURE_MIN_FILTER,N[w.minFilter]),w.compareFunction&&(r.texParameteri(T,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(T,r.TEXTURE_COMPARE_FUNC,J[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Pt||w.minFilter!==ma&&w.minFilter!==xn||w.type===Xt&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");r.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Y(T,w){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",M));let U=w.source,b=d.get(U);b===void 0&&(b={},d.set(U,b));let C=(function(O){let D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()})(w);if(C!==T.__cacheKey){b[C]===void 0&&(b[C]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,B=!0),b[C].usedTimes++;let O=b[T.__cacheKey];O!==void 0&&(b[T.__cacheKey].usedTimes--,O.usedTimes===0&&I(w)),T.__cacheKey=C,T.__webglTexture=b[C].texture}return B}function j(T,w,B){return Math.floor(Math.floor(T/B)/w)}function re(T,w,B){let U=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(U=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(U=r.TEXTURE_3D);let b=Y(T,w),C=w.source;t.bindTexture(U,T.__webglTexture,r.TEXTURE0+B);let O=n.get(C);if(C.version!==O.__version||b===!0){t.activeTexture(r.TEXTURE0+B);let D=Ve.getPrimaries(Ve.workingColorSpace),Z=w.colorSpace===hr?null:Ve.getPrimaries(w.colorSpace),k=w.colorSpace===hr||D===Z?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let H=_(w.image,!1,i.maxTextureSize);H=ve(w,H);let oe=s.convert(w.format,w.colorSpace),pe=s.convert(w.type),le,_e=v(w.internalFormat,oe,pe,w.colorSpace,w.isVideoTexture);G(U,w);let Me=w.mipmaps,Se=w.isVideoTexture!==!0,Be=O.__version===void 0||b===!0,Xe=C.dataReady,qe=S(w,H);if(w.isDepthTexture)_e=y(w.format===ga,w.type),Be&&(Se?t.texStorage2D(r.TEXTURE_2D,1,_e,H.width,H.height):t.texImage2D(r.TEXTURE_2D,0,_e,H.width,H.height,0,oe,pe,null));else if(w.isDataTexture)if(Me.length>0){Se&&Be&&t.texStorage2D(r.TEXTURE_2D,qe,_e,Me[0].width,Me[0].height);for(let me=0,we=Me.length;me<we;me++)le=Me[me],Se?Xe&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,le.width,le.height,oe,pe,le.data):t.texImage2D(r.TEXTURE_2D,me,_e,le.width,le.height,0,oe,pe,le.data);w.generateMipmaps=!1}else Se?(Be&&t.texStorage2D(r.TEXTURE_2D,qe,_e,H.width,H.height),Xe&&(function(me,we,Fe,Ut){let ye=me.updateRanges;if(ye.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,we.width,we.height,Fe,Ut,we.data);else{ye.sort((F,bt)=>F.start-bt.start);let Ye=0;for(let F=1;F<ye.length;F++){let bt=ye[Ye],Nt=ye[F],it=bt.start+bt.count,pr=j(Nt.start,we.width,4),mr=j(bt.start,we.width,4);Nt.start<=it+1&&pr===mr&&j(Nt.start+Nt.count-1,we.width,4)===pr?bt.count=Math.max(bt.count,Nt.start+Nt.count-bt.start):(++Ye,ye[Ye]=Nt)}ye.length=Ye+1;let ze=r.getParameter(r.UNPACK_ROW_LENGTH),bn=r.getParameter(r.UNPACK_SKIP_PIXELS),li=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,we.width);for(let F=0,bt=ye.length;F<bt;F++){let Nt=ye[F],it=Math.floor(Nt.start/4),pr=Math.ceil(Nt.count/4),mr=it%we.width,Sa=Math.floor(it/we.width),Nl=pr;r.pixelStorei(r.UNPACK_SKIP_PIXELS,mr),r.pixelStorei(r.UNPACK_SKIP_ROWS,Sa),t.texSubImage2D(r.TEXTURE_2D,0,mr,Sa,Nl,1,Fe,Ut,we.data)}me.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ze),r.pixelStorei(r.UNPACK_SKIP_PIXELS,bn),r.pixelStorei(r.UNPACK_SKIP_ROWS,li)}})(w,H,oe,pe)):t.texImage2D(r.TEXTURE_2D,0,_e,H.width,H.height,0,oe,pe,H.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Se&&Be&&t.texStorage3D(r.TEXTURE_2D_ARRAY,qe,_e,Me[0].width,Me[0].height,H.depth);for(let me=0,we=Me.length;me<we;me++)if(le=Me[me],w.format!==qt)if(oe!==null)if(Se){if(Xe)if(w.layerUpdates.size>0){let Fe=Du(le.width,le.height,w.format,w.type);for(let Ut of w.layerUpdates){let ye=le.data.subarray(Ut*Fe/le.data.BYTES_PER_ELEMENT,(Ut+1)*Fe/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,Ut,le.width,le.height,1,oe,ye)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,0,le.width,le.height,H.depth,oe,le.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,me,_e,le.width,le.height,H.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Xe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,0,le.width,le.height,H.depth,oe,pe,le.data):t.texImage3D(r.TEXTURE_2D_ARRAY,me,_e,le.width,le.height,H.depth,0,oe,pe,le.data)}else{Se&&Be&&t.texStorage2D(r.TEXTURE_2D,qe,_e,Me[0].width,Me[0].height);for(let me=0,we=Me.length;me<we;me++)le=Me[me],w.format!==qt?oe!==null?Se?Xe&&t.compressedTexSubImage2D(r.TEXTURE_2D,me,0,0,le.width,le.height,oe,le.data):t.compressedTexImage2D(r.TEXTURE_2D,me,_e,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Xe&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,le.width,le.height,oe,pe,le.data):t.texImage2D(r.TEXTURE_2D,me,_e,le.width,le.height,0,oe,pe,le.data)}else if(w.isDataArrayTexture)if(Se){if(Be&&t.texStorage3D(r.TEXTURE_2D_ARRAY,qe,_e,H.width,H.height,H.depth),Xe)if(w.layerUpdates.size>0){let me=Du(H.width,H.height,w.format,w.type);for(let we of w.layerUpdates){let Fe=H.data.subarray(we*me/H.data.BYTES_PER_ELEMENT,(we+1)*me/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,we,H.width,H.height,1,oe,pe,Fe)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,oe,pe,H.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,_e,H.width,H.height,H.depth,0,oe,pe,H.data);else if(w.isData3DTexture)Se?(Be&&t.texStorage3D(r.TEXTURE_3D,qe,_e,H.width,H.height,H.depth),Xe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,oe,pe,H.data)):t.texImage3D(r.TEXTURE_3D,0,_e,H.width,H.height,H.depth,0,oe,pe,H.data);else if(w.isFramebufferTexture){if(Be)if(Se)t.texStorage2D(r.TEXTURE_2D,qe,_e,H.width,H.height);else{let me=H.width,we=H.height;for(let Fe=0;Fe<qe;Fe++)t.texImage2D(r.TEXTURE_2D,Fe,_e,me,we,0,oe,pe,null),me>>=1,we>>=1}}else if(Me.length>0){if(Se&&Be){let me=ce(Me[0]);t.texStorage2D(r.TEXTURE_2D,qe,_e,me.width,me.height)}for(let me=0,we=Me.length;me<we;me++)le=Me[me],Se?Xe&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,oe,pe,le):t.texImage2D(r.TEXTURE_2D,me,_e,oe,pe,le);w.generateMipmaps=!1}else if(Se){if(Be){let me=ce(H);t.texStorage2D(r.TEXTURE_2D,qe,_e,me.width,me.height)}Xe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,oe,pe,H)}else t.texImage2D(r.TEXTURE_2D,0,_e,oe,pe,H);f(w)&&g(U),O.__version=C.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function W(T,w,B,U,b,C){let O=s.convert(B.format,B.colorSpace),D=s.convert(B.type),Z=v(B.internalFormat,O,D,B.colorSpace),k=n.get(w),H=n.get(B);if(H.__renderTarget=w,!k.__hasExternalTextures){let oe=Math.max(1,w.width>>C),pe=Math.max(1,w.height>>C);b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?t.texImage3D(b,C,Z,oe,pe,w.depth,0,O,D,null):t.texImage2D(b,C,Z,oe,pe,0,O,D,null)}t.bindFramebuffer(r.FRAMEBUFFER,T),te(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,U,b,H.__webglTexture,0,ie(w)):(b===r.TEXTURE_2D||b>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,U,b,H.__webglTexture,C),t.bindFramebuffer(r.FRAMEBUFFER,null)}function se(T,w,B){if(r.bindRenderbuffer(r.RENDERBUFFER,T),w.depthBuffer){let U=w.depthTexture,b=U&&U.isDepthTexture?U.type:null,C=y(w.stencilBuffer,b),O=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=ie(w);te(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,D,C,w.width,w.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,D,C,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,C,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,O,r.RENDERBUFFER,T)}else{let U=w.textures;for(let b=0;b<U.length;b++){let C=U[b],O=s.convert(C.format,C.colorSpace),D=s.convert(C.type),Z=v(C.internalFormat,O,D,C.colorSpace),k=ie(w);B&&te(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,k,Z,w.width,w.height):te(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,k,Z,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Z,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function q(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,T),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(w.depthTexture);B.__renderTarget=w,B.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),L(w.depthTexture,0);let U=B.__webglTexture,b=ie(w);if(w.depthTexture.format===fa)te(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,U,0,b):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,U,0);else{if(w.depthTexture.format!==ga)throw new Error("Unknown depthTexture format");te(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,U,0,b):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,U,0)}}function ne(T){let w=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let U=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),U){let b=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,U.removeEventListener("dispose",b)};U.addEventListener("dispose",b),w.__depthDisposeCallback=b}w.__boundDepthTexture=U}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let U=T.texture.mipmaps;U&&U.length>0?q(w.__webglFramebuffer[0],T):q(w.__webglFramebuffer,T)}else if(B){w.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[U]),w.__webglDepthbuffer[U]===void 0)w.__webglDepthbuffer[U]=r.createRenderbuffer(),se(w.__webglDepthbuffer[U],T,!1);else{let b=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer[U];r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,C)}}else{let U=T.texture.mipmaps;if(U&&U.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),se(w.__webglDepthbuffer,T,!1);else{let b=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,C)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let he=[],$=[];function ie(T){return Math.min(i.maxSamples,T.samples)}function te(T){let w=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ve(T,w){let B=T.colorSpace,U=T.format,b=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==Zi&&B!==hr&&(Ve.getTransfer(B)===Ke?U===qt&&b===Xn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function ce(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=function(){let T=P;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),P+=1,T},this.resetTextureUnits=function(){P=0},this.setTexture2D=L,this.setTexture2DArray=function(T,w){let B=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version?re(B,T,w):t.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+w)},this.setTexture3D=function(T,w){let B=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version?re(B,T,w):t.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+w)},this.setTextureCube=function(T,w){let B=n.get(T);T.version>0&&B.__version!==T.version?(function(U,b,C){if(b.image.length!==6)return;let O=Y(U,b),D=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+C);let Z=n.get(D);if(D.version!==Z.__version||O===!0){t.activeTexture(r.TEXTURE0+C);let k=Ve.getPrimaries(Ve.workingColorSpace),H=b.colorSpace===hr?null:Ve.getPrimaries(b.colorSpace),oe=b.colorSpace===hr||k===H?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let pe=b.isCompressedTexture||b.image[0].isCompressedTexture,le=b.image[0]&&b.image[0].isDataTexture,_e=[];for(let ye=0;ye<6;ye++)_e[ye]=pe||le?le?b.image[ye].image:b.image[ye]:_(b.image[ye],!0,i.maxCubemapSize),_e[ye]=ve(b,_e[ye]);let Me=_e[0],Se=s.convert(b.format,b.colorSpace),Be=s.convert(b.type),Xe=v(b.internalFormat,Se,Be,b.colorSpace),qe=b.isVideoTexture!==!0,me=Z.__version===void 0||O===!0,we=D.dataReady,Fe,Ut=S(b,Me);if(G(r.TEXTURE_CUBE_MAP,b),pe){qe&&me&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ut,Xe,Me.width,Me.height);for(let ye=0;ye<6;ye++){Fe=_e[ye].mipmaps;for(let Ye=0;Ye<Fe.length;Ye++){let ze=Fe[Ye];b.format!==qt?Se!==null?qe?we&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye,0,0,ze.width,ze.height,Se,ze.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye,Xe,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye,0,0,ze.width,ze.height,Se,Be,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye,Xe,ze.width,ze.height,0,Se,Be,ze.data)}}}else{if(Fe=b.mipmaps,qe&&me){Fe.length>0&&Ut++;let ye=ce(_e[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ut,Xe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(le){qe?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,_e[ye].width,_e[ye].height,Se,Be,_e[ye].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Xe,_e[ye].width,_e[ye].height,0,Se,Be,_e[ye].data);for(let Ye=0;Ye<Fe.length;Ye++){let ze=Fe[Ye].image[ye].image;qe?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye+1,0,0,ze.width,ze.height,Se,Be,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye+1,Xe,ze.width,ze.height,0,Se,Be,ze.data)}}else{qe?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Se,Be,_e[ye]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Xe,Se,Be,_e[ye]);for(let Ye=0;Ye<Fe.length;Ye++){let ze=Fe[Ye];qe?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye+1,0,0,Se,Be,ze.image[ye]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye+1,Xe,Se,Be,ze.image[ye])}}}f(b)&&g(r.TEXTURE_CUBE_MAP),Z.__version=D.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version})(B,T,w):t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+w)},this.rebindTextures=function(T,w,B){let U=n.get(T);w!==void 0&&W(U.__webglFramebuffer,T,T.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&ne(T)},this.setupRenderTarget=function(T){let w=T.texture,B=n.get(T),U=n.get(w);T.addEventListener("dispose",R);let b=T.textures,C=T.isWebGLCubeRenderTarget===!0,O=b.length>1;if(O||(U.__webglTexture===void 0&&(U.__webglTexture=r.createTexture()),U.__version=w.version,a.memory.textures++),C){B.__webglFramebuffer=[];for(let D=0;D<6;D++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[D]=[];for(let Z=0;Z<w.mipmaps.length;Z++)B.__webglFramebuffer[D][Z]=r.createFramebuffer()}else B.__webglFramebuffer[D]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let D=0;D<w.mipmaps.length;D++)B.__webglFramebuffer[D]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(O)for(let D=0,Z=b.length;D<Z;D++){let k=n.get(b[D]);k.__webglTexture===void 0&&(k.__webglTexture=r.createTexture(),a.memory.textures++)}if(T.samples>0&&te(T)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let D=0;D<b.length;D++){let Z=b[D];B.__webglColorRenderbuffer[D]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[D]);let k=s.convert(Z.format,Z.colorSpace),H=s.convert(Z.type),oe=v(Z.internalFormat,k,H,Z.colorSpace,T.isXRRenderTarget===!0),pe=ie(T);r.renderbufferStorageMultisample(r.RENDERBUFFER,pe,oe,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,B.__webglColorRenderbuffer[D])}r.bindRenderbuffer(r.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),se(B.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(C){t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture),G(r.TEXTURE_CUBE_MAP,w);for(let D=0;D<6;D++)if(w.mipmaps&&w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)W(B.__webglFramebuffer[D][Z],T,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,Z);else W(B.__webglFramebuffer[D],T,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);f(w)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(O){for(let D=0,Z=b.length;D<Z;D++){let k=b[D],H=n.get(k),oe=r.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(oe=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(oe,H.__webglTexture),G(oe,k),W(B.__webglFramebuffer,T,k,r.COLOR_ATTACHMENT0+D,oe,0),f(k)&&g(oe)}t.unbindTexture()}else{let D=r.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(D=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(D,U.__webglTexture),G(D,w),w.mipmaps&&w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)W(B.__webglFramebuffer[Z],T,w,r.COLOR_ATTACHMENT0,D,Z);else W(B.__webglFramebuffer,T,w,r.COLOR_ATTACHMENT0,D,0);f(w)&&g(D),t.unbindTexture()}T.depthBuffer&&ne(T)},this.updateRenderTargetMipmap=function(T){let w=T.textures;for(let B=0,U=w.length;B<U;B++){let b=w[B];if(f(b)){let C=x(T),O=n.get(b).__webglTexture;t.bindTexture(C,O),g(C),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(te(T)===!1){let w=T.textures,B=T.width,U=T.height,b=r.COLOR_BUFFER_BIT,C=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,O=n.get(T),D=w.length>1;if(D)for(let k=0;k<w.length;k++)t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,O.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer);let Z=T.texture.mipmaps;Z&&Z.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,O.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let k=0;k<w.length;k++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(b|=r.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(b|=r.STENCIL_BUFFER_BIT)),D){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,O.__webglColorRenderbuffer[k]);let H=n.get(w[k]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,H,0)}r.blitFramebuffer(0,0,B,U,0,0,B,U,b,r.NEAREST),c===!0&&(he.length=0,$.length=0,he.push(r.COLOR_ATTACHMENT0+k),T.depthBuffer&&T.resolveDepthBuffer===!1&&(he.push(C),$.push(C),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,$)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),D)for(let k=0;k<w.length;k++){t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,O.__webglColorRenderbuffer[k]);let H=n.get(w[k]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,O.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,H,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let w=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=W,this.useMultisampledRTT=te}function Rv(r,e){return{convert:function(t,n=hr){let i,s=Ve.getTransfer(n);if(t===Xn)return r.UNSIGNED_BYTE;if(t===xl)return r.UNSIGNED_SHORT_4_4_4_4;if(t===yl)return r.UNSIGNED_SHORT_5_5_5_1;if(t===$h)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Qh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===Jh)return r.BYTE;if(t===Kh)return r.SHORT;if(t===Zr)return r.UNSIGNED_SHORT;if(t===_l)return r.INT;if(t===Pi)return r.UNSIGNED_INT;if(t===Xt)return r.FLOAT;if(t===Jr)return r.HALF_FLOAT;if(t===$p)return r.ALPHA;if(t===Qp)return r.RGB;if(t===qt)return r.RGBA;if(t===fa)return r.DEPTH_COMPONENT;if(t===ga)return r.DEPTH_STENCIL;if(t===Ml)return r.RED;if(t===va)return r.RED_INTEGER;if(t===em)return r.RG;if(t===eu)return r.RG_INTEGER;if(t===tu)return r.RGBA_INTEGER;if(t===bl||t===Sl||t===wl||t===Tl)if(s===Ke){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===bl)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Sl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===wl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Tl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===bl)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Sl)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===wl)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Tl)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===nu||t===iu||t===ru||t===su){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===nu)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===iu)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===ru)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===su)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===au||t===ou||t===lu){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===au||t===ou)return s===Ke?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===lu)return s===Ke?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===cu||t===hu||t===uu||t===du||t===pu||t===mu||t===fu||t===gu||t===vu||t===_u||t===xu||t===yu||t===Mu||t===bu){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===cu)return s===Ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===hu)return s===Ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===uu)return s===Ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===du)return s===Ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===pu)return s===Ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===mu)return s===Ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===fu)return s===Ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===gu)return s===Ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===vu)return s===Ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===_u)return s===Ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===xu)return s===Ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===yu)return s===Ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Mu)return s===Ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===bu)return s===Ke?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Su||t===wu||t===Tu){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Su)return s===Ke?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===wu)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Tu)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Eu||t===Au||t===Cu||t===Ru){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Eu)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Au)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Cu)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Ru)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Kr?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Pm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ys(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kt({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lm=class extends cn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,_=typeof XRWebGLBinding<"u",f=new Pm,g={},x=t.getContextAttributes(),v=null,y=null,S=[],M=[],R=new Q,I=null,P=new mt;P.viewport=new We;let L=new mt;L.viewport=new We;let z=[P,L],N=new tl,J=null,G=null;function Y($){let ie=M.indexOf($.inputSource);if(ie===-1)return;let te=S[ie];te!==void 0&&(te.update($.inputSource,$.frame,l||a),te.dispatchEvent({type:$.type,data:$.inputSource}))}function j(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",re);for(let $=0;$<S.length;$++){let ie=M[$];ie!==null&&(M[$]=null,S[$].disconnect(ie))}J=null,G=null,f.reset();for(let $ in g)delete g[$];e.setRenderTarget(v),p=null,d=null,u=null,i=null,y=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}function re($){for(let ie=0;ie<$.removed.length;ie++){let te=$.removed[ie],ve=M.indexOf(te);ve>=0&&(M[ve]=null,S[ve].disconnect(te))}for(let ie=0;ie<$.added.length;ie++){let te=$.added[ie],ve=M.indexOf(te);if(ve===-1){for(let T=0;T<S.length;T++){if(T>=M.length){M.push(te),ve=T;break}if(M[T]===null){M[T]=te,ve=T;break}}if(ve===-1)break}let ce=S[ve];ce&&ce.connect(te)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ie=S[$];return ie===void 0&&(ie=new zr,S[$]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function($){let ie=S[$];return ie===void 0&&(ie=new zr,S[$]=ie),ie.getGripSpace()},this.getHand=function($){let ie=S[$];return ie===void 0&&(ie=new zr,S[$]=ie),ie.getHandSpace()},this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",j),i.addEventListener("inputsourceschange",re),x.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,te=null,ve=null;x.depth&&(ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?ga:fa,te=x.stencil?Kr:Pi);let ce={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ce),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Yt(d.textureWidth,d.textureHeight,{format:qt,type:Xn,depthTexture:new qs(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Yt(p.framebufferWidth,p.framebufferHeight,{format:qt,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let W=new A,se=new A;function q($,ie){ie===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ie.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ie=$.near,te=$.far;f.texture!==null&&(f.depthNear>0&&(ie=f.depthNear),f.depthFar>0&&(te=f.depthFar)),N.near=L.near=P.near=ie,N.far=L.far=P.far=te,J===N.near&&G===N.far||(i.updateRenderState({depthNear:N.near,depthFar:N.far}),J=N.near,G=N.far),N.layers.mask=6|$.layers.mask,P.layers.mask=3&N.layers.mask,L.layers.mask=5&N.layers.mask;let ve=$.parent,ce=N.cameras;q(N,ve);for(let T=0;T<ce.length;T++)q(ce[T],ve);ce.length===2?(function(T,w,B){W.setFromMatrixPosition(w.matrixWorld),se.setFromMatrixPosition(B.matrixWorld);let U=W.distanceTo(se),b=w.projectionMatrix.elements,C=B.projectionMatrix.elements,O=b[14]/(b[10]-1),D=b[14]/(b[10]+1),Z=(b[9]+1)/b[5],k=(b[9]-1)/b[5],H=(b[8]-1)/b[0],oe=(C[8]+1)/C[0],pe=O*H,le=O*oe,_e=U/(-H+oe),Me=_e*-H;if(w.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(Me),T.translateZ(_e),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),b[10]===-1)T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let Se=O+_e,Be=D+_e,Xe=pe-Me,qe=le+(U-Me),me=Z*D/Be*Se,we=k*D/Be*Se;T.projectionMatrix.makePerspective(Xe,qe,me,we,Se,Be),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}})(N,P,L):N.projectionMatrix.copy(P.projectionMatrix),(function(T,w,B){B===null?T.matrix.copy(w.matrixWorld):(T.matrix.copy(B.matrixWorld),T.matrix.invert(),T.matrix.multiply(w.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*Ur*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})($,N,ve)},this.getCamera=function(){return N},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function($){return g[$]};let ne=null,he=new wv;he.setAnimationLoop(function($,ie){if(h=ie.getViewerPose(l||a),m=ie,h!==null){let te=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ve=!1;te.length!==N.cameras.length&&(N.cameras.length=0,ve=!0);for(let T=0;T<te.length;T++){let w=te[T],B=null;if(p!==null)B=p.getViewport(w);else{let b=u.getViewSubImage(d,w);B=b.viewport,T===0&&(e.setRenderTargetTextures(y,b.colorTexture,b.depthStencilTexture),e.setRenderTarget(y))}let U=z[T];U===void 0&&(U=new mt,U.layers.enable(T),U.viewport=new We,z[T]=U),U.matrix.fromArray(w.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(w.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(B.x,B.y,B.width,B.height),T===0&&(N.matrix.copy(U.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ve===!0&&N.cameras.push(U)}let ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let T=u.getDepthInformation(te[0]);T&&T.isValid&&T.texture&&f.init(T,i.renderState)}if(ce&&ce.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let T=0;T<te.length;T++){let w=te[T].camera;if(w){let B=g[w];B||(B=new Ys,g[w]=B);let U=u.getCameraImage(w);B.sourceTexture=U}}}}for(let te=0;te<S.length;te++){let ve=M[te],ce=S[te];ve!==null&&ce!==void 0&&ce.update(ve,ie,l||a)}ne&&ne($,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),m=null}),this.setAnimationLoop=function($){ne=$},this.dispose=function(){}}},es=new $t,zy=new Ee;function ky(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===en&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===en&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(i.envMap.value=o,es.copy(c),es.x*=-1,es.y*=-1,es.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),i.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(es)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,pm(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===en&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(i,s,c)):s.isMeshMatcapMaterial?(n(i,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Gy(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,m){let _=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let g=m[f];if(typeof _=="number"||typeof _=="boolean"){if(g!==_)return m[f]=_,!0}else if(g.equals(_)===!1)return g.copy(_),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(f){let g=f.uniforms,x=0,v=16;for(let S=0,M=g.length;S<M;S++){let R=Array.isArray(g[S])?g[S]:[g[S]];for(let I=0,P=R.length;I<P;I++){let L=R[I],z=Array.isArray(L.value)?L.value:[L.value];for(let N=0,J=z.length;N<J;N++){let G=l(z[N]),Y=x%v,j=Y%G.boundary,re=Y+j;x+=j,re!==0&&v-re<G.storage&&(x+=v-re),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=G.storage}}}let y=x%v;y>0&&(x+=v-y),f.__size=x,f.__cache={}})(u),p=(function(f){let g=(function(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let x=r.createBuffer(),v=f.__size,y=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,v,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,x),x})(u),i[u.id]=p,u.addEventListener("dispose",h));let m=d.program;n.updateUBOMapping(u,m);let _=e.render.frame;s[u.id]!==_&&((function(f){let g=i[f.id],x=f.uniforms,v=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let y=0,S=x.length;y<S;y++){let M=Array.isArray(x[y])?x[y]:[x[y]];for(let R=0,I=M.length;R<I;R++){let P=M[R];if(c(P,y,R,v)===!0){let L=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],N=0;for(let J=0;J<z.length;J++){let G=z[J],Y=l(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,L+N,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=_)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var Il=class{constructor(e={}){let{canvas:t=dm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),_=new Int32Array(4),f=null,g=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1;this._outputColorSpace=Ct;let M=0,R=0,I=null,P=-1,L=null,z=new We,N=new We,J=null,G=new ue(0),Y=0,j=t.width,re=t.height,W=1,se=null,q=null,ne=new We(0,0,j,re),he=new We(0,0,j,re),$=!1,ie=new Ti,te=!1,ve=!1,ce=new Ee,T=new A,w=new We,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},U=!1;function b(){return I===null?W:1}let C,O,D,Z,k,H,oe,pe,le,_e,Me,Se,Be,Xe,qe,me,we,Fe,Ut,ye,Ye,ze,bn,li,F=n;function bt(E,V){return t.getContext(E,V)}try{let E={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",pr,!1),t.addEventListener("webglcontextrestored",mr,!1),t.addEventListener("webglcontextcreationerror",Sa,!1),F===null){let V="webgl2";if(F=bt(V,E),F===null)throw bt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}function Nt(){C=new wx(F),C.init(),ze=new Rv(F,C),O=new xx(F,C,e,ze),D=new Fy(F,C),O.reversedDepthBuffer&&d&&D.buffers.depth.setReversed(!0),Z=new Ax(F),k=new Ay,H=new By(F,C,D,k,O,ze,Z),oe=new Mx(y),pe=new Sx(y),le=new mx(F),bn=new vx(F,le),_e=new Tx(F,le,Z,bn),Me=new Rx(F,_e,le,Z),Ut=new Cx(F,O,H),me=new yx(k),Se=new Ey(y,oe,pe,C,O,bn,me),Be=new ky(y,k),Xe=new Ry,qe=new Uy(C),Fe=new gx(y,oe,pe,D,Me,p,c),we=new Ny(y,Me,O),li=new Gy(F,Z,O,D),ye=new _x(F,C,Z),Ye=new Ex(F,C,Z),Z.programs=Se.programs,y.capabilities=O,y.extensions=C,y.properties=k,y.renderLists=Xe,y.shadowMap=we,y.state=D,y.info=Z}Nt();let it=new Lm(y,F);function pr(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function mr(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=Z.autoReset,V=we.enabled,K=we.autoUpdate,ee=we.needsUpdate,X=we.type;Nt(),Z.autoReset=E,we.enabled=V,we.autoUpdate=K,we.needsUpdate=ee,we.type=X}function Sa(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Nl(E){let V=E.target;V.removeEventListener("dispose",Nl),(function(K){(function(ee){let X=k.get(ee).programs;X!==void 0&&(X.forEach(function(ae){Se.releaseProgram(ae)}),ee.isShaderMaterial&&Se.releaseShaderCache(ee))})(K),k.remove(K)})(V)}function Hu(E,V,K){E.transparent===!0&&E.side===tn&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,Fl(E,V,K),E.side=Ci,E.needsUpdate=!0,Fl(E,V,K),E.side=tn):Fl(E,V,K)}this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=C.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=C.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(j,re,!1))},this.getSize=function(E){return E.set(j,re)},this.setSize=function(E,V,K=!0){it.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(j=E,re=V,t.width=Math.floor(E*W),t.height=Math.floor(V*W),K===!0&&(t.style.width=E+"px",t.style.height=V+"px"),this.setViewport(0,0,E,V))},this.getDrawingBufferSize=function(E){return E.set(j*W,re*W).floor()},this.setDrawingBufferSize=function(E,V,K){j=E,re=V,W=K,t.width=Math.floor(E*K),t.height=Math.floor(V*K),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(z)},this.getViewport=function(E){return E.copy(ne)},this.setViewport=function(E,V,K,ee){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,V,K,ee),D.viewport(z.copy(ne).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(he)},this.setScissor=function(E,V,K,ee){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,V,K,ee),D.scissor(N.copy(he).multiplyScalar(W).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(E){D.setScissorTest($=E)},this.setOpaqueSort=function(E){se=E},this.setTransparentSort=function(E){q=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,K=!0){let ee=0;if(E){let X=!1;if(I!==null){let ae=I.texture.format;X=ae===tu||ae===eu||ae===va}if(X){let ae=I.texture.type,ge=ae===Xn||ae===Pi||ae===Zr||ae===Kr||ae===xl||ae===yl,xe=Fe.getClearColor(),be=Fe.getClearAlpha(),Ae=xe.r,Re=xe.g,Ce=xe.b;ge?(m[0]=Ae,m[1]=Re,m[2]=Ce,m[3]=be,F.clearBufferuiv(F.COLOR,0,m)):(_[0]=Ae,_[1]=Re,_[2]=Ce,_[3]=be,F.clearBufferiv(F.COLOR,0,_))}else ee|=F.COLOR_BUFFER_BIT}V&&(ee|=F.DEPTH_BUFFER_BIT),K&&(ee|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pr,!1),t.removeEventListener("webglcontextrestored",mr,!1),t.removeEventListener("webglcontextcreationerror",Sa,!1),Fe.dispose(),Xe.dispose(),qe.dispose(),k.dispose(),oe.dispose(),pe.dispose(),Me.dispose(),bn.dispose(),li.dispose(),Se.dispose(),it.dispose(),it.removeEventListener("sessionstart",Vm),it.removeEventListener("sessionend",Wm),fr.stop()},this.renderBufferDirect=function(E,V,K,ee,X,ae){V===null&&(V=B);let ge=X.isMesh&&X.matrixWorld.determinant()<0,xe=(function(ke,rt,At,Oe,Pe){rt.isScene!==!0&&(rt=B),H.resetTextureUnits();let Sn=rt.fog,ju=Oe.isMeshStandardMaterial?rt.environment:null,Bl=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Zi,Li=(Oe.isMeshStandardMaterial?pe:oe).get(Oe.envMap||ju),Zn=Oe.vertexColors===!0&&!!At.attributes.color&&At.attributes.color.itemSize===4,rs=!!At.attributes.tangent&&(!!Oe.normalMap||Oe.anisotropy>0),ci=!!At.morphAttributes.position,Xu=!!At.morphAttributes.normal,ss=!!At.morphAttributes.color,Jm=ri;Oe.toneMapped&&(I!==null&&I.isXRRenderTarget!==!0||(Jm=y.toneMapping));let Km=At.morphAttributes.position||At.morphAttributes.normal||At.morphAttributes.color,qv=Km!==void 0?Km.length:0,Ge=k.get(Oe),Yv=g.state.lights;if(te===!0&&(ve===!0||ke!==L)){let un=ke===L&&Oe.id===P;me.setState(Oe,ke,un)}let wn=!1;Oe.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Yv.state.version||Ge.outputColorSpace!==Bl||Pe.isBatchedMesh&&Ge.batching===!1?wn=!0:Pe.isBatchedMesh||Ge.batching!==!0?Pe.isBatchedMesh&&Ge.batchingColor===!0&&Pe.colorTexture===null||Pe.isBatchedMesh&&Ge.batchingColor===!1&&Pe.colorTexture!==null||Pe.isInstancedMesh&&Ge.instancing===!1?wn=!0:Pe.isInstancedMesh||Ge.instancing!==!0?Pe.isSkinnedMesh&&Ge.skinning===!1?wn=!0:Pe.isSkinnedMesh||Ge.skinning!==!0?Pe.isInstancedMesh&&Ge.instancingColor===!0&&Pe.instanceColor===null||Pe.isInstancedMesh&&Ge.instancingColor===!1&&Pe.instanceColor!==null||Pe.isInstancedMesh&&Ge.instancingMorph===!0&&Pe.morphTexture===null||Pe.isInstancedMesh&&Ge.instancingMorph===!1&&Pe.morphTexture!==null||Ge.envMap!==Li||Oe.fog===!0&&Ge.fog!==Sn?wn=!0:Ge.numClippingPlanes===void 0||Ge.numClippingPlanes===me.numPlanes&&Ge.numIntersection===me.numIntersection?(Ge.vertexAlphas!==Zn||Ge.vertexTangents!==rs||Ge.morphTargets!==ci||Ge.morphNormals!==Xu||Ge.morphColors!==ss||Ge.toneMapping!==Jm||Ge.morphTargetsCount!==qv)&&(wn=!0):wn=!0:wn=!0:wn=!0:wn=!0:(wn=!0,Ge.__version=Oe.version);let gr=Ge.currentProgram;wn===!0&&(gr=Fl(Oe,rt,Pe));let $m=!1,wa=!1,qu=!1,dt=gr.getUniforms(),Di=Ge.uniforms;if(D.useProgram(gr.program)&&($m=!0,wa=!0,qu=!0),Oe.id!==P&&(P=Oe.id,wa=!0),$m||L!==ke){D.buffers.depth.getReversed()&&ke.reversedDepth!==!0&&(ke._reversedDepth=!0,ke.updateProjectionMatrix()),dt.setValue(F,"projectionMatrix",ke.projectionMatrix),dt.setValue(F,"viewMatrix",ke.matrixWorldInverse);let un=dt.map.cameraPosition;un!==void 0&&un.setValue(F,T.setFromMatrixPosition(ke.matrixWorld)),O.logarithmicDepthBuffer&&dt.setValue(F,"logDepthBufFC",2/(Math.log(ke.far+1)/Math.LN2)),(Oe.isMeshPhongMaterial||Oe.isMeshToonMaterial||Oe.isMeshLambertMaterial||Oe.isMeshBasicMaterial||Oe.isMeshStandardMaterial||Oe.isShaderMaterial)&&dt.setValue(F,"isOrthographic",ke.isOrthographicCamera===!0),L!==ke&&(L=ke,wa=!0,qu=!0)}if(Pe.isSkinnedMesh){dt.setOptional(F,Pe,"bindMatrix"),dt.setOptional(F,Pe,"bindMatrixInverse");let un=Pe.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),dt.setValue(F,"boneTexture",un.boneTexture,H))}Pe.isBatchedMesh&&(dt.setOptional(F,Pe,"batchingTexture"),dt.setValue(F,"batchingTexture",Pe._matricesTexture,H),dt.setOptional(F,Pe,"batchingIdTexture"),dt.setValue(F,"batchingIdTexture",Pe._indirectTexture,H),dt.setOptional(F,Pe,"batchingColorTexture"),Pe._colorsTexture!==null&&dt.setValue(F,"batchingColorTexture",Pe._colorsTexture,H));let Yu=At.morphAttributes;Yu.position===void 0&&Yu.normal===void 0&&Yu.color===void 0||Ut.update(Pe,At,gr),(wa||Ge.receiveShadow!==Pe.receiveShadow)&&(Ge.receiveShadow=Pe.receiveShadow,dt.setValue(F,"receiveShadow",Pe.receiveShadow)),Oe.isMeshGouraudMaterial&&Oe.envMap!==null&&(Di.envMap.value=Li,Di.flipEnvMap.value=Li.isCubeTexture&&Li.isRenderTargetTexture===!1?-1:1),Oe.isMeshStandardMaterial&&Oe.envMap===null&&rt.environment!==null&&(Di.envMapIntensity.value=rt.environmentIntensity),wa&&(dt.setValue(F,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&(Tn=qu,(Jn=Di).ambientLightColor.needsUpdate=Tn,Jn.lightProbe.needsUpdate=Tn,Jn.directionalLights.needsUpdate=Tn,Jn.directionalLightShadows.needsUpdate=Tn,Jn.pointLights.needsUpdate=Tn,Jn.pointLightShadows.needsUpdate=Tn,Jn.spotLights.needsUpdate=Tn,Jn.spotLightShadows.needsUpdate=Tn,Jn.rectAreaLights.needsUpdate=Tn,Jn.hemisphereLights.needsUpdate=Tn),Sn&&Oe.fog===!0&&Be.refreshFogUniforms(Di,Sn),Be.refreshMaterialUniforms(Di,Oe,W,re,g.state.transmissionRenderTarget[ke.id]),xa.upload(F,Ym(Ge),Di,H));var Jn,Tn;if(Oe.isShaderMaterial&&Oe.uniformsNeedUpdate===!0&&(xa.upload(F,Ym(Ge),Di,H),Oe.uniformsNeedUpdate=!1),Oe.isSpriteMaterial&&dt.setValue(F,"center",Pe.center),dt.setValue(F,"modelViewMatrix",Pe.modelViewMatrix),dt.setValue(F,"normalMatrix",Pe.normalMatrix),dt.setValue(F,"modelMatrix",Pe.matrixWorld),Oe.isShaderMaterial||Oe.isRawShaderMaterial){let un=Oe.uniformsGroups;for(let Zu=0,Zv=un.length;Zu<Zv;Zu++){let Qm=un[Zu];li.update(Qm,gr),li.bind(Qm,gr)}}return gr})(E,V,K,ee,X);D.setMaterial(ee,ge);let be=K.index,Ae=1;if(ee.wireframe===!0){if(be=_e.getWireframeAttribute(K),be===void 0)return;Ae=2}let Re=K.drawRange,Ce=K.attributes.position,Ne=Re.start*Ae,tt=(Re.start+Re.count)*Ae;ae!==null&&(Ne=Math.max(Ne,ae.start*Ae),tt=Math.min(tt,(ae.start+ae.count)*Ae)),be!==null?(Ne=Math.max(Ne,0),tt=Math.min(tt,be.count)):Ce!=null&&(Ne=Math.max(Ne,0),tt=Math.min(tt,Ce.count));let at=tt-Ne;if(at<0||at===1/0)return;let ut;bn.setup(X,ee,xe,K,be);let nt=ye;if(be!==null&&(ut=le.get(be),nt=Ye,nt.setIndex(ut)),X.isMesh)ee.wireframe===!0?(D.setLineWidth(ee.wireframeLinewidth*b()),nt.setMode(F.LINES)):nt.setMode(F.TRIANGLES);else if(X.isLine){let ke=ee.linewidth;ke===void 0&&(ke=1),D.setLineWidth(ke*b()),X.isLineSegments?nt.setMode(F.LINES):X.isLineLoop?nt.setMode(F.LINE_LOOP):nt.setMode(F.LINE_STRIP)}else X.isPoints?nt.setMode(F.POINTS):X.isSprite&&nt.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(C.get("WEBGL_multi_draw"))nt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ke=X._multiDrawStarts,rt=X._multiDrawCounts,At=X._multiDrawCount,Oe=be?le.get(be).bytesPerElement:1,Pe=k.get(ee).currentProgram.getUniforms();for(let Sn=0;Sn<At;Sn++)Pe.setValue(F,"_gl_DrawID",Sn),nt.render(ke[Sn]/Oe,rt[Sn])}else if(X.isInstancedMesh)nt.renderInstances(Ne,at,X.count);else if(K.isInstancedBufferGeometry){let ke=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,rt=Math.min(K.instanceCount,ke);nt.renderInstances(Ne,at,rt)}else nt.render(Ne,at)},this.compile=function(E,V,K=null){K===null&&(K=E),g=qe.get(K),g.init(V),v.push(g),K.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),E!==K&&E.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights();let ee=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ae=X.material;if(ae)if(Array.isArray(ae))for(let ge=0;ge<ae.length;ge++){let xe=ae[ge];Hu(xe,K,X),ee.add(xe)}else Hu(ae,K,X),ee.add(ae)}),g=v.pop(),ee},this.compileAsync=function(E,V,K=null){let ee=this.compile(E,V,K);return new Promise(X=>{function ae(){ee.forEach(function(ge){k.get(ge).currentProgram.isReady()&&ee.delete(ge)}),ee.size!==0?setTimeout(ae,10):X(E)}C.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Vu=null;function Vm(){fr.stop()}function Wm(){fr.start()}let fr=new wv;function Wu(E,V,K,ee){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ie.intersectsSprite(E)){ee&&w.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ce);let ae=Me.update(E),ge=E.material;ge.visible&&f.push(E,ae,ge,K,w.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ie.intersectsObject(E))){let ae=Me.update(E),ge=E.material;if(ee&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),w.copy(E.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),w.copy(ae.boundingSphere.center)),w.applyMatrix4(E.matrixWorld).applyMatrix4(ce)),Array.isArray(ge)){let xe=ae.groups;for(let be=0,Ae=xe.length;be<Ae;be++){let Re=xe[be],Ce=ge[Re.materialIndex];Ce&&Ce.visible&&f.push(E,ae,Ce,K,w.z,Re)}}else ge.visible&&f.push(E,ae,ge,K,w.z,null)}}let X=E.children;for(let ae=0,ge=X.length;ae<ge;ae++)Wu(X[ae],V,K,ee)}function jm(E,V,K,ee){let X=E.opaque,ae=E.transmissive,ge=E.transparent;g.setupLightsView(K),te===!0&&me.setGlobalState(y.clippingPlanes,K),ee&&D.viewport(z.copy(ee)),X.length>0&&Ol(X,V,K),ae.length>0&&Ol(ae,V,K),ge.length>0&&Ol(ge,V,K),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function Xm(E,V,K,ee){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ee.id]===void 0&&(g.state.transmissionRenderTarget[ee.id]=new Yt(1,1,{generateMipmaps:!0,type:C.has("EXT_color_buffer_half_float")||C.has("EXT_color_buffer_float")?Jr:Xn,minFilter:xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));let X=g.state.transmissionRenderTarget[ee.id],ae=ee.viewport||z;X.setSize(ae.z*y.transmissionResolutionScale,ae.w*y.transmissionResolutionScale);let ge=y.getRenderTarget(),xe=y.getActiveCubeFace(),be=y.getActiveMipmapLevel();y.setRenderTarget(X),y.getClearColor(G),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),U&&Fe.render(K);let Ae=y.toneMapping;y.toneMapping=ri;let Re=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),g.setupLightsView(ee),te===!0&&me.setGlobalState(y.clippingPlanes,ee),Ol(E,K,ee),H.updateMultisampleRenderTarget(X),H.updateRenderTargetMipmap(X),C.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Ne=0,tt=V.length;Ne<tt;Ne++){let at=V[Ne],ut=at.object,nt=at.geometry,ke=at.material,rt=at.group;if(ke.side===tn&&ut.layers.test(ee.layers)){let At=ke.side;ke.side=en,ke.needsUpdate=!0,qm(ut,K,ee,nt,ke,rt),ke.side=At,ke.needsUpdate=!0,Ce=!0}}Ce===!0&&(H.updateMultisampleRenderTarget(X),H.updateRenderTargetMipmap(X))}y.setRenderTarget(ge,xe,be),y.setClearColor(G,Y),Re!==void 0&&(ee.viewport=Re),y.toneMapping=Ae}function Ol(E,V,K){let ee=V.isScene===!0?V.overrideMaterial:null;for(let X=0,ae=E.length;X<ae;X++){let ge=E[X],xe=ge.object,be=ge.geometry,Ae=ge.group,Re=ge.material;Re.allowOverride===!0&&ee!==null&&(Re=ee),xe.layers.test(K.layers)&&qm(xe,V,K,be,Re,Ae)}}function qm(E,V,K,ee,X,ae){E.onBeforeRender(y,V,K,ee,X,ae),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(y,V,K,ee,E,ae),X.transparent===!0&&X.side===tn&&X.forceSinglePass===!1?(X.side=en,X.needsUpdate=!0,y.renderBufferDirect(K,V,ee,X,E,ae),X.side=Ci,X.needsUpdate=!0,y.renderBufferDirect(K,V,ee,X,E,ae),X.side=tn):y.renderBufferDirect(K,V,ee,X,E,ae),E.onAfterRender(y,V,K,ee,X,ae)}function Fl(E,V,K){V.isScene!==!0&&(V=B);let ee=k.get(E),X=g.state.lights,ae=g.state.shadowsArray,ge=X.state.version,xe=Se.getParameters(E,X.state,ae,V,K),be=Se.getProgramCacheKey(xe),Ae=ee.programs;ee.environment=E.isMeshStandardMaterial?V.environment:null,ee.fog=V.fog,ee.envMap=(E.isMeshStandardMaterial?pe:oe).get(E.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,Ae===void 0&&(E.addEventListener("dispose",Nl),Ae=new Map,ee.programs=Ae);let Re=Ae.get(be);if(Re!==void 0){if(ee.currentProgram===Re&&ee.lightsStateVersion===ge)return Zm(E,xe),Re}else xe.uniforms=Se.getUniforms(E),E.onBeforeCompile(xe,y),Re=Se.acquireProgram(xe,be),Ae.set(be,Re),ee.uniforms=xe.uniforms;let Ce=ee.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Ce.clippingPlanes=me.uniform),Zm(E,xe),ee.needsLights=(function(Ne){return Ne.isMeshLambertMaterial||Ne.isMeshToonMaterial||Ne.isMeshPhongMaterial||Ne.isMeshStandardMaterial||Ne.isShadowMaterial||Ne.isShaderMaterial&&Ne.lights===!0})(E),ee.lightsStateVersion=ge,ee.needsLights&&(Ce.ambientLightColor.value=X.state.ambient,Ce.lightProbe.value=X.state.probe,Ce.directionalLights.value=X.state.directional,Ce.directionalLightShadows.value=X.state.directionalShadow,Ce.spotLights.value=X.state.spot,Ce.spotLightShadows.value=X.state.spotShadow,Ce.rectAreaLights.value=X.state.rectArea,Ce.ltc_1.value=X.state.rectAreaLTC1,Ce.ltc_2.value=X.state.rectAreaLTC2,Ce.pointLights.value=X.state.point,Ce.pointLightShadows.value=X.state.pointShadow,Ce.hemisphereLights.value=X.state.hemi,Ce.directionalShadowMap.value=X.state.directionalShadowMap,Ce.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ce.spotShadowMap.value=X.state.spotShadowMap,Ce.spotLightMatrix.value=X.state.spotLightMatrix,Ce.spotLightMap.value=X.state.spotLightMap,Ce.pointShadowMap.value=X.state.pointShadowMap,Ce.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=Re,ee.uniformsList=null,Re}function Ym(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=xa.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Zm(E,V){let K=k.get(E);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}fr.setAnimationLoop(function(E){Vu&&Vu(E)}),typeof self<"u"&&fr.setContext(self),this.setAnimationLoop=function(E){Vu=E,it.setAnimationLoop(E),E===null?fr.stop():fr.start()},it.addEventListener("sessionstart",Vm),it.addEventListener("sessionend",Wm),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(V),V=it.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,V,I),g=qe.get(E,v.length),g.init(V),v.push(g),ce.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ie.setFromProjectionMatrix(ce,kn,V.reversedDepth),ve=this.localClippingEnabled,te=me.init(this.clippingPlanes,ve),f=Xe.get(E,x.length),f.init(),x.push(f),it.enabled===!0&&it.isPresenting===!0){let ae=y.xr.getDepthSensingMesh();ae!==null&&Wu(ae,V,-1/0,y.sortObjects)}Wu(E,V,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(se,q),U=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,U&&Fe.addToRenderList(f,E),this.info.render.frame++,te===!0&&me.beginShadows();let K=g.state.shadowsArray;we.render(K,E,V),te===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=f.opaque,X=f.transmissive;if(g.setupLights(),V.isArrayCamera){let ae=V.cameras;if(X.length>0)for(let ge=0,xe=ae.length;ge<xe;ge++)Xm(ee,X,E,ae[ge]);U&&Fe.render(E);for(let ge=0,xe=ae.length;ge<xe;ge++){let be=ae[ge];jm(f,E,be,be.viewport)}}else X.length>0&&Xm(ee,X,E,V),U&&Fe.render(E),jm(f,E,V);I!==null&&R===0&&(H.updateMultisampleRenderTarget(I),H.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(y,E,V),bn.resetDefaultState(),P=-1,L=null,v.pop(),v.length>0?(g=v[v.length-1],te===!0&&me.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,x.pop(),f=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,V,K){let ee=k.get(E);ee.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),k.get(E.texture).__webglTexture=V,k.get(E.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:K,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let K=k.get(E);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0};let Wv=F.createFramebuffer();this.setRenderTarget=function(E,V=0,K=0){I=E,M=V,R=K;let ee=!0,X=null,ae=!1,ge=!1;if(E){let xe=k.get(E);if(xe.__useDefaultFramebuffer!==void 0)D.bindFramebuffer(F.FRAMEBUFFER,null),ee=!1;else if(xe.__webglFramebuffer===void 0)H.setupRenderTarget(E);else if(xe.__hasExternalTextures)H.rebindTextures(E,k.get(E.texture).__webglTexture,k.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Re=E.depthTexture;if(xe.__boundDepthTexture!==Re){if(Re!==null&&k.has(Re)&&(E.width!==Re.image.width||E.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(E)}}let be=E.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ge=!0);let Ae=k.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(X=Array.isArray(Ae[V])?Ae[V][K]:Ae[V],ae=!0):X=E.samples>0&&H.useMultisampledRTT(E)===!1?k.get(E).__webglMultisampledFramebuffer:Array.isArray(Ae)?Ae[K]:Ae,z.copy(E.viewport),N.copy(E.scissor),J=E.scissorTest}else z.copy(ne).multiplyScalar(W).floor(),N.copy(he).multiplyScalar(W).floor(),J=$;if(K!==0&&(X=Wv),D.bindFramebuffer(F.FRAMEBUFFER,X)&&ee&&D.drawBuffers(E,X),D.viewport(z),D.scissor(N),D.setScissorTest(J),ae){let xe=k.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,xe.__webglTexture,K)}else if(ge){let xe=V;for(let be=0;be<E.textures.length;be++){let Ae=k.get(E.textures[be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+be,Ae.__webglTexture,K,xe)}}else if(E!==null&&K!==0){let xe=k.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xe.__webglTexture,K)}P=-1},this.readRenderTargetPixels=function(E,V,K,ee,X,ae,ge,xe=0){if(!E||!E.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=k.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(be=be[ge]),be){D.bindFramebuffer(F.FRAMEBUFFER,be);try{let Ae=E.textures[xe],Re=Ae.format,Ce=Ae.type;if(!O.textureFormatReadable(Re))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Ce))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");V>=0&&V<=E.width-ee&&K>=0&&K<=E.height-X&&(E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe),F.readPixels(V,K,ee,X,ze.convert(Re),ze.convert(Ce),ae))}finally{let Ae=I!==null?k.get(I).__webglFramebuffer:null;D.bindFramebuffer(F.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(E,V,K,ee,X,ae,ge,xe=0){if(!E||!E.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=k.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(be=be[ge]),be){if(V>=0&&V<=E.width-ee&&K>=0&&K<=E.height-X){D.bindFramebuffer(F.FRAMEBUFFER,be);let Ae=E.textures[xe],Re=Ae.format,Ce=Ae.type;if(!O.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ne),F.bufferData(F.PIXEL_PACK_BUFFER,ae.byteLength,F.STREAM_READ),E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe),F.readPixels(V,K,ee,X,ze.convert(Re),ze.convert(Ce),0);let tt=I!==null?k.get(I).__webglFramebuffer:null;D.bindFramebuffer(F.FRAMEBUFFER,tt);let at=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await X0(F,at,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ne),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ae),F.deleteBuffer(Ne),F.deleteSync(at),ae}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,V=null,K=0){let ee=Math.pow(2,-K),X=Math.floor(E.image.width*ee),ae=Math.floor(E.image.height*ee),ge=V!==null?V.x:0,xe=V!==null?V.y:0;H.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,ge,xe,X,ae),D.unbindTexture()};let jv=F.createFramebuffer(),Xv=F.createFramebuffer();this.copyTextureToTexture=function(E,V,K=null,ee=null,X=0,ae=null){let ge,xe,be,Ae,Re,Ce,Ne,tt,at;ae===null&&(X!==0?(ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=X,X=0):ae=0);let ut=E.isCompressedTexture?E.mipmaps[ae]:E.image;if(K!==null)ge=K.max.x-K.min.x,xe=K.max.y-K.min.y,be=K.isBox3?K.max.z-K.min.z:1,Ae=K.min.x,Re=K.min.y,Ce=K.isBox3?K.min.z:0;else{let Zn=Math.pow(2,-X);ge=Math.floor(ut.width*Zn),xe=Math.floor(ut.height*Zn),be=E.isDataArrayTexture?ut.depth:E.isData3DTexture?Math.floor(ut.depth*Zn):1,Ae=0,Re=0,Ce=0}ee!==null?(Ne=ee.x,tt=ee.y,at=ee.z):(Ne=0,tt=0,at=0);let nt=ze.convert(V.format),ke=ze.convert(V.type),rt;V.isData3DTexture?(H.setTexture3D(V,0),rt=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(H.setTexture2DArray(V,0),rt=F.TEXTURE_2D_ARRAY):(H.setTexture2D(V,0),rt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);let At=F.getParameter(F.UNPACK_ROW_LENGTH),Oe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Pe=F.getParameter(F.UNPACK_SKIP_PIXELS),Sn=F.getParameter(F.UNPACK_SKIP_ROWS),ju=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ut.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ut.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ae),F.pixelStorei(F.UNPACK_SKIP_ROWS,Re),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ce);let Bl=E.isDataArrayTexture||E.isData3DTexture,Li=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let Zn=k.get(E),rs=k.get(V),ci=k.get(Zn.__renderTarget),Xu=k.get(rs.__renderTarget);D.bindFramebuffer(F.READ_FRAMEBUFFER,ci.__webglFramebuffer),D.bindFramebuffer(F.DRAW_FRAMEBUFFER,Xu.__webglFramebuffer);for(let ss=0;ss<be;ss++)Bl&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,k.get(E).__webglTexture,X,Ce+ss),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,k.get(V).__webglTexture,ae,at+ss)),F.blitFramebuffer(Ae,Re,ge,xe,Ne,tt,ge,xe,F.DEPTH_BUFFER_BIT,F.NEAREST);D.bindFramebuffer(F.READ_FRAMEBUFFER,null),D.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||k.has(E)){let Zn=k.get(E),rs=k.get(V);D.bindFramebuffer(F.READ_FRAMEBUFFER,jv),D.bindFramebuffer(F.DRAW_FRAMEBUFFER,Xv);for(let ci=0;ci<be;ci++)Bl?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Zn.__webglTexture,X,Ce+ci):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Zn.__webglTexture,X),Li?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,rs.__webglTexture,ae,at+ci):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,rs.__webglTexture,ae),X!==0?F.blitFramebuffer(Ae,Re,ge,xe,Ne,tt,ge,xe,F.COLOR_BUFFER_BIT,F.NEAREST):Li?F.copyTexSubImage3D(rt,ae,Ne,tt,at+ci,Ae,Re,ge,xe):F.copyTexSubImage2D(rt,ae,Ne,tt,Ae,Re,ge,xe);D.bindFramebuffer(F.READ_FRAMEBUFFER,null),D.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Li?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(rt,ae,Ne,tt,at,ge,xe,be,nt,ke,ut.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(rt,ae,Ne,tt,at,ge,xe,be,nt,ut.data):F.texSubImage3D(rt,ae,Ne,tt,at,ge,xe,be,nt,ke,ut):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ae,Ne,tt,ge,xe,nt,ke,ut.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ae,Ne,tt,ut.width,ut.height,nt,ut.data):F.texSubImage2D(F.TEXTURE_2D,ae,Ne,tt,ge,xe,nt,ke,ut);F.pixelStorei(F.UNPACK_ROW_LENGTH,At),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Oe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Pe),F.pixelStorei(F.UNPACK_SKIP_ROWS,Sn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ju),ae===0&&V.generateMipmaps&&F.generateMipmap(rt),D.unbindTexture()},this.initRenderTarget=function(E){k.get(E).__webglFramebuffer===void 0&&H.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?H.setTextureCube(E,0):E.isData3DTexture?H.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?H.setTexture2DArray(E,0):H.setTexture2D(E,0),D.unbindTexture()},this.resetState=function(){M=0,R=0,I=null,D.reset(),bn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}};var Bu=r=>document.querySelector(r),zu=await(await fetch("./world.json")).json(),Et=Zl(zu.walls).s,Hy=await Gf(Et,zu.walls),{p:Mt,cat:Ma,cam:Pl}=Et,Yn=new Ki,ur=new ii(-10,10,6,-6,.1,90),ai=new Il({antialias:!1,alpha:!1,powerPreference:"high-performance"});Bu("#game").appendChild(ai.domElement);ai.shadowMap.enabled=!0;ai.shadowMap.type=al;Yn.background=new ue(11652027);Yn.fog=new kr(13689043,.003);var Nm=await(await fetch("./sprites.json")).json(),Dt={},Vy=new la;await Promise.all(Object.keys(Nm).map(async r=>{let e=await Vy.loadAsync(Nm[r].image);e.magFilter=Pt,e.minFilter=xn,e.colorSpace=Ct,["lawn","roof","wall","stone","wood"].includes(r)&&(e.wrapS=e.wrapT=qi),Dt[r]=e}));var oi=new qr(16769965,2.37);oi.castShadow=!0;oi.shadow.mapSize.set(2048,2048);Object.assign(oi.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:.1,far:85});oi.shadow.normalBias=.028;oi.shadow.bias=-32e-5;oi.position.set(-16,25,10);var Lv=new Xr(16774366,16773033,1.82);Yn.add(oi,oi.target,Lv);var Wy=new Hn,Bm=new vn(1,1);Bm.translate(0,.5,0);var zm={value:0},km={value:new A},Om={value:0},jy=Sf(ns);wf(ns,Yn);var Iv=`
uniform sampler2D valleyMask;
uniform float tm;
uniform vec3 runner;
uniform float mist;
varying vec3 scenePos;
`,Dv=`
#ifdef USE_INSTANCING
 vec3 center = instanceMatrix[3].xyz;
 float sway = 0.09*sin(tm*1.9+center.x*1.7+center.z*.77);
 vec2 delta = center.xz-runner.xz;
 float push = (1.-smoothstep(.12,1.38,length(delta)))*(1.-smoothstep(.4,1.7,runner.y));
 transformed.x+= (sway+push*(delta.x>0.?1.:-1.)*.97)*uv.y*uv.y;
 transformed.y*= 1.-push*.46;
#endif`;function Xy(r,e=""){return r.customProgramCacheKey=()=>e,r.onBeforeCompile=t=>{Object.assign(t.uniforms,{tm:zm,runner:km,mist:Om,valleyMask:{value:jy}}),t.vertexShader=Iv+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(e==="bend"?Dv:"")).replace("#include <project_vertex>",`
   vec4 where=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    where=instanceMatrix*where;
   #endif
   scenePos=(modelMatrix*where).xyz;
   #include <project_vertex>`),t.fragmentShader=Iv+t.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 q=scenePos.xz;
   float wave=sin(q.x*.39+tm*.21+cos(q.y*.46))*.55+sin(q.y*.64-tm*.17+q.x*.26)*.33+sin(1.41*q.x+.52*q.y+tm*.42)*.12;
   float cookie=smoothstep(-.26,.66,wave);
   ${e==="ground"?`
   float meadow=.52+.19*sin(q.x*1.2+cos(q.y*1.7))+.19*sin(q.y*1.91-q.x*.9)+.06*sin(q.x*16.+q.y*4.);
   vec2 uvWorld=(q+.095*vec2(sin(q.y*5.3+q.x*.7),cos(q.x*6.1+q.y*2.)))/409.6+.5;
   vec3 surface=texture2D(valleyMask,uvWorld).rgb;
   vec3 turf=mix(vec3(.17,.42,.16),vec3(.72,.83,.27),meadow);
   float marsh=1.-smoothstep(29.,57.,length(q-vec2(-77.,110.)));
   turf=mix(turf,turf*vec3(.54,.63,.95),marsh);
   float lava=1.-smoothstep(10.,26.,length(q-vec2(103.,-94.)));
   turf=mix(turf,vec3(.51,.28,.19),lava);
   float grit=fract(sin(dot(floor(q*6.),vec2(12.32,43.12)))*7638.68);
   if(surface.b>.04)turf=mix(vec3(.19,.29,.075),vec3(.94,.92,.24),surface.b)*(.94+.1*sin(q.x*12.+q.y*.8));
   if(surface.r>.03)turf=mix(turf,vec3(1.43,.98,.51)*(.92+.14*grit),surface.r);
   outgoingLight*=turf;
   if(surface.g>.1){
    float flow=sin(q.y*9.+sin(q.x*1.35+tm)*2.+tm*2.3)+sin(q.x*3.8+q.y*11.-tm*.93);
    vec3 river=mix(vec3(.18,.75,.74),vec3(.036,.32,.52),smoothstep(.54,1.,surface.g));
    river+=vec3(.38,.49,.5)*smoothstep(1.65,2.,flow);
    if(surface.g<.53)river=mix(vec3(.73,.59,.29),vec3(.35,.53,.19),grit);
    if(surface.g>.54&&surface.g<.74)river+=vec3(.22,.29,.25);
    outgoingLight=river*(.38+.62*min(1.,outgoingLight.g*2.25));
   }
   `:""}
   outgoingLight*=mix(vec3(1.),vec3(.54,.67,.82),cookie*.82);
   float forest=(1.-smoothstep(6.,19.,abs(scenePos.x)))*(1.-smoothstep(-19.,-7.5,scenePos.z))*smoothstep(-27.,-18.,scenePos.z);
   outgoingLight=mix(outgoingLight,vec3(.54,.69,.66),clamp((forest*(.59+.09*wave)+mist*.15)*${e==="actor"?".15":"1."},0.,.93));
   #include <opaque_fragment>`)},r}function ku(r,e=16777215,t="",n=!1){return Xy(new tr({map:Dt[r],color:e,alphaTest:n?.38:0,side:n?tn:Ci}),t)}function Dl(r,e=0,t=0,n=0,i=!0){return r.position.set(e,t,n),r.castShadow=i,r.receiveShadow=!0,Yn.add(r),r}Dt.lawn.wrapS=Dt.lawn.wrapT=Yi;Dt.lawn.repeat.set(111,111);Dt.roof.repeat.set(1.7,2);Dt.wall.repeat.set(5,1);Dt.wood.repeat.set(3,1);for(let r of["idle1","idle2","idle3","idle4","cow","cat0","stone","roof","wall","door","wood"])Dt[r].minFilter=Pt;var qy=Dl(new $e(new vn(409.6,409.6),ku("lawn",16777215,"ground")),0,0,0,!1);qy.rotation.x=-Math.PI/2;var si=new je;function Uv(r,e){let t=new Map;for(let n of r){let i=e(n);t.has(i)||t.set(i,[]),t.get(i).push(n)}return t.values()}for(let r of Uv(zu.boxes,e=>e.t+"-"+e.color+"_"+Math.floor(e.x/48)+"_"+Math.floor(e.z/48))){let e=r[0],t=Dl(new Qi(Wy,e.t==="canvas"?new tr({color:e.color}):ku(e.t,e.color),r.length));r.forEach((n,i)=>{si.position.set(n.x,n.y,n.z),si.rotation.set(0,n.turn,n.angle),si.scale.set(n.w,n.h,n.d),si.updateMatrix(),t.setMatrixAt(i,si.matrix)})}var Nv=new nr({map:Dt.wheat,alphaTest:.38,depthPacking:El,side:tn});Nv.onBeforeCompile=r=>{Object.assign(r.uniforms,{tm:zm,runner:km}),r.vertexShader=`uniform float tm;uniform vec3 runner;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Dv)};for(let r of Uv(zu.plants,e=>e.t+"_"+Math.floor(e.x/42)+"_"+Math.floor(e.z/42))){let e=r[0].t,t=e==="wheat"||e==="grass",n=ku(e,e==="wheat"?16771716:16777215,t?"bend":"",!0),i=Dl(new Qi(Bm,n,r.length),0,0,0,e!=="grass");e==="wheat"&&(i.customDepthMaterial=Nv),r.forEach((s,a)=>{si.position.set(s.x,s.y,s.z),si.scale.set(s.w,s.h,1),si.rotation.set(-.27,t?Math.sin(s.z*44+s.x*2)*.57:0,0),si.updateMatrix(),i.setMatrixAt(a,si.matrix);let o=.89+.1*Math.sin(s.x*4.1+s.z*.5);i.setColorAt(a,e==="grass"?new ue(4.1,2.15,.83):new ue(o,o,o))})}xf(await Tf(ns,ai,Yn,oi));function Ul(r,e,t){let n=Dl(new $e(Bm,ku(r,16777215,"actor",!0)));return n.scale.set(t,e,1),n.rotation.x=-.36,n.material.emissive.setRGB(.035,.018,.012),n}var is=Ul("idle1",2,1.52),Um=Ul("cat0",.86,1.09),Ov=Et.cows.map(()=>Ul("cow",2.05,2.57));for(let r of Ov)r.geometry=new vn(1,1,20,16).translate(0,.5,0),r.userData.rest=r.geometry.attributes.position.array.slice(),r.userData.bow=0;var Yy=Array.from({length:5},()=>Dl(new $e(new er(.26),new Ai({color:1044438,emissive:99689,roughness:.18,flatShading:!0})))),Ll=new Fn;Yn.add(Ll);for(let r of[-1,1]){let e=new $e(new Hn(.68,.115,.2),new Ai({color:16755480,emissive:11745284}));e.position.set(.23*r,0,.19),e.rotation.y=-r*.68,e.castShadow=!0,Ll.add(e)}var Gm=new Yt(1,1,{depthBuffer:!0}),Fv=new Ki,Zy=new ii(-1,1,1,-1,0,1),Bv=new kt({uniforms:{picture:{value:Gm.texture},pixel:{value:new Q}},vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D picture;uniform vec2 pixel;varying vec2 st;
 void main(){
 float k=smoothstep(.22,.51,abs(st.y-.48));
 vec3 c=texture2D(picture,st).rgb;
 if(k>.01){
  vec2 d=pixel*k*3.2;
  for(int i=0;i<12;i++){
   float a=float(i)*2.39996;
   c+=texture2D(picture,st+vec2(cos(a),sin(a))*d*sqrt(float(i+1)/12.)).rgb;
  }c/=13.;
 }
 c*=1.06-.27*dot(st-.5,st-.5);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`});Fv.add(new $e(new vn(2,2),Bv));var Fm=.703;ur.rotation.x=-Fm;function zv(){let r=innerWidth/innerHeight,e=Ht(12.65/r,innerHeight<540?10.1:8.5,12.15);Object.assign(ur,{left:-e*r,right:e*r,top:e,bottom:-e}),ur.updateProjectionMatrix();let t=Math.min(devicePixelRatio,1.55,1920/innerWidth),n=Math.floor(innerWidth*t),i=Math.floor(innerHeight*t);ai.setSize(n,i,!1),Gm.setSize(n,i),Bv.uniforms.pixel.value.set(1/n,1/i)}zv();addEventListener("resize",zv);var ba=new Set,yn={x:0,z:0},Mn={jump:!1,cast:!1,x:0,z:0};addEventListener("keydown",r=>{r.repeat||Gu.dialog.open||Hm.dialog.open||(ba.add(r.code),r.code==="Space"&&(Mn.jump=!0,r.preventDefault()),r.code==="KeyJ"&&(Mn.cast=!0),r.code==="KeyK"&&(Mn.fire=!0),r.code==="KeyE"&&(Mn.tend=!0))});addEventListener("keyup",r=>ba.delete(r.code));addEventListener("blur",()=>{ba.clear(),yn.x=yn.z=0});for(let r of["jump","cast","fire"])Bu("#"+r).onclick=()=>Mn[r]=!0;var kv=()=>{ba.clear();for(let r of Object.keys(Mn))Mn[r]=!1;yn.x=yn.z=0},Gu=jf(Et,Dt,Mn,kv),Jy=Wf(ns,Et,Nm,Dt,Ul,ur,Yn),Gv=Hf(ns,Et,Yn,ur,Dt,Ul,oi,Lv),Hm=Vf(Et,Dt,Mn,Gu,Gv,ai.domElement,kv),Ky=bf(Et),dr=Bu("#pad");function Hv(r){let e=dr.getBoundingClientRect(),t=r.clientX-e.left-58,n=r.clientY-e.top-58,i=Math.max(38,Math.hypot(t,n));yn.x=t/i,yn.z=n/i,dr.firstElementChild.style.transform="translate("+yn.x*38+"px,"+yn.z*38+"px)"}dr.onpointerdown=r=>{dr.setPointerCapture(r.pointerId),Hv(r)};dr.onpointermove=r=>{dr.hasPointerCapture(r.pointerId)&&Hv(r)};dr.onlostpointercapture=()=>{yn.x=yn.z=0,dr.firstElementChild.style.transform=""};function $y(){let r=Et.time;zm.value=r,km.value.set(Mt.x,Mt.y,Mt.z),Om.value=Ht((19-Math.abs(Mt.x))/13,0,1)*Ht((-Mt.z-6)/9,0,1)*Ht((Mt.z+27)/9,0,1),Yn.fog.density=.003+Om.value*.009,ur.position.set(Pl.x,36*Math.sin(Fm),Pl.z+36*Math.cos(Fm)-.55-3.1*Ht((5-Pl.z)/8,0,1)*Ht((24-Math.hypot(Pl.x,Pl.z))/8,0,1)),ur.updateMatrixWorld(),is.position.set(Mt.x,Mt.y+.02,Mt.z);let e=Mt.dz<-.55?3:Mt.dz>.55?1:Mt.dx>0?2:4,t=Mt.walk||Mt.y>0,n=t&&Math.abs(Mt.dx)>.35;is.position.y+=t&&Mt.y===0?.105*Math.abs(Math.sin(r*11)):0,is.material.map=Dt[n?"run"+(1+Math.floor(r*9)%4):"idle"+e],Et.workPose&&(is.material.map=Dt["hoe"+{seed:2,irrigate:3,boost:1,harvest:4}[Et.workPose.name]]),is.scale.x=n&&Mt.dx<-.1?-1.52:1.52,is.rotation.z=t?.04*Math.sin(r*11):.014*Math.sin(r*3),is.visible=Mt.cool===0||Math.sin(r*26)>-.25,Um.position.set(Ma.x,Math.max(0,1.02-Math.abs(Ma.z-3)*2,Math.abs(Math.sin(r*9))*.13),Ma.z),Um.scale.x=Ma.vx<0?-1.09:1.09,Um.material.map=Dt["cat"+(Math.hypot(Ma.vx,Ma.vz)>.35?Math.floor(r*10)%6:0)],Et.cows.forEach((i,s)=>{let a=Ov[s],o=r+s*1.72,c=i.state===1,l=i.state===2;a.position.set(i.x,0,i.z),a.scale.x=-i.face*2.57,a.scale.y=2.04+.026*Math.sin(o*2);let h=a.geometry.attributes.position,u=a.userData.rest,d=Ht(i.timer*3,0,1);a.userData.bow=c?Math.min(d,a.userData.bow+Math.min(.25,(r-(a.userData.time??0))*3)):0,a.userData.time=r;for(let p=0;p<h.count;p++){let m=u[3*p],_=u[3*p+1],f=Ht((-.15-m)*5,0,1)*Ht((_-.32)*6,0,1)*a.userData.bow,g=l?Ht((.36-_)*5,0,1)*Math.sin(o*7)*(m>0?-1:1):0;h.setXY(p,m-.066*f+.065*g,_-f*(.39+.037*Math.sin(o*5))+.04*Math.max(0,g))}h.needsUpdate=!0}),Ll.visible=!!Et.disc,Et.disc&&(Ll.position.set(Et.disc.x,1.16+Mt.y*.4,Et.disc.z),Ll.rotation.y=r*20),Yy.forEach((i,s)=>{let a=Et.gems[s];i.visible=!!a&&!a.got,i.visible&&(i.position.set(a.x,1.03+.14*Math.sin(r*3+s),a.z),i.rotation.y=r*2,i.scale.y=1.48)}),Gu.render(),Jy.draw(),Gv.draw(),Hm.draw(),!Ky()&&(ai.setRenderTarget(Gm),ai.render(Yn,ur),ai.setRenderTarget(null),ai.render(Fv,Zy))}var Pv=performance.now();function Vv(r){let e=(n,i)=>+(ba.has(n)||ba.has(i));Mn.x=yn.x+e("KeyD","ArrowRight")-e("KeyA","ArrowLeft"),Mn.z=yn.z+e("KeyS","ArrowDown")-e("KeyW","ArrowUp");let t=Math.min(.12,(r-Pv)/1e3);Pv=r,Et.delta=t,document.hidden||Hy(Mn,t,Gu.dialog.open||Hm.dialog.open||Bu("#saves").open),$y(),requestAnimationFrame(Vv)}document.querySelector("#loading").remove();requestAnimationFrame(Vv);
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
