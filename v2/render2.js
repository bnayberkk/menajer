/* ===== Menajer 2 · hızlı çizim (aşama 1): oyuncular ve top tuvalde =====
   Saha, tribün ve hakem SVG'de kalır; 22 oyuncu ve top her karede tek bir tuvale çizilir.
   Yazılar, tabelalar ve uyarılar tuvalin üstündeki ince bir SVG katmanına taşınır. */
(function(){
var R={on:true,cv:null,cx:null,ov:null,w:0,h:0,dpr:1,cache:{}};window.R2=R;
var MOVE=['bb','gt','hl','rpg','vr','offl','advg','medg','fls'];
function setup(){var mv=document.getElementById('mv'),pv=document.getElementById('pv');if(!mv||!pv)return false;
 if(!R.cv){R.cv=document.createElement('canvas');R.cv.id='pc2';R.cv.style.cssText='position:absolute;left:0;top:0;pointer-events:none;z-index:0';pv.parentNode.insertBefore(R.cv,pv.nextSibling);R.cx=R.cv.getContext('2d');}
 if(!R.ov){R.ov=document.createElementNS('http://www.w3.org/2000/svg','svg');R.ov.id='pv2';R.ov.setAttribute('viewBox','0 0 844 390');R.ov.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:0';R.cv.parentNode.insertBefore(R.ov,R.cv.nextSibling);}
 return true;}
function syncOverlay(){var pv=document.getElementById('pv');if(!pv||!R.ov)return;R.ov.setAttribute('preserveAspectRatio',pv.getAttribute('preserveAspectRatio')||'xMidYMid meet');var defs=pv.querySelector('defs');if(defs&&!R.ov.querySelector('defs'))R.ov.appendChild(defs.cloneNode(true));MOVE.forEach(function(id){var e=document.getElementById(id);if(e&&e.parentNode===pv)R.ov.appendChild(e);});var bl=document.getElementById('bl'),bs=document.getElementById('bs');if(bl)bl.style.visibility='hidden';if(bs)bs.style.visibility='hidden';}
function geom(){var pv=document.getElementById('pv'),w=pv.clientWidth||844,h=pv.clientHeight||390,r=pv.getBoundingClientRect(),zoom=r.width/(w||1)||1,cap=(S.set&&S.set.gq===2)?1:(S.set&&S.set.gq===1)?1.5:3,dpr=Math.min(cap,(window.devicePixelRatio||1)*zoom);
 if(w!==R.w||h!==R.h||Math.abs(dpr-R.dpr)>0.01){R.w=w;R.h=h;R.dpr=dpr;R.cv.width=Math.round(w*dpr);R.cv.height=Math.round(h*dpr);R.cv.style.width=w+'px';R.cv.style.height=h+'px';}
 var slice=(pv.getAttribute('preserveAspectRatio')||'').indexOf('slice')>=0,s=slice?Math.max(w/844,h/390):Math.min(w/844,h/390);R.s=s;R.ox=(w-844*s)/2;R.oy=(h-390*s)/2;}
var TR=/translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)/,DV=/translate\(([-\d.]+) ([-\d.]+)\)\s*rotate\(([-\d.]+)\)/;
function info(g){var c=g._r2;if(!c){var cs=g.querySelectorAll('circle'),body=cs[1]||cs[0];c=g._r2={f:body?body.getAttribute('fill'):'#888',s:body?body.getAttribute('stroke'):'#fff',tc:(g.querySelector('text')||{}).getAttribute?g.querySelector('text').getAttribute('fill'):'#fff'};}return c;}
function drawP(ctx,g,hr){var m=TR.exec(g._t||g.getAttribute('transform')||'');if(!m)return;var x=+m[1],y=+m[2],sc=+m[3],c=info(g),tx=g.querySelectorAll('text'),num=tx[0]?tx[0].textContent:'',nm=tx[1]?tx[1].textContent:'',nmc=tx[1]?tx[1].getAttribute('fill'):'#F2F5FF',op=g.style.opacity?+g.style.opacity:1;
 ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);ctx.globalAlpha=op;
 ctx.fillStyle='rgba(0,0,0,.32)';ctx.beginPath();ctx.ellipse(0,5.5,6.5,2,0,0,Math.PI*2);ctx.fill();
 var dv=g.querySelector('.dv');if(dv){var d=DV.exec(dv.getAttribute('transform')||'');if(d){ctx.translate(+d[1],+d[2]);ctx.rotate(+d[3]*Math.PI/180);}}
 if(g._von&&g._v2d){ctx.save();ctx.rotate((g._va||0)*Math.PI/180);ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.moveTo(8.6,-2.6);ctx.lineTo(12.4,0);ctx.lineTo(8.6,2.6);ctx.closePath();ctx.fill();ctx.restore();}
 if(hr){ctx.strokeStyle='#fff';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(0,0,10,0,Math.PI*2);ctx.stroke();}
 ctx.fillStyle=c.f;ctx.strokeStyle=c.s;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(0,0,6.8,0,Math.PI*2);ctx.fill();ctx.stroke();
 ctx.fillStyle=c.tc;ctx.font='700 6.8px Inter,system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText(num,0,2.4);
 if(nm){ctx.font='600 6.2px Inter,system-ui,sans-serif';ctx.lineWidth=1.6;ctx.strokeStyle='rgba(8,10,14,.92)';ctx.lineJoin='round';ctx.strokeText(nm,0,14.4);ctx.fillStyle=(nmc&&nmc.toUpperCase()==='#FFD84A')?'#FFD84A':'#FFFFFF';ctx.fillText(nm,0,14.4);}
 var yc=g.querySelector('.ycw');if(yc&&yc.style.display!=='none'){ctx.save();ctx.translate(6.7,-8.7);ctx.rotate(12*Math.PI/180);ctx.fillStyle='#F2C94C';ctx.strokeStyle='#0E0F12';ctx.lineWidth=.5;ctx.fillRect(-1.7,-2.3,3.4,4.6);ctx.strokeRect(-1.7,-2.3,3.4,4.6);ctx.restore();}
 ctx.restore();}
function drawBall(ctx){var bl=document.getElementById('bl'),bs=document.getElementById('bs');if(!bl)return;var bx=+bl.getAttribute('cx'),by=+bl.getAttribute('cy'),br=+bl.getAttribute('r')||1.7;if(bs){var sx=+bs.getAttribute('cx'),sy=+bs.getAttribute('cy'),rx=+bs.getAttribute('rx')||br;ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(sx,sy,rx,rx*0.45,0,0,Math.PI*2);ctx.fill();}
 var gr=ctx.createRadialGradient(bx-br*0.35,by-br*0.35,br*0.1,bx,by,br);gr.addColorStop(0,'#FFFFFF');gr.addColorStop(1,'#C9CED8');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(bx,by,br,0,Math.PI*2);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=.35;ctx.stroke();}
function paint(){if(!R.on||!R.cv)return;var mv=document.getElementById('mv');if(!mv||!mv.classList.contains('on')||!gA||!gA.length)return;geom();var ctx=R.cx;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,R.cv.width,R.cv.height);ctx.setTransform(R.dpr*R.s,0,0,R.dpr*R.s,R.dpr*R.ox,R.dpr*R.oy);
 var list=[];for(var j=0;j<11;j++){if(gA[j])list.push([gA[j],HRA[j]]);if(gB[j])list.push([gB[j],HRB[j]]);}
 list.forEach(function(z){var m=TR.exec(z[0]._t||'');z.y=m?+m[2]:0;});list.sort(function(a,b){return a.y-b.y;});
 list.forEach(function(z){var hr=z[1]&&+z[1].getAttribute('opacity')>0;drawP(ctx,z[0],hr);});drawBall(ctx);
 var med=document.getElementById('medg');if(med&&med.parentNode!==R.ov)R.ov.appendChild(med);var of=document.getElementById('offl');if(of&&of.parentNode!==R.ov)R.ov.appendChild(of);var ad=document.getElementById('advg');if(ad&&ad.parentNode!==R.ov)R.ov.appendChild(ad);}
