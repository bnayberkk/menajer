/* ===== Menajer 2 · arayüz katmanı (aşama 1: kabuk + ana sayfa) ===== */
(function(){
  /* kabuk: sol menü rayı, üst çubuk, içerik */
  var hub=document.getElementById('hub'),nav=document.getElementById('nav'),hb=document.getElementById('hb'),tr=document.getElementById('tright');
  if(!hub||!nav||!hb)return;
  hub.classList.add('v2');
  var top=document.createElement('div');top.id='v2top';
  top.innerHTML='<div id="v2tt"><span id="v2ts"></span><b id="v2tn">Ana sayfa</b></div><div style="flex:1"></div>';
  hub.insertBefore(top,hb);
  if(tr)top.appendChild(tr);
  window.v2Title=function(){try{var b=nav.querySelector('button.on'),t=b?b.textContent.trim():'';var ph=S&&S.phase;if(S&&S.tab===0&&(ph==='press'||ph==='post'))t='Basın odası';else if(S&&S.tab===0&&ph==='matchday')t='Maç günü';else if(S&&S.tab===0&&(ph==='report'||ph==='ereport'))t='Maç raporu';document.getElementById('v2tn').textContent=t||'Ana sayfa';document.getElementById('v2ts').textContent=S&&S.my?(S.my.n+' · Sezon '+S.season):'';}catch(e){}};
})();

var _renderV2=render;render=function(){var r=_renderV2.apply(this,arguments);try{v2Title();}catch(e){}return r;};

