/* ===== Menajer 2 · takım zekâsı (maç motoru katmanı) =====
   Hücum: topa yakın iki oyuncu üçgen kurar, kanatta bek bindirir, uzak kanat ceza sahasına koşar.
   Savunma: dört kişilik hat birlikte çıkar/iner (ofsayt çizgisi), orta saha hattı önde kompakt kalır,
   en yakın oyuncu baskı yapar, ikinci adam pas yolunu kapatır, ceza sahasında adam adama geçilir. */
var V2ENG=true;
(function(){
var E2={ovl:null,last:0};
function sideOf(y){return y<0.5?-1:1;}
function ownGoal(isA){return isA?0:1;}
function steer(p,tx,ty,k){p.x+=(clp(tx,0.02,0.98)-p.x)*k;p.y+=(clp(ty,0.03,0.97)-p.y)*k;}
function oppNear(Q,QL,x,y){var d=9;Q.forEach(function(o,j){if(j===0||QL[j].off)return;var e=Math.hypot((o.x-x)*1.6,o.y-y);if(e<d)d=e;});return d;}
function freeSpot(Q,QL,x,y){var best=[x,y],bd=oppNear(Q,QL,x,y);[[0,0.05],[0,-0.05],[0.03,0.04],[0.03,-0.04],[-0.03,0.05],[-0.03,-0.05]].forEach(function(o){var nx=x+o[0],ny=y+o[1],d=oppNear(Q,QL,nx,ny);if(d>bd+0.01){bd=d;best=[nx,ny];}});return best;}
function busy(){return !st||!hd||st.cor||st.thr||st.gkk||st.koW||st.inj||st.rst||st.spOn||(fl&&fl.kind==='cross')||!playOn();}
window.E2=E2;
var _frE=frame,_frEt=0;frame=function(t){_frE(t);var dt=Math.min(50,t-(_frEt||t));_frEt=t;if(busy()||!lineA)return;var sp=SPD[spi],k=Math.min(1,dt*sp/420),k2=Math.min(1,dt*sp/650);
var A=hd.a,P=A?PA:PB,Q=A?PB:PA,PL=A?lineA:lineB,QL=A?lineB:lineA,PS=A?listA:listB,QS=A?listB:listA,dir=A?1:-1,bx=ball.x,by=ball.y,adv=A?bx:1-bx,hold=(mode==='hold'||mode==='recv')&&hd.i>0,h=P[hd.i],used={};used[hd.i]=1;if(st.run2&&st.run2.a===A)used[st.run2.i]=1;
/* ---------- HÜCUM ---------- */
if(hold&&h){
 /* bindirme: kanattaki topçuya aynı kanadın beki */
 var wide=Math.abs(h.y-0.5)>0.24&&adv>0.42&&adv<0.86,ov=E2.ovl;
 if(ov&&(ov.a!==A||ov.t>4200||PL[ov.i].off)){E2.ovl=ov=null;}
 if(!ov&&wide&&PS[hd.i].k>=2){var s=sideOf(h.y),fb=-1,fd=9;P.forEach(function(q,i){if(used[i]||PS[i].k!==1||PL[i].off||sideOf(q.y)!==s)return;var d=Math.hypot((q.x-h.x)*1.6,q.y-h.y);if(d<fd){fd=d;fb=i;}});if(fb>0&&fd<0.4&&Math.random()<0.035*sp){E2.ovl=ov={a:A,i:fb,t:0,s:s};}}
 if(ov){ov.t+=dt*sp;used[ov.i]=1;var o=P[ov.i];steer(o,h.x+dir*0.13,ov.s<0?0.05:0.95,Math.min(1,dt*sp/300));}
 /* üçgen: en yakın iki destek oyuncusu */
 var cand=[];P.forEach(function(q,i){if(used[i]||i===0||PL[i].off||PS[i].k<2&&!(PS[i].k===1&&adv<0.45))return;cand.push({i:i,d:Math.hypot((q.x-h.x)*1.6,q.y-h.y)});});cand.sort(function(a,b){return a.d-b.d;});
 var openSide=oppNear(Q,QL,h.x+dir*0.08,h.y-0.12)>oppNear(Q,QL,h.x+dir*0.08,h.y+0.12)?-1:1;if(h.y<0.18)openSide=1;if(h.y>0.82)openSide=-1;
 var tri=[[h.x+dir*0.1,h.y+openSide*0.14],[h.x-dir*0.07,h.y-openSide*0.13]];
 cand.slice(0,2).forEach(function(c,n){var f=freeSpot(Q,QL,tri[n][0],tri[n][1]);used[c.i]=1;steer(P[c.i],f[0],f[1],k);});
 /* uzak kanat: son üçte birlikte ceza sahasına */
 if(adv>0.66){P.forEach(function(q,i){if(used[i]||PS[i].k<2||PL[i].off)return;if(sideOf(q.y)!==sideOf(h.y)&&Math.abs(q.y-0.5)>0.18&&PS[i].k===3){used[i]=1;steer(q,A?0.86:0.14,0.5-sideOf(h.y)*0.1,k2);}});}
 /* hücum genişliği: kanat oyuncuları çizgiye yakın */
 P.forEach(function(q,i){if(used[i]||i===0||PL[i].off||PS[i].k<2)return;if(Math.abs(q.y-0.5)>0.22){var s2=sideOf(q.y);q.y+=((s2<0?0.1:0.9)-q.y)*k2*0.4;}});
}
/* ---------- SAVUNMA (top rakipteyken savunan takım: Q) ---------- */
var D=!A,DP=Q,DL=QL,DS=QS,g0=ownGoal(D),dd=function(x){return Math.abs(x-g0);},bd=dd(bx),c=D?tac:OPP,hi=((c.h==null?50:c.h)-50)/50,line=clp(bd-0.2+hi*0.05,0.1,0.42),mid=line+0.14,shift=(by-0.5)*0.32;
var defs=[],mids=[];DP.forEach(function(q,i){if(i===0||DL[i].off)return;if(DS[i].k===1)defs.push(i);else if(DS[i].k===2)mids.push(i);});
var inBox=bd<0.2&&Math.abs(by-0.5)<0.3;
/* baskı: topa en yakın, ikinci adam pas yolunu kapatır */
var near=DP.map(function(q,i){return{i:i,d:Math.hypot((q.x-bx)*1.6,q.y-by)};}).filter(function(o){return o.i>0&&!DL[o.i].off;}).sort(function(a,b){return a.d-b.d;}),pr=near[0],cv=near[1],dun={};
if(pr&&pr.d<0.22){dun[pr.i]=1;steer(DP[pr.i],bx-dir*0.012,by,Math.min(1,dt*sp/380));}
if(cv&&hold&&h){var tgt=-1,td=9;P.forEach(function(q,i){if(i===hd.i||i===0||PL[i].off)return;var d=Math.hypot((q.x-h.x)*1.6,q.y-h.y);if(d<td&&d>0.05){td=d;tgt=i;}});if(tgt>0){dun[cv.i]=1;var tq=P[tgt];steer(DP[cv.i],(h.x+tq.x)/2,(h.y+tq.y)/2,k2);}}
/* hat: ofsayt çizgisi birlikte, bölgesel yerleşim */
var placeLine=function(ids,depth,span){ids=ids.filter(function(i){return !dun[i];});if(!ids.length)return;ids.sort(function(a,b){return DP[a].y-DP[b].y;});var n=ids.length;ids.forEach(function(i,j){var ly=n===1?0.5:0.5-span/2+span*j/(n-1);ly=clp(ly+shift,0.08,0.92);var tx=D?depth:1-depth;steer(DP[i],tx,ly,k2);});};
if(inBox){
 /* ceza sahasında adam adama: her defans en yakın rakibi kale tarafından tutar */
 var taken={};defs.concat(mids).forEach(function(i){if(dun[i])return;var me=DP[i],bj=-1,bd2=0.16;P.forEach(function(o,j){if(j===0||PL[j].off||taken[j])return;if(dd(o.x)>0.3)return;var d=Math.hypot((o.x-me.x)*1.6,o.y-me.y);if(d<bd2){bd2=d;bj=j;}});if(bj>0){taken[bj]=1;var o=P[bj];steer(me,o.x-dir*0.018,o.y+(0.5-o.y)*0.12,k);}});
}else{placeLine(defs,line,0.62);placeLine(mids,mid,0.5);}
};
/* bindirmede koşana boşluğa pas */
var _decE=decide;decide=function(){var ov=E2.ovl;if(ov&&hd&&ov.a===hd.a&&hd.i!==ov.i&&!busy()&&Math.random()<0.55){var A=hd.a,P=A?PA:PB,Q=A?PB:PA,QL=A?lineB:lineA,o=P[ov.i],h=P[hd.i],dir=A?1:-1;if((o.x-h.x)*dir>0.02&&oppNear(Q,QL,o.x+dir*0.05,o.y)>0.07){var ex=clp(o.x+dir*0.06,0.03,0.97),ey=o.y,d0=Math.hypot((ex-ball.x)*1.6,ey-ball.y);(A?st.A:st.B).ps++;var offs=typeof offCheck==='function'?offCheck(A,ov.i):null;if(offs)offs.T=last;fl={sx:ball.x,sy:ball.y,ex:ex,ey:ey,t:0,dur:clp(d0/0.00066,280,900),a:A,j:ov.i,from:hd.i,kind:'pass',safe:Math.random()<0.6,thru:true,lob:false,arc:0,offs:offs};mode='fly';sfx('kick');if(!offs)ev('Bindirme: '+sn((A?lineA:lineB)[ov.i]),false);E2.ovl=null;return;}}_decE();};
})();
/* ===== taktiklerin sahaya etkisi ===== */
/* tempo: karar hızı */
function decMs(){var c=hd&&hd.a?tac:OPP,t=c&&c.t!=null?c.t:50;return 450*(1.3-0.6*t/100);}
/* kaleci dağıtımı: 0 kısa, 1 karışık, 2 uzun (rakip: pas mesafesine göre) */
function gkLong(isA){var m=isA?(S.gkd==null?1:S.gkd):((OPP.p||35)>62?2:(OPP.p||35)<38?0:1),p=m===0?0.1:m===2?0.88:((isA?tac.p:OPP.p)>55?0.6:0.35);return Math.random()<p;}
var _rpE=restartPass;restartPass=function(){if(hd&&hd.i===0){var A=hd.a,lg=gkLong(A),sv=A?S.gkl:OPP.gkl;if(A)S.gkl=lg;else OPP.gkl=lg;try{var r=_rpE();if(r&&fl){fl.gkd=lg?'uzun':'kısa';}return r;}finally{if(A)S.gkl=sv;else OPP.gkl=sv;}}return _rpE();};
var _decGK=decide;decide=function(){if(st&&st.gkk&&hd&&hd.i===0&&hd.a===st.gkk.a&&st.gkk.lng!=null&&!st.gkk._set){st.gkk._set=1;st.gkk.lng=gkLong(hd.a);}_decGK();};
/* geriden oyun kurma: kısa paslı takım kendi yarısında topu tutunca stoperler açılır, 6 numara düşer, bekler yükselir;
   uzun toplu takımda defans topu öne şişirir, forvet son çizgide bekler */
