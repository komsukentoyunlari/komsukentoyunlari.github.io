/* Telefon dik tutulup oyun yan cevrildiginde iPhone'un kendi secim listesi ve klavyesi donmez.
   Bu dosya onlarin yerine oyunla birlikte donen liste ve sayi tuslari acar. index.html oyunun icine ekler. */
(function(){
var d=document,k=null;
function don(){try{var t=window.frameElement.style.transform;return !!t&&t!=='none'}catch(e){return false}}
var st=d.createElement('style');
st.textContent='.yan body{cursor:pointer}.yan select,.yan input[type=number]{pointer-events:none}'+
'#yank{position:fixed;inset:0;z-index:99999;background:#06122599;display:flex;align-items:center;justify-content:center;touch-action:pan-y}'+
'#yanp{background:#132945;color:#fff;border:1px solid #ffffff33;border-radius:18px;padding:12px;width:min(340px,80%);max-height:92%;display:flex;flex-direction:column;gap:8px;box-shadow:0 10px 40px #000a}'+
'#yanp h4{margin:0;font-size:15px;color:#ffca51}'+
'#yanl{overflow:auto;display:flex;flex-direction:column;gap:6px;touch-action:pan-y;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;min-height:0}'+
'#yanp button{flex:none;height:auto;min-height:40px;font-size:16px;padding:6px 12px;line-height:1.25}'+
'#yanp button.s{background:#ffca51;color:#132945}'+
'#yang{font:800 24px sans-serif;text-align:center;background:#0004;border-radius:12px;padding:6px}'+
'#yant{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}';
d.head.appendChild(st);
function kapat(){if(k){k.remove();k=null}}
function el(t,id,y){var e=d.createElement(t);if(id)e.id=id;if(y!=null)e.textContent=y;return e}
function ad(c){var l=c.getAttribute('aria-label')||(c.id&&d.querySelector('label[for="'+c.id+'"]'))||c.closest('label');
 if(typeof l==='string')return l;return l?(l.firstChild.textContent||'').trim():'Seç'}
/* panel saniyede bir yeniden cizilebiliyor: kutuyu secince kimliginden tekrar bul */
function yaz(c,v){var h=(c.id&&d.getElementById(c.id))||c;h.value=v;h.dispatchEvent(new Event('input',{bubbles:true}));h.dispatchEvent(new Event('change',{bubbles:true}))}
function pencere(c){kapat();k=el('div','yank');var p=el('div','yanp');p.appendChild(el('h4','',ad(c)));k.appendChild(p);
 ['pointerdown','pointerup','pointermove','mousedown','mouseup','touchstart','touchmove','touchend','wheel','click'].forEach(function(n){k.addEventListener(n,function(e){e.stopPropagation();if(n==='click'&&e.target===k)kapat()},{passive:true})});
 d.body.appendChild(k);return p}
function liste(c){var p=pencere(c),l=el('div','yanl');
 [].forEach.call(c.options,function(o){var b=el('button','',o.text);b.type='button';if(o.selected)b.className='s';b.onclick=function(){kapat();yaz(c,o.value)};l.appendChild(b)});
 p.appendChild(l);var s=l.querySelector('.s');if(s)l.scrollTop=s.offsetTop-l.offsetTop-40}
function tuslar(c){var p=pencere(c),v='',g=el('div','yang',c.value||'0'),t=el('div','yant');p.appendChild(g);p.appendChild(t);
 ['1','2','3','Sil','4','5','6','0','7','8','9','Tamam'].forEach(function(x){var b=el('button','',x);b.type='button';if(x==='Tamam')b.className='s';
  b.onclick=function(){if(x==='Tamam'){kapat();if(v!==''){var n=+v;if(c.min!==''&&n<+c.min)n=+c.min;if(c.max!==''&&n>+c.max)n=+c.max;yaz(c,n)}return}
   v=x==='Sil'?v.slice(0,-1):(v+x).slice(0,10);g.textContent=v||'0'};t.appendChild(b)})}
d.addEventListener('click',function(e){
 var y=don();d.documentElement.classList.toggle('yan',y);if(!y||(k&&k.contains(e.target)))return;
 /* kutular dokunusu yakalamaz; dokunulan yerin altindaki kutuyu bul */
 var a=e.target.closest('label')||e.target.parentElement||e.target,c=[].filter.call(a.querySelectorAll('select,input[type=number]'),function(q){var r=q.getBoundingClientRect();return !q.disabled&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom})[0];
 if(!c&&e.target.closest('label')){var lb=e.target.closest('label');c=lb.control||lb.querySelector('select,input[type=number]');if(c&&!c.matches('select,input[type=number]'))c=null}
 if(!c)return;e.preventDefault();e.stopPropagation();c.blur();if(c.tagName==='SELECT')liste(c);else tuslar(c)},true);
/* telefon yan cevrilirse kendi pencereni kapat, telefonunkiler calissin */
function bak(){var y=don();d.documentElement.classList.toggle('yan',y);if(!y)kapat()}
addEventListener('resize',function(){setTimeout(bak,50)});setTimeout(bak,0);setInterval(bak,500);
})();
