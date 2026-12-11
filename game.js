
var AC='#5B8DEF',SF='#141B2E',BRD='#27324F',MU='#8FA0C2',RED='#FF6B6B',GRN='#3DDC97';
var WRAP=document.getElementById('w'),APP=document.getElementById('app');
function fitApp(){var w=window.innerWidth,h=window.innerHeight,s=Math.min(w/844,h/390);if(!s)return;APP.style.transformOrigin='0 0';APP.style.transform='translate('+(-422*s)+'px,'+(-195*s)+'px) scale('+s+')';}
window.addEventListener('resize',fitApp);window.addEventListener('orientationchange',fitApp);fitApp();
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function pois(l){var L=Math.exp(-l),k=0,p=1;do{k++;p*=Math.random();}while(p>L);return k-1;}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function av(a){return a.length?a.reduce(function(s,x){return s+x;},0)/a.length:60;}
function clp(x,a,b){return Math.max(a,Math.min(b,x));}
function hash(s){var h=7;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return h;}
function lum(c){var n=parseInt(c.slice(1),16);return(((n>>16)*299)+(((n>>8)&255)*587)+((n&255)*114))/1000;}
function cd(a,b){var x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);return Math.hypot((x>>16)-(y>>16),((x>>8)&255)-((y>>8)&255),(x&255)-(y&255));}
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
function code(n){return n.replace(/[^A-Za-zÇĞİÖŞÜçğıöşü]/g,'').slice(0,3).toLocaleUpperCase('tr');}
function lg(){return Math.exp((Math.random()+Math.random()+Math.random()-1.5)*0.5);}
/* ---- ses ---- */
var AUD=null;
function aud(){if(!S.set.snd)return null;if(!AUD){try{AUD=new (window.AudioContext||window.webkitAudioContext)();}catch(e){return null;}}if(AUD.state==='suspended')AUD.resume();return AUD;}
function nz(a,t0,dur,gain,hp){var n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);var s=a.createBufferSource();s.buffer=b;var f=a.createBiquadFilter();f.type='highpass';f.frequency.value=hp;var g=a.createGain();g.gain.value=gain;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t0);}
function sfx(t){var a=aud();if(!a)return;var n=a.currentTime,g=a.createGain();g.connect(a.destination);
if(t==='touch'||t==='kick'){var o=a.createOscillator(),k=t==='kick';o.type='sine';o.frequency.setValueAtTime(k?200:150,n);o.frequency.exponentialRampToValueAtTime(55,n+0.1);g.gain.setValueAtTime(k?0.5:0.28,n);g.gain.exponentialRampToValueAtTime(0.001,n+(k?0.18:0.11));o.connect(g);o.start(n);o.stop(n+0.2);nz(a,n,k?0.05:0.03,k?0.25:0.12,1500);}
else if(t==='whistle'){var o2=a.createOscillator();o2.type='triangle';for(var i=0;i<8;i++)o2.frequency.setValueAtTime(i%2?2780:2640,n+i*0.07);g.gain.setValueAtTime(0.0001,n);g.gain.exponentialRampToValueAtTime(0.16,n+0.04);g.gain.setValueAtTime(0.16,n+0.5);g.gain.exponentialRampToValueAtTime(0.001,n+0.62);o2.connect(g);o2.start(n);o2.stop(n+0.65);}
else if(t==='goal'){var s=a.createBufferSource(),len=a.sampleRate*2.6,b=a.createBuffer(1,len,a.sampleRate),d=b.getChannelData(0);for(var j=0;j<len;j++)d[j]=Math.random()*2-1;s.buffer=b;var f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=700;f.Q.value=0.6;g.gain.setValueAtTime(0.0001,n);g.gain.exponentialRampToValueAtTime(0.22,n+0.4);g.gain.exponentialRampToValueAtTime(0.001,n+2.5);s.connect(f);f.connect(g);s.start(n);}}
/* ---- avatar ---- */
var HP=[['Kısa','M30 42Q30 20 50 20Q70 20 70 42Q62 32 50 32Q38 32 30 42Z'],['Dalgalı','M28 48Q22 18 50 17Q78 18 72 48Q68 30 56 30Q44 27 36 34Q30 38 28 48Z'],['Fade','M31 40Q32 25 50 25Q68 25 69 40Q60 31 50 31Q40 31 31 40Z'],['Kıvırcık','M26 46Q18 34 28 24Q30 12 42 13Q50 8 58 13Q70 12 72 24Q82 34 74 46Q72 34 50 32Q28 34 26 46Z'],['Uzun','M27 48Q24 17 50 17Q76 17 73 48L74 76Q66 70 66 52Q62 30 50 30Q38 30 34 52Q34 70 26 76Z'],['Topuz','M30 42Q30 20 50 20Q70 20 70 42Q62 32 50 32Q38 32 30 42Z M43 14a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z'],['Sıfır','','dots'],['Mohawk','M44 32Q50 6 56 32Q50 26 44 32Z'],['Kel','']];
var BEARD=[['Yok','',1],['Kirli sakal','M34 52Q36 68 50 68Q64 68 66 52Q58 60 50 60Q42 60 34 52Z',0.35],['Kısa sakal','M34 52Q36 70 50 70Q64 70 66 52Q58 62 50 62Q42 62 34 52Z',1],['Uzun sakal','M33 50Q33 84 50 86Q67 84 67 50Q60 64 50 64Q40 64 33 50Z',1],['Bıyık','M42 55Q50 52 58 55Q50 59 42 55Z',1],['Keçi sakalı','M42 55Q50 52 58 55Q50 59 42 55Z M45 62Q50 76 55 62Q50 66 45 62Z',1]];
var TOPS=['Ceket','Tişört','Eşofman üstü'],BOTS=['Pantolon','Şort','Eşofman'],GLS=['Yok','Yuvarlak','Kare','Güneş'],EAR=['Yok','Sol','Sağ','İkisi'],HEAR=['Yok','Sol','Sağ','İkisi'];
var PHC=['#1C1410','#5A3A22','#D9B25A','#A8472B','#B9B9C2','#6B2C91','#2E7DD1'],PSK=['#F7DCC4','#F1C9A5','#D9A47C','#A8744C','#8A5A3C','#6E4A30'],PTC=['#5B8DEF','#F2F5FF','#8B7CF6','#FF6B6B','#243049','#2BB3A3'],PBC=['#1F2A44','#3B3B4A','#6B7280','#2B5BA8','#7A4B2A','#111827'];
var AV={h:0,hc:'#1C1410',b:0,s:'#F1C9A5',tp:0,tc:'#5B8DEF',bt:0,bc:'#1F2A44',gl:0,er:0,ha:0,name:''};
function avs(full){var A=AV,hc=A.hc,sk=A.s,tc=A.tc,bc=A.bc,g='<svg viewBox="0 0 100 '+(full?160:100)+'" width="100%" height="100%" role="img"><title>Menajer</title>'+(full?'':'<circle cx="50" cy="50" r="50" fill="#1B2540"/>');
if(full){if(A.bt===1)g+='<rect x="30" y="112" width="18" height="18" fill="'+bc+'"/><rect x="52" y="112" width="18" height="18" fill="'+bc+'"/><rect x="31" y="130" width="16" height="20" fill="'+sk+'"/><rect x="53" y="130" width="16" height="20" fill="'+sk+'"/>';else{g+='<rect x="30" y="112" width="18" height="40" fill="'+bc+'"/><rect x="52" y="112" width="18" height="40" fill="'+bc+'"/>';if(A.bt===2)g+='<rect x="30" y="112" width="2" height="40" fill="#fff" fill-opacity=".6"/><rect x="68" y="112" width="2" height="40" fill="#fff" fill-opacity=".6"/>';}g+='<ellipse cx="39" cy="153" rx="10" ry="4" fill="#EEE"/><ellipse cx="61" cy="153" rx="10" ry="4" fill="#EEE"/>';}
if(A.tp===1)g+='<path d="M12 90L10 116L20 118L22 94Z" fill="'+sk+'"/><path d="M88 90L90 116L80 118L78 94Z" fill="'+sk+'"/><path d="M22 72L12 90L22 94L28 80Z" fill="'+tc+'"/><path d="M78 72L88 90L78 94L72 80Z" fill="'+tc+'"/>';else g+='<path d="M22 74L10 116L21 119L28 84Z" fill="'+tc+'"/><path d="M78 74L90 116L79 119L72 84Z" fill="'+tc+'"/>';
g+='<circle cx="15" cy="120" r="4.5" fill="'+sk+'"/><circle cx="85" cy="120" r="4.5" fill="'+sk+'"/><path d="M22 72Q22 67 38 67L62 67Q78 67 78 72L80 114L20 114Z" fill="'+tc+'"/>';
if(A.tp===0)g+='<path d="M50 67L40 92L50 114L60 92Z" fill="#fff" fill-opacity=".14"/><path d="M46 67L50 80L54 67Z" fill="#E9E9F0"/>';if(A.tp===2)g+='<path d="M50 67V114" stroke="#fff" stroke-opacity=".55" stroke-width="1.2"/><path d="M42 67L50 74L58 67" stroke="#fff" stroke-opacity=".4" fill="none"/>';
g+='<rect x="44" y="60" width="12" height="12" fill="'+sk+'"/><circle cx="32" cy="48" r="4" fill="'+sk+'"/><circle cx="68" cy="48" r="4" fill="'+sk+'"/><ellipse cx="50" cy="46" rx="18" ry="21" fill="'+sk+'"/>';
if(A.ha===1||A.ha===3)g+='<path d="M30 44Q25 52 30 58" stroke="#D8B89A" stroke-width="2.4" fill="none"/><circle cx="30" cy="59" r="2.2" fill="#C9A27E"/>';if(A.ha>=2)g+='<path d="M70 44Q75 52 70 58" stroke="#D8B89A" stroke-width="2.4" fill="none"/><circle cx="70" cy="59" r="2.2" fill="#C9A27E"/>';
var H=HP[A.h];if(H[1])g+='<path d="'+H[1]+'" fill="'+hc+'"/>';if(H[2]==='dots'){for(var y=27;y<=40;y+=3)for(var x=33;x<=67;x+=3){if(Math.pow((x-50)/17,2)+Math.pow((y-46)/20,2)<1&&y<34+Math.abs(x-50)*0.38)g+='<circle cx="'+x+'" cy="'+y+'" r="0.8" fill="'+hc+'" fill-opacity=".75"/>';}}
if(BEARD[A.b][1])g+='<path d="'+BEARD[A.b][1]+'" fill="'+hc+'" fill-opacity="'+BEARD[A.b][2]+'"/>';
g+='<circle cx="43" cy="47" r="2" fill="#1C1410"/><circle cx="57" cy="47" r="2" fill="#1C1410"/><path d="M44 56Q50 61 56 56" stroke="#1C1410" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
if(A.gl===1)g+='<circle cx="43" cy="47" r="5" fill="none" stroke="#1C1410" stroke-width="1.3"/><circle cx="57" cy="47" r="5" fill="none" stroke="#1C1410" stroke-width="1.3"/><path d="M48 47H52" stroke="#1C1410" stroke-width="1.3"/>';if(A.gl===2)g+='<rect x="37" y="42" width="11" height="9" rx="1.5" fill="none" stroke="#1C1410" stroke-width="1.3"/><rect x="52" y="42" width="11" height="9" rx="1.5" fill="none" stroke="#1C1410" stroke-width="1.3"/><path d="M48 46H52" stroke="#1C1410" stroke-width="1.3"/>';if(A.gl===3)g+='<rect x="37" y="42" width="11" height="9" rx="2" fill="#0B1020"/><rect x="52" y="42" width="11" height="9" rx="2" fill="#0B1020"/><path d="M48 46H52" stroke="#0B1020" stroke-width="1.5"/>';
if(A.er===1||A.er===3)g+='<circle cx="32" cy="54" r="1.9" fill="#E8C14A"/>';if(A.er>=2)g+='<circle cx="68" cy="54" r="1.9" fill="#E8C14A"/>';
return g+'</svg>';}
function paint(){document.querySelectorAll('[data-av]').forEach(function(e){e.innerHTML=avs(e.dataset.av==='full');});}
var CT=0;
function rowChips(box,label,arr,key){var d=document.createElement('div');d.innerHTML='<div class="m" style="margin-bottom:4px">'+label+'</div>';var r=document.createElement('div');r.style.cssText='display:flex;gap:5px;flex-wrap:wrap';arr.forEach(function(n,i){var b=document.createElement('button');b.className='ch'+(AV[key]===i?' sel':'');b.textContent=Array.isArray(n)?n[0]:n;b.onclick=function(){AV[key]=i;Array.prototype.forEach.call(r.children,function(x,k){x.classList.toggle('sel',k===i);});paint();};r.appendChild(b);});d.appendChild(r);box.appendChild(d);}
function rowColor(box,label,pre,key){var d=document.createElement('div');d.innerHTML='<div class="m" style="margin-bottom:4px">'+label+'</div>';var r=document.createElement('div');r.style.cssText='display:flex;gap:7px;flex-wrap:wrap;align-items:center';var inp=document.createElement('input');inp.type='color';inp.value=AV[key];inp.title='Özel renk';pre.forEach(function(c){var b=document.createElement('button');b.className='sw'+(AV[key]===c?' sel':'');b.style.background=c;b.setAttribute('aria-label',label+' '+c);b.onclick=function(){AV[key]=c;Array.prototype.forEach.call(r.querySelectorAll('.sw'),function(x){x.classList.toggle('sel',x===b);});inp.value=c;paint();};r.appendChild(b);});inp.oninput=function(){AV[key]=inp.value;Array.prototype.forEach.call(r.querySelectorAll('.sw'),function(x){x.classList.remove('sel');});paint();};r.appendChild(inp);var t=document.createElement('span');t.className='m';t.textContent='Özel';r.appendChild(t);d.appendChild(r);box.appendChild(d);}
function renderCreator(){var o=document.getElementById('opts');o.innerHTML='';document.getElementById('nmi').value=AV.name||'';chkName();
if(CT===0){rowColor(o,'Ten rengi',PSK,'s');rowChips(o,'Saç stili',HP,'h');rowColor(o,'Saç rengi',PHC,'hc');rowChips(o,'Sakal',BEARD,'b');}
if(CT===1){rowChips(o,'Üst',TOPS,'tp');rowColor(o,'Üst rengi',PTC,'tc');rowChips(o,'Alt',BOTS,'bt');rowColor(o,'Alt rengi',PBC,'bc');}
if(CT===2){rowChips(o,'Gözlük',GLS,'gl');rowChips(o,'Küpe',EAR,'er');rowChips(o,'İşitme cihazı',HEAR,'ha');}
var t=document.getElementById('ctb');t.innerHTML='';['Yüz','Giyim','Aksesuar'].forEach(function(n,i){var b=document.createElement('button');b.className='ch'+(CT===i?' sel':'');b.textContent=n;b.onclick=function(){CT=i;renderCreator();};t.appendChild(b);});}
function rn(n){return Math.floor(Math.random()*n);}
document.getElementById('rnd').onclick=function(){AV.h=rn(HP.length);AV.b=rn(BEARD.length);AV.hc=PHC[rn(PHC.length)];AV.s=PSK[rn(PSK.length)];AV.tp=rn(3);AV.tc=PTC[rn(PTC.length)];AV.bt=rn(3);AV.bc=PBC[rn(PBC.length)];AV.gl=rn(4);AV.er=rn(4);AV.ha=Math.random()<0.2?1+rn(3):0;renderCreator();paint();};
document.getElementById('nmi').oninput=function(e){AV.name=e.target.value.slice(0,14);chkName();};
var SETS=[['Ses efektleri (topa dokunuş, düdük, gol sevinci)','snd',['Kapalı','Açık']],['Tribün animasyonu ve gol efektleri','fans',['Kapalı','Açık']]];
function buildSettings(){var e=document.getElementById('stl');e.innerHTML='';SETS.forEach(function(s){var d=document.createElement('div');d.innerHTML='<div class="m" style="margin-bottom:4px">'+s[0]+'</div>';var r=document.createElement('div');r.className='tw';s[2].forEach(function(n,i){var b=document.createElement('button');b.className='ch'+(S.set[s[1]]===i?' sel':'');b.textContent=n;b.onclick=function(){S.set[s[1]]=i;Array.prototype.forEach.call(r.children,function(x,k){x.classList.toggle('sel',k===i);});if(s[1]==='snd'&&i)sfx('touch');};r.appendChild(b);});d.appendChild(r);e.appendChild(d);});e.insertAdjacentHTML('beforeend','<div class="m">Müzik seçeneği daha sonra eklenecek.</div>');}
/* ---- veri ---- */
var TEAMS=[['Galatasaray','Rams Park',53978,'#FDB913','#A90432',10,80,[['#A90432','#FDB913'],['#F2F2F2','#A90432'],['#1B2A49','#FDB913']]],['Fenerbahçe','Chobani Stadium',47430,'#FFD100','#0B1F4B',10,79,[['#FFD100','#0B1F4B'],['#F2F2F2','#0B1F4B'],['#111111','#FFD100']]],['Beşiktaş','Tüpraş Stadium',42445,'#111111','#F2F2F2',9.5,76,[['#111111','#F2F2F2'],['#F2F2F2','#111111'],['#B3202A','#111111']]],['Trabzonspor','Papara Park',40980,'#7B1E3A','#1E90FF',9,74,[['#7B1E3A','#1E90FF'],['#F2F2F2','#7B1E3A'],['#111111','#1E90FF']]],['Samsunspor','Samsun 19 Mayıs',33303,'#D61F26','#F2F2F2',8,71,[['#D61F26','#F2F2F2'],['#F2F2F2','#D61F26'],['#111111','#D61F26']]],['Başakşehir','Fatih Terim Stadı',17067,'#F26A21','#0B2A5B',5,71,[['#F26A21','#0B2A5B'],['#0B2A5B','#F26A21'],['#F2F2F2','#F26A21']]],['Göztepe','Gürsel Aksel',20756,'#F6C700','#D61F26',7.5,70,[['#F6C700','#D61F26'],['#F2F2F2','#D61F26'],['#111111','#F6C700']]],['Alanyaspor','Oba Stadı',9789,'#F58220','#1B7F3B',5,68,[['#F58220','#1B7F3B'],['#F2F2F2','#F58220'],['#1B7F3B','#F2F2F2']]],['Konyaspor','Konya Büyükşehir',41600,'#1B7F3B','#F2F2F2',7,67,[['#1B7F3B','#F2F2F2'],['#F2F2F2','#1B7F3B'],['#111111','#1B7F3B']]],['Kasımpaşa','R.T. Erdoğan',13797,'#1E4FA3','#F2F2F2',4.5,67,[['#1E4FA3','#F2F2F2'],['#F2F2F2','#1E4FA3'],['#111111','#1E4FA3']]],['Eyüpspor','R.T. Erdoğan',13797,'#6B2C91','#F6C700',4.5,67,[['#6B2C91','#F6C700'],['#F6C700','#6B2C91'],['#F2F2F2','#6B2C91']]],['Rizespor','Rize Şehir Stadı',14850,'#1B7F3B','#1E66C4',6.5,66,[['#1B7F3B','#1E66C4'],['#F2F2F2','#1B7F3B'],['#1E66C4','#F2F2F2']]],['Gaziantep FK','Gaziantep Stadı',30320,'#D61F26','#111111',6,66,[['#D61F26','#111111'],['#F2F2F2','#D61F26'],['#111111','#D61F26']]],['Amedspor','Diyarbakır Stadı',33000,'#D61F26','#1B7F3B',8,66,[['#D61F26','#1B7F3B'],['#F2F2F2','#D61F26'],['#1B7F3B','#F6C700']]],['Gençlerbirliği','Eryaman Stadı',20000,'#D61F26','#111111',6,65,[['#D61F26','#111111'],['#F2F2F2','#D61F26'],['#111111','#D61F26']]],['Kocaelispor','Kocaeli Stadı',34829,'#1B7F3B','#111111',7,65,[['#1B7F3B','#111111'],['#F2F2F2','#1B7F3B'],['#111111','#F2F2F2']]],['Erzurumspor','Kazım Karabekir',21374,'#1E66C4','#111111',6.5,63,[['#1E66C4','#111111'],['#F2F2F2','#1E66C4'],['#111111','#1E66C4']]],['Çorum FK','Çorum Şehir Stadı',15000,'#D61F26','#F2F2F2',5,63,[['#D61F26','#F2F2F2'],['#F2F2F2','#D61F26'],['#111111','#D61F26']]]];
var KN=['Ev forması','Deplasman forması','Üçüncü forma'],BIG=['Galatasaray','Fenerbahçe','Beşiktaş','Trabzonspor'];
function isDerby(a,b){return BIG.indexOf(a.n)>=0&&BIG.indexOf(b.n)>=0;}
var REAL={'Galatasaray':'K:Uğurcan Çakır:1:81;K:Günay Güvenç:19:68;K:Jankat Yılmaz:24:66;K:Enes Büyük:70:60;D:Wilfried Singo:90:80;D:Davinson Sánchez:6:79;D:Abdülkerim Bardakcı:42:79;D:Ismail Jakobs:4:78;D:Eren Elmalı:17:78;D:Roland Sallai:7:76;D:El Chadaille Bitshiabu:3:72;D:Kaan Ayhan:0:73;D:Kazımcan Karataş:0:70;O:İlkay Gündoğan:20:83;O:Gabriel Sara:8:82;O:Lucas Torreira:34:80;O:Lesley Ugochukwu:18:77;O:Mario Lemina:99:77;O:Aleksei Batrakov:83:70;O:Renato Nhaga:74:68;O:Berat Luş:73:60;F:Victor Osimhen:45:88;F:Rafael Leão:27:87;F:Leroy Sané:10:85;F:Barış Alper Yılmaz:53:78;F:Yunus Akgün:11:77;F:Deniz Gül:21:70;F:Arda Tagay:51:58',
'Beşiktaş':'K:Alexander Nübel:1:80;K:Alemdar:80:66;D:Ouattara:11:74;D:Emmanuel Agbadou:12:76:1;D:Taylan Bulut:22:66;D:Rıdvan Yılmaz:33:70;D:Tiago Djaló:35:74;D:Akdağ:50:66;D:Emirhan Topçu:53:70;D:Michael Murillo:62:73:1;O:Wilfred Ndidi:4:78;O:Salih Özcan:6:76;O:Kartal Kayra Yılmaz:8:68;O:Orkun Kökçü:10:82;O:Olaitan:15:72;O:Václav Černý:18:76;O:Leandro Trossard:19:80;O:Fabio Miretti:21:75;F:Milot Rashica:7:70:1;F:Oh Hyeon-gyu:9:72;F:Ernest Poku:17:74;F:Dušan Vlahović:28:84:1;F:Fakili:29:70;F:Semih Kılıçsoy:90:66:1;F:Hekimoğlu:23:55:1',
'Fenerbahçe':'K:Ederson:31:84;K:Mert Günok:34:72;K:Tarık Çetin:13:66;K:Kuzey Sapaz:75:55;D:Milan Škriniar:37:83;D:Nathan Aké:15:82;D:Nélson Semedo:27:78;D:Rodrigo Becão:50:77;D:Jayden Oosterwolde:24:76;D:Archie Brown:3:75;D:Mert Müldür:18:72;D:Ognjen Mimović:77:68;D:Yiğit Efe Demir:14:66;O:Marco Asensio:10:81;O:N’Golo Kanté:91:78;O:İsmail Yüksek:5:77;F:Romelu Lukaku:9:83;F:Mason Greenwood:11:82;F:Kerem Aktürkoğlu:7:78;F:Vedat Muriqi:19:77;F:Dorgeles Nene:0:77;O:Mattéo Guendouzi:6:80;O:Mert Hakan Yandaş:8:72;O:İrfan Can Kahveci:17:74;O:Bartuğ Elmaz:28:68;F:Oğuz Aydın:70:68;D:Levent Mercan:22:66;D:Kojo Oppong:21:64'};
var FN2=['Kaan','Emre','Burak','Mert','Can','Ozan','Arda','Yusuf','Eren','Tolga','Berk','Cem','Onur','Selim','Barış','Deniz','Kerem','Umut','Okan','Hakan','Serkan','Volkan','Alper','Murat','Oğuz','Taylan','Furkan','Ege','Batu','Tuna'],LN2=['Demir','Aksoy','Çelik','Kaya','Yıldız','Aydın','Şahin','Polat','Koç','Arslan','Güneş','Tan','Özkan','Erdem','Kurt','Bulut','Uçar','Doğan','Acar','Bozkurt','Çakır','Eren','Işık','Korkmaz','Özdemir','Sönmez','Turan','Yavuz','Zengin','Duman'];
var A1=['Boğaz','Marmara','Karadeniz','Ege','Toros','Anadolu','Çukurova','Akdeniz','Bozkır','Kızıl','Mavi','Gümüş','Altın','Yeşil','Dağ','Liman','Ova','Kıyı'],B1=['Aslanları','Kartalları','Fırtınası','Yıldızı','Kaplanları','Spor','Gençlik','Gücü'],PAL=['#D61F26','#1E66C4','#1B7F3B','#F6C700','#6B2C91','#F58220'];
var LGN=['Süper Lig','1. Lig'],SP=['K','D','O','F'],PF=[0.3,0.9,1.15,1];
/* oyuncu: pas, sürme (top sürme), hız, bitiricilik, top kapma + özel yetenek */
function trait(o,h){var c=o.p==='K'?[['Refleks',o.r],['Libero kaleci',o.pas+12]]:o.p==='D'?[['Top kesici',o.tck],['Hızlı bek',o.spd],['Oyun kuran stoper',o.pas],['Hava hakimi',o.r-3+h()*8]]:o.p==='O'?[['Oyun kurucu',o.pas],['Top kesici',o.tck+2],['Dribling ustası',o.car],['Uzun şutçu',o.fin+2]]:[['Bitirici',o.fin],['Hızlı forvet',o.spd],['Dribling ustası',o.car],['Yaratıcı forvet',o.pas+6]];c.sort(function(a,b){return b[1]-a[1];});return c[0][0];}
function mkP(n,p,r,num,ph,inj){var h=rng(hash(n)),b={K:[-15,-30,-20,-40,-20],D:[-2,-8,-2,-18,8],O:[5,2,0,-4,-2],F:[-2,6,6,10,-24]}[p];function g(i){return clp(Math.round(r+b[i]+(h()-0.5)*14),30,95);}
var o={n:n,p:p,r:r,num:num,en:100,pas:g(0),car:g(1),spd:g(2),fin:g(3),tck:g(4),used:false,ph:!!ph,inj:!!inj,gl:0,yel:false};o.ska=trait(o,h);return o;}
function xiAvg(sq){function top(p,n){return sq.filter(function(x){return x.p===p;}).sort(function(a,b){return b.r-a.r;}).slice(0,n).map(function(x){return x.r;});}return Math.round(av(top('K',1).concat(top('D',4),top('O',3),top('F',3))));}
var FG={GK:'K',LB:'D',CB:'D',RB:'D',DM:'O',CM:'O',AM:'O',LM:'O',RM:'O',LW:'F',RW:'F',ST:'F'},DFP={K:'GK',D:'CB',O:'CM',F:'ST'},FPV={GK:[0,0],LB:[1,-1],CB:[1,0],RB:[1,1],DM:[1.8,0],CM:[2,0],AM:[2.4,0],LM:[2.2,-1],RM:[2.2,1],LW:[3,-1],RW:[3,1],ST:[3.2,0]};
function ffit(a,b){if(a===b)return 1;if(a==='GK'||b==='GK')return 0.2;var x=FPV[a]||[2,0],y=FPV[b]||[2,0];return Math.max(0.4,1-0.2*Math.abs(x[0]-y[0])-0.14*Math.abs(x[1]-y[1]));}
function slotFp(s){var c=s.in?s.in.c:2;if(s.k===0)return 'GK';if(s.k===1)return c===0?'LB':c===4?'RB':'CB';if(s.k===2)return c===0?'LM':c===4?'RM':'CM';return c===0?'LW':c===4?'RW':'ST';}
function sqOf(t){if(t.sq)return t.sq;var R=REAL[t.n],RS=!R&&typeof ROSTER!=='undefined'&&ROSTER[t.n],list=[],r=rng(hash(t.n)+7),u={},nu={};
if(R)list=R.split(';').map(function(x){var a=x.split(':'),fp=FPM[a[1]],g=fp?FG[fp]:a[0],p=mkP(a[1],g,+a[3],+a[2],0,a[4]==='1');p.fp=fp||DFP[g];return p;});
else if(RS)list=RS.split(';').map(function(x){var a=x.split(':'),fp=a[3]||'',g=fp?FG[fp]:a[0],rr=Math.max(50,Math.min(90,Math.round(t.pw+2+(rng(hash(a[1]))()-0.5)*16))),p=mkP(a[1],g,rr,+a[2]||0,0,0);p.fp=fp||DFP[g];return p;});
list.forEach(function(p){u[p.n]=1;if(p.num)nu[p.num]=1;});var cnt={K:0,D:0,O:0,F:0};list.forEach(function(p){cnt[p.p]++;});
var tg=(R||RS)?{K:2,D:6,O:6,F:5}:{K:3,D:8,O:8,F:6};
['K','D','O','F'].forEach(function(pos){while(cnt[pos]<tg[pos]){var n;do{n=FN2[Math.floor(r()*FN2.length)]+' '+LN2[Math.floor(r()*LN2.length)];}while(u[n]);u[n]=1;var fq=mkP(n,pos,Math.max(45,Math.round(t.pw+3-cnt[pos]*1.5+(r()-0.5)*6)),0,1,0);fq.fp=pos==='K'?'GK':pos==='D'?['LB','CB','CB','RB'][cnt[pos]%4]:pos==='O'?['DM','CM','CM','AM','LM','RM'][cnt[pos]%6]:['ST','LW','RW','ST'][cnt[pos]%4];list.push(fq);cnt[pos]++;}});
var k=1;list.forEach(function(p){if(!p.num){while(nu[k])k++;p.num=k;nu[k]=1;}});t.sq=list;t.real=(R||RS)?(list.some(function(p){return p.ph;})?1:2):0;return list;}
function mkT(n,pw,o){var r=rng(hash(n)+3);function z(){return[pw+(r()-0.5)*8,pw+(r()-0.5)*8,pw+(r()-0.5)*8];}var kits=o.kits||[[o.c1,o.c2],['#F2F2F2',o.c1],['#111111',o.c1]];return{n:n,pw:pw,form:0,p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0,az:z(),dz:z(),c1:o.c1,c2:o.c2,cap:o.cap,fan:o.fan,sd:o.sd,real:0,sq:null,kits:kits,k1:kits[0][0],k2:kits[0][1]};}
function stam(t){return clp(Math.round(50+(t.pw-58)*0.6),48,88);}
/* ---- kariyer / lig ---- */
var S={club:0,morale:60,board:70,season:1,phase:'days',day:0,wk:1,hist:[],pressDone:false,pa:null,note:'',q:null,ans:null,tab:0,half:0,listA:null,set:{snd:1,fans:1,cam:0,spd:1},builtClub:-1,train:0,kitSel:null,goalTxt:'',goalRank:15},tmr=null;
function mkLeagueTeam(d){return mkT(d[0],d[6],{c1:d[3],c2:d[4],cap:d[2],fan:d[5],sd:d[1],kits:d[7]});}
function build(){S.L=[[],[]];S.listA=null;TEAMS.forEach(function(d){S.L[0].push(mkLeagueTeam(d));});
S.L[0].forEach(function(t){sqOf(t);t.pw=xiAvg(t.sq);});
var LOW=['Antalyaspor','Kayserispor','Fatih Karagümrük','Esenler Erokspor','Bodrum FK','Bursaspor','Vanspor','Batman Petrol Spor','Mardin 1969 Spor'],r=rng(Math.floor(Math.random()*1e9));
for(var i=0;i<18;i++){var nm=i<LOW.length?LOW[i]:A1[i]+' '+B1[i%8];S.L[1].push(mkT(nm,i<3?66:Math.round(54+r()*12),{c1:PAL[i%PAL.length],c2:'#F2F2F2',cap:8000+Math.round(r()*14000),fan:3+Math.round(r()*4),sd:nm+' Stadı'}));}
S.my=S.L[0][S.club];S.my.my=true;S.myLg=0;S.hist=[];fixt();}
function fixt(){var arr=shuf(S.L[S.myLg].slice()),n=18,rounds=[];for(var r=0;r<n-1;r++){var rd=[];for(var i=0;i<n/2;i++){var a=arr[i],b=arr[n-1-i];rd.push(Math.random()<0.5?[a,b]:[b,a]);}rounds.push(rd);arr.splice(1,0,arr.pop());}
shuf(rounds);S.fx=rounds.concat(rounds.map(function(rd){return rd.map(function(p){return[p[1],p[0]];});}));S.wk=1;S.half=0;}
function eff1(t){return t.pw+t.form+(t.my?(S.morale-50)*0.06:0);}
function sc(h,a){var eh=eff1(h),ea=eff1(a),fh=lg()*(Math.random()<0.06?1.5:1),fa=lg()*(Math.random()<0.06?1.5:1);return[pois(Math.min(5,1.3*1.08*Math.pow(eh/ea,1.9)*fh)),pois(Math.min(5,1.3*0.93*Math.pow(ea/eh,1.9)*fa))];}
function add(t,gf,ga){t.p++;t.gf+=gf;t.ga+=ga;if(gf>ga){t.w++;t.pts+=3;}else if(gf===ga){t.d++;t.pts++;}else t.l++;}
function distGoals(t,n){var sq=sqOf(t),w=sq.map(function(p){return(p.p==='F'?3:p.p==='O'?1.4:p.p==='D'?0.35:0.02)*Math.pow(p.fin/70,2)*(p.inj?0:1);}),s=0;w.forEach(function(x){s+=x;});for(var k=0;k<n;k++){var r=Math.random()*s,i=0;while(i<w.length-1&&r>w[i]){r-=w[i];i++;}sq[i].gl=(sq[i].gl||0)+1;}}
function sortL(L){return L.slice().sort(function(a,b){return b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf||a.n.localeCompare(b.n,'tr');});}
function myPair(w){return S.fx[w].filter(function(p){return p[0]===S.my||p[1]===S.my;})[0];}
function oppName(w){var p=myPair(w);return(p[0]===S.my?p[1]:p[0]).n;}
function playWeek(ms){S.L[S.myLg].forEach(function(t){t.form=clp(t.form+(Math.random()-0.5)*1.4,-4,4);});var rd=S.fx[S.wk-1],mine;
rd.forEach(function(p){var my=p[0].my||p[1].my,g=my&&ms?ms:sc(p[0],p[1]);if(!(my&&ms)){distGoals(p[0],g[0]);distGoals(p[1],g[1]);}add(p[0],g[0],g[1]);add(p[1],g[1],g[0]);if(my)mine={home:p[0].my,opp:p[0].my?p[1]:p[0],gs:p[0].my?g[0]:g[1],gc:p[0].my?g[1]:g[0],w:S.wk};});
S.last=mine;S.hist.push(mine);S.wk++;}
function endSeason(){var o=1-S.myLg,O=S.L[o];for(var i=0;i<18;i++)for(var j=0;j<18;j++)if(i!==j){var g=sc(O[i],O[j]);add(O[i],g[0],g[1]);add(O[j],g[1],g[0]);}
var t0=sortL(S.L[0]),t1=sortL(S.L[1]),mt=S.myLg?t1:t0;S.endPos=mt.indexOf(S.my)+1;S.endLg=S.myLg;S.champ=t0[0].n;S.rel=t0.slice(15);S.pro=t1.slice(0,3);
S.L[0]=t0.slice(0,15).concat(S.pro);S.L[1]=t1.slice(3).concat(S.rel);S.myLg=S.L[0].indexOf(S.my)>=0?0:1;}
function newSeason(){S.season++;S.L.forEach(function(L){L.forEach(function(t){t.p=t.w=t.d=t.l=t.gf=t.ga=t.pts=0;t.form=0;if(t.sq)t.sq.forEach(function(p){p.gl=0;});});});S.hist=[];fixt();S.phase='days';S.day=0;S.pressDone=false;S.note='';}
function rank(t){return sortL(S.L[S.L[0].indexOf(t)>=0?0:1]).indexOf(t)+1;}
function fixBlock(half){var h='<div class="tw" style="margin:0 0 6px"><button class="ch'+(half===0?' sel':'')+'" data-act="half" data-h="0">İlk yarı · Hf 1-17</button><button class="ch'+(half===1?' sel':'')+'" data-act="half" data-h="1">İkinci yarı · Hf 18-34</button></div><div class="m" style="margin-bottom:4px">Her rakiple bir maç ev sahibi, bir maç deplasman: yarı başına 17 maç.</div>',ev2=0,dp=0;
for(var w=half*17;w<half*17+17;w++){var p=myPair(w),hm=p[0]===S.my,o=hm?p[1]:p[0],x=S.hist[w],res='';if(hm)ev2++;else dp++;if(x){var r=x.gs>x.gc?'G':x.gs<x.gc?'M':'B';res='<b style="font-weight:500;color:'+(r==='G'?GRN:r==='M'?RED:MU)+'">'+x.gs+'-'+x.gc+' '+r+'</b>';}else res='<span class="m">Güç '+Math.round(o.pw)+'</span>';
h+='<div class="rr" style="'+(w===S.wk-1?'background:#182244;border-radius:8px;padding-left:6px;padding-right:6px':'')+'"><span>Hf '+(w+1)+' · '+(hm?'Ev':'Dep')+' · '+o.n+(isDerby(S.my,o)?' · derbi':'')+'</span>'+res+'</div>';}
return h+'<div class="m" style="margin-top:6px">Bu yarıda '+ev2+' ev, '+dp+' deplasman maçı.</div>';}
/* ---- basın toplantısı ---- */
var BANK={opp:[['{opp} tehlikeli bir takım, kontrataklarına dikkat etmeliyiz.',2,2],['{opp} güçlü ama biz de en az onlar kadar iddialıyız.',3,1],['{opp} için özel bir şey yapmayacağız, kendi oyunumuzu oynayacağız.',2,1]],
inj:[['Şu an {inj} oyuncumuz sakat ya da cezalı, ama kadro derinliğimizden memnunum.',2,1],['Sakatlıklar bizi zorluyor ama bahane aramıyoruz.',3,0],['Sağlık ekibimiz çok iyi çalışıyor, çoğu oyuncu yakında dönüyor.',2,2],['Sakat oyuncuların durumunu açıklamak istemiyorum.',-1,-1]],
tac:[['Rakibe göre ayrıntılı bir plan hazırladık, sürprizler olacak.',3,1],['Oyun felsefemizden vazgeçmeyeceğiz.',2,1],['Bu hafta daha dengeli oynayacağız.',1,2],['Taktiği maçtan önce açıklamam.',0,0]],
fans:[['Tribünün enerjisi bizim 12. adamımız, sonuna kadar bizimle olsunlar.',4,1],['Taraftarımızdan destek bekliyoruz.',2,1],['Beklentilerinin farkındayız, çalışıyoruz.',1,3]],
goal:[['Hedefimiz sezonu iyi bir yerde bitirmek, adım adım gideceğiz.',2,3],['Herkesin kabul edeceği bir hedef koymak istemem.',0,0],['Kupa için yarışmak istiyoruz.',4,-1],['Önce ligde kalmayı garantilemeliyiz.',1,3]],
squad:[['Kadromdan memnunum, her pozisyonda alternatifimiz var.',3,1],['Bir-iki takviye iyi olurdu, yönetimle görüşüyoruz.',1,-1],['Genç oyunculara şans vermek istiyorum.',3,2]],
focus:[['Geçmişte yaşananlar geride kaldı, yalnızca yeni maça odaklıyız.',3,2],['Her maç yeni bir sayfa.',2,2],['Önceki sonuçlar beni ilgilendirmiyor.',-1,0]],
mood:[['Taraftarın tepkisini anlıyorum, sonuçlar gelince memnuniyet de gelir.',1,3],['Memnun olmaları için daha çok kazanmalıyız.',2,1],['Dışarıdaki gürültüye kulak asmıyoruz.',0,-1]],
ref:[['Hakem kararlarını konuşmak istemem.',1,2],['Hakemlere saygım var, adil olsunlar yeter.',2,1],['Bazı kararlar bizi üzdü, VAR\'a güveniyoruz.',2,-3]],
praise:[['Oyuncularımla gurur duyuyorum.',5,1],['Bu galibiyeti taraftarımıza armağan ediyoruz.',3,2],['İyi oynadık ama ayaklar yere basmalı.',2,3],['Daha iyisini yapabiliriz, eksiklerimiz var.',1,3],['Kazandık ama oyunumuzdan memnun değilim.',-2,1]],
key:[['Kırılma anı ikinci yarıdaki baskımızdı.',3,1],['Bir savunma hatasından sonra tempo bizim lehimize döndü.',2,2],['Oyuncu değişikliklerimiz maçı değiştirdi.',3,2]],
perf:[['Oyuncularımın mücadelesinden memnunum, herkes görevini yaptı.',4,1],['Bazıları çok iyiydi, bazıları daha iyi olabilirdi.',1,2],['Kimseyi ayrı tutmam, bu kolektif bir sonuç.',3,2]],
plan:[['{next} maçına odaklanıyoruz, rotasyon yapabiliriz.',1,2],['Aynı kadroyla devam etmek istiyorum.',2,0],['{next} için özel bir plan hazırlayacağız.',2,2],['Önce dinlenme, sonra rakip analizi.',1,2],['Hedefimiz sıradaki maçta da kazanmak.',3,1]],
draw:[['Puan bir puandır, ilerleyeceğiz.',1,1],['İkinci yarıda daha cesur olmalıydık.',-1,2],['Beklentimizin altında kaldık ama moral bozmayacağız.',2,0],['Hakem kararları sonucu etkiledi.',1,-3]],
loss:[['Bu yenilgi benim sorumluluğum.',3,2],['Oyuncularım mücadele etti, şanssızdık.',2,0],['Bazı oyuncular beklentiyi karşılamadı.',-4,1],['Hataları analiz edip düzelteceğiz.',1,3],['Sonuç haksızdı, hakem kararları bizi etkiledi.',1,-3]]};
var PREQ=[['{opp} bu hafta nasıl bir oyun oynar sizce?',0,'opp'],['Kadronuzda sakatlık sorunu var mı?',0,'inj'],['Taktik olarak farklı bir plan düşünüyor musunuz?',0,'tac'],['Taraftarlara maç öncesi mesajınız nedir?',0,'fans'],['Sezonun ilk maçına çıkıyorsunuz. Hedefiniz nedir?',-1,'goal'],['Yeni sezon için kadronuzdan memnun musunuz?',-1,'squad'],['Son maçları geride bırakıp yeni maça nasıl odaklanıyorsunuz?',1,'focus'],['Taraftar son sonuçlardan memnun mu, ne dersiniz?',1,'mood'],['Geçen haftaki hakem kararlarına dair bir şey söyler misiniz?',1,'ref']];
var POSTQ={bigwin:[['{score} gibi net bir galibiyet aldınız. Oyuncularınız için ne söylersiniz?','praise'],['{opp} karşısında rakibi ezdiniz. Bu performans devam eder mi?','praise'],['{next} maçı var. Rotasyon yapacak mısınız?','plan']],win:[['Skor {score}. Maçın kırılma anı neydi?','key'],['Bu galibiyetle hedeflerinize yaklaştınız mı? Sıradaki rakip {next}, planınız nedir?','plan'],['{opp} maçında oyuncularınızın performansı nasıldı?','perf']],draw:[['{score} berabere kaldınız. Bu sonuç sizi tatmin ediyor mu?','draw'],['Puan kaybı gibi mi hissettiniz? {next} maçına nasıl hazırlanacaksınız?','plan'],['İkinci yarıda neden daha fazla risk almadınız?','draw']],loss:[['{opp} karşısında {score} yenildiniz. Maçı kaybettiren detay neydi?','loss'],['Taraftarlar tepkili. {next} maçında neyi değiştireceksiniz?','plan'],['Bu yenilgi hedeflerinizi etkiler mi?','loss']],bigloss:[['{score} gibi ağır bir yenilgi. Sorumluluk kimde?','loss'],['Takım dağıldı mı? İstifa seslerine ne dersiniz?','loss'],['{next} maçı öncesi moral nasıl toparlanacak?','plan']]};
var AS=[['Asistan basın toplantısında: "Hoca maça odaklı, hazırlıklarımız iyi gidiyor."',2,1],['Asistan: "Rakip hakkında yorum yapmak istemiyoruz."',0,0],['Asistan yanlış anlaşılan bir cümle kurdu: "Bazı oyuncular formda değil."',-3,-2],['Asistan: "Taraftarımız bizimle olursa kazanırız."',2,0],['Asistan sorulara boş geçiştirdi, basın sinirlendi.',-1,-2]];
var RN=['Ferit Aksoy','Murat Kaplan','Elif Demirtaş','Serdar Yücel','Ayşe Karaca','Cenk Tuna','Derya Işık','Kerem Aslan','Nazlı Orhan','Tolga Başaran'],RO=['Kanal Pusula Spor','Tribün TV','Gündem Sport','Spor Hattı','Saha Postası'],RT2=['Eleştirmen','Tarafsız','Destekçi'];
function mor(m,b){S.morale=clp(S.morale+m,0,100);S.board=clp(S.board+b,0,100);}
function fillT(t,c){return t.replace(/\{opp\}/g,c.opp).replace(/\{next\}/g,c.next).replace(/\{score\}/g,c.score).replace(/\{inj\}/g,c.inj);}
function ans3(bank,c){return shuf(BANK[bank].slice()).slice(0,3).map(function(x){return[fillT(x[0],c),x[1],x[2]];});}
function rep(){return{name:RN[Math.floor(Math.random()*RN.length)],outlet:RO[Math.floor(Math.random()*RO.length)],att:RT2[Math.floor(Math.random()*3)],seed:Math.floor(Math.random()*1e6)};}
function pickQ(kind){var c={opp:'',next:'sıradaki rakip',score:'',inj:sqOf(S.my).filter(function(p){return p.inj;}).length};
if(kind==='pre'){c.opp=oppName(S.wk-1);var h=S.hist.length>0,pool=PREQ.filter(function(q){return q[1]===0||(q[1]===1&&h)||(q[1]===-1&&!h);}),q=pool[Math.floor(Math.random()*pool.length)];return{q:fillT(q[0],c),a:ans3(q[2],c),rep:rep()};}
var L=S.last,gd=L.gs-L.gc;c.opp=L.opp.n;c.score=L.gs+'-'+L.gc;if(S.wk<=34)c.next=oppName(S.wk-1);
var k=gd>=3?'bigwin':gd>0?'win':gd===0?'draw':gd>-3?'loss':'bigloss',q2=POSTQ[k][Math.floor(Math.random()*POSTQ[k].length)];return{q:fillT(q2[0],c),a:ans3(q2[1],c),rep:rep()};}
function room(rp){var r=rng(rp.seed),skin=['#E8C9A8','#D1A47A','#A9774C','#6E4A30'],hair=['#1C1410','#5A3A22','#B9B9C2','#8A5A2B'],suit=['#2B3550','#3A2E3F','#244A3C','#4A2E2E','#2A2F3A','#6B6B72'],ax=0,g='<rect width="360" height="190" fill="#100710"/><rect width="360" height="100" fill="#4B0E1B"/><rect y="94" width="360" height="6" fill="#2A0A12"/>';
g+='<rect y="100" width="360" height="90" fill="#16161F"/>';[116,140,164].forEach(function(y){g+='<rect y="'+y+'" width="360" height="3" fill="#2B2B3C"/>';});
function person(cx,cy,s,o){var sk=skin[Math.floor(r()*4)],hr=hair[Math.floor(r()*4)],su=suit[Math.floor(r()*6)],st2=Math.floor(r()*3),ring=o.hl?' stroke="#5B8DEF" stroke-width="2.6"':'',arm='stroke="'+su+'" stroke-width="5" stroke-linecap="round" fill="none"',a='<g transform="translate('+cx.toFixed(1)+' '+cy+') scale('+s+')"><rect x="-19" y="-14" width="38" height="44" rx="11" fill="#9A1A2F"/><rect x="-24" y="8" width="9" height="20" rx="3" fill="#6E1424"/><rect x="15" y="8" width="9" height="20" rx="3" fill="#6E1424"/><rect x="-16" y="24" width="32" height="10" rx="4" fill="#B02239"/><path d="M-13 28Q-13 2 0 2Q13 2 13 28Z" fill="'+su+'"'+ring+'/><path d="M-1.8 2L0 13L1.8 2Z" fill="#E9E9F0"/><rect x="-3" y="9" width="6" height="9" fill="#fff" fill-opacity=".85"/>';
if(o.cam)a+='<path d="M-12 12L-10 -3M12 12L10 -3" '+arm+'/>';else if(o.mic)a+='<path d="M12 14L18 -2" '+arm+'/><path d="M-12 14L-7 26" '+arm+'/>';else a+='<path d="M-12 14L-8 27M12 14L8 27" '+arm+'/>';
a+='<ellipse cx="0" cy="-9" rx="8.5" ry="9.5" fill="'+sk+'"'+ring+'/>'+(st2===0?'<path d="M-8.6 -10Q-8 -20 0 -19.5Q8 -20 8.6 -10Q3.5 -14.5 0 -14.5Q-3.5 -14.5 -8.6 -10Z" fill="'+hr+'"/>':st2===1?'<path d="M-9 -7Q-10 -21 0 -20Q10 -21 9 -7Q7 -16 0 -16Q-7 -16 -9 -7Z" fill="'+hr+'"/>':'');
if(o.cam)a+='<rect x="-11" y="-12" width="22" height="13" rx="2" fill="#15151C"/><circle cx="0" cy="-5" r="5.4" fill="#2B2B38" stroke="#888" stroke-width="1.2"/><rect x="-5" y="-15" width="10" height="3" rx="1" fill="#15151C"/>';
if(o.mic)a+='<rect x="15" y="-12" width="5" height="12" rx="2.5" fill="#15151C"/><circle cx="17.5" cy="-14" r="4" fill="#555"/>';return a+'</g>';}
var rows=[[78,0.62,7],[112,0.8,6],[158,1,4]],ask=1+Math.floor(r()*2);
rows.forEach(function(rw,ri){var n=rw[2];for(var i=0;i<n;i++){var cx=360/(n+1)*(i+1),isA=ri===2&&i===ask,cam=!isA&&ri===2&&(i===0||i===n-1)||(ri<2&&r()<0.12),mic=!cam&&(isA||(ri<2&&r()<0.22));g+=person(cx,rw[0],rw[1],{hl:isA,cam:cam,mic:mic});if(isA)ax=cx;if(ri>0&&!cam)g+='<rect x="'+(cx-11)+'" y="'+(rw[0]+27*rw[1])+'" width="22" height="'+(7*rw[1]).toFixed(1)+'" rx="1" fill="#1C1C26" stroke="#3A3A4C" stroke-width="0.6"/>';}});
g+='<rect x="0" y="174" width="360" height="16" fill="#0C0C14"/><rect y="172" width="360" height="3" fill="#2B2B3C"/>';for(var q=0;q<4;q++)g+='<rect x="'+(52+q*80)+'" y="162" width="3" height="12" fill="#444"/><rect x="'+(48+q*80)+'" y="154" width="11" height="10" rx="5" fill="#15151C"/>';
var px=clp(ax-66,4,226);g+='<g class="ntag"><rect x="'+px+'" y="66" width="130" height="26" rx="5" fill="#141B2E" stroke="#5B8DEF" stroke-width="1.2"/><text x="'+(px+7)+'" y="78" font-size="8.5" font-weight="500" fill="#fff">'+rp.name+'</text><text x="'+(px+7)+'" y="88" font-size="6.4" fill="#8FA0C2">'+rp.outlet+' · '+rp.att+'</text></g>';return g;}
var DN=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'],ACT=['Dinlenme günü: oyuncular toparlanıyor','Antrenman: kondisyon çalışması','Antrenman: taktik çalışması','Rakip analizi','Basın toplantısı günü','Hafif idman','Maç günü!'];
var TRN=[['Kondisyon','Her gün enerji +4 fazla toparlanır'],['Moral çalışması','Her gün moral +1'],['Taktik hazırlığı','Maçta gol beklentisi %3 artar'],['Dinlenme','Her gün enerji +9 fazla toparlanır']];
var hb=document.getElementById('hb');
function recover(){sqOf(S.my).forEach(function(p){p.en=Math.min(100,p.en+7+(S.train===0?4:S.train===3?9:0));if(p.inj&&Math.random()<0.06)p.inj=false;});if(S.train===1)mor(1,0);}
function pills(){return '<div style="display:flex;gap:3px;margin:6px 0 8px">'+DN.map(function(d,i){return '<div style="flex:1;text-align:center;padding:6px 0;border-radius:8px;font-size:11px;background:'+(i===S.day?'linear-gradient(135deg,#5B8DEF,#8B7CF6)':SF)+';color:'+(i===S.day?'#fff':MU)+'">'+d+'</div>';}).join('')+'</div>';}
function meters(){var en=Math.round(av(sqOf(S.my).map(function(p){return p.en;})));function m(l,v){return '<div><div class="row m"><span>'+l+'</span><span>'+v+'</span></div><div class="bar"><b style="width:'+v+'%"></b></div></div>';}return '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0 2px">'+m('Moral',S.morale)+m('Yönetim',S.board)+m('Enerji',en)+'</div>';}
function headC(){return '<div class="row"><div><div class="m">Sezon '+S.season+' · '+LGN[S.myLg]+' · '+S.my.n+'</div><div style="font-size:20px;font-weight:500">Hafta '+Math.min(S.wk,34)+'</div></div><div style="text-align:right"><div class="m">Puan</div><div style="font-size:20px;font-weight:500">'+S.my.pts+'</div></div></div>'+meters();}
function pressFull(info){var q=S.q,rp=q.rep,ini=rp.name.split(' ').map(function(x){return x.charAt(0);}).join('').slice(0,2),hue=rp.seed%360,top,bot='',soc='';
var who='<div class="rwho"><span class="rav" style="background:hsl('+hue+',45%,38%)">'+ini+'</span><div><b>'+rp.name+'</b><div class="m">'+rp.outlet+' · '+rp.att+'</div></div><span class="ctag">'+(S.phase==='press'?'Maç öncesi':'Maç sonu')+'</span></div>';
if(!S.ans){top=who+'<div class="pqt"><i class="qm">“</i>'+q.q+'</div>';bot=q.a.map(function(a,i){var s=a[1]+a[2],ic=s>=3?'ti-thumb-up':s<=0?'ti-flame':'ti-scale';return '<button data-act="ans" data-i="'+i+'"><i class="ti '+ic+'"></i>'+a[0]+'</button>';}).join('')+'<button data-act="asst" class="ch"><i class="ti ti-user-share"></i> Toplantıya asistan gönder</button>';}
else if(S.ans.asst){top=who+'<div class="pqt">Asistanını gönderdin. Yorumu bir sonraki gün duyulacak.</div>';bot='<button data-act="cont" class="l" style="grid-column:1/3">Devam</button>';}
else{var a=q.a[S.ans.i],s=a[1]+a[2],P=kwReact(a[0]+' '+q.q,s),H=['@tribunyorum','@kale_arkasi','@haftasonu_mac'];
top=who+'<div class="pqt"><i class="qm">“</i>'+a[0]+'</div><div class="m">Moral '+(a[1]>=0?'+':'')+a[1]+' · Yönetim güveni '+(a[2]>=0?'+':'')+a[2]+'</div>';
soc='<div class="soc">'+P.map(function(t,i){return '<div class="tw2"><b>'+H[(rp.seed+i)%3]+'</b> '+t+'<div class="m"><i class="ti ti-heart"></i> '+(20+(rp.seed*(i+3))%480)+'</div></div>';}).join('')+'</div>';bot='<button data-act="cont" class="l" style="grid-column:1/3">Devam</button>';}
return '<div class="pf"><svg viewBox="0 0 360 190" preserveAspectRatio="xMidYMid slice" role="img"><title>Basın odası</title>'+room(rp)+'</svg><div class="pst">Hafta '+Math.min(S.wk,34)+' · Moral '+S.morale+' · Yönetim '+S.board+(info?' · '+info:'')+'</div><div class="pq">'+top+'</div>'+soc+'<div class="pa">'+bot+'</div></div>';}
function roomCard(){return '<div class="c" style="padding:0;overflow:hidden;height:100%"><svg viewBox="0 0 360 190" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" role="img"><title>Basın odası</title>'+room(S.q.rep)+'</svg></div>';}
function qbody(){var q=S.q,h='<div class="c" style="margin:8px 0"><div class="m" style="margin-bottom:3px">'+(S.phase==='press'?'Maç öncesi basın toplantısı':'Maç sonu basın toplantısı')+' · '+q.rep.name+' ('+q.rep.outlet+')</div><div style="font-size:14px;font-weight:500">'+q.q+'</div></div>';
if(!S.ans){h+='<div style="display:flex;flex-direction:column;gap:6px">'+q.a.map(function(a,i){return '<button class="g" data-act="ans" data-i="'+i+'">'+a[0]+'</button>';}).join('')+'<button class="ch" data-act="asst" style="text-align:center">Toplantıya asistan gönder</button></div>';}
else if(S.ans.asst){h+='<div class="c m">Asistanını gönderdin. Yorumu bir sonraki gün duyulacak.</div><button class="l full" data-act="cont" style="margin-top:8px">Devam</button>';}
else{var a=q.a[S.ans.i];h+='<div class="c" style="margin-bottom:6px">Cevabın: '+a[0]+'</div><div class="m" style="margin-bottom:8px">Moral '+(a[1]>=0?'+':'')+a[1]+' · Yönetim güveni '+(a[2]>=0?'+':'')+a[2]+'</div><button class="l full" data-act="cont">Devam</button>';}
return h;}
function oppCard(){var p=myPair(S.wk-1),home=p[0]===S.my,o=home?p[1]:p[0],H=home?S.my:o,tag=['gerçek kadro','kısmi gerçek kadro','otomatik kadro'][o.real===2?0:o.real===1?1:2],dby=isDerby(S.my,o);return '<div class="c" style="margin:8px 0"><div class="m">Rakip · '+(home?'İç saha':'Deplasman')+(dby?' · <b style="color:'+RED+';font-weight:500">DERBİ</b>':'')+'</div><div style="font-size:16px;font-weight:500">'+o.n+'</div><div class="m">Güç '+Math.round(eff1(o))+' · '+rank(o)+'. sırada · '+tag+'</div><div class="m">'+H.sd+' ('+fmt(H.cap)+') · taraftar popülaritesi '+H.fan+'/10</div></div>';}
/* ---- forma ---- */
function shirt(c1,c2){return '<svg viewBox="0 0 60 60" width="54" height="54"><path d="M18 8L6 16L12 28L19 24V54H41V24L48 28L54 16L42 8Q36 14 30 14Q24 14 18 8Z" fill="'+c1+'" stroke="'+c2+'" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 8Q30 15 36 8" fill="none" stroke="'+c2+'" stroke-width="3"/></svg>';}
function oppKit(o,mk,oppHome){var order=oppHome?[0,1,2]:[1,0,2],best=order[0],bd=-1;for(var i=0;i<3;i++){var d=cd(o.kits[order[i]][0],mk[0]);if(d>=130)return order[i];if(d>bd){bd=d;best=order[i];}}return best;}
function kitView(){var p=myPair(S.wk-1),home=p[0]===S.my,o=home?p[1]:p[0],sel=S.kitSel!=null?S.kitSel:(home?0:1),mk=S.my.kits[sel],oi=oppKit(o,mk,!home),ok=o.kits[oi],h='<div class="hdr"><div class="t">Forma seç <span class="m" style="font-weight:400">· '+S.my.n+' ('+(home?'ev sahibi':'deplasman')+') · rakip '+o.n+'</span></div></div><div class="two"><div class="a" style="flex:1"><div class="k">';
S.my.kits.forEach(function(k,i){h+='<div class="c'+(i===sel?' sel':'')+'" data-act="kit" data-i="'+i+'" style="text-align:center">'+shirt(k[0],k[1])+'<div style="font-weight:500">'+KN[i]+'</div><div class="m">'+(i===0?'Asıl renkler':i===1?'Alternatif':'Üçüncü')+'</div></div>';});
h+='</div><div class="c" style="display:flex;align-items:center;gap:12px;margin-top:10px">'+shirt(ok[0],ok[1])+'<div><div class="m">Rakip forması (renk çakışmasını önlemek için otomatik)</div><div style="font-weight:500">'+o.n+' · '+KN[oi]+'</div><div class="m" style="color:'+(cd(ok[0],mk[0])>=130?GRN:RED)+'">'+(cd(ok[0],mk[0])>=130?'Renkler birbirine karışmıyor':'Renkler biraz benziyor')+'</div></div></div></div><div class="a" style="width:200px;flex:none;display:flex;flex-direction:column;gap:8px;justify-content:flex-end"><button class="l full" data-act="kitgo" style="height:42px">Maçı başlat</button><button class="g" data-act="kitback" style="text-align:center">Geri</button></div></div>';return h;}
/* ---- takvim ---- */
function extras(){var hs=S.hist.slice(-5),rk=rank(S.my),cards=[];
cards.push('<div class="c"><div class="row"><span style="font-weight:500">Form</span><span class="m">Son '+hs.length+' maç</span></div><div style="display:flex;gap:6px;margin-top:6px">'+(hs.length?hs.map(function(x){var r=x.gs>x.gc?'G':x.gs<x.gc?'M':'B',c=r==='G'?GRN:r==='M'?RED:MU;return '<div title="'+x.opp.n+' '+x.gs+'-'+x.gc+'" style="width:24px;height:24px;border-radius:50%;background:'+c+'22;border:1.5px solid '+c+';color:'+c+';display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:500">'+r+'</div>';}).join(''):'<span class="m">Henüz maç oynanmadı</span>')+'</div></div>');
var okk=rk<=S.goalRank;cards.push('<div class="c"><div class="row"><span style="font-weight:500">Yönetim hedefi</span><span class="m">'+S.goalTxt+'</span></div><div class="m" style="margin-top:4px">Şu an <b style="font-weight:500;color:'+(okk?GRN:RED)+'">'+rk+'. sıra</b> · hedef sıra: '+S.goalRank+' ve üstü</div></div>');
var nx='';for(var w=S.wk-1;w<Math.min(34,S.wk+2);w++){var p=myPair(w),hm=p[0]===S.my,o=hm?p[1]:p[0];nx+='<div class="rr"><span>Hf '+(w+1)+' · '+(hm?'Ev':'Dep')+' · '+o.n+(isDerby(S.my,o)?' · derbi':'')+'</span><span class="m">'+Math.round(o.pw)+'</span></div>';}
cards.push('<div class="c"><div style="font-weight:500;margin-bottom:2px">Sıradaki 3 maç</div>'+nx+'</div>');
cards.push('<div class="c"><div style="font-weight:500">Antrenman odağı</div><div class="tw" style="margin:6px 0 3px">'+TRN.map(function(t,i){return '<button class="ch'+(S.train===i?' sel':'')+'" data-act="train" data-i="'+i+'">'+t[0]+'</button>';}).join('')+'</div><div class="m">'+TRN[S.train][1]+'</div></div>');
var r2=rng(S.wk*97+S.season*13+hash(S.my.n)),pl=sqOf(S.my),pp=pl[Math.floor(r2()*pl.length)],od=oppName(Math.min(S.wk-1,33)),NW=['Taraftar anketi: katılımcıların %'+(40+Math.floor(r2()*45))+'’i '+S.my.n+' yönetiminden memnun.','Basın '+pp.n+' için transfer iddiasını gündeme taşıdı.',od+' maçı öncesi rakip teknik heyet '+S.my.n+' hakkında analiz yaptı.','Spor yazarları '+S.my.n+'’nın bu haftaki formunu tartışıyor.','Kulüp, '+S.my.sd+' için bilet satışlarında artış açıkladı.','Genç oyuncuların antrenmanları teknik heyetin dikkatini çekti.'],nl=shuf(NW).slice(0,3);
cards.push('<div class="c"><div style="font-weight:500;margin-bottom:2px">Gündem</div>'+nl.map(function(x){return '<div class="rr" style="font-size:11.5px">'+x+'</div>';}).join('')+'</div>');
var all=[];S.L[S.myLg].forEach(function(t){if(t.sq)t.sq.forEach(function(p){if(p.gl>0)all.push({p:p,t:t});});});all.sort(function(a,b){return b.p.gl-a.p.gl;});
cards.push('<div class="c"><div style="font-weight:500;margin-bottom:2px">Gol krallığı</div>'+(all.length?all.slice(0,5).map(function(x,i){return '<div class="rr"><span>'+(i+1)+'. '+x.p.n+' <span class="m">'+x.t.n+'</span></span><b style="font-weight:500">'+x.p.gl+'</b></div>';}).join(''):'<div class="m">Henüz gol atan yok.</div>')+'</div>');
return '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:start">'+cards.join('')+'</div>';}
function cal(){if(S.phase==='end')return endView();if(S.phase==='kit')return kitView();
if(S.phase==='press')return pressFull('');
if(S.phase==='post'){var L=S.last,r=L.gs>L.gc?'Galibiyet':L.gs<L.gc?'Mağlubiyet':'Beraberlik';return pressFull(r+' · '+(L.home?S.my.n+' '+L.gs+'-'+L.gc+' '+L.opp.n:L.opp.n+' '+L.gc+'-'+L.gs+' '+S.my.n));}
var left=headC()+pills()+'<div class="c">'+ACT[S.day]+'</div>'+(S.note?'<div class="c" style="margin-top:6px;border-left:3px solid '+AC+'">'+S.note+'</div>':'');
if(S.phase==='matchday'){var mp0=myPair(S.wk-1);left+=oppCard()+asstCard(mp0[0]===S.my?mp0[1]:mp0[0],mp0[0]===S.my);}if(S.phase==='matchday')left+='<button class="l full" data-act="play">Formaları seç ve maça gir</button>';else left+='<button class="l full" data-act="skip" style="margin-top:10px">Maç gününe atla</button>';
return '<div class="two"><div class="a" style="width:300px;flex:none">'+left+'</div><div class="b">'+extras()+'</div></div>';}
function table(){var L=sortL(S.L[S.myLg]),h='<div class="row"><div style="font-size:18px;font-weight:500">'+LGN[S.myLg]+'</div><span class="m">Sezon '+S.season+'</span></div><div class="tb m" style="margin-top:6px;border:0"><span>#</span><span>Takım</span><span>O</span><span>G</span><span>B</span><span>M</span><span>AV</span><span>P</span></div>';
L.forEach(function(t,i){var col=S.myLg===0?(i<2?'#4C8DFF':i===2?'#F2994A':i===3?GRN:i>=15?RED:'transparent'):(i<3?GRN:'transparent');h+='<div class="tb" style="'+(t.my?'background:#182244;border-radius:8px;':'')+'border-left:3px solid '+col+'"><span>'+(i+1)+'</span><span style="text-align:left;'+(t.my?'font-weight:500':'')+'">'+badge(t,14)+' '+t.n+'</span><span>'+t.p+'</span><span>'+t.w+'</span><span>'+t.d+'</span><span>'+t.l+'</span><span>'+(t.gf-t.ga)+'</span><span style="font-weight:500">'+t.pts+'</span></div>';});
return h+'<div class="m" style="margin:8px 0">'+(S.myLg===0?'Mavi: Şampiyonlar Ligi (1. lig aşaması, 2. ön eleme) · Turuncu: Avrupa Ligi · Yeşil: Konferans Ligi · Kırmızı: son 3 takım 1. Lig\'e düşer.':'Yeşil: ilk 3 takım Süper Lig\'e çıkar.')+'</div>';}
function fixView(){return '<div style="font-size:18px;font-weight:500;margin-bottom:6px">Fikstür</div>'+fixBlock(S.half);}
function squadView(){var sq=sqOf(S.my).slice().sort(function(a,b){return SP.indexOf(a.p)-SP.indexOf(b.p)||b.r-a.r;}),tag=['Kadro: gerçek','Kadro: kısmen gerçek, * işaretliler otomatik','Kadro: otomatik üretildi'][S.my.real===2?0:S.my.real===1?1:2];
var h='<div style="font-size:18px;font-weight:500">Kadro</div><div class="m" style="margin-bottom:6px">'+tag+'. Reytingler tahminidir. Kırmızı: sakat. Bit: bitiricilik, Sürme: top sürme, Kapma: top kapma.</div><div class="kd2 m" style="border:0"><span>#</span><span>Oyuncu</span><span>Ort</span><span>Pas</span><span>Hız</span><span>Bit</span><span>Sürme</span><span>Kapma</span><span>Özel yetenek</span></div>';
sq.forEach(function(p){h+='<div class="kd2"><span class="m">'+p.num+'</span><span data-pfn="'+encodeURIComponent(p.n)+'" style="cursor:pointer;'+(p.inj?'color:'+RED:'')+'">'+p.n+(p.ph?'*':'')+' <span class="m">'+(p.fp||p.p)+(p.gl?' · '+p.gl+' gol':'')+(typeof pStat==='function'?pStat(p):'')+'</span></span><span style="font-weight:500">'+p.r+'</span><span>'+p.pas+'</span><span>'+p.spd+'</span><span>'+p.fin+'</span><span>'+p.car+'</span><span>'+p.tck+'</span><span class="m">'+p.ska+'</span></div>';});return h;}
function endView(){var up=S.endLg===0?'Süper Lig':'1. Lig',res=S.endLg===0?(S.endPos>15?'Düştün':'Ligde kaldın'):(S.endPos<=3?'Yükseldin':'Ligde kaldın');function lst(a){return a.map(function(t){return '<div class="rr"><span>'+t.n+'</span><span class="m">'+(t.my?'Sen':'')+'</span></div>';}).join('');}
return '<div class="m">Sezon '+S.season+' bitti</div><div style="font-size:22px;font-weight:500;margin:2px 0 6px">'+up+': '+S.endPos+'. sıra</div><div class="c" style="margin-bottom:8px">'+res+'. Şampiyon (Süper Lig): '+S.champ+'.</div><div class="two" style="height:auto"><div class="b"><div class="m">Düşenler</div>'+lst(S.rel)+'</div><div class="b"><div class="m">Yükselenler</div>'+lst(S.pro)+'</div></div><button class="l" data-act="new" style="margin-top:10px">Yeni sezona başla</button>';}
function moveT2(back){var t2=document.getElementById('t2');if(back&&t2.parentNode!==document.getElementById('pnb')){document.getElementById('pnb').appendChild(t2);t2.style.display='none';}}
function render(){var t2=document.getElementById('t2');if(t2.parentNode===hb)moveT2(true);
if(S.tab===4){hb.innerHTML='';hb.appendChild(t2);t2.style.display='flex';prepTac();drawBoard();syncSl();syncZ();hint();return;}
hb.innerHTML=S.tab===0?cal():S.tab===1?table():S.tab===2?fixView():squadView();}
function rr(){if(S.tab===0)render();}
function adv(){if(S.phase!=='days')return;if(S.day===4&&!S.pressDone){S.phase='press';S.q=pickQ('pre');S.ans=null;rr();return;}
S.day++;recover();if(S.pa){S.note=S.pa[0];mor(S.pa[1],S.pa[2]);S.pa=null;}if(S.day===6)S.phase='matchday';rr();}
hb.onclick=function(e){var b=e.target.closest('[data-act]');if(!b)return;var a=b.dataset.act;
if(a==='ans'){var x=S.q.a[+b.dataset.i];mor(x[1],x[2]);S.ans={i:+b.dataset.i};}
else if(a==='asst'){S.pa=AS[Math.floor(Math.random()*AS.length)];S.ans={asst:true};}
else if(a==='cont'){if(S.phase==='press'){S.pressDone=true;S.phase='days';}else{if(S.wk>34){endSeason();S.phase='end';}else{S.phase='days';S.day=0;S.pressDone=false;S.note='';}}}
else if(a==='skip'){var g=0;while(S.phase==='days'&&g++<10)adv();}
else if(a==='half'){S.half=+b.dataset.h;}
else if(a==='train'){S.train=+b.dataset.i;}
else if(a==='play'){S.phase='kit';S.kitSel=null;}
else if(a==='kit'){S.kitSel=+b.dataset.i;}
else if(a==='kitback'){S.phase='matchday';}
else if(a==='kitgo'){startLive();return;}
else if(a==='new'){newSeason();}
render();};
document.querySelectorAll('[data-nav]').forEach(function(b){b.onclick=function(){S.tab=+b.dataset.nav;if(S.tab===2)S.half=Math.min(1,Math.floor((Math.min(S.wk,34)-1)/17));document.querySelectorAll('[data-nav]').forEach(function(x){x.classList.toggle('on',x===b);});render();};});
function show(id){document.querySelectorAll('.sc').forEach(function(e){e.classList.toggle('on',e.id===id);});}
/* ---- canlı maç motoru ---- */
var FMc={'4-3-3':[1.04,0.99,0.98],'4-4-2':[1,1,1],'3-5-2':[0.98,1.04,0.97]},CN={'4-3-3':[4,3,3],'4-4-2':[4,4,2],'3-5-2':[3,5,2]},SPD=[0.5,1,2,4],SL=['0,5x','1x','2x','4x'],CNM=['Yan','Yüksek','Kuş bakışı'];
var ROWX=[0.05,0.14,0.24,0.34,0.44,0.54,0.64,0.74],COLY=[0.1,0.3,0.5,0.7,0.9],RLN=['Defansif','Destek','Hücum'],RLC=[AC,'#8B7CF6',RED];
var ROFF=[[-0.03,-0.02],[0,0.05],[0.04,0.13]],LF=[0,0.7,1,0.9];
var tac={fm:'4-3-3',t:50,p:50,h:50,w:50,pr:50,z:[1,1,1]},OPP={fm:'4-4-2',t:50,p:50,h:50,w:50,pr:50};
var st,tA,tB,sqA,sqB,lineA,lineB,listA,listB,PA,PB,ball={x:0.5,y:0.5},RF={x:0.5,y:0.3},AR=[{x:0.3},{x:0.7}],hd=null,mode='hold',ph=0,wt=0,fl=null,shotQ=[],goalT=0,RT={po:0.5,xa:1,xb:1},last=0,acc=0,selOut=-1,selIn=-1,spi=1,tab=0,wasRun=true,wasRun2=true,homeA=true,drib=false,gA=[],gB=[],HRA=[],HRB=[],BL=null,BS,RFe,GT,ARe=[],FLe=[],BBg,BBr,BBt,HL,VRg,TRe,RPg,FLS=[],NGE=[],CFe=[],FRe=[],bub=null,rsArm=false,ph2=0,selP=-1,dragI=-1,dragMoved=false,dragStart=null,cam=0,CRel=[],GAel=null,jump=null,vr=null,flag=null,BLD=[0,0],prevR=null,lastWhy='',TR=[],REC=[],rep2=null,pendRep=false,lastFl=0,ballLock=null,netFx=null,celeb=null,CF=[],FLR=[],fxStart=0,chain={a:null,n:0,x:0},offA=[],offB=[],wdA=[],wdB=[];
var CAMS=[{k:0.25,wn:740,yf:150,yn:330},{k:0.12,wn:700,yf:138,yn:326},{k:0.04,wn:660,yf:128,yn:322}],TSC=0.6;
var CMP={K:{K:1,D:0.3,O:0.3,F:0.3},D:{K:0.2,D:1,O:0.8,F:0.5},O:{K:0.2,D:0.82,O:1,F:0.86},F:{K:0.2,D:0.55,O:0.88,F:1}};
function fit(p,sp){return CMP[p.p][sp];}
function blank(){return{g:0,sh:0,sot:0,xg:0,ps:0,pok:0,co:0,fo:0,off:0,yc:0,en:100};}
function eff(p,sp){return p.r*fit(p,sp)*(1-0.12*Math.max(0,(60-p.en)/60));}
function assignSlots(pool,list){var left=pool.filter(function(p){return !p.used&&!p.inj;}),out=[];list.forEach(function(s){var sp=SP[s.k],b=0,bv=-1;var sfp=slotFp(s);left.forEach(function(p,i){var v=eff(p,sp)*Math.pow(ffit(p.fp||DFP[p.p],sfp),1.5);if(v>bv){bv=v;b=i;}});out.push(left.splice(b,1)[0]);});return out;}
function cell(c,r){return{c:c,r:r,x:ROWX[r],y:COLY[c]};}
function kOf(x,i){return i===0?0:x<0.30?1:x<0.59?2:3;}
function colsFor(n,li){return n===1?[2]:n===2?[1,3]:n===3?(li===2?[0,2,4]:[1,2,3]):n===4?[0,1,3,4]:[0,1,2,3,4];}
function baseList(f){var c=CN[f],o=[{k:0,role:1,oc:false,in:cell(2,0),out:cell(2,0)}],rin=[2,4,6];c.forEach(function(n,li){colsFor(n,li).forEach(function(cc){o.push({k:li+1,role:1,oc:false,in:cell(cc,rin[li]),out:null});});});o.forEach(function(s,i){deriveOut(s,i);});return o;}
function deriveOut(s,i){if(s.oc)return;s.out=i===0?cell(2,0):cell(s.in.c,Math.max(1,s.in.r-(s.k>=2?1:0)));}
function avgEn(l){return av(l.map(function(p){return p.en;}));}
function strength(isA){var line=isA?lineA:lineB,lst=isA?listA:listB,c=isA?tac:OPP,f=FMc[c.fm],s=[[],[],[],[]],ra=0,rd=0;line.forEach(function(p,i){var k=lst[i].k,rl=lst[i].role-1;s[k].push(eff(p,SP[k]));if(k>0){if(rl>0){ra+=k>=2?1:0.5;rd-=0.5;}if(rl<0){rd+=k<=2?1:0.5;ra-=0.5;}}});
var F=av(s[3]),M=av(s[2]),D=av(s[1]),G=av(s[0]),mf=isA?0.97+0.06*S.morale/100:1;
var att=(F*0.7+M*0.3)*f[0]*(0.98+0.05*c.w/100)*(1+0.006*ra),ctrl=M*f[1]*(1.03-0.06*c.p/100)*(0.98+0.05*c.h/100)*(1.02-0.04*c.w/100)*(1+0.04*c.pr/100),def=(D*0.7+G*0.3)*f[2]*(1.04-0.09*c.h/100)*(1.02-0.04*c.w/100)*(1+0.006*rd);return{att:att*mf,ctrl:ctrl*mf,def:def*mf};}
function rates(){var a=strength(true),b=strength(false),po=a.ctrl/(a.ctrl+b.ctrl),tm=0.85+0.3*tac.t/100,w=tac.z,sw=w[0]+w[1]+w[2],e=[0,1,2].map(function(i){return tA.az[i]/tB.dz[i];}),me=(e[0]+e[1]+e[2])/3,zm=(w[0]*e[0]+w[1]*e[1]+w[2]*e[2])/sw/me*(1-0.04*(3-sw)/2)*(1+0.03*((tac.w-50)/50)*((w[0]+w[2])/sw-0.5)),fill=st&&st.att?st.att/(homeA?tA:tB).cap:0.8,ha=homeA?1+0.06*fill:0.97,hb2=homeA?0.97:1+0.06*fill,la=(st?st.lkA:1)*(S.train===2?1.03:1),lb=st?st.lkB:1;
return{xa:clp(1.35*tm*(0.95+0.1*tac.p/100)*Math.pow(a.att/b.def,2.2)*(0.6+0.8*po)*zm*ha*la,0.1,4.5),xb:clp(1.35*tm*Math.pow(b.att/a.def,2.2)*(0.6+0.8*(1-po))*hb2*lb,0.1,4.5),po:po};}
function ev(t,g){st.ev.unshift({m:st.min,t:t,g:g});if(st.ev.length>4)st.ev.pop();bub={t:t.length>36?t.slice(0,35)+'…':t,until:performance.now()+2600};}
function sn(p){var w=p.n.split(' ');return w[w.length-1];}
function near(P,x,y,skip){var b=skip?1:0,bd=9;P.forEach(function(p,i){if(skip&&i===0)return;var d=Math.hypot((p.x-x)*1.6,p.y-y);if(d<bd){bd=d;b=i;}});return b;}
function lastDef(P,isMax){var b=1;P.forEach(function(p,i){if(i>0&&(isMax?p.x>P[b].x:p.x<P[b].x))b=i;});return b;}
function shape(list,c,isA){var bl=BLD[isA?0:1],br=isA?ball.x:1-ball.x,bY=isA?ball.y:1-ball.y,wf=0.75+0.5*c.w/100;return list.map(function(p){var x=p.out.x+(p.in.x-p.out.x)*bl,y=p.out.y+(p.in.y-p.out.y)*bl;
if(p.k===0){x+=(br-0.5)*0.04;y=0.5+(y-0.5)*0.6;}else{var ro=ROFF[p.role];x+=(ro[0]+(ro[1]-ro[0])*bl)*LF[p.k]+(br-0.5)*0.1;if(p.k===1)x+=(c.h-50)/100*0.16;else if(p.k===2)x+=(c.h-50)/100*0.08;y=0.5+(y-0.5)*wf;y+=(bY-y)*(0.06+0.16*(1-bl));}
x=clp(x,0.04,0.94);y=clp(y,0.04,0.96);return{x:isA?x:1-x,y:isA?y:1-y};});}
function pull(T,A,LS,i,tx,ty,k,mul){var s=LS[i],Lm=[0.03,0.16,0.24,0.3][s.k]*(0.8+0.25*s.role)*(mul||1);T[i].x=A[i].x+(clp(tx,A[i].x-Lm,A[i].x+Lm)-A[i].x)*k;T[i].y=A[i].y+(clp(ty,A[i].y-Lm,A[i].y+Lm)-A[i].y)*k;}
function takeBall(toA,canFoul,j){var P=toA?PA:PB,hp=(toA?PB:PA)[hd.i];if(j===undefined)j=near(P,hp.x,hp.y,true);
if(canFoul&&Math.random()<0.04+0.22*(toA?tac.pr:OPP.pr)/100){var F=toA?st.A:st.B,pl=(toA?lineA:lineB)[j];F.fo++;ev('Faul: '+sn(pl)+' ('+(toA?tA:tB).n+')',false);sfx('whistle');if(Math.random()<0.25){F.yc++;pl.yel=true;labels();ev('Sarı kart: '+sn(pl),false);}wt=700;mode='wait';ph=0;return;}
hd={a:toA,i:j};ph=0;mode='hold';}
function startVar(isA,j,line,tg,dI){var L=isA?lineA:lineB,D=isA?lineB:lineA,dx=Math.abs(isA?tg.x-line:line-tg.x),cm=Math.round(dx*10500),ax=62+clp(dx/0.10,0,1)*46,att=L[j],def=D[dI];
VRg.innerHTML='<rect width="124" height="78" rx="7" fill="#0B1020" stroke="'+BRD+'"/><rect width="124" height="13" rx="7" fill="#D64545"/><text x="6" y="9.4" font-size="6.5" font-weight="500" fill="#fff">VAR · OFSAYT KONTROLÜ</text><rect x="6" y="17" width="112" height="42" rx="3" fill="#1B4D32"/><line x1="62" y1="17" x2="62" y2="59" stroke="#FF6B6B" stroke-width="1"/><circle cx="62" cy="46" r="4.2" fill="#222B45" stroke="#fff" stroke-width="0.8"/><circle cx="'+ax.toFixed(1)+'" cy="30" r="4.2" fill="#fff"/><text x="'+ax.toFixed(1)+'" y="21.5" text-anchor="middle" font-size="5.2" font-weight="500" fill="#fff">#'+att.num+' '+sn(att)+'</text><text x="62" y="57" text-anchor="middle" font-size="5.2" font-weight="500" fill="#fff">#'+def.num+' '+sn(def)+'</text><rect x="46" y="63" width="72" height="11" rx="5.5" fill="#D64545"/><text x="82" y="70.6" text-anchor="middle" font-size="6" font-weight="500" fill="#fff">OFSAYT +'+cm+' CM</text><text x="9" y="70.6" font-size="5.5" fill="'+MU+'">Hakem kararı</text>';
vr={until:performance.now()+3400};var left=(isA?tg.x:line)<0.5;flag={i:left?0:1,until:performance.now()+1800};}
function pass(forced,fwdOnly){var isA=hd.a,P=isA?PA:PB,Q=isA?PB:PA,L=isA?lineA:lineB,LS=isA?listA:listB,me=P[hd.i],S2=isA?st.A:st.B,sc2=isA?0.1+0.3*tac.p/100:0.2,dir=isA?1:-1,adv=isA?me.x:1-me.x,lf=st.lastFrom,w=[],s=0;
P.forEach(function(p,j){var v=0;if(j!==hd.i){var d=Math.hypot((p.x-me.x)*1.6,p.y-me.y),fw=(p.x-me.x)*dir,zi=p.y<0.34?0:p.y<0.66?1:2,base=fw>0.01?0.3+fw*3:(adv>0.7?0.04:0.18);v=Math.exp(-d/sc2)*base*(j===0?0.15:1)*(isA?0.4+0.6*tac.z[zi]:1);if(lf&&lf.a===isA&&lf.i===j)v*=0.02;var l2=st.lastFrom2;if(l2&&l2.a===isA&&l2.i===j)v*=0.2;if(fwdOnly&&fw<0.02)v*=0.02;if(forced)v=LS[j].k===3?v*Math.pow(L[j].fin/70,2):0;}w.push(v);s+=v;});
if(s<=0){if(!forced){drib=true;return;}takeBall(!isA,false);return;}
var r=Math.random()*s,j=0;while(j<w.length-1&&r>w[j]){r-=w[j];j++;}var tg=P[j];
if(!forced&&j>0){var di=lastDef(Q,isA),line=Q[di].x,off=isA?(tg.x>line+0.004&&tg.x>0.5&&tg.x>me.x):(tg.x<line-0.004&&tg.x<0.5&&tg.x<me.x);
if(off){S2.off++;ev('Ofsayt: '+sn(L[j]),false);sfx('whistle');startVar(isA,j,line,tg,di);hd={a:!isA,i:near(Q,tg.x,tg.y,true)};wt=1500;mode='wait';ph=0;return;}}
S2.ps++;var d0=Math.hypot((tg.x-ball.x)*1.6,tg.y-ball.y),lob=(d0>0.3&&Math.random()<0.6)||Math.random()<0.07;if(SPD[spi]<=2)sfx(lob?'kick':'touch');fl={sx:ball.x,sy:ball.y,ex:tg.x+(isA?0.015:-0.015),ey:tg.y,t:0,dur:clp(d0/(lob?0.0007:0.0006),260,800)*(st.rain?1.18:1),a:isA,j:j,from:hd.i,kind:'pass',safe:forced,lob:lob,arc:lob?Math.min(9,d0*26):0};mode='fly';}
function shoot(){var q=shotQ.shift(),isA=hd.a,S2=isA?st.A:st.B,sh=(isA?lineA:lineB)[hd.i],sq=(sh.fin-65)/100,o=q.out,adv=isA?ball.x:1-ball.x,cl=adv>0.9?(sh.fin-60)/220:0;
if(o==='save'&&Math.random()<clp(0.12+sq*0.6+cl,0,0.6))o='goal';else if(o==='goal'&&Math.random()<clp(0.12-sq*0.6-cl,0,0.5))o='save';
if(o==='goal'){var keep=adv>=0.9?1:adv>=0.85?0.75:adv>=0.8?0.4:adv>=0.74?0.15:0.05;if(Math.random()>keep)o=Math.random()<0.55?'save':'off';}
S2.sh++;S2.xg+=0.07+Math.random()*0.06;if(o!=='off')S2.sot++;else if(Math.random()<0.4)S2.co++;sfx('kick');
var ex,ey,ar;if(o==='goal'){ex=isA?1.022:-0.022;ey=0.5+(Math.random()<0.5?-1:1)*(0.025+Math.random()*0.02);ar=ps(0.5)*4;}else if(o==='save'){ex=isA?0.985:0.015;ey=0.5+(Math.random()-0.5)*0.06;ar=3;}else{ex=isA?1.03:-0.03;ey=0.5+(Math.random()<0.5?-1:1)*(0.1+Math.random()*0.06);ar=ps(0.5)*(Math.random()<0.5?7:3);}
fl={sx:ball.x,sy:ball.y,ex:ex,ey:ey,t:0,dur:400,a:isA,kind:'shot',out:o,who:sn(sh),sho:sh,arc:ar,lob:false};mode='fly';}
function spawnFx(home){var H=homeA?tA:tB,W=homeA?tB:tA,T=home?H:W,n=70,yfar=CAMS[cam].yf;CF=[];for(var i=0;i<n;i++){var x=home?30+Math.random()*780:640+Math.random()*170,y=home?20+Math.random()*(yfar-20):150+Math.random()*170;CF.push({x:x,y:y,vx:(Math.random()-0.5)*1.2,vy:-(1.6+Math.random()*2.4),c:Math.random()<0.6?T.c1:T.c2,rot:Math.random()*360,max:900+Math.random()*1500});}
FLR=[];for(var j=0;j<5;j++)FLR.push({x:home?60+Math.random()*720:660+Math.random()*140,y:home?30+Math.random()*(yfar-40):160+Math.random()*130});fxStart=performance.now();}
function land(){var isA=fl.a,S2=isA?st.A:st.B,scH=isA===homeA;
if(fl.kind==='pass'){var d0=Math.hypot((fl.ex-fl.sx)*1.6,fl.ey-fl.sy),pr=isA?OPP.pr:tac.pr,pas=(isA?lineA:lineB)[fl.from].pas,pe=clp(0.22-0.0035*(pas-60)+0.25*d0+0.06*pr/100,0.03,0.5);
if(!fl.safe&&Math.random()<pe){st.lastFrom=null;hd={a:!isA,i:near(isA?PB:PA,fl.ex,fl.ey,true)};}else{S2.pok++;st.lastFrom2=st.lastFrom;st.lastFrom={a:isA,i:fl.from};hd={a:isA,i:fl.j};}var Rp=(hd.a?PA:PB)[hd.i];ball.x=fl.ex;ball.y=fl.ey;if(Math.hypot((Rp.x-fl.ex)*1.6,Rp.y-fl.ey)>0.025){mode='recv';rcvT=0;ph=0;return;}mode='hold';ph=0;return;}
if(fl.out==='goal'){S2.g++;if(fl.sho)fl.sho.gl=(fl.sho.gl||0)+1;ev('GOL! '+(isA?tA:tB).n+': '+fl.who,true);sfx('goal');goalT=2400;pendRep=true;ballLock={x:fl.ex,y:fl.ey};netFx={id:'ng'+(isA?'R':'L'),until:performance.now()+1600};celeb={isA:isA,cx:isA?0.975:0.025,cy:fl.sy<0.5?0.03:0.97};if(S.set.fans)spawnFx(scH);hd={a:!isA,i:10};st.lastFrom=null;wt=1500;jump={home:scH,until:performance.now()+3200,amp:1};}
else{ev(fl.out==='save'?'Kurtarış: '+(isA?tB:tA).n+' kalecisi':'Auta: '+fl.who,false);hd={a:!isA,i:0};st.lastFrom=null;wt=500;jump={home:scH,until:performance.now()+800,amp:0.35};}
mode='wait';ph=0;}
function aheadGap(me,Q,dir){var g=9;Q.forEach(function(o){var dx=(o.x-me.x)*dir;if(dx>0.01&&Math.abs(o.y-me.y)<0.12+dx*0.5){var d=Math.hypot(dx*1.6,o.y-me.y);if(d<g)g=d;}});return g;}
function decide(){var isA=hd.a,P=isA?PA:PB,Q=isA?PB:PA,L=isA?lineA:lineB,D=isA?lineB:lineA,LS=isA?listA:listB,me=P[hd.i],dir=isA?1:-1,adv=isA?me.x:1-me.x,k=LS[hd.i].k;drib=false;if(isA)st.pa++;else st.pb++;
if(chain.a!==isA)chain={a:isA,n:0,x:adv};chain.n++;var stuck=chain.n>=4&&adv-chain.x<0.05;if(adv-chain.x>0.1){chain.n=0;chain.x=adv;}
var q=shotQ[0],gap=aheadGap(me,Q,dir);
if(q&&q.a===isA){if(adv>0.74||(chain.n>=5&&adv>0.62)){shoot();return;}if(gap>0.13&&k>0){drib=true;return;}pass(true,true);return;}
if(q&&q.a!==isA&&Math.random()<0.45){takeBall(!isA,false);return;}
var j=near(Q,me.x,me.y,true),dq=Math.hypot((Q[j].x-me.x)*1.6,Q[j].y-me.y);
if(dq<0.1){var po=isA?RT.po:1-RT.po,pr=(isA?OPP:tac).pr,pT=clp(0.15*(1.15-dq*6.5)*(1+(D[j].tck-L[hd.i].car)/50)*(1+0.4*pr/100)*(1+(0.5-po)),0.02,0.6);if(Math.random()<pT){takeBall(!isA,true,j);return;}}
if(stuck&&adv>0.72&&!shotQ.length&&Math.random()<0.6){shotQ.push({a:isA,out:Math.random()<0.3?'save':'off'});shoot();chain.n=0;chain.x=adv;return;}
if(stuck&&adv<=0.62&&gap>0.07){drib=true;chain.n=0;chain.x=adv;return;}
if(k>0){var cf=[0,0.55,0.85,1][k],pc=gap>0.16?(0.45+0.4*(L[hd.i].car-55)/45)*cf:0.08;if(adv>0.8)pc*=0.5;if(stuck&&gap>0.1)pc=0.95;if(Math.random()<clp(pc,0,0.95)){drib=true;return;}}
pass(false,stuck);}
function vis(sd){if(mode==='recv'){rcvT+=sd;var hq=(hd.a?PA:PB)[hd.i];if(Math.hypot((hq.x-ball.x)*1.6,hq.y-ball.y)<0.022||rcvT>1800){mode='hold';ph=250;}return;}
if(mode==='wait'){wt-=sd;if(wt<=0)mode='hold';return;}
if(mode==='hold'){ph+=sd;if(ph>=450){ph=0;decide();}}
else{fl.t+=sd;var q=Math.min(1,fl.t/fl.dur);ball.x=fl.sx+(fl.ex-fl.sx)*q;ball.y=fl.sy+(fl.ey-fl.sy)*q;if(q>=1)land();}
if(st.half===2&&st.min>=90+(st.et2||0)&&!shotQ.length&&mode==='hold')finish();}
function aiStep(){var m=st.min;
if(m>=48&&st.subsB<5&&m-st.lastB>=3){var bi=1,bv=999;lineB.forEach(function(p,i){if(i>0&&p.en<bv){bv=p.en;bi=i;}});var c=lineB[bi];
if(c&&c.en<50){var bn=sqB.filter(function(p){return lineB.indexOf(p)<0&&!p.used&&!p.inj;}),pos=SP[listB[bi].k],same=bn.filter(function(p){return p.p===pos;}),pool=same.length?same:bn;pool.sort(function(a,b){return eff(b,pos)-eff(a,pos);});var b=pool[0];
if(b&&!(c.r-b.r>=6&&c.en>36)){c.used=true;lineB[bi]=b;st.subsB++;st.lastB=m;ev('Rakip değişiklik: '+sn(c)+' çıktı, '+sn(b)+' girdi',false);labels();}}}
var d=st.A.g-st.B.g;
if(m>=60&&d>0&&st.aiM!==1){st.aiM=1;OPP.t=70;OPP.h=70;OPP.pr=65;OPP.w=60;ev(tB.n+' hücuma yükleniyor',false);}
if(m>=75&&d<0&&st.aiM!==2){st.aiM=2;OPP.t=35;OPP.h=30;OPP.w=30;OPP.pr=35;ev(tB.n+' savunmaya çekildi',false);}}
function tick(){st.min++;RT=rates();[true,false].forEach(function(isA){var n=pois((isA?RT.xa:RT.xb)/90/0.1026);for(var i=0;i<n&&shotQ.length<6;i++){var on=Math.random()<0.38;shotQ.push({a:isA,out:on?(Math.random()<0.27?'goal':'save'):'off'});}});
lineA.forEach(function(p,i){p.en=Math.max(0,p.en-(0.25+0.3*tac.t/100+0.3*tac.pr/100)*(70/stam(tA))*PF[listA[i].k]);});
lineB.forEach(function(p,i){p.en=Math.max(0,p.en-(0.25+0.3*OPP.t/100+0.3*OPP.pr/100)*(70/stam(tB))*PF[listB[i].k]);});
st.A.en=avgEn(lineA);st.B.en=avgEn(lineB);aiStep();ui();}
function finish(){st.end=true;st.run=false;ev('Maç bitti',false);sfx('whistle');ui();}
function mkWd(){var a=[];for(var i=0;i<11;i++)a.push({x:0,y:0,tx:0,ty:0,t:0});return a;}
function newMatch(){var p=myPair(S.wk-1);tA=S.my;tB=p[0]===S.my?p[1]:p[0];homeA=p[0]===S.my;var H=homeA?tA:tB;sqA=sqOf(tA);sqB=sqOf(tB);sqB.forEach(function(x){x.en=100;});[sqA,sqB].forEach(function(q){q.forEach(function(x){x.used=false;x.yel=false;});});
var mk=tA.kits[S.kitSel!=null?S.kitSel:(homeA?0:1)],oi=oppKit(tB,mk,!homeA);tA.k1=mk[0];tA.k2=mk[1];tB.k1=tB.kits[oi][0];tB.k2=tB.kits[oi][1];
OPP={fm:'4-4-2',t:50,p:50,h:50,w:50,pr:50};var dby=isDerby(tA,tB),fill=clp(0.28+0.072*H.fan+(rank(H)<=6?0.05:0)+(Math.random()-0.5)*0.06,0.25,1);if(dby)fill=Math.max(fill,0.97);cam=S.set.cam;spi=S.set.spd;TR=[];REC=[];rep2=null;pendRep=false;ballLock=null;netFx=null;celeb=null;CF=[];FLR=[];
st={min:0,run:true,end:false,A:blank(),B:blank(),ev:[],pa:0,pb:0,subs:0,subsB:0,lastB:-9,att:Math.round(H.cap*fill),aiM:0,lkA:lg(),lkB:lg(),derby:dby,lastFrom:null,lastFrom2:null};bub=null;vr=null;flag=null;jump=null;chain={a:null,n:0,x:0};offA=[];offB=[];for(var z=0;z<11;z++){offA.push(0);offB.push(0);}wdA=mkWd();wdB=mkWd();
if(!S.listA)S.listA=baseList(tac.fm);listA=S.listA;lineA=assignSlots(sqA,listA);listB=baseList(OPP.fm);lineB=assignSlots(sqB,listB);hd={a:true,i:10};ball={x:0.5,y:0.5};RF={x:0.5,y:0.3};AR=[{x:0.3},{x:0.7}];BLD=[1,0];PA=shape(listA,tac,true);PB=shape(listB,OPP,false);PA.forEach(function(p,i){p.x=0.49;p.y=1.1+i*0.013;});PB.forEach(function(p,i){p.x=0.51;p.y=1.1+i*0.013;});cer={on:true,t:0};
mode='hold';ph=0;acc=0;wt=0;fl=null;shotQ=[];goalT=0;selOut=-1;selIn=-1;selP=-1;RT=rates();prevR=null;st.A.en=avgEn(lineA);st.B.en=avgEn(lineB);
document.getElementById('att').textContent='Hafta '+S.wk+' · '+H.sd+' · '+fmt(st.att)+' seyirci (%'+Math.round(st.att/H.cap*100)+')'+(dby?' · DERBİ':'');

document.getElementById('skr').style.display='none';document.getElementById('simq').style.display='none';buildPitch();labels();drawBoard();ui();sfx('whistle');if(dby&&S.set.fans)spawnFx(true);}
/* ---- kamera ---- */
function sf(y){return 1/(1+CAMS[cam].k*(1-y));}
function tt(y){var C=CAMS[cam],sfar=1/(1+C.k);return(sf(y)-sfar)/(1-sfar);}
function PJ(x,y){var C=CAMS[cam];return[422+(x-0.5)*C.wn*sf(y),C.yf+(C.yn-C.yf)*tt(y)];}
function ps(y){var C=CAMS[cam];return(1+0.4*tt(y)*Math.min(1,C.k/0.2))*1.2;}
function pts(a){return a.map(function(p){var q=PJ(p[0],p[1]);return q[0].toFixed(1)+','+q[1].toFixed(1);}).join(' ');}
function lp(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];}
function pp2(a){return a[0].toFixed(1)+','+a[1].toFixed(1);}
function goals(){var s='',h=ps(0.5)*11;[[0,-0.024],[1,0.024]].forEach(function(d){var x0=d[0],xb=x0+d[1],F1=PJ(x0,0.44),F2=PJ(x0,0.56),B1=PJ(xb,0.44),B2=PJ(xb,0.56),F1t=[F1[0],F1[1]-h],F2t=[F2[0],F2[1]-h],B1t=[B1[0],B1[1]-h*0.82],B2t=[B2[0],B2[1]-h*0.82],gid=x0===0?'ngL':'ngR';
function quad(a,b,c,e,n,m,id){var q='<polygon'+(id?' id="'+id+'"':'')+' points="'+[a,b,c,e].map(pp2).join(' ')+'" fill="#fff" fill-opacity="0.09"/>',i,p1,p2;for(i=1;i<n;i++){p1=lp(a,b,i/n);p2=lp(e,c,i/n);q+='<line x1="'+p1[0].toFixed(1)+'" y1="'+p1[1].toFixed(1)+'" x2="'+p2[0].toFixed(1)+'" y2="'+p2[1].toFixed(1)+'" stroke="#fff" stroke-opacity=".4" stroke-width=".5"/>';}for(i=1;i<m;i++){p1=lp(a,e,i/m);p2=lp(b,c,i/m);q+='<line x1="'+p1[0].toFixed(1)+'" y1="'+p1[1].toFixed(1)+'" x2="'+p2[0].toFixed(1)+'" y2="'+p2[1].toFixed(1)+'" stroke="#fff" stroke-opacity=".4" stroke-width=".5"/>';}return q;}
s+='<g id="ngw'+(x0===0?'L':'R')+'">'+quad(B1,B2,B2t,B1t,7,4,gid)+quad(F1,B1,B1t,F1t,3,4)+quad(B2,F2,F2t,B2t,3,4)+quad(F1t,F2t,B2t,B1t,7,3)+'</g>';
function ln(a,b,w,o,c){return '<line x1="'+a[0].toFixed(1)+'" y1="'+a[1].toFixed(1)+'" x2="'+b[0].toFixed(1)+'" y2="'+b[1].toFixed(1)+'" stroke="'+(c||'#fff')+'" stroke-width="'+w+'" stroke-opacity="'+o+'" stroke-linecap="round"/>';}
s+=ln(B1,B1t,0.7,0.6)+ln(B2,B2t,0.7,0.6)+ln(B1t,B2t,0.7,0.6)+ln(F1,F1t,1.9,1,'#F4B740')+ln(F2,F2t,1.9,1,'#F4B740')+ln(F1t,F2t,1.7,1);});return s;}
function buildPitch(){var C=CAMS[cam],H=homeA?tA:tB,W=homeA?tB:tA,r=rng(hash(H.n)+st.att),fill=st.att/H.cap,yf=C.yf,yn=C.yn,fL=clp(fill*(0.6+r()*0.5),0.25,1),fR=clp(fill*(0.6+r()*0.5),0.25,1),dby=st.derby,pat=Math.abs(hash(H.n))%3;
if(dby){fill=1;fL=1;fR=1;}
var g='<defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04120A" stop-opacity=".6"/><stop offset="1" stop-color="#04120A" stop-opacity="0"/></linearGradient><radialGradient id="vg" cx="50%" cy="55%" r="72%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient><linearGradient id="rf2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect width="844" height="390" fill="#0A0F1E"/>';
var skin=['#E8C9A8','#D1A47A','#A9774C','#6E4A30'],shH=[H.c1,H.c1,H.c1,H.c1,H.c2,H.c2,H.c2,'#F2F2F2','#F2F2F2','#2A3350'],shW=[W.c1,W.c1,W.c1,W.c1,W.c1,W.c1,W.c1,W.c2,W.c2,'#F2F2F2'],away='';
function PX(x,y,l){var q=PJ(x,y);return[q[0],q[1]-(l||0)];}
function pth(o){var s='';for(var k in o)s+='<path d="'+o[k]+'" fill="'+k+'"/>';return s;}
function mosaic(X,i){if(pat===0)return Math.floor((X+60)/5)%2?H.c1:H.c2;if(pat===1){var dx=X/32,dy=(i-9)/3.2;return dx*dx+dy*dy<1?H.c2:H.c1;}return[H.c1,H.c2,'#F2F2F2'][((Math.floor((X+60+i*3.5)/6))%3+3)%3];}
var NR=14,RDS=[];function mkRD(i0){var d={hx:60+1.3*i0,hy:42+3*i0,R:6+1.8*i0,l:2.8*i0+(i0>=7?6:0)};d.cx=d.hx-d.R;d.cy=d.hy-d.R;d.A=Math.PI/2*d.R;d.L=4*d.cx+4*d.cy+4*d.A;return d;}
for(var i0=0;i0<NR;i0++)RDS.push(mkRD(i0));
function rrXY(s,d){var R=d.R,cx=d.cx,cy=d.cy,Lx=2*cx,Ly=2*cy,A=d.A,a;
if(s<Lx)return[-cx+s,-d.hy];s-=Lx;
if(s<A){a=s/R;return[cx+R*Math.sin(a),-cy-R*Math.cos(a)];}s-=A;
if(s<Ly)return[d.hx,-cy+s];s-=Ly;
if(s<A){a=s/R;return[cx+R*Math.cos(a),cy+R*Math.sin(a)];}s-=A;
if(s<Lx)return[cx-s,d.hy];s-=Lx;
if(s<A){a=s/R;return[-cx-R*Math.sin(a),cy+R*Math.cos(a)];}s-=A;
if(s<Ly)return[-d.hx,cy-s];s-=Ly;a=s/R;return[-cx-R*Math.cos(a),-cy-R*Math.sin(a)];}
function isAisle(s,d,q){var Lx=2*d.cx,Ly=2*d.cy,A=d.A,t=s,m;
if(t<Lx){m=((q[0]%14)+14)%14;return m<0.8||m>13.2;}t-=Lx;
if(t<A)return Math.abs(t-A/2)<0.8;t-=A;
if(t<Ly){m=(((q[1]+7)%14)+14)%14;return m<0.8||m>13.2;}t-=Ly;
if(t<A)return Math.abs(t-A/2)<0.8;t-=A;
if(t<Lx){m=((q[0]%14)+14)%14;return m<0.8||m>13.2;}t-=Lx;
if(t<A)return Math.abs(t-A/2)<0.8;t-=A;
if(t<Ly){m=(((q[1]+7)%14)+14)%14;return m<0.8||m>13.2;}t-=Ly;
return Math.abs(t-A/2)<0.8;}
function SCR(X,Y,l){return PX(0.5+X/105,0.5+Y/68,l);}
function posR(s,d){var q=rrXY(s,d);return SCR(q[0],q[1],d.l);}
function ring(i){var d=RDS[i],a1={},a2={},b1={},b2={},s=0,n=0,tf=i<7?1:i<10?0.93:0.82,Lx=2*d.cx;
while(s<d.L&&n++<3200){var q=rrXY(s,d),p=SCR(q[0],q[1],d.l),q2=rrXY((s+0.6)%d.L,d),p2=SCR(q2[0],q2[1],d.l),dd=Math.hypot(p2[0]-p[0],p2[1]-p[1])||1,ds=clp(0.6*4.6/Math.max(dd,0.3),0.25,3.5);
if(p[0]>1&&p[0]<842&&p[1]>2&&p[1]<388&&!isAisle(s,d,q)){var endL=q[0]<-d.cx,endR=q[0]>d.cx,isAw=i<=8&&q[0]>d.cx-0.01&&Math.abs(q[1])<22,mos=dby&&!isAw&&s<Lx&&i>=5,f2=isAw?0.97:mos?1:(endL?fL:endR?fR:fill)*tf;
if(r()<f2){var li=isAw?shW:shH,c=mos?mosaic(q[0],i):li[Math.floor(r()*li.length)],sk=skin[Math.floor(r()*4)],x=p[0],y=p[1],d1='M'+x.toFixed(1)+' '+y.toFixed(1)+'h3.6v4.2h-3.6z',d2='M'+(x+0.7).toFixed(1)+' '+(y-2.2).toFixed(1)+'h2.2v2.2h-2.2z',A=isAw?b1:a1,B=isAw?b2:a2;A[c]=(A[c]||'')+d1;B[sk]=(B[sk]||'')+d2;}}
s+=ds;}
away+=pth(b1)+pth(b2);return pth(a1)+pth(a2);}
/* düz merdivenler: üst/alt tribünde sabit X, yanlarda sabit Y, köşelerde ortada */
var d0=RDS[0],dN=RDS[NR-1],stp='';
function stq(a,b,c,e){stp+='<polygon points="'+[a,b,c,e].map(pp2).join(' ')+'" fill="#232B47"/>';}
for(var kx=-3;kx<=3;kx++){var X=kx*14;stq(SCR(X-0.8,-d0.hy,d0.l),SCR(X+0.8,-d0.hy,d0.l),SCR(X+0.8,-dN.hy,dN.l),SCR(X-0.8,-dN.hy,dN.l));stq(SCR(X-0.8,d0.hy,d0.l),SCR(X+0.8,d0.hy,d0.l),SCR(X+0.8,dN.hy,dN.l),SCR(X-0.8,dN.hy,dN.l));}
for(var ky=-2;ky<=1;ky++){var Y=7+ky*14;stq(SCR(d0.hx,Y-0.8,d0.l),SCR(d0.hx,Y+0.8,d0.l),SCR(dN.hx,Y+0.8,dN.l),SCR(dN.hx,Y-0.8,dN.l));stq(SCR(-d0.hx,Y-0.8,d0.l),SCR(-d0.hx,Y+0.8,d0.l),SCR(-dN.hx,Y+0.8,dN.l),SCR(-dN.hx,Y-0.8,dN.l));}
[0,1,2,3].forEach(function(ci){function cs(d){var Lx2=2*d.cx,Ly2=2*d.cy;return[Lx2,Lx2+d.A+Ly2,2*Lx2+2*d.A+Ly2,2*Lx2+3*d.A+2*Ly2][ci]+d.A/2;}var sa=cs(d0),sb=cs(dN);stq(posR(sa-0.8,d0),posR(sa+0.8,d0),posR(sb+0.8,dN),posR(sb-0.8,dN));});
g+=stp;
var cp=[];for(var s3=0;s3<RDS[6].L;s3+=2){var d6=RDS[6];cp.push(pp2(posR(s3,{hx:d6.hx,hy:d6.hy,R:d6.R,cx:d6.cx,cy:d6.cy,A:d6.A,l:d6.l+6})));}
g+='<polyline points="'+cp.join(' ')+' '+cp[0]+'" fill="none" stroke="#131A31" stroke-width="5" stroke-linejoin="round"/>';
for(var kv=-3;kv<=3;kv+=2){var pv=SCR(kv*14,-RDS[3].hy,RDS[3].l);g+='<rect x="'+(pv[0]-6).toFixed(1)+'" y="'+(pv[1]-8).toFixed(1)+'" width="12" height="9" rx="1" fill="#04070D"/><rect x="'+(pv[0]-3).toFixed(1)+'" y="'+(pv[1]-7).toFixed(1)+'" width="6" height="1.5" fill="'+GRN+'"/>';}
var rowsS=[];for(var i=NR-1;i>=0;i--)rowsS.push(ring(i));
rowsS.forEach(function(s,i){g+='<g id="cr'+i+'">'+s+'</g>';});g+='<g id="cga">'+away+'</g>';
var rd1=mkRD(NR+0.5),rd2=mkRD(NR+2.2),pa1=[],pa2=[];for(var s5=0;s5<rd1.L;s5+=1.6){pa1.push(pp2(posR(s5,rd1)));}for(var s6=0;s6<rd2.L;s6+=1.6){pa2.push(pp2(posR(s6,rd2)));}
g+='<polyline points="'+pa2.join(' ')+' '+pa2[0]+'" fill="none" stroke="#070B16" stroke-width="9" stroke-linejoin="round"/><polyline points="'+pa1.join(' ')+' '+pa1[0]+'" fill="none" stroke="#1A2244" stroke-width="3.2" stroke-linejoin="round"/><polyline points="'+pa1.join(' ')+' '+pa1[0]+'" fill="none" stroke="#3A4A82" stroke-width="0.8" stroke-linejoin="round" transform="translate(0 -1.6)"/>';
for(var k3=-3;k3<=3;k3++){var q1=SCR(k3*14,-rd1.hy,rd1.l),q2=SCR(k3*14,-rd2.hy,rd2.l);g+='<line x1="'+q1[0].toFixed(1)+'" y1="'+q1[1].toFixed(1)+'" x2="'+q2[0].toFixed(1)+'" y2="'+q2[1].toFixed(1)+'" stroke="#222B55" stroke-width="1.6"/>';}
g+='<polygon points="'+pts([[-0.05,-0.05],[1.05,-0.05],[1.05,1.05],[-0.05,1.05]])+'" fill="#143F28"/>';
function band(x0,y0,x1,y1,hh,col){var a=PX(x0,y0,0),b=PX(x1,y1,0);return '<polygon points="'+pp2(a)+' '+pp2(b)+' '+pp2([b[0],b[1]-hh])+' '+pp2([a[0],a[1]-hh])+'" fill="'+col+'"/>';}
var adc=['#12264A','#1B3A66','#0F1B33'];
for(var s0b=0;s0b<14;s0b++){var x0=-0.04+s0b*0.0791,x1=x0+0.0791;g+=band(x0,-0.035,x1,-0.035,5,adc[s0b%3])+band(x0,1.035,x1,1.035,5,adc[(s0b+1)%3]);}
for(var s1b=0;s1b<12;s1b++){var y0=-0.035+s1b*0.0892,y1=y0+0.0892;g+=band(-0.035,y0,-0.035,y1,5,adc[s1b%3])+band(1.035,y0,1.035,y1,5,adc[(s1b+1)%3]);}
function stew(x,y){var q=PX(x,y,0),sc=ps(y)*0.62;return '<g transform="translate('+q[0].toFixed(1)+' '+q[1].toFixed(1)+') scale('+sc.toFixed(2)+')"><rect x="-2" y="-5" width="4" height="5.2" rx="1" fill="#FF8A1F"/><rect x="-2" y="-2.6" width="4" height="0.9" fill="#FFE2B8"/><circle cy="-6.6" r="1.7" fill="#D9A47C"/></g>';}
[0.04,0.14,0.24,0.34,0.44,0.54,0.64,0.74,0.84,0.94].forEach(function(x){g+=stew(x,-0.092);});[0.07,0.5,0.93,0.14,0.86].forEach(function(x){g+=stew(x,1.09);});[0.12,0.31,0.5,0.69,0.88].forEach(function(y){g+=stew(-0.09,y)+stew(1.09,y);});
[[0.22,0.4,H],[0.6,0.78,W]].forEach(function(d){var A2=PX(d[0],1.062,0),B3=PX(d[1],1.062,0),C3=PX(d[1],1.098,0),D3=PX(d[0],1.098,0);g+='<polygon points="'+[A2,B3,C3,D3].map(pp2).join(' ')+'" fill="#0D1424" stroke="#27324F" stroke-width="0.8"/>';for(var q2=0;q2<8;q2++){var pc=PX(d[0]+0.012+q2*0.021,1.08,0);g+='<circle cx="'+pc[0].toFixed(1)+'" cy="'+pc[1].toFixed(1)+'" r="1.8" fill="'+d[2].k1+'"/>';}});
g+='<polygon points="'+pts([[0,0],[1,0],[1,1],[0,1]])+'" fill="#1B5236"/>';
for(var s2=0;s2<14;s2+=2)g+='<polygon points="'+pts([[s2/14,0],[(s2+1)/14,0],[(s2+1)/14,1],[s2/14,1]])+'" fill="#216139"/>';
g+='<polygon points="'+pts([[0,0],[1,0],[1,1],[0,1]])+'" fill="url(#pg)"/>';
var cc=[];for(var a3=0;a3<=32;a3++){var th=a3/32*Math.PI*2;cc.push([0.5+0.087*Math.cos(th),0.5+0.135*Math.sin(th)]);}
var al=[],ar=[];for(var b=-12;b<=12;b++){var t2=b/12*0.93;al.push([0.105+0.087*Math.cos(t2),0.5+0.135*Math.sin(t2)]);ar.push([0.895-0.087*Math.cos(t2),0.5+0.135*Math.sin(t2)]);}
g+='<g fill="none" stroke="#E4F2E6" stroke-width="1.1" stroke-opacity="0.9"><polygon points="'+pts([[0,0],[1,0],[1,1],[0,1]])+'"/><polyline points="'+pts([[0.5,0],[0.5,1]])+'"/><polyline points="'+pts(cc)+'"/><polyline points="'+pts([[0,0.204],[0.157,0.204],[0.157,0.796],[0,0.796]])+'"/><polyline points="'+pts([[1,0.204],[0.843,0.204],[0.843,0.796],[1,0.796]])+'"/><polyline points="'+pts([[0,0.366],[0.052,0.366],[0.052,0.634],[0,0.634]])+'"/><polyline points="'+pts([[1,0.366],[0.948,0.366],[0.948,0.634],[1,0.634]])+'"/><polyline points="'+pts(al)+'"/><polyline points="'+pts(ar)+'"/></g>';
[[0.105,0.5],[0.895,0.5],[0.5,0.5]].forEach(function(s4){var q=PJ(s4[0],s4[1]);g+='<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="1.2" fill="#E4F2E6"/>';});
g+=goals();
[[0,0],[1,0],[0,1],[1,1]].forEach(function(c){var q=PJ(c[0],c[1]);g+='<g transform="translate('+q[0].toFixed(1)+' '+q[1].toFixed(1)+') scale('+(ps(c[1])*0.55).toFixed(2)+')"><line y2="-11" stroke="#F2F2F2" stroke-width="1.1"/><polygon points="0,-11 6,-9 0,-7" fill="#FFD84A"/></g>';});
g+='<rect width="844" height="390" fill="url(#vg)"/><rect width="844" height="70" fill="url(#rf2)" opacity=".55"/><g id="fls">';for(var f=0;f<26;f++){var fx=10+r()*824,fy=f<18?20+r()*(yf-30):yn+24+r()*30;g+='<circle cx="'+fx.toFixed(1)+'" cy="'+fy.toFixed(1)+'" r="1.4" fill="#fff" opacity="0"/>';}g+='</g>';
g+='<g id="flr">';for(var fr=0;fr<5;fr++)g+='<circle r="7" fill="#FF7A2E" opacity="0"/><circle r="2.6" fill="#FFD7A0" opacity="0"/>';g+='</g><g id="cf">';for(var cf=0;cf<70;cf++)g+='<rect width="2.6" height="1.6" fill="#fff" opacity="0"/>';g+='</g>';
function pl(id,t){var tc=lum(t.k1)>150?'#0B1020':'#FFFFFF';return '<g id="'+id+'"><ellipse cy="5.5" rx="6.5" ry="2" fill="#000" fill-opacity="0.32"/><circle class="hr" r="10" fill="none" stroke="#fff" stroke-width="1.4" opacity="0"/><circle r="6.8" fill="'+t.k1+'" stroke="'+t.k2+'" stroke-width="1.4"/><text y="2.4" text-anchor="middle" font-size="6.8" font-weight="500" fill="'+tc+'">0</text><text y="14" text-anchor="middle" font-size="5.6" fill="#F2F5FF" stroke="#0B1020" stroke-width="1.4" paint-order="stroke">-</text></g>';}
for(var i4=0;i4<11;i4++)g+=pl('b'+i4,tB);for(var i5=0;i5<11;i5++)g+=pl('a'+i5,tA);
function arm(id){return '<g id="'+id+'"><circle r="3.4" fill="#FFD84A" stroke="#0B1020" stroke-width="0.6"/><g id="f'+id+'" transform="rotate(75)"><line x1="0" y1="0" x2="0" y2="-9" stroke="#E4E4EC" stroke-width="0.9"/><polygon points="0,-9 6,-7.4 0,-5.8" fill="#FFD84A"/><polygon points="0,-9 6,-7.4 3,-8.2 3,-6.6 0,-5.8" fill="#D64545"/></g></g>';}
g+='<polyline id="tr" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>'+arm('ar0')+arm('ar1')+'<g id="rf"><ellipse cy="5.5" rx="5" ry="1.8" fill="#000" fill-opacity="0.3"/><circle r="5.5" fill="#111" stroke="#FFD84A" stroke-width="1.3"/><text y="2.2" text-anchor="middle" font-size="6" font-weight="500" fill="#FFD84A">H</text></g><ellipse id="bs" rx="2.8" ry="1.2" fill="#000" fill-opacity="0.35"/><circle id="bl" r="2" fill="#FFFFFF" stroke="#0B1020" stroke-width="0.6"/>';
g+='<text id="hl" text-anchor="middle" font-size="7" fill="#fff"></text><g id="bb" opacity="0"><rect id="bbr" height="12" rx="6" fill="#FFFFFF" fill-opacity="0.95"/><text id="bbt" font-size="6.6" font-weight="500" fill="#0B1020"></text></g><text id="gt" x="422" y="215" text-anchor="middle" font-size="60" font-weight="500" fill="#FFFFFF" stroke="#0B1020" stroke-width="2.5" paint-order="stroke" opacity="0">GOL!</text><g id="rpg" opacity="0"><rect x="354" y="10" width="136" height="24" rx="12" fill="#D64545"/><text x="422" y="26" text-anchor="middle" font-size="12" font-weight="500" fill="#fff">GOL TEKRARI</text></g><g id="vr" transform="translate(690 56) scale(1.08)" opacity="0"></g>';
document.getElementById('pv').innerHTML=g;gA=[];gB=[];HRA=[];HRB=[];for(var kx=0;kx<11;kx++){var ea=document.getElementById('a'+kx),eb=document.getElementById('b'+kx);gA.push(ea);gB.push(eb);HRA.push(ea.querySelector('.hr'));HRB.push(eb.querySelector('.hr'));}
BS=document.getElementById('bs');BL=document.getElementById('bl');RFe=document.getElementById('rf');GT=document.getElementById('gt');TRe=document.getElementById('tr');RPg=document.getElementById('rpg');ARe=[document.getElementById('ar0'),document.getElementById('ar1')];FLe=[document.getElementById('far0'),document.getElementById('far1')];BBg=document.getElementById('bb');BBr=document.getElementById('bbr');BBt=document.getElementById('bbt');HL=document.getElementById('hl');VRg=document.getElementById('vr');FLS=Array.prototype.slice.call(document.getElementById('fls').children);NGE=[document.getElementById('ngL'),document.getElementById('ngR')];CFe=Array.prototype.slice.call(document.getElementById('cf').children);FRe=Array.prototype.slice.call(document.getElementById('flr').children);
CRel=[];for(var q3=0;q3<rowsS.length;q3++)CRel.push(document.getElementById('cr'+q3));GAel=document.getElementById('cga');document.getElementById('cml').textContent=CNM[cam];}
function labels(){if(!gA.length||!gA[0]||!lineA||!lineB)return;for(var i=0;i<11;i++){var a=gA[i].querySelectorAll('text'),b=gB[i].querySelectorAll('text');a[0].textContent=lineA[i].num;a[1].textContent=sn(lineA[i]);a[1].setAttribute('fill',lineA[i].yel?'#FFD84A':'#F2F5FF');b[0].textContent=lineB[i].num;b[1].textContent=sn(lineB[i]);b[1].setAttribute('fill',lineB[i].yel?'#FFD84A':'#F2F5FF');}}
function stats(){var A=st.A,B=st.B,pt=st.pa+st.pb,pa=pt?Math.round(st.pa/pt*100):50,Hh=homeA?A:B,Aw=homeA?B:A,hp=homeA?pa:100-pa,T1=homeA?tA:tB,T2=homeA?tB:tA;function r(l,x,y){return '<div class="sr"><b>'+x+'</b><span>'+l+'</span><b>'+y+'</b></div>';}function pc(S2){return S2.ps?Math.round(S2.pok/S2.ps*100)+'%':'-';}
return '<div class="row m" style="margin-bottom:4px"><span>'+T1.n+'</span><span>'+T2.n+'</span></div>'+r('Topla oynama',hp+'%',(100-hp)+'%')+r('Şut',Hh.sh,Aw.sh)+r('İsabetli şut',Hh.sot,Aw.sot)+r('Beklenen gol',Hh.xg.toFixed(1),Aw.xg.toFixed(1))+r('Pas',Hh.ps,Aw.ps)+r('Pas isabeti',pc(Hh),pc(Aw))+r('Korner',Hh.co,Aw.co)+r('Faul',Hh.fo,Aw.fo)+r('Sarı kart',Hh.yc,Aw.yc)+r('Ofsayt',Hh.off,Aw.off)+r('Enerji',Math.round(Hh.en)+'%',Math.round(Aw.en)+'%');}
function dl(v,good){var s=(v>=0?'+':'')+v,c=Math.abs(v)<0.005?MU:((v>0)===good?GRN:RED);return '<span style="color:'+c+'">('+s+')</span>';}
function hint(why){RT=rates();if(why)lastWhy=why;var d=prevR?{a:RT.xa-prevR.xa,b:RT.xb-prevR.xb,p:(RT.po-prevR.po)*100}:{a:0,b:0,p:0};prevR=RT;var drain=0.25+0.3*tac.t/100+0.3*tac.pr/100,lv=drain<0.5?'düşük':drain<0.7?'orta':'yüksek';
document.getElementById('fx').innerHTML='<div class="m">'+(lastWhy?'Son değişiklik: '+lastWhy:'Etki özeti')+'</div>Atacağın gol: <b style="font-weight:500">'+RT.xa.toFixed(2)+'</b> '+dl(+d.a.toFixed(2),true)+' · Yiyeceğin gol: <b style="font-weight:500">'+RT.xb.toFixed(2)+'</b> '+dl(+d.b.toFixed(2),false)+'<br>Topa sahip olma: <b style="font-weight:500">%'+Math.round(RT.po*100)+'</b> '+dl(+d.p.toFixed(1),true)+' · Yorgunluk hızı: <b style="font-weight:500">'+lv+'</b>';
var n=['Sol kanat','Merkez','Sağ kanat'],lo=0;for(var i=1;i<3;i++)if(tB.dz[i]<tB.dz[lo])lo=i;var sel=n.filter(function(x,i){return tac.z[i];}).join(', ');
document.getElementById('zc').innerHTML='Seçili hücum bölgeleri: <b style="font-weight:500">'+sel+'</b><br>Rakip savunma: Sol '+Math.round(tB.dz[0])+' · Merkez '+Math.round(tB.dz[1])+' · Sağ '+Math.round(tB.dz[2])+' · zayıf bölge: <b style="font-weight:500">'+n[lo]+'</b>'+(tac.z[lo]?' (seçili, iyi)':' (seçili değil)');}
/* ---- taktik tahtası ---- */
var bd=document.getElementById('bd'),CW=55.2,RH=47;
function cxy(c,r){return[12+(c+0.5)*CW,388-(r+0.5)*RH];}
function prepTac(){var p=myPair(Math.min(S.wk-1,33));tA=S.my;tB=p[0]===S.my?p[1]:p[0];sqA=sqOf(tA);sqA.forEach(function(x){x.used=false;});sqB=sqOf(tB);sqB.forEach(function(x){x.used=false;});if(!S.listA)S.listA=baseList(tac.fm);listA=S.listA;lineA=assignSlots(sqA,listA);listB=baseList(OPP.fm);lineB=assignSlots(sqB,listB);selP=-1;}
function drawBoard(){var g='<rect width="300" height="400" rx="12" fill="#12301C"/>',tc=lum(tA.k1)>150?'#0B1020':'#FFFFFF';
for(var r=0;r<8;r++)for(var c=0;c<5;c++)g+='<rect x="'+(12+c*CW+1).toFixed(1)+'" y="'+(388-(r+1)*RH+1)+'" width="'+(CW-2).toFixed(1)+'" height="'+(RH-2)+'" rx="5" fill="'+((r+c)%2?'#1F5A38':'#1B4D32')+'"/>';
[[0,2],[2,3],[3,5]].forEach(function(z,i){if(tac.z[i])g+='<rect x="'+(12+z[0]*CW).toFixed(1)+'" y="12" width="'+((z[1]-z[0])*CW).toFixed(1)+'" height="376" fill="'+AC+'" fill-opacity="0.13" pointer-events="none"/>';});
g+='<g fill="none" stroke="#D5EBD8" stroke-opacity="0.35" stroke-width="1"><rect x="12" y="12" width="276" height="376"/><line x1="12" y1="200" x2="288" y2="200"/><circle cx="150" cy="200" r="30"/></g><text x="150" y="8.5" text-anchor="middle" font-size="7" fill="'+MU+'">Hücum yönü · mavi sütunlar: seçili hücum bölgeleri</text><rect id="hc" width="'+(CW-2).toFixed(1)+'" height="'+(RH-2)+'" rx="5" fill="none" stroke="#fff" stroke-width="2.5" opacity="0"/>';
lineA.forEach(function(p,i){var q=listA[i][ph2?'out':'in'],xy=cxy(q.c,q.r),rl=listA[i].role,ft=fit(p,SP[listA[i].k]);g+='<g data-i="'+i+'" id="bt'+i+'" transform="translate('+xy[0].toFixed(1)+' '+xy[1].toFixed(1)+')" style="cursor:grab"><circle r="13" fill="'+tA.k1+'" stroke="'+(i===selP?'#FFFFFF':RLC[rl])+'" stroke-width="'+(i===selP?3.2:2.2)+'"/><text y="3.6" text-anchor="middle" font-size="10" font-weight="500" fill="'+tc+'" pointer-events="none">'+p.num+'</text><text y="23" text-anchor="middle" font-size="7.5" fill="'+(p.yel?'#FFD84A':'#F2F5FF')+'" pointer-events="none">'+sn(p)+'</text>'+(i>0?'<text y="31" text-anchor="middle" font-size="6" fill="'+(ft<0.8?RED:RLC[rl])+'" pointer-events="none">'+(ft<0.8?'Uyum %'+Math.round(ft*100):RLN[rl])+'</text>':'')+'</g>';});
bd.innerHTML=g;selInfo();}
var RLX=[['Defans: çizgisini korur, bindirmez, topu hızlı geri alır.','Orta saha: çapa, önüne gelen topu keser, ileri çıkmaz.','Forvet: geri gelir, savunmaya yardım eder, bitiriciliği azalır.'],['Defans: dengeli, top kazanılınca biraz ilerleyip pas opsiyonu olur.','Orta saha: iki yönlü, top kazanılınca ileri destek verir.','Forvet: yardımcı forvet, pas bağlantısı kurar.'],['Defans: top kazanılınca bindirir, çok ileri çıkar, geri dönerken risk alır.','Orta saha: top kazanılınca ceza sahasına koşar.','Forvet: savunma çizgisine koşar, ofsayt riski artar.']];
function alts(p){var s=[];['K','D','O','F'].forEach(function(x){if(x!==p.p&&CMP[p.p][x]>=0.8)s.push(x);});return s.length?s.join('/'):'yok';}
function selInfo(){var e=document.getElementById('selI'),x=document.getElementById('rlx'),rb=document.getElementById('rl').children,has=selP>0;
if(selP<0){e.textContent='Bir oyuncuya dokun ya da sürükle.';}else{var p=lineA[selP],sp=SP[listA[selP].k];e.innerHTML='#'+p.num+' '+p.n+' · asıl mevki '+p.p+' (ikinci: '+alts(p)+') · ort '+p.r+'<br>pas '+p.pas+' · hız '+p.spd+' · bitiricilik '+p.fin+' · top sürme '+p.car+' · top kapma '+p.tck+'<br>özel yetenek: '+p.ska+' · şu an '+['kaleci','defans','orta saha','forvet'][listA[selP].k]+' · uyum %'+Math.round(fit(p,sp)*100);}
Array.prototype.forEach.call(rb,function(b,i){b.disabled=!has;b.classList.toggle('sel',has&&i===listA[selP].role);});
x.innerHTML=has?'<b style="font-weight:500;color:'+RLC[listA[selP].role]+'">'+RLN[listA[selP].role]+'</b>: '+RLX[listA[selP].role][Math.max(0,listA[selP].k-1)]:'Oyuncu seçilince rolü burada görünür ve etkisi yazılır.';}
function ptr(e){var pt=bd.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(bd.getScreenCTM().inverse());}
function cellAt(p){return{c:clp(Math.floor((p.x-12)/CW),0,4),r:clp(Math.floor((388-p.y)/RH),0,7)};}
function dropAt(i,ce){var ph3=ph2?'out':'in',s=listA[i];if(i===0||ce.r===0)return;var j=-1;listA.forEach(function(o,k){if(k!==i&&o[ph3].c===ce.c&&o[ph3].r===ce.r)j=k;});if(j===0)return;var old=s[ph3];s[ph3]=cell(ce.c,ce.r);if(j>=0)listA[j][ph3]=cell(old.c,old.r);
if(ph2){s.oc=true;if(j>0)listA[j].oc=true;}else{s.k=kOf(s.in.x,i);deriveOut(s,i);if(j>0){listA[j].k=kOf(listA[j].in.x,j);deriveOut(listA[j],j);}}
hint('Oyuncu yeri: '+sn(lineA[i])+' ('+['Kaleci','Defans','Orta saha','Forvet'][s.k]+' hattı, uyum %'+Math.round(fit(lineA[i],SP[s.k])*100)+')');}
bd.onpointerdown=function(e){dragStart=ptr(e);dragMoved=false;var g=e.target.closest('g[data-i]');if(g){dragI=+g.dataset.i;selP=dragI;bd.setPointerCapture(e.pointerId);drawBoard();}else dragI=-1;e.preventDefault();};
bd.onpointermove=function(e){if(dragI<0)return;var p=ptr(e);if(!dragMoved&&Math.hypot(p.x-dragStart.x,p.y-dragStart.y)>6)dragMoved=true;if(!dragMoved)return;var g=document.getElementById('bt'+dragI);if(g)g.setAttribute('transform','translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+')');var ce=cellAt(p),hc=document.getElementById('hc');if(hc){hc.setAttribute('x',(12+ce.c*CW+1).toFixed(1));hc.setAttribute('y',388-(ce.r+1)*RH+1);hc.setAttribute('opacity',1);}};
bd.onpointerup=function(e){var p=ptr(e),ce=cellAt(p);if(dragI>=0){if(dragMoved)dropAt(dragI,ce);}else if(selP>0)dropAt(selP,ce);dragI=-1;dragMoved=false;drawBoard();};
bd.onpointercancel=function(){dragI=-1;dragMoved=false;drawBoard();};
/* ---- değişiklik ---- */
function subUI(){var el=document.getElementById('t3'),bench=sqA.filter(function(p){return lineA.indexOf(p)<0&&!p.used&&!p.inj;}).sort(function(a,b){return SP.indexOf(a.p)-SP.indexOf(b.p)||b.r-a.r;}),osp=selOut>=0?SP[listA[selOut].k]:null;
function row(p,sel,a,i,ft){return '<div class="c" '+a+'="'+i+'" style="display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;margin-bottom:5px;padding:5px 10px;'+(sel?'outline:2px solid '+AC+';':'')+'"><span style="'+(p.yel?'color:#FFD84A':'')+'">#'+p.num+' '+p.n+(p.ph?'*':'')+' <span class="m">'+p.p+' · '+p.r+(ft?' · uyum %'+Math.round(ft*100):'')+'</span></span><span style="width:50px"><div class="bar"><b style="width:'+Math.round(p.en)+'%;'+(p.en<45?'background:'+RED:'')+'"></b></div></span></div>';}
el.innerHTML='<div class="m" style="margin-bottom:6px">Maç durduruldu · '+st.subs+'/5 değişiklik kullanıldı</div><div class="two"><div class="a" style="flex:1"><div class="m" style="margin-bottom:4px">Sahadan çıkacak oyuncu</div>'+lineA.map(function(p,i){return row(p,i===selOut,'data-o',i,0);}).join('')+'</div><div class="a" style="flex:1"><div class="m" style="margin-bottom:4px">Yedekten girecek oyuncu</div>'+bench.map(function(p){return row(p,sqA.indexOf(p)===selIn,'data-i',sqA.indexOf(p),osp?fit(p,osp):0);}).join('')+'<button class="l full" id="sb" style="margin-top:6px"'+((selOut<0||selIn<0||st.subs>=5)?' disabled':'')+'>Değişikliği yap</button></div></div>';}
document.getElementById('t3').onclick=function(e){var o=e.target.closest('[data-o]'),i=e.target.closest('[data-i]'),b=e.target.closest('#sb');
if(o)selOut=+o.dataset.o;else if(i)selIn=+i.dataset.i;else if(b&&selOut>=0&&selIn>=0&&st.subs<5){var out=lineA[selOut],inn=sqA[selIn];out.used=true;lineA[selOut]=inn;st.subs++;ev('Değişiklik: '+sn(out)+' çıktı, '+sn(inn)+' girdi',false);selOut=-1;selIn=-1;st.A.en=avgEn(lineA);RT=rates();labels();drawBoard();}subUI();ui();};
function chipT(id,t){var e=document.getElementById(id);e.style.background=t.k1;e.style.borderColor=t.k2;e.style.color=lum(t.k1)>150?'#0B1020':'#fff';}
function ui(){var T1=homeA?tA:tB,T2=homeA?tB:tA,g1=homeA?st.A.g:st.B.g,g2=homeA?st.B.g:st.A.g;
document.getElementById('n1').textContent=code(T1.n);document.getElementById('n2').textContent=code(T2.n);chipT('n1',T1);chipT('n2',T2);
document.getElementById('g1').textContent=g1;document.getElementById('g2').textContent=g2;document.getElementById('mn').textContent=st.end?'MS':fmtMin();
document.getElementById('tk').innerHTML=st.ev.slice(0,2).map(function(x){return '<div><b style="font-weight:500">'+x.m+'′</b> '+x.t+'</div>';}).join('');
document.getElementById('pp').innerHTML='<i class="ti ti-player-'+(st.run?'pause':'play')+'"></i>';document.getElementById('sp').textContent=SL[spi];
var e=Math.round(st.A.en);document.getElementById('enx').textContent=e+'%';document.getElementById('enb').style.width=e+'%';document.getElementById('enl').textContent=tA.n+' enerjisi';
document.getElementById('ev').innerHTML=st.ev.length?st.ev.map(function(x){return '<div class="c" style="padding:5px 9px;font-size:12px"><span style="color:#7FA6FF;font-weight:500">'+x.m+'′</span> <span style="'+(x.g?'font-weight:500':'')+'">'+x.t+'</span></div>';}).join(''):'<div class="m">Maç başlıyor…</div>';
var f=document.getElementById('fin');if(st.end){f.style.display='block';f.innerHTML='<div style="font-size:15px;font-weight:500;margin-bottom:8px">Maç bitti: '+T1.n+' '+g1+' - '+g2+' '+T2.n+'</div><button class="l" id="nx">Basın toplantısına geç</button>';}else f.style.display='none';
if(tab===1)document.getElementById('stt').innerHTML=stats();}
function cp(p){return{x:p.x,y:p.y};}
function endRep(){rep2=null;pendRep=false;goalT=0;ballLock=null;celeb=null;document.getElementById('skr').style.display='none';}
/* ---- düdük: simüle et ---- */
function simOpen(){if(st.end||rep2)return;wasRun2=st.run;st.run=false;var rem=(90-st.min)/90,N=500,Wn=0,D=0,Ls=0;
for(var i=0;i<N;i++){var a=st.A.g+pois(RT.xa*rem*lg()),b=st.B.g+pois(RT.xb*rem*lg());if(a>b)Wn++;else if(a===b)D++;else Ls++;}
var pt=st.pa+st.pb,pa=pt?Math.round(st.pa/pt*100):50,bx=document.getElementById('simq');
bx.innerHTML='<div style="font-weight:500;margin-bottom:6px">Maçı simüle edip sonuca geçelim mi?</div><div class="m" style="line-height:1.6">Dakika '+st.min+' · '+tA.n+' '+st.A.g+' - '+st.B.g+' '+tB.n+'<br>Beklenen gol: '+st.A.xg.toFixed(1)+' - '+st.B.xg.toFixed(1)+' · şut '+st.A.sh+' - '+st.B.sh+' · topa sahip olma %'+pa+'<br>Tahmin: galibiyet %'+Math.round(Wn/N*100)+' · beraberlik %'+Math.round(D/N*100)+' · mağlubiyet %'+Math.round(Ls/N*100)+'</div><div style="display:flex;gap:8px;margin-top:10px"><button class="l" id="simy" style="flex:1">Evet, simüle et</button><button class="g" id="simn" style="flex:1;text-align:center">Hayır</button></div>';bx.style.display='block';sfx('whistle');}
document.getElementById('simq').onclick=function(e){if(e.target.closest('#simy')){var rem=(90-st.min)/90,ga=pois(RT.xa*rem*lg()),gb=pois(RT.xb*rem*lg());st.A.g+=ga;st.B.g+=gb;distGoals(tA,ga);distGoals(tB,gb);st.min=90;shotQ=[];this.style.display='none';ev('Maç simüle edildi',false);finish();}else if(e.target.closest('#simn')){this.style.display='none';if(wasRun2&&!st.end)st.run=true;ui();}};
document.getElementById('sim').onclick=simOpen;
function stepWd(w,role,now,dt,k){if(now>w.t){var rx=(0.03+0.014*role)*k,ry=0.075*k;w.tx=(Math.random()-0.5)*2*rx;w.ty=(Math.random()-0.5)*2*ry;w.t=now+1800+Math.random()*2600;}var f=Math.min(1,dt*0.0009);w.x+=(w.tx-w.x)*f;w.y+=(w.ty-w.y)*f;}
function mvP(p,t,k,spdv,dt,sp,bo){var dx=t.x-p.x,dy=t.y-p.y,d=Math.hypot(dx*1.6,dy);if(d<1e-5)return;var cap=0.00026*(0.8+0.4*spdv/100)*dt*Math.max(1,Math.sqrt(sp))*(bo||1),s2=Math.min(d*k,cap),f=s2/d;p.x+=dx*f;p.y+=dy*f;}
var cer={on:false,t:0},ko=0,rcvT=0,lastWarn=0;
function frame(t){var raw=t-last;if(last&&raw>150&&document.getElementById('mv').classList.contains('on')&&t-lastWarn>500){lastWarn=t;console.warn('[donma] '+Math.round(raw)+' ms · dk '+(st?st.min:'-')+' · mod '+mode+' · gol '+(goalT>0)+' · tekrar '+!!rep2);}var _ft0=performance.now();var dt=Math.min(50,t-last||16);last=t;
if(!document.getElementById('mv').classList.contains('on')){requestAnimationFrame(frame);return;}
var now=performance.now();
if(pendRep&&goalT<=0&&!rep2&&REC.length>40){rep2={f:REC.slice(),i:0};pendRep=false;document.getElementById('skr').style.display='inline-flex';}
var sp=SPD[spi],moving=st.run&&!st.end&&!rep2&&goalT<=0&&!cer.on,sd=moving?dt*sp:0;if(sd>0){acc+=sd;while(acc>=1500&&st.run&&st.min<90+(st.et2||0)){acc-=1500;tick();}vis(sd);}
if(!rep2){var k=1-Math.exp(-dt*0.006*Math.max(1,sp)),kb=1-Math.exp(-dt*0.0022),kc=celeb&&goalT>0?1.7:1;BLD[0]+=((hd&&hd.a?1:0)-BLD[0])*kb;BLD[1]+=((hd&&!hd.a?1:0)-BLD[1])*kb;
var i;for(i=0;i<11;i++){var carA=moving&&drib&&hd&&hd.a&&hd.i===i,carB=moving&&drib&&hd&&!hd.a&&hd.i===i;if(carA)offA[i]=Math.min(0.4,offA[i]+0.00007*sd);else offA[i]*=Math.exp(-dt/1100);if(carB)offB[i]=Math.min(0.4,offB[i]+0.00007*sd);else offB[i]*=Math.exp(-dt/1100);stepWd(wdA[i],listA[i].role,now,dt,i===0?0.3:1);stepWd(wdB[i],listB[i].role,now,dt,i===0?0.3:1);}
var ta=shape(listA,tac,true),tb=shape(listB,OPP,false);
for(i=0;i<11;i++){ta[i].x+=offA[i]+wdA[i].x;ta[i].y+=wdA[i].y;tb[i].x+=-offB[i]+wdB[i].x;tb[i].y+=wdB[i].y;}
if(cer.on&&st.run&&!rep2){cer.t+=dt;if(cer.t<3000){ta.forEach(function(p,i){p.x=0.215+i*0.025;p.y=0.6;});tb.forEach(function(p,i){p.x=0.535+i*0.025;p.y=0.6;});}else if(cer.t<3900){ta.forEach(function(p,i){p.x=0.215+i*0.025;p.y=0.6;});tb.forEach(function(p,i){p.x=0.535+i*0.025;p.y=0.6;});}else if(cer.t>6300){cer.on=false;ko=2500;sfx('whistle');}}
if(moving&&ko>0)ko-=dt;if((cer.on&&cer.t>=3900)||ko>0){ta.forEach(function(p){p.x=Math.min(p.x,0.49);});tb.forEach(function(p){p.x=Math.max(p.x,0.51);});}
var aa=ta.map(cp),ab=tb.map(cp);
if(hd&&moving){var dir=hd.a?1:-1,own=hd.a?ta:tb,anc=hd.a?aa:ab,opp=hd.a?tb:ta,ancO=hd.a?ab:aa,LSo=hd.a?listA:listB,LSp=hd.a?listB:listA,oP=hd.a?PB:PA,cs=own[hd.i];
var advC=hd.a?cs.x:1-cs.x,lane=drib&&advC>0.7?0.5+(cs.y-0.5)*0.4:cs.y;
pull(own,anc,LSo,hd.i,anc[hd.i].x+dir*0.03,anc[hd.i].y+clp(lane-anc[hd.i].y,-0.08,0.08),1,1.2);if(mode==='recv')pull(own,anc,LSo,hd.i,ball.x,ball.y,1,4);
var ds=oP.map(function(p,i){return{i:i,d:Math.hypot((p.x-ball.x)*1.6,p.y-ball.y)};}).filter(function(o){return o.i>0;}).sort(function(a,b){return a.d-b.d;});
for(var n=0;n<2;n++){var o=ds[n];pull(opp,ancO,LSp,o.i,ball.x,ball.y,n?0.45:0.7,1);}
if(mode==='fly'&&fl.kind==='pass')pull(own,anc,LSo,fl.j,fl.ex,fl.ey,0.7,1.2);
var qd=hd.a?PB:PA,ln=qd[lastDef(qd,hd.a)].x;
LSo.forEach(function(s,i){if(i===hd.i||s.k===0)return;if(s.k===3&&s.role===2){var wob=((hd.a?lineA:lineB)[i].spd-70)/700,tx=hd.a?clp(ln+wob,0.5,0.95):clp(ln-wob,0.05,0.5);pull(own,anc,LSo,i,tx,anc[i].y,0.5,1.6);}
else if(s.role>=1&&s.k>=2){var lane2=((i*5)%3-1)*0.22,tx2=cs.x+dir*(s.role===2?0.16:0.07+0.03*s.k),ty2=cs.y+lane2;pull(own,anc,LSo,i,tx2,ty2,0.5,1.5);}});
var sup=[];LSo.forEach(function(s,i){if(i!==hd.i&&s.k>=2)sup.push({i:i,d:Math.hypot((own[i].x-cs.x)*1.6,own[i].y-cs.y)});});sup.sort(function(a,b){return a.d-b.d;});
for(var q2=0;q2<2&&q2<sup.length;q2++){var si=sup[q2].i,sy=cs.y+(q2?1:-1)*0.15;if(sy<0.08||sy>0.92)sy=cs.y-(q2?1:-1)*0.15;var want=cs.x+dir*(0.07+0.04*q2),base=anc[si].x,sx=dir>0?Math.max(want,base-0.05):Math.min(want,base+0.05);pull(own,anc,LSo,si,sx,sy,0.65,2.2);}}
if(celeb&&goalT>0){var cT=celeb.isA?ta:tb;cT.forEach(function(p,i){if(i>0){var dx=celeb.isA?-1:1;p.x=celeb.cx+dx*(0.012+((i*37)%7)*0.007);p.y=celeb.cy+(celeb.cy<0.5?1:-1)*(0.012+((i*53)%5)*0.012);}});}
if(st.run||st.end)for(i=0;i<11;i++){var ka=Math.min(1,k*(0.75+0.5*lineA[i].spd/100)*((celeb&&celeb.isA)?kc:1)),kk=Math.min(1,k*(0.75+0.5*lineB[i].spd/100)*((celeb&&!celeb.isA)?kc:1));mvP(PA[i],ta[i],ka,lineA[i].spd,dt,sp,(celeb&&celeb.isA)?2:1);mvP(PB[i],tb[i],kk,lineB[i].spd,dt,sp,(celeb&&!celeb.isA)?2:1);}
if(ballLock&&goalT>0){ball.x=ballLock.x;ball.y=ballLock.y;}else if(mode!=='fly'&&mode!=='recv'&&hd){var hp=(hd.a?PA:PB)[hd.i];ball.x=hp.x+(hd.a?0.012:-0.012);ball.y=hp.y;}
if(cer.on){ball.x=0.5;ball.y=0.5;}
if(ballLock&&goalT<=0&&!pendRep)ballLock=null;if(celeb&&goalT<=0&&!pendRep)celeb=null;
if(moving){RF.x+=(clp(ball.x-0.06,0.05,0.95)-RF.x)*k*0.5;RF.y+=(clp(ball.y+(ball.y<0.5?0.13:-0.13),0.06,0.94)-RF.y)*k*0.5;
AR[0].x+=(clp(PA[lastDef(PA,false)].x,0.03,0.5)-AR[0].x)*k*0.5;AR[1].x+=(clp(PB[lastDef(PB,true)].x,0.5,0.97)-AR[1].x)*k*0.5;}}
var pa=PA,pb=PB,bxx=ball.x,byy=ball.y,arc=0;
if(!rep2&&mode==='fly'&&fl){var qq=Math.min(1,fl.t/fl.dur);arc=Math.sin(Math.PI*qq)*fl.arc;}
if(rep2){rep2.i+=dt*0.4/16.7;var fr0=rep2.f[Math.min(rep2.f.length-1,Math.floor(rep2.i))];pa=fr0.a;pb=fr0.b;bxx=fr0.bx;byy=fr0.by;arc=fr0.arc;if(rep2.i>=rep2.f.length-1)endRep();}
else if(moving){REC.push({a:PA.map(cp),b:PB.map(cp),bx:ball.x,by:ball.y,arc:arc});if(REC.length>330)REC.shift();}
var carr=!rep2&&hd&&(mode==='hold'||mode==='wait')?hd:null;
for(var j=0;j<11;j++){var qa=PJ(pa[j].x,pa[j].y),qb=PJ(pb[j].x,pb[j].y);gA[j].setAttribute('transform','translate('+qa[0].toFixed(1)+' '+qa[1].toFixed(1)+') scale('+(ps(pa[j].y)*TSC).toFixed(2)+')');gB[j].setAttribute('transform','translate('+qb[0].toFixed(1)+' '+qb[1].toFixed(1)+') scale('+(ps(pb[j].y)*TSC).toFixed(2)+')');HRA[j].setAttribute('opacity',carr&&carr.a&&carr.i===j?1:0);HRB[j].setAttribute('opacity',carr&&!carr.a&&carr.i===j?1:0);}
var qr=PJ(RF.x,RF.y);RFe.setAttribute('transform','translate('+qr[0].toFixed(1)+' '+qr[1].toFixed(1)+') scale('+(ps(RF.y)*0.5).toFixed(2)+')');
var a0=PJ(AR[0].x,0.012),a1=PJ(AR[1].x,0.988);
ARe[0].setAttribute('transform','translate('+a0[0].toFixed(1)+' '+a0[1].toFixed(1)+') scale('+(ps(0.012)*0.55).toFixed(2)+')');ARe[1].setAttribute('transform','translate('+a1[0].toFixed(1)+' '+a1[1].toFixed(1)+') scale('+(ps(0.988)*0.55).toFixed(2)+')');
FLe[0].setAttribute('transform','rotate('+(flag&&flag.i===0&&now<flag.until?-8:75)+')');FLe[1].setAttribute('transform','rotate('+(flag&&flag.i===1&&now<flag.until?-8:75)+')');
var qb2=PJ(bxx,byy),sb2=ps(byy),by0=qb2[1]-arc;
BL.setAttribute('cx',qb2[0].toFixed(1));BL.setAttribute('cy',by0.toFixed(1));BL.setAttribute('r',(1.7*sb2).toFixed(2));BS.setAttribute('cx',qb2[0].toFixed(1));BS.setAttribute('cy',qb2[1].toFixed(1));BS.setAttribute('rx',(1.7*sb2).toFixed(2));
NGE.forEach(function(e,i){if(e)e.setAttribute('fill-opacity',netFx&&netFx.id===(i?'ngR':'ngL')&&now<netFx.until?(0.09+0.4*((netFx.until-now)/1600)).toFixed(2):0.09);});['L','R'].forEach(function(sd,i){var e=document.getElementById('ngw'+sd);if(!e)return;var v='';if(netFx&&netFx.id===('ng'+sd)&&now<netFx.until){var q=(netFx.until-now)/1600,w=Math.sin((1-q)*22)*q,c=PJ(i?1.012:-0.012,0.5);v='translate('+c[0].toFixed(1)+' '+c[1].toFixed(1)+') scale('+(1+0.16*Math.abs(w)).toFixed(3)+' '+(1+0.07*w).toFixed(3)+') translate('+(-c[0]).toFixed(1)+' '+(-c[1]).toFixed(1)+') translate('+((i?1:-1)*4*Math.abs(w)).toFixed(1)+' 0)';}if(e._tv!==v){e._tv=v;e.setAttribute('transform',v);}});
if(!rep2&&mode==='fly'&&fl&&(fl.lob||fl.kind==='shot'))TR.push([qb2[0],by0,now]);while(TR.length&&now-TR[0][2]>280)TR.shift();TRe.setAttribute('points',TR.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '));
HL.textContent='';
if(!rep2&&bub&&now<bub.until){var w=bub.t.length*3.6+12,bx=clp(qb2[0]-w/2,4,840-w),by=qb2[1]-24-arc;BBt.textContent=bub.t;BBt.setAttribute('x',(bx+6).toFixed(1));BBt.setAttribute('y',(by+8.3).toFixed(1));BBr.setAttribute('x',bx.toFixed(1));BBr.setAttribute('y',by.toFixed(1));BBr.setAttribute('width',w.toFixed(1));BBg.setAttribute('opacity',1);}else BBg.setAttribute('opacity',0);
VRg.setAttribute('opacity',vr&&now<vr.until?1:0);RPg.setAttribute('opacity',rep2?1:0);
var ja=S.set.fans&&jump&&now<jump.until?jump.amp:0;for(var q3=0;q3<CRel.length;q3++){var home=jump&&jump.home,dy=ja&&home?-Math.abs(Math.sin(now/95+q3*0.8))*2.4*ja:0;var tv='translate(0 '+dy.toFixed(1)+')';if(CRel[q3]._tv!==tv){CRel[q3]._tv=tv;CRel[q3].setAttribute('transform',tv);}}
var gv='translate(0 '+(ja&&jump&&!jump.home?(-Math.abs(Math.sin(now/90))*3.2*ja).toFixed(1):0)+')';if(GAel._tv!==gv){GAel._tv=gv;GAel.setAttribute('transform',gv);}
var age=now-fxStart;CFe.forEach(function(e,i){var p=CF[i];if(p&&age<p.max){p.x+=p.vx*dt/16;p.y+=p.vy*dt/16;p.vy+=0.07*dt/16;e.setAttribute('transform','translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+') rotate('+(p.rot+age*0.3).toFixed(0)+')');e.setAttribute('fill',p.c);e.setAttribute('opacity',(1-age/p.max).toFixed(2));}else e.setAttribute('opacity',0);});
FRe.forEach(function(e,i){var f=FLR[Math.floor(i/2)];if(f&&age<3200){e.setAttribute('cx',f.x.toFixed(1));e.setAttribute('cy',(f.y-age*0.004).toFixed(1));e.setAttribute('opacity',(i%2?0.9:0.28+0.12*Math.sin(now/90+i)).toFixed(2));}else e.setAttribute('opacity',0);});
if(now-lastFl>140){lastFl=now;FLS.forEach(function(c){c.setAttribute('opacity',Math.random()<(S.set.fans?0.12:0)?0.9:0);});}
goalT=Math.max(0,goalT-dt);GT.setAttribute('opacity',Math.min(1,goalT/300));
var _fd=performance.now()-_ft0;if(_fd>40)console.warn('[ağır kare] '+Math.round(_fd)+' ms · dk '+st.min+' · mod '+mode);requestAnimationFrame(frame);}
document.getElementById('pp').onclick=function(){if(st.end)return;st.run=!st.run;ui();};
document.getElementById('sp').onclick=function(){spi=(spi+1)%4;S.set.spd=spi;ui();};
document.getElementById('cm').onclick=function(){cam=(cam+1)%3;S.set.cam=cam;buildPitch();labels();};
document.getElementById('skr').onclick=endRep;
document.getElementById('rs').onclick=function(){if(st.end)return;if(!rsArm){rsArm=true;document.getElementById('rs').innerHTML='Çık?';setTimeout(function(){rsArm=false;document.getElementById('rs').innerHTML='<i class="ti ti-x"></i>';},2500);return;}rsArm=false;document.getElementById('rs').innerHTML='<i class="ti ti-x"></i>';leaveLive(false);};
document.getElementById('fin').onclick=function(e){if(e.target.id==='nx')leaveLive(true);};
function leaveLive(done){if(done){playWeek(homeA?[st.A.g,st.B.g]:[st.B.g,st.A.g]);S.phase='post';S.q=pickQ('post');S.ans=null;}else S.phase='matchday';S.kitSel=null;
S.tab=0;document.querySelectorAll('[data-nav]').forEach(function(x){x.classList.toggle('on',x.dataset.nav==='0');});show('hub');render();}
function startLive(){moveT2(true);show('mv');newMatch();closePanel(true);}
function openPanel(n){if(tab===0){wasRun=st.run;st.run=false;}tab=n;document.getElementById('pn').style.display='flex';
document.querySelectorAll('[data-t]').forEach(function(x){x.classList.toggle('sel',+x.dataset.t===n);});for(var i=1;i<4;i++)document.getElementById('t'+i).style.display=i===n?'flex':'none';if(n===3)subUI();if(n===2){drawBoard();syncSl();syncZ();hint();}ui();}
function closePanel(first){if(!first&&tab!==0&&wasRun&&!st.end)st.run=true;tab=0;document.getElementById('pn').style.display='none';ui();}
document.querySelectorAll('[data-op]').forEach(function(b){b.onclick=function(){openPanel(+b.dataset.op);};});
document.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){openPanel(+b.dataset.t);};});
document.getElementById('bk').onclick=function(){closePanel(false);};
/* taktik kontrolleri */
function chips(id,items,cb){var e=document.getElementById(id);items.forEach(function(it,i){var b=document.createElement('button');b.className='ch';b.textContent=it[0];b.onclick=function(){Array.prototype.forEach.call(e.children,function(x){x.classList.toggle('sel',x===b);});cb(i);};e.appendChild(b);});return e;}
var phc=chips('phc',[['Topa sahipken'],['Topsuzken']],function(i){ph2=i;drawBoard();});phc.children[0].classList.add('sel');
var rlc=document.getElementById('rl');RLN.forEach(function(n,i){var b=document.createElement('button');b.className='ch';b.textContent=n;b.onclick=function(){if(selP>0){listA[selP].role=i;hint('Rol: '+sn(lineA[selP])+' → '+RLN[i]);drawBoard();}};rlc.appendChild(b);});
var tf=chips('tf',Object.keys(CN).map(function(f){return[f];}),function(i){var f=Object.keys(CN)[i];tac.fm=f;S.listA=baseList(f);listA=S.listA;lineA=assignSlots(lineA.concat(sqA.filter(function(p){return lineA.indexOf(p)<0&&!p.used&&!p.inj;})),listA);selP=-1;labels();drawBoard();hint('Diziliş: '+f);});tf.children[0].classList.add('sel');
var INS=[['Pas oyunu',{p:15,t:40}],['Direkt',{p:70,t:65}],['Kanatlar',{p:55,w:80,z:[1,0,1]}],['Uzun top',{p:95,t:60}],['Kontra',{p:75,t:80,h:35,w:40}]],OUTS=[['Derin',{h:15,pr:20,w:35}],['Orta',{h:50,pr:45,w:50}],['Yüksek',{h:75,pr:60,w:55}],['Pres',{h:70,pr:85,t:70,w:60}],['Gegen',{h:85,pr:95,w:50}]];
function applyS(o,nm){for(var k in o){if(k==='z'){tac.z=o.z.slice();syncZ();drawBoard();}else tac[k]=o[k];}syncSl();hint('Hazır tarz: '+nm);}
chips('sti',INS,function(i){applyS(INS[i][1],INS[i][0]);});chips('sto',OUTS,function(i){applyS(OUTS[i][1],OUTS[i][0]);});
var SLD=[['t','Tempo','Yavaş','Hızlı'],['p','Pas mesafesi','Kısa pas','Uzun pas'],['h','Savunma hattı','Derin','Yüksek'],['w','Takım genişliği','Dar','Geniş'],['pr','Baskı','Düşük','Yüksek']],ts=document.getElementById('ts'),SLI={};
SLD.forEach(function(s){var d=document.createElement('div');d.innerHTML='<div class="row"><span>'+s[1]+'</span><span class="m">'+tac[s[0]]+'</span></div><input type="range" min="0" max="100" step="5" value="'+tac[s[0]]+'" style="width:100%;accent-color:'+AC+'"><div class="row m"><span>'+s[2]+'</span><span>'+s[3]+'</span></div>';var inp=d.querySelector('input'),v=d.querySelector('.row .m');SLI[s[0]]={inp:inp,v:v};inp.oninput=function(){tac[s[0]]=+inp.value;v.textContent=inp.value;hint(s[1]+': '+inp.value);};ts.appendChild(d);});
function syncSl(){for(var k in SLI){SLI[k].inp.value=tac[k];SLI[k].v.textContent=tac[k];}}
var tz=document.getElementById('tz');['Sol kanat','Merkez','Sağ kanat'].forEach(function(n,i){var b=document.createElement('button');b.className='ch sel';b.textContent=n;b.onclick=function(){var on=tac.z[i]?0:1,cnt=tac.z[0]+tac.z[1]+tac.z[2];if(!on&&cnt===1){hint('En az bir bölge açık kalmalı');return;}tac.z[i]=on;syncZ();drawBoard();hint('Hücum bölgesi: '+n+(on?' açıldı':' kapatıldı'));};tz.appendChild(b);});
function syncZ(){Array.prototype.forEach.call(tz.children,function(b,i){b.classList.toggle('sel',!!tac.z[i]);});}
/* ---- giriş akışı ---- */
var cle=document.getElementById('cl');
function teamList(){cle.innerHTML='';var L=S.L0||(S.L0=TEAMS.map(function(d){var t=mkLeagueTeam(d);sqOf(t);t.pw=xiAvg(t.sq);return t;}));
L.forEach(function(t,i){var d=document.createElement('div');d.className='c'+(i===S.club?' sel':'');var tag=t.real===2?'gerçek kadro':t.real===1?'kısmi gerçek kadro':'otomatik kadro';d.innerHTML='<div class="row" style="font-weight:500"><span><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:'+t.c1+';border:2px solid '+t.c2+';margin-right:7px"></i>'+t.n+'</span><span class="m">Güç '+t.pw+'</span></div><div class="m">'+t.sd+' · '+fmt(t.cap)+' kişi · '+tag+'</div>';d.onclick=function(){S.club=i;Array.prototype.forEach.call(cle.children,function(x,k){x.classList.toggle('sel',k===i);});};cle.appendChild(d);});}
function brd(){var pr=S.L[0].slice().sort(function(a,b){return b.pw-a.pw;}).indexOf(S.my)+1,goal=pr<=3?'şampiyonluk':pr<=8?'ilk 8':pr<=14?'üst yarıya yakın bitirmek':'ligde kalmak';S.goalTxt=goal;S.goalRank=pr<=3?1:pr<=8?8:pr<=14?10:15;
document.getElementById('bm').innerHTML='<div class="m" style="margin-bottom:4px">'+S.my.n+' başkanı</div>Hoş geldin '+(AV.name||'hocam')+'. Bu sezon hedefimiz: '+goal+'. '+S.my.sd+' sana güveniyor.';
document.getElementById('fxs').innerHTML='Lig: 18 takım. Fikstür bu kariyer için rastgele kuruldu: her takımla 2 maç, toplam 34 hafta. İlk yarıda 17, ikinci yarıda 17 maç oynanır; ikinci yarı aynı rakiplerle ev/deplasman ters.';brdFix();}
function brdFix(){document.getElementById('fp').innerHTML=fixBlock(S.half);}
document.getElementById('fp').onclick=function(e){var b=e.target.closest('[data-act="half"]');if(!b)return;S.half=+b.dataset.h;brdFix();};
document.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){var g=b.dataset.go;if(g==='1')renderCreator();if(g==='9')buildSettings();if(g==='2')teamList();if(g==='3'){if(!S.my||S.builtClub!==S.club){build();S.builtClub=S.club;}brd();}show('s'+g);};});
document.querySelectorAll('[data-back]').forEach(function(b){b.onclick=function(){show('s'+b.dataset.back);};});
document.getElementById('go').onclick=function(){S.tab=0;show('hub');render();clearInterval(tmr);tmr=setInterval(adv,900);};
paint();show('s0');requestAnimationFrame(frame);