var _frB=frame,_frBt=0;frame=function(t){_frB(t);var dt=Math.min(50,t-(_frBt||t));_frBt=t;if(!st||!hd||!playOn()||st.cor||st.thr||st.koW||st.inj||st.rst||st.spOn||!lineA)return;var A=hd.a,c=A?tac:OPP,P=A?PA:PB,PL=A?lineA:lineB,PS=A?listA:listB,adv=A?ball.x:1-ball.x,g=A?0:1,dirX=function(d){return A?d:1-d;},k=Math.min(1,dt*SPD[spi]/500);if(adv>0.42)return;var short=(c.p==null?50:c.p)<45&&!(A&&S.gkd===2);
 if(short){var cbs=[],fbs=[],dm=-1,dmd=9;P.forEach(function(q,i){if(i===0||PL[i].off||(i===hd.i&&hd.i!==0))return;if(PS[i].k===1){if(Math.abs(q.y-0.5)<0.22)cbs.push(i);else fbs.push(i);}else if(PS[i].k===2){var d=Math.abs(q.y-0.5);if(d<dmd){dmd=d;dm=i;}}});cbs.sort(function(a,b){return P[a].y-P[b].y;});cbs.forEach(function(i,n){var ty=cbs.length===1?0.5:(n===0?0.27:n===cbs.length-1?0.73:0.5);P[i].x+=(dirX(0.09)-P[i].x)*k;P[i].y+=(ty-P[i].y)*k;});fbs.forEach(function(i){var s=P[i].y<0.5?0.07:0.93;P[i].x+=(dirX(0.3)-P[i].x)*k;P[i].y+=(s-P[i].y)*k;});if(dm>0&&hd.i!==dm){P[dm].x+=(dirX(0.2)-P[dm].x)*k;P[dm].y+=(0.5-P[dm].y)*k;}}
 else if((c.p==null?50:c.p)>62){P.forEach(function(q,i){if(i===0||PL[i].off||i===hd.i)return;if(PS[i].k===3){q.x+=(dirX(0.74)-q.x)*k*0.6;}else if(PS[i].k===2){q.x+=(dirX(0.55)-q.x)*k*0.4;}});}};
