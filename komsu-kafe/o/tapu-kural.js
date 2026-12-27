/* Tapu Bende: mahallede arsa al, kira topla, ev dik. Saf islevler, ekran bilmez.
   evre: zar | al | artir | borc | son | bitti */
(function(G){'use strict';
const MAH=['Çarşı','Pazar Yeri','Okul Yolu','Spor Sokağı','Lunapark','Çiçekli Sokak','Sahil','Tepe'],MR=['#a5683a','#4c9a2a','#2f9fd0','#ef9a1a','#e0559a','#8a4fc4','#1a9a8c','#d23c3c'],EVF=[50,50,100,100,150,150,200,200];
const Y=(g,ad,f)=>({t:'yer',g,ad,f}),H={t:'haber',ad:'Mahalle Haberi'},Z={t:'zarf',ad:'Komşu Zarfı'},D=ad=>({t:'hat',ad,f:200}),U=ad=>({t:'kurum',ad,f:150});
const TAHTA=[{t:'meydan',ad:'Meydan'},Y(0,'Simitçi',60),Y(0,'Çay Ocağı',70),Z,Y(1,'Manav',100),D('Çarşı Dolmuşu'),Y(1,'Fırın',110),{t:'vergi',ad:'Aidat',f:200},Y(1,'Balıkçı',120),H,
 {t:'karakol',ad:'Karakol'},Y(2,'Kırtasiye',140),Y(2,'Kitapçı',150),U('Elektrik Trafosu'),Y(2,'Dondurmacı',160),D('Tepe Dolmuşu'),Y(3,'Halı Saha',180),Z,Y(3,'Bisikletçi',190),Y(3,'Spor Salonu',200),
 {t:'mola',ad:'Çınar Altı'},Y(4,'Pamuk Şekerci',220),H,Y(4,'Atlıkarınca',230),Y(4,'Dönme Dolap',240),D('Sahil Dolmuşu'),Y(5,'Çiçekçi',260),Y(5,'Kuaför',270),U('Su Deposu'),Y(5,'Pastane',280),
 {t:'git',ad:'Karakola Git'},Y(6,'Balık Lokantası',300),Y(6,'Sahil Kafe',310),Z,Y(6,'Sahil Oteli',320),D('Okul Dolmuşu'),H,Y(7,'Seyir Tepesi',360),{t:'vergi',ad:'Belediye Harcı',f:100},Y(7,'Tepe Konağı',400)];
const N=40,PARA=1500,MAAS=200,KEFALET=50,KK=10,EV=32,OTEL=12;
const yv=x=>x<20?Math.max(2,Math.round(x/2)*2):x<100?Math.round(x/5)*5:Math.round(x/10)*10,A=[.05,.28,.85,2.5,3.9,5.2],B=[.12,.5,1.45,3.4,4.2,5];
TAHTA.forEach(k=>{if(k.t=='yer'){const t=(k.f-60)/340;k.k=A.map((a,i)=>yv(k.f*(a+(B[i]-a)*t)))}});
const evF=i=>EVF[TAHTA[i].g],ipF=i=>TAHTA[i].f/2,geriF=i=>ipF(i)+yuzde(i),yuzde=i=>Math.ceil(ipF(i)/10),tapuMu=i=>TAHTA[i].f&&TAHTA[i].t!='vergi';
const HABER=[['Meydanda kermes var, doğru oraya.',{y:0}],['Balık lokantasında yer ayırtmışlar, haydi sahile.',{y:31}],['Halı sahada bir kişi eksik, koş!',{y:16}],['Tepe Konağı’nda manzara seyri var.',{y:39}],['Çarşı dolmuşuna bin.',{y:5}],['En yakın dolmuşa yetiş. Sahibi varsa kirayı iki kat ödersin.',{yk:'hat'}],['En yakın dolmuşa yetiş. Sahibi varsa kirayı iki kat ödersin.',{yk:'hat'}],['Sigorta attı, en yakın kuruma git. Sahibi varsa zarın on katını ödersin.',{yk:'kurum'}],['Dükkânların iyi iş yaptı, kasadan pay aldın.',{p:50}],['Muhtar kefil oldu: Karakoldan çıkış kartı. Sakla, lazım olur.',{cik:1}],['Anahtarı evde unuttun, üç kare geri.',{g:-3}],['Gece yarısı davul çalmışsın. Doğru karakola!',{kk:1}],['Çatılar aktı: ev başına 25, otel başına 100 öde.',{tamir:[25,100]}],['Dolmuşta ücret atlamışsın, cezası 15.',{p:-15}],['Muhtar seçildin, herkese çay ısmarla: kişi başı 50.',{h:-50}],['Eski alacağın ödendi.',{p:150}]];
const ZARF=[['Zarfta bir davetiye: herkes Meydan’da seni bekliyor.',{y:0}],['Kira farkı yanlış hesaplanmış, iade aldın.',{p:200}],['Dişçi parası çıktı.',{p:-50}],['Kermeste yaptığın börekler tükendi.',{p:50}],['Karşı komşu kefil oldu: Karakoldan çıkış kartı. Sakla, lazım olur.',{cik:1}],['Kavgayı ayırırken sen yakalandın. Doğru karakola!',{kk:1}],['Bayram harçlığın birikmiş.',{p:100}],['Elektrik fazlası geri ödendi.',{p:20}],['Doğum günün! Herkes sana 10 veriyor.',{h:10}],['Eski ceketin cebinden para çıktı.',{p:100}],['Cama top geldi. Çocuklara kızmadın, camı yaptırdın.',{p:-100}],['Okul servisi parası.',{p:-50}],['Musluğu tamir ettin, komşu hakkını verdi.',{p:25}],['Kaldırım yenileniyor: ev başına 40, otel başına 115 öde.',{tamir:[40,115]}],['En güzel balkon yarışmasında ikinci oldun.',{p:10}],['Dedenden küçük bir miras kaldı.',{p:100}]];
const kar=(l,r)=>{for(let i=l.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l},grup=i=>TAHTA[i].t=='yer'?uye[TAHTA[i].g]:TAHTA[i].t=='hat'?hatlar:kurumlar;
const uye=MAH.map((_,g)=>TAHTA.map((k,i)=>k.g===g?i:-1).filter(i=>i>=0)),hatlar=TAHTA.map((k,i)=>k.t=='hat'?i:-1).filter(i=>i>=0),kurumlar=TAHTA.map((k,i)=>k.t=='kurum'?i:-1).filter(i=>i>=0);
function kur(o,r=Math.random){const n=o.n||4,ilk=Math.floor(r()*n),D=v=>Array(n).fill(v);return{n,enTur:o.tur||0,kasaVar:o.kasa===true||o.kasa=='Açık',tur:1,ilk,sira:ilk,evre:'zar',cift:0,tekrar:false,z:[1,1],yer:D(0),para:D(PARA),icer:D(0),kart:Array.from({length:n},()=>[]),yas:D(true),cikan:[],tapu:Array(N).fill(-1),ev:Array(N).fill(0),ip:Array(N).fill(false),evK:EV,otelK:OTEL,kasa:0,deste:{haber:[],zarf:[]},is:[],art:null,borc:null,red:D(-9),tk:D(0),son:[{t:'sira',y:ilk}]}}
const tam=(d,i)=>TAHTA[i].t=='yer'&&d.tapu[i]>=0&&grup(i).every(j=>d.tapu[j]==d.tapu[i]),evli=(d,i)=>grup(i).some(j=>d.ev[j]>0),adet=(d,i,y=d.tapu[i])=>grup(i).filter(j=>d.tapu[j]==y).length;
function kira(d,i,z){const k=TAHTA[i],y=d.tapu[i];if(y<0||d.ip[i])return 0;if(k.t=='hat')return 25*2**(adet(d,i)-1);if(k.t=='kurum')return(adet(d,i)==2?10:4)*(z||7);return d.ev[i]?k.k[d.ev[i]]:k.k[0]*(tam(d,i)?2:1)}
const servet=(d,y)=>d.para[y]+TAHTA.reduce((t,k,i)=>t+(d.tapu[i]==y?(d.ip[i]?k.f/2:k.f)+(d.ev[i]?d.ev[i]*evF(i):0):0),0),likit=(d,y)=>d.para[y]+TAHTA.reduce((t,k,i)=>t+(d.tapu[i]==y?(d.ip[i]?0:k.f/2)+(d.ev[i]?d.ev[i]*evF(i)/2:0):0),0);
const S=(d,o)=>{o.p=d.para.slice();d.son.push(o)};
/* ---- is kuyrugu: borc, hareket, artirma sirayla islenir */
function odet(d,b){d.para[b.y]-=b.m;if(b.kime>=0)d.para[b.kime]+=b.m;else if(d.kasaVar)d.kasa+=b.m;S(d,{t:'ode',y:b.y,m:b.m,kime:b.kime})}
function yuru(d,y,n){const a=d.yer[y],b=((a+n)%N+N)%N;d.yer[y]=b;S(d,{t:'yuru',y,a,n});if(n>0&&a+n>=N){d.para[y]+=MAAS;S(d,{t:'gel',y,m:MAAS,ne:'tur'})}}
function karakola(d,y){d.icer[y]=1;d.tekrar=false;d.cift=0;const a=d.yer[y];d.yer[y]=KK;d.is=d.is.filter(q=>q.t!='kon'&&q.t!='yuru');S(d,{t:'karakola',y,a})}
function cek(d,ne,r){const L=ne=='haber'?HABER:ZARF,s=d.deste;if(!s[ne].length){const tut=d.kart.flat().filter(k=>k[0]==ne).map(k=>k[1]);s[ne]=kar(L.map((_,i)=>i).filter(i=>!tut.includes(i)),r)}return s[ne].pop()}
function kon(d,y,r,ek){const i=d.yer[y],k=TAHTA[i];
 if(tapuMu(i)){const s=d.tapu[i];if(s<0){d.evre='al';S(d,{t:'sor',y,i});return 1}if(s==y||d.ip[i]){if(s!=y)S(d,{t:'ipotekli',y,i,s});return}let m=kira(d,i,d.z[0]+d.z[1]);if(ek=='hat')m*=2;if(ek=='kurum')m=10*(d.z[0]+d.z[1]);S(d,{t:'kira',y,i,s,m});d.is.unshift({t:'borc',y,m,kime:s});return}
 if(k.t=='vergi'){S(d,{t:'vergi',y,i});d.is.unshift({t:'borc',y,m:k.f,kime:-1})}
 else if(k.t=='git')karakola(d,y);
 else if(k.t=='karakol')S(d,{t:'ziyaret',y});
 else if(k.t=='mola'){const m=d.kasa;S(d,{t:'mola',y});if(d.kasaVar&&m){d.kasa=0;d.para[y]+=m;S(d,{t:'gel',y,m,ne:'kasa'})}}
 else if(k.t=='haber'||k.t=='zarf'){const c=cek(d,k.t,r),h=(k.t=='haber'?HABER:ZARF)[c][1];S(d,{t:'kart',y,ne:k.t,c});
  if(h.p>0){d.para[y]+=h.p;S(d,{t:'gel',y,m:h.p,ne:'kart'})}else if(h.p<0)d.is.unshift({t:'borc',y,m:-h.p,kime:-1});
  else if(h.h){const l=[];for(let o=0;o<d.n;o++)if(o!=y&&d.yas[o])l.push(h.h>0?{t:'borc',y:o,m:h.h,kime:y}:{t:'borc',y,m:-h.h,kime:o});d.is.unshift(...l)}
  else if(h.g){yuru(d,y,h.g);d.is.unshift({t:'kon',y})}else if(h.y!=null){yuru(d,y,(h.y-i+N)%N);d.is.unshift({t:'kon',y})}
  else if(h.yk){const l=h.yk=='hat'?hatlar:kurumlar,q=l.find(j=>j>i)??l[0];yuru(d,y,(q-i+N)%N);d.is.unshift({t:'kon',y,ek:h.yk})}
  else if(h.cik)d.kart[y].push([k.t,c]);else if(h.kk)karakola(d,y);
  else if(h.tamir){let m=0;for(let j=0;j<N;j++)if(d.tapu[j]==y&&d.ev[j])m+=d.ev[j]==5?h.tamir[1]:d.ev[j]*h.tamir[0];if(m)d.is.unshift({t:'borc',y,m,kime:-1})}}}
function isle(d,r=Math.random){while(d.evre!='bitti'&&d.is.length){const q=d.is.shift();if(q.y!=null&&!d.yas[q.y])continue;
  if(q.t=='borc'){if(q.kime>=0&&!d.yas[q.kime])q.kime=-1;if(d.para[q.y]>=q.m)odet(d,q);else{d.evre='borc';d.borc=q;S(d,{t:'borc',y:q.y,m:q.m,kime:q.kime});return}}
  else if(q.t=='yuru'){yuru(d,q.y,q.n);d.is.unshift({t:'kon',y:q.y})}
  else if(q.t=='kon'){if(kon(d,q.y,r,q.ek))return}
  else if(q.t=='acik'){d.evre='artir';d.art={i:q.i,f:0,l:-1,cek:d.yas.map(v=>!v),hiz:q.hiz};S(d,{t:'artir',i:q.i});return}}
 if(d.evre=='bitti')return;if(!d.yas[d.sira])return gec(d);if(d.tekrar){d.tekrar=false;d.evre='zar';S(d,{t:'yine',y:d.sira})}else d.evre='son'}
function gec(d){d.cift=0;d.tekrar=false;do{d.sira=(d.sira+1)%d.n;if(d.sira==d.ilk){if(d.tur>=(d.enTur||200))return bitir(d);d.tur++;S(d,{t:'tur',n:d.tur})}}while(!d.yas[d.sira]);d.evre='zar';S(d,{t:'sira',y:d.sira})}
function siralama(d){const a=[...Array(d.n).keys()].filter(y=>d.yas[y]).sort((a,b)=>servet(d,b)-servet(d,a));return[...a,...d.cikan.slice().reverse()]}
function bitir(d){d.evre='bitti';S(d,{t:'bitti',sira:siralama(d)})}
/* ---- oyuncu hamleleri */
const yeni=d=>d.son=[];
function at(d,y,r=Math.random){if(d.evre!='zar'||d.sira!=y)return'Sıra sende değil.';yeni(d);const z=d.z=[1+Math.floor(r()*6),1+Math.floor(r()*6)],c=z[0]==z[1],n=z[0]+z[1];S(d,{t:'zar',y,z});d.tekrar=false;
 if(d.icer[y]){if(c){d.icer[y]=0;S(d,{t:'cikti',y,ne:'cift'});d.is.push({t:'yuru',y,n})}else if(d.icer[y]>=3){d.icer[y]=0;S(d,{t:'cikti',y,ne:'sure'});d.is.push({t:'borc',y,m:KEFALET,kime:-1},{t:'yuru',y,n})}else{d.icer[y]++;S(d,{t:'kaldi',y})}}
 else if(c&&++d.cift==3){S(d,{t:'uccift',y});karakola(d,y)}else{if(!c)d.cift=0;d.tekrar=c;d.is.push({t:'yuru',y,n})}isle(d,r);return null}
function cik(d,y,ne){if(d.evre!='zar'||d.sira!=y||!d.icer[y])return'Şimdi olmaz.';if(ne=='kart'){if(!d.kart[y].length)return'Çıkış kartın yok.';yeni(d);d.kart[y].pop()}else{if(d.para[y]<KEFALET)return'Paran yetmiyor.';yeni(d);odet(d,{y,m:KEFALET,kime:-1})}d.icer[y]=0;S(d,{t:'cikti',y,ne});return null}
function al(d,y){if(d.evre!='al'||d.sira!=y)return'Şimdi olmaz.';const i=d.yer[y];if(d.para[y]<TAHTA[i].f)return'Paran yetmiyor.';yeni(d);d.para[y]-=TAHTA[i].f;d.tapu[i]=y;S(d,{t:'aldi',y,i,m:TAHTA[i].f,tam:tam(d,i)});isle(d);return null}
function artir(d,y){if(d.evre!='al'||d.sira!=y)return'Şimdi olmaz.';yeni(d);d.is.unshift({t:'acik',i:d.yer[y]});isle(d);return null}
function teklif(d,y,m){const a=d.art;if(d.evre!='artir'||!d.yas[y])return'Şimdi olmaz.';if(m<Math.max(10,a.f+1))return'Teklif düşük.';if(m>d.para[y])return'Paran yetmiyor.';a.f=m;a.l=y;a.cek[y]=false;return null}
function artirBitti(d){if(d.evre!='artir')return'Şimdi olmaz.';const a=d.art;d.art=null;yeni(d);if(a.l>=0){d.para[a.l]-=a.f;d.tapu[a.i]=a.l;S(d,{t:'aldi',y:a.l,i:a.i,m:a.f,tam:tam(d,a.i),art:1})}else S(d,{t:'satilmadi',i:a.i});isle(d);return null}
const zamani=(d,y)=>((d.evre=='zar'||d.evre=='son'||d.evre=='al')&&d.sira==y)||(d.evre=='borc'&&d.borc.y==y);
function dikOlur(d,y,i){if(!zamani(d,y)||d.evre=='borc')return'Bunu kendi sıranda yapabilirsin.';if(TAHTA[i].t!='yer'||d.tapu[i]!=y)return'Burası senin değil.';if(!tam(d,i))return'Önce mahallenin tamamını al.';if(grup(i).some(j=>d.ip[j]))return'Mahallede ipotekli yer var.';if(d.ev[i]>4)return'Burada otel var.';if(grup(i).some(j=>d.ev[j]<d.ev[i]))return'Evler eşit dikilir, önce diğerlerine dik.';if(d.ev[i]==4?!d.otelK:!d.evK)return d.ev[i]==4?'Bankada otel kalmadı.':'Bankada ev kalmadı.';if(d.para[y]<evF(i))return'Paran yetmiyor.';return null}
function dik(d,y,i){const h=dikOlur(d,y,i);if(h)return h;yeni(d);d.para[y]-=evF(i);if(d.ev[i]==4){d.otelK--;d.evK+=4}else d.evK--;d.ev[i]++;S(d,{t:'dikti',y,i,k:d.ev[i],m:evF(i)});return null}
function evSatOlur(d,y,i){if(!zamani(d,y))return'Bunu kendi sıranda yapabilirsin.';if(d.tapu[i]!=y||!d.ev[i])return'Burada ev yok.';if(grup(i).some(j=>d.ev[j]>d.ev[i]))return'Evler eşit satılır, önce diğerlerini sat.';return null}
function evSat(d,y,i){const h=evSatOlur(d,y,i);if(h)return h;yeni(d);
 if(d.ev[i]==5&&d.evK<4){/* bankada ev yok: mahalledeki oteller birlikte bozulur */const g=grup(i);let top=0,ser=d.evK;for(const j of g){top+=d.ev[j];if(d.ev[j]==5)d.otelK++;else ser+=d.ev[j]}const hd=Math.min(top-1,ser,g.length*4);d.evK=ser-hd;g.forEach((j,s)=>d.ev[j]=Math.floor(hd/g.length)+(s<hd%g.length?1:0));const m=(top-hd)*evF(i)/2;d.para[y]+=m;S(d,{t:'evsatti',y,i,m,l:g});return null}
 if(d.ev[i]==5){d.otelK++;d.evK-=4}else d.evK++;d.ev[i]--;d.para[y]+=evF(i)/2;S(d,{t:'evsatti',y,i,m:evF(i)/2,l:[i]});return null}
function ipotekOlur(d,y,i){if(!zamani(d,y))return'Bunu kendi sıranda yapabilirsin.';if(d.tapu[i]!=y||d.ip[i])return'Olmaz.';if(evli(d,i))return'Önce mahalledeki evleri sat.';return null}
function ipotek(d,y,i){const h=ipotekOlur(d,y,i);if(h)return h;yeni(d);d.ip[i]=true;d.para[y]+=ipF(i);S(d,{t:'ipotek',y,i,m:ipF(i)});return null}
function geriAl(d,y,i){if(!zamani(d,y)||d.evre=='borc')return'Bunu kendi sıranda yapabilirsin.';if(d.tapu[i]!=y||!d.ip[i])return'Olmaz.';if(d.para[y]<geriF(i))return'Paran yetmiyor.';yeni(d);d.ip[i]=false;d.para[y]-=geriF(i);S(d,{t:'kaldirdi',y,i,m:geriF(i)});return null}
function borcOde(d,y,r){if(d.evre!='borc'||d.borc.y!=y)return'Şimdi olmaz.';const b=d.borc;if(d.para[y]<b.m)return'Paran hâlâ yetmiyor.';yeni(d);d.borc=null;odet(d,b);d.evre='is';isle(d,r);return null}
function iflas(d,y,r){if(d.evre!='borc'||d.borc.y!=y)return'Şimdi olmaz.';yeni(d);const k=d.borc.kime;d.borc=null;for(let i=0;i<N;i++)if(d.tapu[i]==y&&d.ev[i]){d.para[y]+=d.ev[i]*evF(i)/2;if(d.ev[i]==5)d.otelK++;else d.evK+=d.ev[i];d.ev[i]=0}
 const l=TAHTA.map((_,i)=>i).filter(i=>d.tapu[i]==y),m=d.para[y];d.para[y]=0;d.yas[y]=false;d.cikan.push(y);d.icer[y]=0;d.is=d.is.filter(q=>q.y!==y);
 if(k>=0){d.para[k]+=m;for(const i of l){d.tapu[i]=k;if(d.ip[i])d.is.push({t:'borc',y:k,m:yuzde(i),kime:-1})}d.kart[k].push(...d.kart[y])}else{for(const i of l){d.tapu[i]=-1;d.ip[i]=false}if(d.yas.filter(v=>v).length>1)d.is.push(...l.map(i=>({t:'acik',i,hiz:1})))}
 d.kart[y]=[];S(d,{t:'iflas',y,kime:k,l});if(d.yas.filter(v=>v).length<2){bitir(d);return null}d.evre='is';isle(d,r);return null}
function bitirSira(d,y){if(d.evre!='son'||d.sira!=y)return'Şimdi olmaz.';yeni(d);gec(d);return null}
/* ---- takas: {a,b,ver:[],al:[],vp,ap,vk,ak}  a verir ver+vp+vk, b verir al+ap+ak */
const bosT=(a,b)=>({a,b,ver:[],al:[],vp:0,ap:0,vk:0,ak:0});
function takasOlur(d,t,her){if(!d.yas[t.a]||!d.yas[t.b]||t.a==t.b)return'Olmaz.';if(!her&&!zamani(d,t.a))return'Takası kendi sıranda yapabilirsin.';if(!t.ver.length&&!t.al.length&&!t.vk&&!t.ak)return'Takasa en az bir tapu koy.';if(t.ver.some(i=>d.tapu[i]!=t.a)||t.al.some(i=>d.tapu[i]!=t.b))return'Tapular değişmiş.';if([...t.ver,...t.al].some(i=>evli(d,i)))return'Mahallesinde ev olan tapu verilemez, önce evleri sat.';if(t.vk>d.kart[t.a].length||t.ak>d.kart[t.b].length)return'Kart yok.';
 const ya=t.al.filter(i=>d.ip[i]).reduce((s,i)=>s+yuzde(i),0),yb=t.ver.filter(i=>d.ip[i]).reduce((s,i)=>s+yuzde(i),0);if(t.vp<0||t.ap<0)return'Olmaz.';if(d.para[t.a]-t.vp+t.ap<ya||d.para[t.a]<t.vp)return'Senin paran yetmiyor.';if(d.para[t.b]-t.ap+t.vp<yb||d.para[t.b]<t.ap)return'Onun parası yetmiyor.';return null}
function uygulaT(d,t){for(const i of t.ver)d.tapu[i]=t.b;for(const i of t.al)d.tapu[i]=t.a;d.para[t.a]+=t.ap-t.vp;d.para[t.b]+=t.vp-t.ap;const x=d.kart[t.a].splice(0,t.vk),z=d.kart[t.b].splice(0,t.ak);d.kart[t.b].push(...x);d.kart[t.a].push(...z);for(const i of t.al)if(d.ip[i])d.para[t.a]-=yuzde(i);for(const i of t.ver)if(d.ip[i])d.para[t.b]-=yuzde(i)}
function takas(d,t){const h=takasOlur(d,t);if(h)return h;yeni(d);uygulaT(d,t);S(d,{t:'takas',y:t.a,k:t});return null}
/* ---- bilgisayar oyuncu */
function deger(d,y){let v=d.para[y]+d.kart[y].length*35;const son=d.enTur?Math.max(.15,Math.min(1,(d.enTur-d.tur)/12)):1;for(const g of uye){const l=g.filter(i=>d.tapu[i]==y);if(!l.length)continue;const f=g.reduce((s,i)=>s+TAHTA[i].f,0);for(const i of l)v+=TAHTA[i].f*(d.ip[i]?.45:1)+d.ev[i]*evF(i);if(l.length==g.length)v+=f*1.15*son+(EVF[TAHTA[g[0]].g]<=150?70:0)*son;else if(l.length==g.length-1)v+=f*.16*son}
 for(const[g,b]of[[hatlar,[0,0,50,150,320]],[kurumlar,[0,0,70]]]){const l=g.filter(i=>d.tapu[i]==y);v+=l.reduce((s,i)=>s+TAHTA[i].f*(d.ip[i]?.45:1),0)+b[l.length]*son}return v}
const kopya=d=>({...d,tapu:d.tapu.slice(),para:d.para.slice(),kart:d.kart.map(k=>k.slice())});
function fark(d,t){const e=[deger(d,t.a),deger(d,t.b)],k=kopya(d);uygulaT(k,t);return[deger(k,t.a)-e[0],deger(k,t.b)-e[1]]}
/* b bu takasi kabul eder mi; etmezse uste kac para ister */
const ister=(d,t)=>{const[ka,kb]=fark(d,t);return Math.ceil((Math.max(12,ka*.42)-kb)/10)*10};
function cevap(d,t,her){const u=ister(d,t);if(u<=0)return{ok:1};const t2={...t,vp:t.vp,ap:t.ap};let k=0;/* para degisince karsi kazanci da degisir: birkac adimda bul */for(let s=0;s<14;s++){const x=ister(d,t2);if(x<=0)break;const c=Math.min(x,t2.ap);t2.ap-=c;t2.vp+=x-c;k=1}if(k&&ister(d,t2)<=0&&!takasOlur(d,t2,her)&&t2.vp-t.vp+t.ap-t2.ap<=Math.max(450,d.para[t.a]))return{ok:0,t:t2,ust:t2.vp-t.vp+t.ap-t2.ap};return{ok:0}}
function tehlike(d,y){let m=0;for(let s=2;s<=12;s++){const i=(d.yer[y]+s)%N;if(tapuMu(i)&&d.tapu[i]>=0&&d.tapu[i]!=y)m=Math.max(m,kira(d,i,s))}return m}
function takasAra(d,y,r){if(d.evre=='borc'||d.icer[y]&&d.evre!='zar')return null;let en=null,ep=25;const ben=TAHTA.map((_,i)=>i).filter(i=>d.tapu[i]==y&&!evli(d,i)&&!tam(d,i));
 for(const g of uye){const e=g.filter(i=>d.tapu[i]!=y);if(!e.length||e.length==g.length||e.some(i=>d.tapu[i]<0))continue;const o=d.tapu[e[0]];if(e.some(i=>d.tapu[i]!=o||evli(d,i)))continue;if(d.tur-d.red[y]<4&&o==0&&d.insan)continue;
  const ver=[[],...ben.filter(i=>!g.includes(i)).map(i=>[i])];for(const v of ver){let t={...bosT(y,o),ver:v,al:e};if(takasOlur(d,{...t,vp:0}))continue;for(let s=0;s<10;s++){const x=ister(d,t);if(x<=0)break;t={...t,vp:t.vp+x}}if(ister(d,t)>0||d.para[y]-t.vp<120||takasOlur(d,t))continue;const[k]=fark(d,t);if(k>ep){ep=k;en=t}}}return en}
function sinir(d,y,i,r=Math.random){const k=kopya(d);k.tapu[i]=y;let v=deger(k,y)-deger(d,y);/* rakibi tamamlamasin */for(let o=0;o<d.n;o++)if(o!=y&&d.yas[o]&&TAHTA[i].t=='yer'&&grup(i).every(j=>j==i||d.tapu[j]==o))v+=TAHTA[i].f*.6;return Math.floor(Math.min(v*(.78+.32*r()),d.para[y]-Math.min(120,tehlike(d,y)*.5)))}
function paraBul(d,y){const l=TAHTA.map((_,i)=>i).filter(i=>d.tapu[i]==y),a=l.filter(i=>!ipotekOlur(d,y,i)).sort((a,b)=>(tam(d,a)-tam(d,b))||(adet(d,a)-adet(d,b))||TAHTA[a].f-TAHTA[b].f)[0];const e=l.filter(i=>!evSatOlur(d,y,i)).sort((a,b)=>evF(a)-evF(b))[0];if(a!=null&&!(tam(d,a)&&e!=null))return{i:'ipotek',k:a};if(e!=null)return{i:'evsat',k:e};return a!=null?{i:'ipotek',k:a}:null}
function bot(d,y,r=Math.random){
 if(d.evre=='borc'){if(d.para[y]>=d.borc.m)return{i:'ode'};if(likit(d,y)<d.borc.m)return{i:'iflas'};return paraBul(d,y)||{i:'iflas'}}
 if(d.evre=='al'){const k=TAHTA[d.yer[y]],v=sinir(d,y,d.yer[y],()=>.9);if(d.para[y]>=k.f&&(v>=k.f*.94))return{i:'al'};return{i:'artir'}}
 const yed=Math.min(420,Math.max(90,tehlike(d,y)*.75)),l=TAHTA.map((_,i)=>i).filter(i=>d.tapu[i]==y&&!dikOlur(d,y,i)&&d.para[y]-evF(i)>=yed),sonT=d.enTur&&d.tur>=d.enTur;
 if(l.length&&!sonT)return{i:'dik',k:l.sort((a,b)=>(d.ev[a]>=3)-(d.ev[b]>=3)||TAHTA[b].f/evF(b)-TAHTA[a].f/evF(a)||d.ev[a]-d.ev[b])[0]};
 const g=TAHTA.map((_,i)=>i).filter(i=>d.tapu[i]==y&&d.ip[i]&&d.para[y]-geriF(i)>=yed+150).sort((a,b)=>tam(d,b)-tam(d,a)||TAHTA[b].f-TAHTA[a].f);if(g.length)return{i:'geri',k:g[0]};
 if(!sonT&&d.tk[y]!=d.tur&&d.tur>2){d.tk[y]=d.tur;const t=takasAra(d,y,r);if(t)return{i:'takas',t}}
 if(d.evre=='son')return{i:'bitir'};
 if(d.icer[y]){const kor=tehlike(d,y)>250&&d.tapu.filter((s,i)=>s<0&&tapuMu(i)).length<4;if(!kor){if(d.kart[y].length)return{i:'cik',k:'kart'};if(d.para[y]>=300)return{i:'cik',k:'para'}}}return{i:'at'}}
function uygula(d,y,h,r){switch(h.i){case'at':return at(d,y,r);case'al':return al(d,y);case'artir':return artir(d,y);case'ode':return borcOde(d,y,r);case'iflas':return iflas(d,y,r);case'ipotek':return ipotek(d,y,h.k);case'evsat':return evSat(d,y,h.k);case'geri':return geriAl(d,y,h.k);case'dik':return dik(d,y,h.k);case'cik':return cik(d,y,h.k);case'takas':return takas(d,h.t);case'bitir':return bitirSira(d,y)}return'Bilinmeyen hamle'}
G.TAPU={TAHTA,N,MAH,MR,HABER,ZARF,MAAS,KEFALET,KK,kur,at,cik,al,artir,teklif,artirBitti,dik,dikOlur,evSat,evSatOlur,ipotek,ipotekOlur,geriAl,borcOde,iflas,bitirSira,takas,takasOlur,bosT,cevap,bot,uygula,sinir,kira,evF,ipF,geriF,servet,likit,siralama,tam,evli,adet,grup,tapuMu};if(typeof module!='undefined')module.exports=G.TAPU})(typeof window!='undefined'?window:globalThis);