/* ---- kayıt sistemi ---- */
var SAVE_KEY='menajer_save_v1';
function saveGame(){try{if(!S||!S.my||!S.L||!S.L.length)return;var teams=[],idx=new Map();S.L.concat((S.W||[]).map(function(w){return w.L;})).forEach(function(lg){lg.forEach(function(t){idx.set(t,teams.length);teams.push(t);});});
var rep=function(k,v){return(v&&typeof v==='object'&&idx.has(v))?{$t:idx.get(v)}:v;};
localStorage.setItem(SAVE_KEY,JSON.stringify({v:1,t:Date.now(),body:JSON.stringify({S:S,AV:AV,tac:tac,OPP:OPP},rep),teams:teams.map(function(t){return JSON.stringify(t);})}));}catch(e){}}
function loadGame(){try{var raw=localStorage.getItem(SAVE_KEY);if(!raw)return false;var o=JSON.parse(raw),teams=o.teams.map(function(t){return JSON.parse(t);});
var d=JSON.parse(o.body,function(k,v){return(v&&typeof v==='object'&&v.$t!==undefined)?teams[v.$t]:v;});
Object.keys(S).forEach(function(k){delete S[k];});Object.assign(S,d.S);Object.assign(AV,d.AV);Object.assign(tac,d.tac);Object.assign(OPP,d.OPP);S.tab=0;show('hub');render();return true;}catch(e){return false;}}
function hasSave(){try{return !!localStorage.getItem(SAVE_KEY);}catch(e){return false;}}
(function(){var ct=document.getElementById('ct'),nc=document.getElementById('nc');if(hasSave())ct.style.display='';
ct.onclick=function(){if(!loadGame()){ct.style.display='none';alert('Kayıt yüklenemedi.');}};
nc.addEventListener('click',function(e){if(hasSave()&&!confirm('Mevcut kayıt silinecek. Yeni kariyer başlatılsın mı?')){e.stopImmediatePropagation();e.preventDefault();return;}if(hasSave()){try{localStorage.removeItem(SAVE_KEY);}catch(x){}ct.style.display='none';}},true);
setInterval(function(){var mv=document.getElementById('mv');if(mv&&mv.classList.contains('on'))return;if(document.getElementById('hub').classList.contains('on'))saveGame();},3000);})();