var _frR2=frame;frame=function(t){_frR2(t);try{paint();}catch(e){}};
var _bpR2=buildPitch;buildPitch=function(){_bpR2();if(!R.on)return;if(setup()){if(R.ov){while(R.ov.firstChild)R.ov.removeChild(R.ov.firstChild);}syncOverlay();var pv=document.getElementById('pv');pv.classList.add('r2');for(var j=0;j<11;j++){if(gA[j]){gA[j]._r2=null;gA[j].style.display='none';}if(gB[j]){gB[j]._r2=null;gB[j].style.display='none';}}}};
})();

/* ===== aşama 2: saha ve tribünün durağan parçaları tek resim katmanlarına dönüşür (kamera başına önbellek) ===== */
(function(){var BG={};window.BG2=BG;
function isStatic(e){if(e.tagName==='defs'||e.id||e.getAttribute('class'))return false;if(e.querySelector&&e.querySelector('[id],[class]'))return false;return true;}
function flatten(){var pv=document.getElementById('pv');if(!pv||!st||document.getElementById('flmark'))return;var mk=document.createElementNS('http://www.w3.org/2000/svg','g');mk.id='flmark';pv.appendChild(mk);var defs=pv.querySelector('defs'),dh=defs?defs.outerHTML:'',kids=[].slice.call(pv.children),runs=[],cur=[];kids.forEach(function(e){if(isStatic(e))cur.push(e);else{if(cur.length>1)runs.push(cur);cur=[];}});if(cur.length>1)runs.push(cur);
 var base=cam+'|'+(homeA?tA.n:tB.n)+'|'+(st.derby?1:0)+'|'+(st.wx&&st.wx.night?1:0)+'|';
 runs.forEach(function(run,ri){var key=base+ri+'|'+run.length,swap=function(url){if(!run[0].isConnected)return;var im=document.createElementNS('http://www.w3.org/2000/svg','image');im.setAttribute('href',url);im.setAttribute('x','0');im.setAttribute('y','0');im.setAttribute('width','844');im.setAttribute('height','390');im.setAttribute('preserveAspectRatio','none');pv.insertBefore(im,run[0]);run.forEach(function(e){e.remove();});};
  if(BG[key]){swap(BG[key]);return;}
  var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 844 390" width="1688" height="780">'+dh+run.map(function(e){return e.outerHTML;}).join('')+'</svg>',img=new Image();img.onload=function(){try{var c=document.createElement('canvas');c.width=1688;c.height=780;c.getContext('2d').drawImage(img,0,0);c.toBlob(function(b){if(!b)return;var url=URL.createObjectURL(b),pre=new Image();pre.src=url;var go=function(){BG[key]=url;swap(url);};if(pre.decode)pre.decode().then(go,go);else pre.onload=go;});}catch(x){}};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);});}
var _bpBG=buildPitch;buildPitch=function(){_bpBG();try{flatten();}catch(e){}};})();
