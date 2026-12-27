/* Oyunlara kaç kişi giriyor: sadece sayı tutar. İsim, IP ya da kişiyi belli eden bir şey kaydetmez. */
(function(){try{
var o=(document.currentScript||{}).dataset;o=o&&o.oyun;
/* nereden geldi: i Instagram, t TikTok, y YouTube, f Facebook, u ana ekrandaki uygulama, d doğrudan/diğer. Oyun seçme ekranında bulunur, oyuna taşınır. */
function nerden(){var q=new URLSearchParams(location.search),s=(q.get('utm_source')||'').toLowerCase(),a=navigator.userAgent,r='';try{r=document.referrer?new URL(document.referrer).hostname:''}catch(e){}
if(/instagram/i.test(a)||/^(ig|instagram)/.test(s)||q.has('igsh')||/instagram\./.test(r))return'i';
if(/tiktok|musical_ly|bytedance|trill/i.test(a)||/tiktok/.test(s)||q.has('ttclid')||/tiktok\./.test(r))return't';
if(/youtube/.test(s)||/youtube\.|youtu\.be/.test(r))return'y';
if(/FBAN|FBAV/.test(a)||/^(fb|facebook)/.test(s)||/facebook\./.test(r)||q.has('fbclid'))return'f';
if(navigator.standalone||matchMedia('(display-mode: standalone)').matches)return'u';return'd'}
var N='d';try{N=nerden();var es=sessionStorage.getItem('sayac_nerden');if(N==='d'&&es)N=es;sessionStorage.setItem('sayac_nerden',N)}catch(e){}
if(!o||location.hash==='#yonetim'||(!/^komsukent(oyunlari)?\.github\.io$/.test(location.hostname)&&!window.__SAYAC))return;
var U=window.__SAYAC||'https://komsukent-default-rtdb.europe-west1.firebasedatabase.app',A='sayac_'+o,mesgul=false,kez=0,b={'.sv':{increment:1}},yeni=true;
function gun(){return new Date(Date.now()+108e5).toISOString().slice(0,10)}
function oku(k){try{return localStorage.getItem(k)}catch(e){return null}}
function yazL(k,v){try{localStorage.setItem(k,v)}catch(e){}}
/* yeni ölçümler ayrı yazılır: Firebase kuralı henüz yenilenmediyse eski sayaç bozulmadan çalışmaya devam eder */
function ek(p,tamam){if(!yeni)return;fetch(U+'/sayac/'+o+'/'+gun()+'.json?print=silent',{method:'PATCH',body:JSON.stringify(p),keepalive:true}).then(function(r){if(r.ok)tamam();else if(r.status===401||r.status===403)yeni=false},function(){})}
function kaynak(){var K='sayack_'+o,g=gun();if(oku(K)===g)return;var p={};p['n'+N]=b;ek(p,function(){yazL(K,g)})}
function say(){
if(mesgul||document.hidden)return;
var n=Date.now(),t=new Date(n+108e5).toISOString(),g=t.slice(0,10),s={};
try{s=JSON.parse(localStorage.getItem(A))||{}}catch(e){}
if(s.t&&n-s.t<18e5&&s.g===g)return;               /* yarım saat içinde tekrar açmak yeni giriş sayılmaz */
var p={};p[g+'/g']=b;p[g+'/s'+t.slice(11,13)]=b;if(s.g!==g)p[g+'/k']=b;if(!s.t)p[g+'/y']=b;
mesgul=true;
fetch(U+'/sayac/'+o+'.json?print=silent',{method:'PATCH',body:JSON.stringify(p),keepalive:true}).then(function(r){mesgul=false;if(r.ok){kez=0;yazL(A,JSON.stringify({t:n,g:g}));kaynak()}},function(){mesgul=false;if(kez++<5)setTimeout(say,kez*6000)})}
say();
document.addEventListener('visibilitychange',function(){if(document.hidden){bolum();cik()}else{kez=0;say();buradayim()}}); /* oyun açık kalıp sonra geri dönülürse */
addEventListener('online',function(){kez=0;say()});
/* aktif süre: ekran açıkken ve son bir dakikada dokunulmuşsa işler, her dolan dakika +1 yazılır */
var B='sayacs_'+o,dok=Date.now(),son=Date.now(),bir=0,yol=false;
bir=Math.min(6e4,Math.max(0,+oku(B)||0));
['pointerdown','pointermove','touchstart','touchmove','mousedown','keydown','wheel'].forEach(function(e){addEventListener(e,function(){dok=Date.now()},{capture:true,passive:true})});
setInterval(function(){var n=Date.now(),f=n-son;son=n;if(document.hidden||f>15e3||f<0||n-dok>6e4)return;bir+=f;yazL(B,Math.min(bir,6e4));
if(bir<6e4||yol)return;yol=true;fetch(U+'/sayac/'+o+'/'+gun()+'.json?print=silent',{method:'PATCH',body:'{"s60":{".sv":{"increment":1}}}',keepalive:true}).then(function(r){yol=false;if(r.ok){bir=Math.max(0,bir-6e4);yazL(B,Math.min(bir,6e4));yazL('sayact_'+o,(+oku('sayact_'+o)||0)+1)}},function(){yol=false})},5e3);
/* şu an oynayan: oyun açıkken dakikada bir rastgele bir işaret tazelenir, çıkınca silinir. İşaret her açılışta değişir, kimseyi göstermez. */
var ben='',ist=0;for(var i=0;i<10;i++)ben+='abcdefghijklmnopqrstuvwxyz0123456789'[Math.random()*36|0];
function canli(m,g){return fetch(U+'/sayac/'+o+'/canli/'+ben+'.json?print=silent',{method:m,body:g,keepalive:true})}
function buradayim(){var n=Date.now();if(!yeni||document.hidden||n-dok>12e4||n-ist<5e4)return;ist=n;canli('PUT','{".sv":"timestamp"}').then(function(r){if(r.status===401||r.status===403)yeni=false},function(){})}
function cik(){if(!yeni||!ist)return;ist=0;canli('DELETE').catch(function(){})}
setTimeout(buradayim,3e3);setInterval(buradayim,1e4);addEventListener('pagehide',cik);
/* kaçıncı bölüme geldi: oyunun telefondaki kendi kaydından okunur, her yeni bölümde +1 yazılır (Sahil: her 250 metre, Komşukent: oynama süresi) */
var DK=[1,5,10,20,30,60,120,300],byol=false;
function js(k){try{return JSON.parse(oku(k))}catch(e){return null}}
function kac(){var v=0,x;
if(o==='duzenli')v=js('topla2_lv');else if(o==='dogra')v=js('dogra_lv');else if(o==='kelime')v=(js('kelimebaloncuk')||{}).lv;else if(o==='ciftlik')v=(js('ciftlikUstasi_v2')||{}).lvl;
else if(o==='sahil')v=Math.floor(((js('sahilKacisi_v1')||{}).bestDist||0)/250);
else if(o==='komsukent'){x=+oku('sayact_'+o)||0;v=DK.filter(function(d){return x>=d}).length}
return Math.min(200,Math.max(0,Math.floor(+v||0)))}
function bolum(){if(!yeni||byol)return;var K='sayacb_'+o,e=+oku(K)||0,y=kac(),p={},i;if(y<=e)return;y=Math.min(y,e+100);for(i=e+1;i<=y;i++)p['b'+i]=b;byol=true;ek(p,function(){yazL(K,y)});setTimeout(function(){byol=false},4e3)}
setTimeout(bolum,8e3);setInterval(bolum,2e4);
setTimeout(kaynak,6e3);
}catch(e){}})();