function chkName(){var ok=!!(AV.name||'').trim();document.getElementById('cdv').disabled=!ok;document.getElementById('nmh').style.display=ok?'none':'block';}
function lum(c){var p=[1,3,5].map(function(i){return parseInt(c.substr(i,2),16);});return p[0]*.3+p[1]*.59+p[2]*.11;}
function shade(c,f){var p=[1,3,5].map(function(i){return parseInt(c.substr(i,2),16);});return '#'+p.map(function(v){v=f>=0?Math.round(v+(255-v)*f):Math.round(v*(1+f));return ('0'+clp(v,0,255).toString(16)).slice(-2);}).join('');}
function applyTheme(){var a='#5B8DEF';if(typeof S!=='undefined'&&S&&S.my&&S.my.c1){var c=[S.my.c1,S.my.c2].filter(function(x){return /^#[0-9a-fA-F]{6}$/.test(x)&&lum(x)>55&&lum(x)<235;});if(c.length)a=c[0];}
var s=document.getElementById('app').style;s.setProperty('--ac',a);s.setProperty('--ac2',shade(a,.28));s.setProperty('--acd',shade(a,-.5));s.setProperty('--glow',a+'66');s.setProperty('--tint',a+'26');s.setProperty('--ink',lum(a)>150?'#10131c':'#fff');}
var _render=render;render=function(){applyTheme();return _render.apply(this,arguments);};applyTheme();