/* uzun top oynayan takımın defansı topu doğrudan forvete gönderir */
var _decL=decide;decide=function(){if(st&&hd&&hd.i>0&&!st.cor&&!st.thr&&!st.gkk&&!st.rst){var A=hd.a,c=A?tac:OPP,LS=A?listA:listB,P=A?PA:PB,adv=A?P[hd.i].x:1-P[hd.i].x;if(LS[hd.i].k<=1&&adv<0.4&&(c.p==null?50:c.p)>62&&Math.random()<0.5){pass(true,true);if(fl&&fl.kind==='pass'){fl.safe=Math.random()<0.45;fl.lob=true;fl.arc=Math.max(fl.arc||0,6);if(Math.random()<0.25)ev('Uzun top: '+sn((A?lineA:lineB)[hd.i]),false);}return;}}_decL();};
/* taktik ekranı: kaleci dağıtımı seçimi */
(function(){function draw(){var el=document.getElementById('stg');if(!el)return;var v=S.gkd==null?1:S.gkd;el.innerHTML=[['Kısa pas',0],['Karışık',1],['Uzun vuruş',2]].map(function(x){return '<button class="ch'+(v===x[1]?' sel':'')+'" data-gkd="'+x[1]+'">'+x[0]+'</button>';}).join('');}
document.addEventListener('click',function(e){var b=e.target.closest('[data-gkd]');if(!b)return;S.gkd=+b.dataset.gkd;draw();try{ev('Taktik: kaleci '+['kısa pasla oyun kuracak','duruma göre oynayacak','uzun vuracak'][S.gkd],false);}catch(x){}});
var _dbG=drawBoard;drawBoard=function(){_dbG();draw();};setTimeout(draw,0);})();
