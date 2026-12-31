/* Yılbaşı 2027 süsü. Dokunmayı engellemez, hiçbir kayda dokunmaz; 7 Ocak 2027 sonunda kendiliğinden kalkar.
   Kaldırmak için sayfalardaki yilbasi.js satırını silmek yeterli. */
(function(){try{
var betik=document.currentScript,menu=betik&&betik.dataset.tip==='menu';
function simdi(){return window.__YB_SIMDI?window.__YB_SIMDI():Date.now()}
var GECE=Date.UTC(2026,11,31,21,0,0),BITIS=Date.UTC(2027,0,7,21,0,0); /* Türkiye saatiyle 00:00 */
if(simdi()>BITIS||window.__yilbasi)return;window.__yilbasi=1;
var RENK=['#ff4d5e','#ffd23f','#3ddc84','#4ab8ff','#ff8ae2'];
var st=document.createElement('style');st.textContent=
'#yb27{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2147483000;overflow:hidden;transform-origin:0 0}'+
'#yb27 *,.yb27-tab,.yb27-tab *{pointer-events:none;box-sizing:border-box}'+
'#yb27 .yb27-zincir,#yb27 .yb27-amp,#yb27 .yb27-kar{margin:0;padding:0;border:0;min-width:0;min-height:0}'+
'#yb27 .yb27-amp{margin-top:4px}'+
'#yb27 .yb27-zincir{position:absolute;left:0;right:0;top:0;height:18px;display:flex;justify-content:space-around}'+
'#yb27 .yb27-zincir:before{content:"";position:absolute;left:0;right:0;top:2px;height:2px;background:#1e6b43}'+
'#yb27 .yb27-amp{position:relative;width:7px;height:10px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:var(--r);box-shadow:0 0 7px 2px var(--r);animation:ybyan 1.4s ease-in-out infinite}'+
'#yb27 .yb27-amp:before{content:"";position:absolute;left:1px;top:-3px;width:5px;height:4px;background:#1e6b43}'+
'#yb27 .yb27-kar{position:absolute;top:-12px;border-radius:50%;background:#fff;box-shadow:0 0 3px rgba(120,160,220,.8);animation:ybkar linear infinite;will-change:transform}'+
'#yb27 .yb27-serit{position:absolute;left:50%;top:22px;transform:translateX(-50%);white-space:nowrap;font:800 15px Baloo,system-ui,sans-serif;color:#fff;background:linear-gradient(#e8344a,#b5162c);border:2px solid #ffd23f;border-radius:20px;padding:5px 14px;box-shadow:0 4px 12px rgba(0,0,0,.35);animation:ybgel 4.5s ease forwards}'+
'.yb27-tab{display:flex;align-items:flex-end;justify-content:center;gap:8px;margin:26px auto 6px;padding:0 8px;max-width:560px}'+
'.yb27-tab .yb27-lev{flex:0 1 300px;text-align:center;color:#fff;background:linear-gradient(#e8344a,#a50f27);border:4px solid #ffd23f;border-radius:18px;padding:8px 6px 10px;box-shadow:0 6px 18px rgba(0,0,0,.35),inset 0 0 0 2px rgba(255,255,255,.35);font-family:Baloo,system-ui,sans-serif;font-weight:800;line-height:1.05}'+
'.yb27-tab .yb27-lev small{display:block;font-size:17px;letter-spacing:1px}.yb27-tab .yb27-lev b{display:block;font-size:46px;color:#ffe37a;text-shadow:0 3px 0 #7c0a1c}'+
'.yb27-tab svg{flex:0 0 auto;width:64px;height:auto}'+
'@keyframes ybyan{50%{opacity:.35;box-shadow:0 0 2px 0 var(--r)}}'+
'@keyframes ybkar{to{transform:translate3d(var(--x),var(--h),0)}}'+
'@keyframes ybgel{0%{opacity:0;margin-top:-20px}10%,80%{opacity:1;margin-top:0}100%{opacity:0;visibility:hidden}}';
function el(sinif,ana){var d=document.createElement('div');d.className=sinif;ana.appendChild(d);return d}
var kok=document.createElement('div');kok.id='yb27';
var zincir=el('yb27-zincir',kok),karlar=[],gen=0,yuk=0;
function diz(){
  var pencere=null;try{pencere=document.querySelector('dialog:modal')}catch(e){}
  var ev=pencere||document.body;if(kok.parentNode!==ev)ev.appendChild(kok);
  /* süsler oyunla aynı yöne dönsün (bazı oyunlar telefon dik dururken ekranı kendisi yan çevirir) */
  var w=innerWidth,h=innerHeight,yon=0,s=document.getElementById('stage');
  if(document.body.classList.contains('don'))yon=-1;
  else if(s){var m=getComputedStyle(s).transform.match(/matrix\(([^)]+)\)/);if(m){var p=m[1].split(',');if(+p[1]>.9)yon=1}}
  if(!yon&&document.querySelector('iframe[style*="rotate(90deg)"]'))yon=1;
  var W=yon?h:w,H=yon?w:h;
  kok.style.width=W+'px';kok.style.height=H+'px';
  kok.style.transform=yon>0?'translateX('+w+'px) rotate(90deg)':yon<0?'translateY('+h+'px) rotate(-90deg)':'none';
  if(W===gen&&H===yuk)return;gen=W;yuk=H;
  zincir.textContent='';
  for(var i=0,n=Math.round(W/34);i<n;i++){var a=el('yb27-amp',zincir);a.style.setProperty('--r',RENK[i%5]);a.style.animationDelay=(i%3)*.45+'s'}
  for(i=0;i<karlar.length;i++)karlar[i].style.setProperty('--h',(H+30)+'px');
}
function baslat(){
  document.head.appendChild(st);document.body.appendChild(kok);
  for(var i=0,n=menu?22:16;i<n;i++){var k=el('yb27-kar',kok),b=2+Math.random()*2.5,t=7+Math.random()*9;
    k.style.cssText='left:'+Math.random()*100+'%;width:'+b+'px;height:'+b+'px;opacity:'+(.35+Math.random()*.4)+';animation-duration:'+t+'s;animation-delay:-'+Math.random()*t+'s';
    k.style.setProperty('--x',(Math.random()*80-40)+'px');karlar.push(k)}
  if(menu){
    var agac='<svg viewBox="0 0 64 80"><path d="M32 8 48 30H40L54 50H45L60 70H4L19 50H10L24 30H16Z" fill="#1f9d57" stroke="#0f6a37" stroke-width="2" stroke-linejoin="round"/><rect x="27" y="70" width="10" height="9" fill="#8a5530"/><path d="M32 0l3 6 6 1-4.500 4 1 6-5.500-3-5.500 3 1-6-4.500-4 6-1Z" fill="#ffd23f"/><g fill="#ff4d5e"><circle cx="26" cy="28" r="3"/><circle cx="41" cy="46" r="3"/><circle cx="20" cy="62" r="3"/></g><g fill="#ffd23f"><circle cx="38" cy="24" r="2.500"/><circle cx="23" cy="45" r="2.500"/><circle cx="44" cy="63" r="2.500"/></g></svg>',
    hediye='<svg viewBox="0 0 64 56"><rect x="6" y="20" width="52" height="34" rx="3" fill="#4a7dff"/><rect x="3" y="14" width="58" height="11" rx="3" fill="#6c97ff"/><rect x="27" y="14" width="10" height="40" fill="#ffd23f"/><path d="M32 14C22 14 14 10 17 4s13-1 15 10C34 3 44-2 47 4s-5 10-15 10Z" fill="none" stroke="#ffd23f" stroke-width="4"/></svg>';
    var t2=document.createElement('div');t2.className='yb27-tab';t2.setAttribute('aria-label','Mutlu Yıllar 2027');
    t2.innerHTML=agac+'<div class="yb27-lev"><small>🎄 MUTLU YILLAR 🎄</small><b>2027</b></div>'+hediye;
    var ilk=document.querySelector('a.p'),yer=ilk&&ilk.parentNode;
    if(yer&&yer.parentNode)yer.parentNode.insertBefore(t2,yer);else document.body.insertBefore(t2,document.body.firstChild);
  }else{var s=el('yb27-serit',kok);s.textContent='🎄 Mutlu Yıllar 2027 🎉';setTimeout(function(){s.remove()},4600)}
  /* bazı oyunların ana ekranına köşede küçük ağaç ve hediye (ana ekranla birlikte görünür, oyun sırasında yok) */
  if(!menu&&/(duzenli-oda|dogra-bakalim|kelime-baloncuklari)/.test(location.pathname)){
    var ev=document.querySelector('#home, #ana');
    if(ev){var bas='position:absolute;bottom:4px;width:54px;height:auto;pointer-events:none;';
      ev.insertAdjacentHTML('beforeend',
      '<svg class="yb27-kose" viewBox="0 0 64 80" style="'+bas+'left:4px"><path d="M32 8 48 30H40L54 50H45L60 70H4L19 50H10L24 30H16Z" fill="#1f9d57" stroke="#0f6a37" stroke-width="2" stroke-linejoin="round"/><rect x="27" y="70" width="10" height="9" fill="#8a5530"/><path d="M32 0l3 6 6 1-4.500 4 1 6-5.500-3-5.500 3 1-6-4.500-4 6-1Z" fill="#ffd23f"/><g fill="#ff4d5e"><circle cx="26" cy="28" r="3"/><circle cx="41" cy="46" r="3"/><circle cx="20" cy="62" r="3"/></g><g fill="#ffd23f"><circle cx="38" cy="24" r="2.500"/><circle cx="23" cy="45" r="2.500"/><circle cx="44" cy="63" r="2.500"/></g></svg>'+
      '<svg class="yb27-kose" viewBox="0 0 64 56" style="'+bas+'right:4px"><rect x="6" y="20" width="52" height="34" rx="3" fill="#4a7dff"/><rect x="3" y="14" width="58" height="11" rx="3" fill="#6c97ff"/><rect x="27" y="14" width="10" height="40" fill="#ffd23f"/><path d="M32 14C22 14 14 10 17 4s13-1 15 10C34 3 44-2 47 4s-5 10-15 10Z" fill="none" stroke="#ffd23f" stroke-width="4"/></svg>')}
  }
  diz();setInterval(function(){diz();if(simdi()>BITIS)kok.remove();else havai()},800);addEventListener('resize',diz);
  havai();
}
/* gece yarısı: oyun açık olan herkese 20 saniye havai fişek (00:00-00:15 arasında girene de bir kez) */
var atildi=false;
function havai(){
  var n=simdi();if(atildi||document.hidden||n<GECE||n>GECE+9e5)return;
  try{if(sessionStorage.getItem('yb_havai'))return;sessionStorage.setItem('yb_havai','1')}catch(e){}
  atildi=true;
  var c=document.createElement('canvas');c.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%';kok.appendChild(c);
  var W=c.width=kok.clientWidth,H=c.height=kok.clientHeight,x=c.getContext('2d'),p=[],bas=performance.now(),son=0;
  var y=document.createElement('div');y.className='yb27-serit';y.style.cssText='top:28%;font-size:22px;animation-duration:20s';y.textContent='🎆 İyi ki geldin 2027! 🎆';kok.appendChild(y);
  (function ciz(t){
    var g=t-bas;
    if(g<18000&&t-son>450){son=t;var cx=W*(.15+Math.random()*.7),cy=H*(.12+Math.random()*.4),r=RENK[Math.random()*5|0];
      for(var i=0;i<36;i++){var a=i/36*6.283,v=1.5+Math.random()*2.2;p.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,o:1,r:r})}}
    x.clearRect(0,0,W,H);
    for(var j=p.length-1;j>=0;j--){var q=p[j];q.x+=q.vx;q.y+=q.vy;q.vy+=.035;q.o-=.015;if(q.o<=0){p.splice(j,1);continue}x.globalAlpha=q.o;x.fillStyle=q.r;x.beginPath();x.arc(q.x,q.y,2.4,0,6.283);x.fill()}
    if(g<20000)requestAnimationFrame(ciz);else{c.remove();y.remove()}
  })(bas);
}
if(document.body)baslat();else addEventListener('DOMContentLoaded',baslat);
}catch(e){}})();