/* ana sayfa */
function v2Form(){return (S.hist||[]).filter(function(x){return x;}).slice(-5).map(function(r){var k=r.gs>r.gc?'G':r.gs<r.gc?'M':'B';return '<span class="v2f v2f'+k+'" title="'+(r.home?'İç saha':'Deplasman')+' · '+r.opp.n+' '+r.gs+'-'+r.gc+'">'+k+'</span>';}).join('')||'<span class="m">Henüz maç yok</span>';}
function v2Tile(l,v,sub,pct,ic){return '<div class="v2k"><div class="v2kl"><i class="ti '+ic+'"></i>'+l+'</div><div class="v2kv">'+v+(sub?'<small>'+sub+'</small>':'')+'</div>'+(pct!=null?'<div class="v2kb"><i style="width:'+clp(pct,0,100)+'%"></i></div>':'')+'</div>';}
function v2Home(){var wk=Math.min(S.wk,34),p=myPair(wk-1);if(!p)return null;var home=p[0]===S.my,o=home?p[1]:p[0],dby=false;try{dby=isDerby(S.my,o);}catch(e){}
var r1=rank(S.my),r2=rank(o),e1=S.my.pw||70,e2=o.pw||70,sh=Math.round(100*Math.pow(e1,3)/(Math.pow(e1,3)+Math.pow(e2,3))),md=S.phase==='matchday';
var en=0;try{en=Math.round(av(sqOf(S.my).map(function(x){return x.en;})));}catch(e){}
var day=(typeof DN!=='undefined'&&DN[S.day])||'',act=(typeof ACT!=='undefined'&&ACT[S.day])||'';
var sA='<div class="v2side">'+badge(S.my,42)+'<b>'+S.my.n+'</b><span class="m">'+r1+'. sıra · güç '+e1+'</span></div>',sB='<div class="v2side">'+badge(o,42)+'<b>'+o.n+'</b><span class="m">'+r2+'. sıra · güç '+e2+'</span></div>';var hero='<div class="v2hero'+(dby?' dby':'')+'">'+(home?sA:sB)+
'<div class="v2mid"><span class="v2comp">'+LGN[S.myLg]+' · Hafta '+wk+'</span><b class="v2vs">'+(md?'MAÇ GÜNÜ':'VS')+'</b><span class="v2venue">'+(home?'İç saha':'Deplasman')+(dby?' · <em>DERBİ</em>':'')+'</span><div class="v2bar"><i style="width:'+sh+'%"></i></div><span class="m">'+S.my.n+' kazanma eğilimi: %'+sh+'</span></div>'+
(home?sB:sA)+'</div>';
var cta=md?'<div class="v2cta"><button class="ch" data-act="lnup"><i class="ti ti-users"></i> İlk 11\'ler</button><button class="l" data-act="play"><i class="ti ti-player-play"></i> Formaları seç ve maça gir</button></div>':'<div class="v2cta"><div class="v2day"><span class="m">Bugün · '+day+'</span><span>'+act+'</span></div><button class="l" data-act="skip"><i class="ti ti-player-skip-forward"></i> Maç gününe atla</button></div>';
var tiles='<div class="v2kpis">'+v2Tile('Moral',S.morale,null,S.morale,'ti-heart')+v2Tile('Yönetim',S.board,null,S.board,'ti-shield')+v2Tile('Enerji',en,null,en,'ti-flame')+v2Tile('Taraftar',Math.round(S.fexp==null?60:S.fexp),null,S.fexp==null?60:S.fexp,'ti-users')+v2Tile('Kasa',(S.money||0).toFixed(1),'M€',null,'ti-scale')+v2Tile('Puan',S.my.pts,r1+'. sıra',null,'ti-trophy')+'</div>';
var form='<div class="v2row"><div class="c v2formc"><div class="m">Son 5 maç</div><div class="v2fs">'+v2Form()+'</div></div>'+(S.note?'<div class="c v2note">'+S.note+'</div>':'')+'</div>';
var asst='';if(md){try{asst=asstCard(o,home);}catch(e){}}
var ex='';try{ex=extras();}catch(e){}
return '<div class="v2home">'+hero+cta+tiles+form+(asst?'<div class="v2asst">'+asst+'</div>':'')+'<div class="v2ex">'+ex+'</div></div>';}
var _calV2=cal;cal=function(){if(S.phase==='days'||S.phase==='matchday'){var h=null;try{h=v2Home();}catch(e){h=null;}if(h)return h;}return _calV2();};
try{v2Title();}catch(e){}
/* ===== Basın toplantısı (v2): sahne solda ölçülü, soru ve cevaplar sağda büyük kartlar ===== */
function v2Tone(a){var s=a[1]+a[2];return s>=3?['Olumlu','ti-thumb-up','ok']:s<=0?['Riskli','ti-flame','bad']:['Dengeli','ti-scale','mid'];}
pressFull=function(info){var q=S.q,rp=q.rep,ini=rp.name.split(' ').map(function(x){return x.charAt(0);}).join('').slice(0,2),hue=rp.seed%360,pre=S.phase==='press',att=(rp.att||'').toLowerCase(),attC=att.indexOf('destek')>=0?'ok':att.indexOf('eleştir')>=0||att.indexOf('sert')>=0?'bad':'mid';
var who='<div class="v2rep"><span class="v2rav" style="background:hsl('+hue+',45%,38%)">'+ini+'</span><div class="v2rn"><b>'+rp.name+'</b><span>'+rp.outlet+'</span></div><span class="v2tag '+attC+'">'+rp.att+'</span></div>';
var left='<div class="v2pl"><div class="v2stage"><svg viewBox="0 0 360 190" preserveAspectRatio="xMidYMid meet" role="img"><title>Basın odası</title>'+room(rp)+'</svg><span class="v2live"><i></i>CANLI · '+(pre?'MAÇ ÖNCESİ':'MAÇ SONU')+'</span></div>'+
'<div class="v2pinfo">'+(info?'<div class="v2res">'+info+'</div>':'')+'<div class="v2pm"><div><span>Moral</span><b>'+S.morale+'</b></div><div><span>Yönetim</span><b>'+S.board+'</b></div><div><span>Hafta</span><b>'+Math.min(S.wk,34)+'</b></div></div></div></div>',right;
if(!S.ans){right=who+'<div class="v2q"><i class="v2qm">“</i>'+q.q+'</div><div class="v2ans">'+q.a.map(function(a,i){var t=v2Tone(a);return '<button class="v2a '+t[2]+'" data-act="ans" data-i="'+i+'"><span class="v2at"><i class="ti '+t[1]+'"></i>'+t[0]+'</span><span class="v2ax">'+a[0]+'</span></button>';}).join('')+'</div><button class="ch v2asb" data-act="asst"><i class="ti ti-user-share"></i> Toplantıya asistanını gönder</button>';}
else if(S.ans.asst){right=who+'<div class="v2q sm">Asistanını gönderdin. Açıklaması yarın basında yer alacak.</div><button class="l v2go" data-act="cont">Devam <i class="ti ti-player-play"></i></button>';}
else{var a=q.a[S.ans.i],P=[];try{P=kwReact(a[0]+' '+q.q,a[1]+a[2]);}catch(e){}var H=['@tribunyorum','@kale_arkasi','@haftasonu_mac'],fx=function(l,v){return '<span class="v2fx '+(v>0?'ok':v<0?'bad':'mid')+'">'+l+' '+(v>0?'+':'')+v+'</span>';};
right=who+'<div class="v2q sm"><i class="v2qm">“</i>'+a[0]+'</div><div class="v2fxs">'+fx('Moral',a[1])+fx('Yönetim güveni',a[2])+'</div><div class="v2soc">'+P.slice(0,3).map(function(t,i){return '<div class="v2tw"><b>'+H[(rp.seed+i)%3]+'</b><span>'+t+'</span><em><i class="ti ti-heart"></i> '+(20+(rp.seed*(i+3))%480)+'</em></div>';}).join('')+'</div><button class="l v2go" data-act="cont">Devam <i class="ti ti-player-play"></i></button>';}
return '<div class="v2press">'+left+'<div class="v2pr">'+right+'</div></div>';};
