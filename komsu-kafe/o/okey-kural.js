/* Okey kurallari (duz + 101). Saf islevler: ekran ve ag bilmez. */
(function(G){'use strict';
const TAS=[];for(let i=0;i<104;i++)TAS.push({c:Math.floor((i%52)/13),n:i%13+1});TAS.push({c:-1,n:0},{c:-1,n:0});
const kar=(l,r)=>{for(let i=l.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};
/* tasin o eldeki yuzu: sahte okey, okeyin yerine gecer; okey ise joker */
const yuz=(d,id)=>{const t=TAS[id];if(t.c<0)return{c:d.okey.c,n:d.okey.n,j:false};return{c:t.c,n:t.n,j:t.c==d.okey.c&&t.n==d.okey.n}};
/* en iyi per/seri dizilisi. hedef 'tas': en cok tas, 'sayi': en buyuk toplam */
function coz(d,el,hedef,yuksek){
 const cnt=Array.from({length:4},()=>new Uint8Array(20)),kimde={};let J=0;const jok=[];
 for(const id of el){const y=yuz(d,id);if(y.j){J++;jok.push(id)}else{cnt[y.c][y.n]++;(kimde[y.c*20+y.n]=kimde[y.c*20+y.n]||[]).push(id)}}
 const memo=new Map(),son=yuksek?14:13;
 const say=it=>hedef=='sayi'?it.reduce((t,x)=>t+x.n,0)*100+it.length:it.length*100-(it.filter(x=>x.j).length?0:0);
 function dene(n,c){
  while(n<=son&&!cnt[c][n]){c++;if(c>3){c=0;n++}}
  if(n>son)return{v:0,m:null};
  let k=n*4+c+','+J+',';for(let a=n;a<=son;a++)k+=cnt[0][a]+cnt[1][a]*3+cnt[2][a]*9+cnt[3][a]*27+'.';if(yuksek&&n<=1)k+='y';
  const h=memo.get(k);if(h)return h;
  /* birak */
  cnt[c][n]--;let en=dene(n,c);en={v:en.v,m:en.m};cnt[c][n]++;
  const dal=(it,geri)=>{const q=dene(n,c),v=q.v+say(it);if(v>en.v)en={v,m:{it,s:q.m}};geri()};
  if(yuksek&&n==1){cnt[c][1]--;cnt[c][14]++;const q=dene(n,c);if(q.v>en.v)en={v:q.v,m:q.m};cnt[c][1]++;cnt[c][14]--}
  /* seri */
  for(let L=3;L<=5;L++){let g=0;const it=[],al=[];for(let i=0;i<L;i++){const a=n+i;if(a<=son&&cnt[c][a]){it.push({c,n:a});al.push(a)}else{g++;if(a<=son)it.push({c,n:a,j:1});else{const b=n-(it.filter(x=>x.n<n).length+1);if(b<1){g=99;break}it.unshift({c,n:b,j:1})}}}
   if(g>J||al.length<1||g==99||(g>=L-0))continue;if(it[it.length-1].j&&it.length>3&&J<=0)continue;
   for(const a of al)cnt[c][a]--;J-=g;dal(it,()=>{for(const a of al)cnt[c][a]++;J+=g})}
  /* per */
  if(n<=13){const o=[0,1,2,3].filter(x=>x!=c&&cnt[x][n]);const kum=[];for(let m=0;m<1<<o.length;m++)kum.push(o.filter((_,i)=>m>>i&1));
   for(const s of kum){const r=[c,...s];for(let L=3;L<=4;L++){const g=L-r.length;if(g<0||g>J)continue;const bos=[0,1,2,3].filter(x=>!r.includes(x)).slice(0,g);const it=[...r.map(x=>({c:x,n})),...bos.map(x=>({c:x,n,j:1}))];for(const x of r)cnt[x][n]--;J-=g;dal(it,()=>{for(const x of r)cnt[x][n]++;J+=g})}}}
  memo.set(k,en);return en}
 let q=dene(1,0).m;const M=[],kal={};for(const k in kimde)kal[k]=kimde[k].slice();const jk=jok.slice(),kul=new Set;
 while(q){const ids=[],deg=[];for(const x of q.it){const id=x.j?jk.pop():kal[x.c*20+(x.n==14?1:x.n)].pop();ids.push(id);kul.add(id);deg.push({c:x.c,n:x.n})}M.push({tip:deg[0].n==deg[1].n?'per':'ser',ids,deg});q=q.s}
 /* bosta kalan jokeri uygun yere ekle */
 while(jk.length){const id=jk[jk.length-1],m=M.find(m=>uc(m,yuksek).length);if(!m)break;const u=uc(m,yuksek).sort((a,b)=>b.n-a.n)[0];jk.pop();yerlestir(m,id,u);kul.add(id)}
 return{m:M,sayi:M.reduce((t,m)=>t+m.deg.reduce((a,x)=>a+(x.n==14?1:x.n),0),0),tas:kul.size,kalan:el.filter(i=>!kul.has(i))}}
/* bir dizilisin alabilecegi taslar */
function uc(m,yuksek){if(m.tip=='cift')return[];if(m.tip=='per'){if(m.deg.length>3)return[];const v=m.deg.map(x=>x.c);return[0,1,2,3].filter(c=>!v.includes(c)).map(c=>({c,n:m.deg[0].n}))}
 const r=[],a=m.deg[0],b=m.deg[m.deg.length-1];if(a.n>1)r.push({c:a.c,n:a.n-1,bas:1});if(b.n<(yuksek?14:13)&&!(b.n==13&&a.n==1))r.push({c:a.c,n:b.n+1});return r}
function yerlestir(m,id,u){if(u.bas){m.ids.unshift(id);m.deg.unshift({c:u.c,n:u.n})}else{m.ids.push(id);m.deg.push({c:u.c,n:u.n})}}
function islek(d,id,mi){const y=yuz(d,id),l=mi==null?d.yer:[d.yer[mi]];for(const m of l)for(const u of uc(m))if(y.j||(u.c==y.c&&u.n==y.n))return{m:d.yer.indexOf(m),u};return null}
function ciftler(d,el){const g={},J=[],r=[];for(const id of el){const y=yuz(d,id);if(y.j)J.push(id);else(g[y.c*20+y.n]=g[y.c*20+y.n]||[]).push(id)}const tek=[];for(const k in g){const l=g[k];while(l.length>1)r.push([l.pop(),l.pop()]);if(l.length)tek.push(l[0])}
 while(J.length&&tek.length)r.push([tek.pop(),J.pop()]);if(J.length>1)r.push([J.pop(),J.pop()]);return{c:r,kalan:[...tek,...J]}}
/* oyuncunun kendi dizdigi grup gecerli mi? */
function grup(d,ids,yuksek){const n=ids.length,y=ids.map(i=>yuz(d,i));if(n==2){if(y[0].j||y[1].j||(y[0].c==y[1].c&&y[0].n==y[1].n)){const a=y[0].j?y[1]:y[0];return{tip:'cift',ids:ids.slice(),deg:[{c:a.c,n:a.n},{c:a.c,n:a.n}]}}return null}
 if(n<3)return null;const g=y.filter(x=>!x.j);if(!g.length)return null;
 let pr=null;if(n<=4&&g.every(x=>x.n==g[0].n)&&new Set(g.map(x=>x.c)).size==g.length){const bos=[0,1,2,3].filter(c=>!g.some(x=>x.c==c));pr={tip:'per',ids:ids.slice(),deg:y.map(x=>x.j?{c:bos.shift(),n:g[0].n}:{c:x.c,n:x.n})};if(g.length>1)return pr}
 if(!g.every(x=>x.c==g[0].c))return pr;const i0=y.findIndex(x=>!x.j);for(const b of yuksek&&y[i0].n==1?[1,14]:[y[i0].n]){const s=b-i0;if(s<1||s+n-1>(yuksek?14:13))continue;if(y.every((x,i)=>x.j||x.n==s+i||(yuksek&&s+i==14&&x.n==1))){const q={tip:'ser',ids:ids.slice(),deg:y.map((x,i)=>({c:g[0].c,n:s+i}))};return pr&&top(pr)>top(q)?pr:q}}return pr}
const top=m=>m.deg.reduce((t,x)=>t+(x.n==14?1:x.n),0);
/* ---- el kur */
function kur(o,r,ilk=0){let l=kar([...Array(106).keys()],r);let gi=l.findIndex(i=>i<104);const gos=l.splice(gi,1)[0],g=TAS[gos],d={tur:o.tur,kat:!!o.kat,esli:!!o.esli,gos,okey:{c:g.c,n:g.n%13+1},el:[[],[],[],[]],at:[[],[],[],[]],sira:ilk,ilk,evre:'at',acan:[null,null,null,null],yer:[],esik:101,cesik:5,al:null,ceza:[0,0,0,0],son:null,gosterdi:-1,ilkT:[1,1,1,1],hamle:0};
 const k=o.tur=='101'?21:14;for(let y=0;y<4;y++)d.el[y]=l.splice(0,k);d.el[ilk].push(l.pop());d.deste=l;return d}
const yuk=d=>d.tur=='duz',ust=y=>(y+3)%4,ort=(d,a,b)=>a==b||(d.esli&&(a+2)%4==b);
/* 101: bu elle (istenirse su tasi kullanarak) acabilir mi? */
function acilis(d,y,sart){const el=d.el[y],q=coz(d,el,'sayi'),ic=m=>sart==null||m.some(x=>(x.ids||x).includes(sart));if(d.acan[y])return null;
 if((q.sayi>=d.esik||q.tas>=el.length-1)&&ic(q.m)&&q.m.length)return{tip:'seri',m:q.m};const c=ciftler(d,el);if(c.c.length>=d.cesik&&ic(c.c))return{tip:'cift',m:c.c.map(x=>grup(d,x)).filter(Boolean)};return null}
function alinirMi(d,y){const t=d.at[ust(y)];if(!t.length||d.evre!='cek'||d.sira!=y)return false;if(d.tur=='duz')return true;const id=t[t.length-1],e2={...d,el:d.el.map((e,i)=>i==y?[...e,id]:e)};
 if(!d.acan[y])return!!acilis(e2,y,id);if(islek(d,id))return true;if(d.acan[y]=='seri'){const q=coz(e2,e2.el[y],'tas');return q.m.some(m=>m.ids.includes(id))}return ciftler(e2,e2.el[y]).c.some(c=>c.includes(id))}
/* ---- hamleler: gecersizse nedeni doner */
function cek(d,y,yerden){if(d.son||d.sira!=y||d.evre!='cek')return'Sıra sende değil.';if(yerden){if(!alinirMi(d,y))return'Bu taşı alırsan hemen kullanman gerekir.';const id=d.at[ust(y)].pop();d.el[y].push(id);if(d.tur=='101')d.al=id;d.sonCek={y,id,yer:1}}else{if(!d.deste.length)return'Taş kalmadı.';const id=d.deste.pop();d.el[y].push(id);d.sonCek={y,id}}d.evre='at';d.ilkT[y]=0;d.hamle++;return null}
function geri(d,y){if(d.al==null||d.sira!=y||!d.el[y].includes(d.al))return'Geri konacak taş yok.';d.el[y].splice(d.el[y].indexOf(d.al),1);d.at[ust(y)].push(d.al);d.al=null;d.evre='cek';d.gk=d.hamle;return null}
function ac(d,y,gr){if(d.tur!='101'||d.sira!=y||d.evre!='at'||d.son)return'Şimdi açamazsın.';if(!gr.length)return'Önce taşlarını diz.';const M=gr.map(g=>grup(d,g));if(M.some(m=>!m))return'Dizilişte hata var.';const t=gr.flat();if(t.length>=d.el[y].length)return'Atmak için elinde bir taş kalmalı.';const cift=M.every(m=>m.tip=='cift');if(!cift&&M.some(m=>m.tip=='cift'))return'Çift ile seri birlikte açılmaz.';
 if(!d.acan[y]){if(cift){if(M.length<d.cesik)return'Çift açmak için '+d.cesik+' çift gerekir.'}else{const s=M.reduce((a,m)=>a+top(m),0);if(s<d.esik&&t.length!=d.el[y].length-1)return'Toplam '+s+'. Açmak için '+d.esik+' gerekir.'}if(d.al!=null&&!t.includes(d.al))return'Yerden aldığın taşı açarken kullanmalısın.';d.acan[y]=cift?'cift':'seri';d.elden=d.elden||{};d.elden[y]=d.hamle;if(d.kat){if(cift)d.cesik=Math.max(d.cesik,M.length+1);else d.esik=Math.max(d.esik,M.reduce((a,m)=>a+top(m),0)+1)}}
 else if(d.acan[y]=='seri'&&cift)return'Seri açtın, çift açamazsın.';else if(d.acan[y]=='cift'&&!cift)return'Çift açtın, yeni seri açamazsın.';
 for(const m of M){m.y=y;d.yer.push(m)}d.el[y]=d.el[y].filter(i=>!t.includes(i));if(t.includes(d.al))d.al=null;return null}
function isle(d,y,id,mi){if(d.son||d.sira!=y||d.evre!='at')return'Sıra sende değil.';if(!d.acan[y])return'İşlemek için önce elini açmalısın.';if(d.el[y].length<2)return'Son taşını atmalısın.';const q=islek(d,id,mi);if(!q)return'Bu taş buraya uymuyor.';yerlestir(d.yer[q.m],id,q.u);d.el[y].splice(d.el[y].indexOf(id),1);if(d.al==id)d.al=null;return null}
function at(d,y,id,bitir){if(d.son||d.sira!=y||d.evre!='at')return'Sıra sende değil.';const e=d.el[y],i=e.indexOf(id);if(i<0)return'Bu taş sende yok.';if(d.al!=null)return'Yerden aldığın taşı kullanmalı ya da geri koymalısın.';const jk=yuz(d,id).j;
 if(d.tur=='duz'&&bitir){const k=e.filter(x=>x!=id),q=coz(d,k,'tas',1),c=ciftler(d,k);const cf=c.c.length==7;if(q.tas<14&&!cf)return'Elin henüz bitmiyor.';e.splice(i,1);const kt=(jk?2:1)*(q.tas<14?2:1);d.son={kim:y,neden:(q.tas<14?'Çift bitti':'Bitti')+(jk?', okey attı':''),puan:[0,1,2,3].map(o=>ort(d,o,y)?0:-2*kt),diz:q.tas<14?c.c.map(x=>grup(d,x)):q.m,atilan:id};return null}
 e.splice(i,1);d.at[y].push(id);d.sonAt={y,id};
 if(d.tur=='101'){if(!e.length){puanla(d,y,jk);return null}if(jk){d.ceza[y]+=101;d.uyari={y,neden:'Okey attı: 101 ceza'}}else if(islek(d,id)){d.ceza[y]+=101;d.uyari={y,neden:'İşlek taş attı: 101 ceza'}}}
 if(!d.deste.length){if(d.tur=='101')puanla(d,-1);else d.son={kim:-1,neden:'Taş bitti',puan:[0,0,0,0]};return null}
 d.sira=(y+1)%4;d.evre='cek';d.hamle++;return null}
function goster(d,y){if(d.tur!='duz'||d.gosterdi>=0||!d.ilkT[y])return'Artık gösteremezsin.';const g=TAS[d.gos],i=d.el[y].find(x=>TAS[x].c==g.c&&TAS[x].n==g.n);if(i==null)return'Göstergenin eşi sende yok.';d.gosterdi=y;return null}
function puanla(d,kim,jk){const p=[0,0,0,0];let w=0,elden=false,cf=false;if(kim>=0){cf=d.acan[kim]=='cift';elden=d.elden[kim]==d.hamle&&!d.acan.some((a,i)=>a&&i!=kim);w=(jk?2:1)*(cf||elden?2:1)}
 for(let y=0;y<4;y++){if(y==kim){p[y]=-101*w}else if(kim>=0&&ort(d,y,kim))p[y]=0;else{const jn=d.el[y].filter(i=>yuz(d,i).j).length;if(!d.acan[y])p[y]=kim<0?202:elden?(jk?808:404):w>1?404:202;else{const t=d.el[y].reduce((a,i)=>{const q=yuz(d,i);return a+(q.j?0:q.n)},0);p[y]=t*(d.acan[y]=='cift'?2:1)*(kim<0?1:w)}p[y]+=jn*101}p[y]+=d.ceza[y]}
 d.son={kim,neden:kim<0?'Taş bitti, eldekiler yazıldı':(elden?'Elden bitti':cf?'Çift bitti':'Bitti')+(jk?', okey attı':''),puan:p}}
/* ---- bilgisayar oyuncu: yalniz kendi elini ve masada goruneni kullanir */
function yakinlik(d,el,id){const a=yuz(d,id);if(a.j)return 99;let s=0;for(const o of el){if(o==id)continue;const b=yuz(d,o);if(b.j)continue;if(a.c==b.c){const f=Math.abs(a.n-b.n);if(f==1)s+=3;else if(f==2)s+=2;else if(f==0)s+=.4}else if(a.n==b.n)s+=2.2}return s}
function botAt(d,y,cf){const el=d.el[y];let en=null,ev=1e9;const aday=[...new Set(el)].filter(i=>!yuz(d,i).j);
 if(cf){const k=ciftler(d,el).kalan.filter(i=>!yuz(d,i).j&&(d.tur!='101'||!islek(d,i)));if(k.length)return k[Math.floor(k.length/2)]}
 const h=d.tur=='101'?(d.acan[y]?'tas':'sayi'):'tas',q=coz(d,el,h,yuk(d)),bos=q.kalan.filter(i=>!yuz(d,i).j);let l=bos.length?bos:aday;if(d.tur=='101'){const t=l.filter(i=>!islek(d,i));if(t.length)l=t;else{const u=aday.filter(i=>!islek(d,i));if(u.length)l=u}}
 if(!l.length)l=el;for(const i of l){const n=yuz(d,i);let v=yakinlik(d,q.kalan.concat(d.tur=='duz'?[]:[]),i)*10+yakinlik(d,el,i);if(d.tur=='101')v+=d.acan[y]?-n.n*3:-(13-n.n)*.9;else v-=Math.abs(n.n-7)*.4;if(v<ev){ev=v;en=i}}return en}
function bot(d,y,r=Math.random){const L=[];const cs=()=>ciftler(d,d.el[y]).c.length;
 if(d.evre=='cek'){let yr=false;if(d.at[ust(y)].length){const id=d.at[ust(y)].slice(-1)[0];if(d.tur=='101')yr=d.gk!=d.hamle&&alinirMi(d,y)&&(!d.acan[y]||d.el[y].length<9||r()<.7);else{const a=coz(d,d.el[y],'tas',1).tas,b=coz(d,[...d.el[y],id],'tas',1).tas;yr=yuz(d,id).j||b>a&&b-a>=1&&(b-a>1||a%3!=2)||(cs()>=5&&ciftler(d,[...d.el[y],id]).c.length>cs())}}return{i:'cek',yer:yr}}
 const el=d.el[y];
 if(d.tur=='duz'){for(const i of el){const k=el.filter(x=>x!=i);if(coz(d,k,'tas',1).tas==14||ciftler(d,k).c.length==7){let b=i;for(const j of el)if(yuz(d,j).j){const k2=el.filter(x=>x!=j);if(coz(d,k2,'tas',1).tas==14)b=j}return{i:'at',id:b,bitir:1}}}return{i:'at',id:botAt(d,y,cs()>=5)}}
 if(!d.acan[y]){const a=acilis(d,y,d.al);if(a){let m=a.m.map(x=>x.ids);const t=m.flat();if(t.length>=el.length){m=kirp(d,m);const tp=m&&m.map(x=>grup(d,x)).reduce((q,x)=>q+top(x),0);if(m&&(a.tip=='cift'?m.length<d.cesik:tp<d.esik&&m.flat().length!=el.length-1))m=null;if(m&&d.al!=null&&!m.flat().includes(d.al))m=null}if(m){return{i:'ac',m}}}if(d.al!=null)return{i:'geri'};return{i:'at',id:botAt(d,y,cs()>=4&&coz(d,el,'sayi').sayi<70)}}
 if(el.length>1){if(d.acan[y]=='seri'){const q=coz(d,el,'tas');let m=q.m.filter(x=>x.ids.some(i=>!yuz(d,i).j)).map(x=>x.ids);if(m.length){if(m.flat().length>=el.length)m=kirp(d,m);if(m&&m.length)return{i:'ac',m}}}else{const c=ciftler(d,el).c.filter(c=>c.length*1<el.length);if(c.length&&c.length*2<el.length)return{i:'ac',m:c}}
  for(const i of el){if(yuz(d,i).j&&el.length>2)continue;const q=islek(d,i);if(q)return{i:'isle',id:i,m:q.m}}}
 if(d.al!=null)return{i:'geri'};return{i:'at',id:botAt(d,y)}}
function kirp(d,m){m=m.map(x=>x.slice());for(let i=0;i<m.length;i++)if(m[i].length>3){const a=m[i].slice(0,-1);if(grup(d,a)){m[i]=a;return m}}return m.length>1?m.slice(1):null}
function uygula(d,y,h){return h.i=='cek'?cek(d,y,h.yer):h.i=='ac'?ac(d,y,h.m):h.i=='isle'?isle(d,y,h.id,h.m):h.i=='geri'?geri(d,y):at(d,y,h.id,h.bitir)}
G.OKEY={TAS,yuz,coz,uc,islek,ciftler,grup,top,kur,cek,geri,ac,isle,at,goster,bot,uygula,alinirMi,acilis,ort,ust};
if(typeof module!='undefined')module.exports=G.OKEY})(typeof window!='undefined'?window:globalThis);
