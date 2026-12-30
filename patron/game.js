'use strict';
const T=THREE,$=id=>document.getElementById(id),canvas=$('map'),scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,500);
const renderer=new T.WebGLRenderer({canvas,antialias:true});
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
scene.add(new T.HemisphereLight(0xfffbf2,0xd4e2ff,1.65));
const sun=new T.DirectionalLight(0xfff4d9,1.85);sun.position.set(-38,78,34);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-68,right:68,top:68,bottom:-68,far:200});sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.035;scene.add(sun);
const cube=new T.BoxGeometry(),mats={},groups={};
function box(x,y,z,w,h,d,color){
 const obj=new T.Mesh(cube,mats[color]??=new T.MeshLambertMaterial({color}));obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.receiveShadow=true;return obj
}
function block(...args){const b=box(...args);b.updateMatrix();(groups[args[6]]??=[]).push(b.matrix)}
const proto={};
for(const [name,[v,f,palette]] of Object.entries(models)){
 const g=new T.BufferGeometry(),xyz=[],colors=[];
 for(let j=0;j<f.length;j+=4)for(let k=0;k<3;k++){
  const n=f[j+k]*3;xyz.push(v[n]/100,v[n+1]/100,v[n+2]/100);colors.push(...palette[f[j+3]])
 }
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Uint8BufferAttribute(colors,3,true));g.computeVertexNormals();
 proto[name]=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));proto[name].castShadow=proto[name].receiveShadow=true;
}
function place(n,x,z,s=1,r=0){let o=proto[n].clone();o.position.set(x,.18,z);o.scale.setScalar(s);o.rotation.y=r;scene.add(o)}
block(0,-.25,0,500,.4,500,0x91c76a);
for(let a=-72;a<=72;a+=24){
 const road=0x536479,line=0xf9f5dc;
 block(a,0,0,5,.08,180,road);block(0,0,a,180,.08,5,road);
 for(let b=-84;b<=84;b+=24){
  for(let k=-8;k<=8;k+=4){block(a,.05,b+k,.11,.01,2,line);block(b+k,.05,a,2,.01,.11,line)}
  for(let k=-1.6;k<2;k+=.64){block(a+k,.05,b-8.9,.32,.01,1,line);block(b-8.9,.05,a+k,1,.01,.32,line)}
 }
}
const lots=[],key='komsukent.patron.v1',money=n=>n.toLocaleString('tr-TR')+' TL';
let owned=[],saved=true;
try{owned=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(owned))owned=[]}catch{saved=false}
let seed=13;function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
for(let x=-60;x<=60;x+=24)for(let z=-60;z<=60;z+=24){
 block(x,.08,z,19,.16,19,0xdedbc8);block(x,.16,z,17.1,.04,17.1,0x87ba56);
 const center=Math.abs(x)<20&&Math.abs(z)<20;
 for(let i of [-1,1])for(let j of [-1,1]){
  let X=x+i*4.25,Z=z+j*4.25;
  if(center){
   const id=lots.length,area=[320,400,360,450,380][(id*3+1)%5],corner=Math.abs(X)<10&&Math.abs(Z)<10;
   const price=area*300+(corner?40000:Math.abs(X)<10||Math.abs(Z)<10?20000:0);
   const tile=box(X,.2,Z,8.16,.08,8.16,0xadd96a);tile.material=tile.material.clone();scene.add(tile);
   for(let s of [-1,1])for(let t=-3.5;t<=3.5;t++){block(X+s*3.94,.26,Z+t,.1,.02,.7,0xfff8da);block(X+t,.26,Z+s*3.94,.7,.02,.1,0xfff8da)}
   const pin=document.createElement('div');pin.className='pin';$('pins').append(pin);
   lots.push({id,X,Z,tile,pin,area,price,zone:corner?'Meydan':Math.min(Math.abs(X),Math.abs(Z))<10?'Ana cadde':'Ara sokak'});
  }else if(Math.max(Math.abs(x),Math.abs(z))<50&&random()>.2){
   const name=X===-31.75&&Z===7.75?'market':['ev','ev.002','ev.004','market'][Math.floor(random()*4)];
   place(name,X,Z,.84,j===1?0:Math.PI);
   place('agac',X+3.25,Z+2.9*j,.5+random()*.23)
  }else for(let k=0;k<3;k++)place('agac',X+random()*5-2.5,Z+random()*5-2.5,.65+random()*.55)
 }
 if(center)for(let s of [-1,1])for(let t of [-1,1])place('agac',x+s*8.6,z+t*8.6,.48)
}
for(const [color,matrices] of Object.entries(groups)){
 const o=new T.InstancedMesh(cube,mats[color],matrices.length);matrices.forEach((m,i)=>o.setMatrixAt(i,m));o.receiveShadow=true;scene.add(o)
}
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
let angle=.52,zoom=1,cx=0,cz=0,sel=null,balance,scale;
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
const bookKey=key+'.apartments',seenKey=bookKey+'.last';
let units={},chosen=0,confirming=false,lastSeen=0,toastTimer;
try{
 units=JSON.parse(localStorage.getItem(bookKey)||'{}')||{};
 lastSeen=Number(localStorage.getItem(seenKey))||0
}catch{saved=false}
function notify(text){
 clearTimeout(toastTimer);$('toast').textContent=text;$('toast').hidden=false;
 toastTimer=setTimeout(()=>$('toast').hidden=true,4500)
}
function prices(l,i){
 const floor=1+Math.floor(i/2),premium=l.zone==='Meydan'?12000:l.zone==='Ana cadde'?6000:0;
 return {rate:60+premium/500+(floor-1)*6,price:54000+premium+(floor-1)*3000+Math.round((l.area-320)/10)*500}
}
function income(u,now){
 if(!u)return 0;
 if(u.sold)return u.sold+u.earned;
 return Math.floor(Math.max(0,now-u.start)*u.rate/60000)
}
function revenue(now){
 return Object.values(units).reduce((sum,u)=>sum+income(u,now),0)
}
function updateCash(){
 const now=Date.now();
 balance=500000+bank.net+revenue(now)+Object.values(stores).reduce((sum,s)=>sum+s.net,0);
 for(const l of lots)if(owned.includes(l.id))balance-=l.price+(l.project?cost(l.project.n):0);
 $('cash').textContent=money(balance);$('bank').textContent=bank.loan?'Banka · '+(bank.loan.term-bank.loan.paid):'Banka';dueLabel();
 const rate=Object.values(units).reduce((a,u)=>a+(u.sold?0:u.rate),0);
 $('rate').textContent='Kira +'+money(rate)+'/dk';
 if(sel?.done&&$('earned'))$('earned').textContent=money(income(units[sel.id+'-'+chosen],now));
}
function manage(l){
 const n=l.project.n*2;
 if(chosen>=n)chosen=0;
 const id=l.id+'-'+chosen,u=units[id],{rate,price}=prices(l,chosen);
 $('title').textContent='Apartman '+(l.id+1)+' · '+n+' daire';
 let grid='';
 const first=Math.floor(chosen/8)*8;for(let i=first;i<Math.min(n,first+8);i++){
  const a=units[l.id+'-'+i];
  grid+='<button data-unit="'+i+'" aria-pressed="'+(chosen===i)+'" class="'+(a?.sold?'sold':a?'rented':'')+'">'+(i+1)+'<span>'+(a?.sold?'Satıldı':a?'Kirada':'Boş')+'</span></button>'
 }
 const label='Daire '+(chosen+1)+' · '+(1+Math.floor(chosen/2))+'. kat';
 $('details').innerHTML='<div id="units">'+grid+'</div><p>'+label+' · '+(u?.sold?'Satıldı':u?'Kirada':'Boş')+'</p>'+
 (u?.sold?'<p>Satış: '+money(u.sold)+' · Geçmiş kira: '+money(u.earned)+'</p>':
 confirming?'<p>Satış geri alınamaz. '+(u?'Kira geliri duracak.':'')+'</p><div id="actions"><button id="cancel">Vazgeç</button><button id="sell">Onayla · '+money(price)+'</button></div>':
 '<div id="actions">'+(u?'<div>+'+money(u.rate)+'/dk<small>Toplam <b id="earned">'+money(income(u,Date.now()))+'</b></small></div>':'<button id="rent">Kiraya ver<span>+'+money(rate)+'/dk</span></button>')+'<button id="offer">Sat<span>'+money(price)+'</span></button></div><small>Kira oyun kapalıyken de sermayene eklenir.</small>');
 if(n>8){
  $('units').insertAdjacentHTML('afterend','<div id="pager"><button id="backPage">Önceki</button>'+ (first+1)+'–'+Math.min(n,first+8)+' / '+n+'<button id="nextPage">Sonraki</button></div>');
  $('backPage').disabled=!first;$('nextPage').disabled=first+8>=n;
  for(const [id,dir] of [['backPage',-8],['nextPage',8]])$(id).onclick=()=>{chosen=first+dir;confirming=false;manage(l)}
 }
 $('units').onclick=e=>{const b=e.target.closest('button');if(b){chosen=+b.dataset.unit;confirming=false;manage(l)}};
 if(u?.sold)return;
 function commit(sell){
  if(sel!==l||!l.done||units[id]!==u||u?.sold||(!sell&&u))return;
  const now=Date.now();
  units[id]=sell?{sold:price,earned:income(u,now)}:{start:now,rate};
  try{localStorage.setItem(bookKey,JSON.stringify(units))}catch{saved=false}
  confirming=false;manage(l);draw();markSeen();
  notify(!saved?'Kayıt kapalı · Bu oturuma özel':sell?'Daire satıldı · +'+money(price):'Kiraya verildi · +'+money(rate)+'/dk')
 }
 if(confirming){
  $('cancel').onclick=()=>{confirming=false;manage(l)};
  $('sell').onclick=()=>commit(true)
 }else{
  if(!u)$('rent').onclick=()=>commit(false);
  $('offer').onclick=()=>{confirming=true;manage(l)}
 }
}
function markSeen(){
 lastSeen=Date.now();
 try{localStorage.setItem(seenKey,String(lastSeen))}catch{saved=false}
}
const bankKey=key+'.bank',day=86400000;
let bank={net:0,loan:null},amount=150000,term=6;
try{bank=JSON.parse(localStorage.getItem(bankKey))||bank}catch{saved=false}
function saveBank(){
 try{localStorage.setItem(bankKey,JSON.stringify(bank))}catch{saved=false;notify('Kayıt kapalı · Bu oturuma özel')}
}
function offer(){
 const total=amount*(100+term)/100;
 return {amount,total,term,payment:total/term,paid:0,start:Date.now()}
}
function nextDate(c){return c.start+(c.paid+1)*day}
function repay(now,manual=false){
 const c=bank.loan;if(!c)return 0;
 let taken=0;
 while(c.paid<c.term&&(manual||now>=nextDate(c))&&balance-taken>=c.payment){
  taken+=c.payment;c.paid++;
  if(manual)break
 }
 if(taken){
  bank.net-=taken;
  if(c.paid===c.term)bank.loan=null;
  saveBank();updateCash();
  if($('ledger'))bankPanel()
 }
 return taken
}
function bankPanel(){
 const c=bank.loan;
 $('title').textContent='Komşu Bank';
 $('details').innerHTML='<div id="ledger"></div>';
 const panel=$('ledger');
 if(c){
  panel.innerHTML='<small>KALAN BORÇ</small><strong>'+money(c.total-c.payment*c.paid)+'</strong><progress max="'+c.term+'" value="'+c.paid+'"></progress><p>'+c.paid+' / '+c.term+' ödendi · Taksit '+money(c.payment)+'</p><p id="due"></p><small>Her 24 saatte bir otomatik ödeme. Bakiye yetmezse taksit bekler. Gecikme cezası yok.</small><button id="pay">Bir taksit öde</button>';
  $('pay').onclick=()=>{
   updateCash();if(bank.loan!==c)return;
   const paid=repay(Date.now(),true);
   if(paid)notify(bank.loan?'Taksit ödendi · −'+money(paid):'Kredi kapandı · −'+money(paid))
  };
  dueLabel();return
 }
 const options=(arr,val)=>arr.map(v=>'<option value="'+v+'" '+(v===val?'selected':'')+'>'+(v>12?money(v):v+' gün · '+v+' taksit')+'</option>').join('');
 panel.innerHTML='<label>Kredi tutarı<select id="principal">'+options([60000,150000,300000,600000],amount)+'</select></label><label>Vade<select id="term">'+options([3,6,12],term)+'</select></label><p id="summary"></p><small>İlk ödeme 24 saat sonra. Taksitler sermayenden otomatik düşer. Erken ödeme yapabilirsin.</small><button id="borrow"></button>';
 function preview(){
  amount=+$('principal').value;term=+$('term').value;
  const o=offer();
  $('summary').innerHTML='Günlük '+money(o.payment)+' · Toplam faiz %'+term+'<br>Geri ödeme <b>'+money(o.total)+'</b>';
  $('borrow').textContent=money(amount)+' kredi çek'
 }
 $('principal').onchange=$('term').onchange=preview;preview();
 $('borrow').onclick=()=>{
  if(bank.loan)return;
  bank.loan=offer();bank.net+=amount;saveBank();updateCash();bankPanel();notify('Kredi hesaba geçti · +'+money(amount))
 }
}
function dueLabel(){
 const c=bank.loan;if(!c||!$('due'))return;
 const seconds=Math.ceil((nextDate(c)-Date.now())/1000);
 $('due').textContent=seconds>0?'Sonraki ödeme: '+duration(seconds):'Vadesi geldi · Bakiye bekleniyor';
 $('pay').disabled=balance<c.payment;
 $('pay').textContent=balance<c.payment?'Eksik '+money(c.payment-balance):'Bir taksit öde · '+money(c.payment)
}
$('bank').onclick=()=>{
 openLot(null);$('info').hidden=false;$('hint').hidden=true;$('buy').hidden=true;bankPanel()
};
const visitMs=9000;
function trade(s,now){
 if(!s.next){s.next=now+4000;return 0}
 if(now<s.next)return 0;
 let visits=1+Math.floor((now-s.next)/visitMs);
 s.next+=visits*visitMs;
 let sold=0;
 while(visits>0){
  const available=s.stock.map((a,i)=>i).filter(i=>s.stock[i].qty>0);
  if(!available.length){s.msg='Raflar boş. Yeni ürün sipariş et.';break}
  const i=available[Math.floor(Math.random()*available.length)],a=s.stock[i],g=goods[i];
  const chance=clamp(3-2*a.price/g[2],0,1);
  const batch=Math.min(chance?a.qty:visits,Math.ceil(visits/256));
  visits-=batch;
  const count=Math.floor(chance*batch+Math.random());
  if(!count){
   s.msg=g[0]+' pahalı bulundu. Müşteri vazgeçti.';
   if(available.every(j=>s.stock[j].price>=goods[j][2]*1.5))break;
   continue
  }
  a.qty-=count;a.sold+=count;s.net+=count*a.price;s.sales+=count*a.price;s.profit+=count*(a.price-g[1]);sold+=count;
  s.msg=g[0]+' satıldı · +'+money(a.price)
 }
 return sold
}
function settleStores(now){
 let qty=0,total=0,dirty=false;
 for(const l of lots){
  const s=stores[l.id];if(!s||!l.walker)continue;
  const before=s.sales,prev=s.next;
  qty+=trade(s,now);total+=s.sales-before;dirty ||= s.next!==prev;
  if(sel===l&&$('stock'))shopNumbers(l)
 }
 if(dirty)shopSave();
 return {qty,total}
}
function resume(){
 const now=Date.now(),extra=lastSeen?revenue(now)-revenue(lastSeen):0;
 const {qty,total}=settleStores(now);
 markSeen();updateCash();
 const taken=repay(now);
 const report=[];
 if(extra>0)report.push('Kira +'+money(extra));
 if(qty)report.push('Market · '+qty+' ürün · +'+money(total));
 if(taken)report.push('Taksit −'+money(taken));
 if(report.length)notify('Sen yokken\n'+report.join('\n'));
 if(sel&&!sel.project){
  if(stores[sel.id])shopNumbers(sel);else if(owned.includes(sel.id))quote();else openLot(sel)
 }
}

function draw(){
 const w=innerWidth,h=innerHeight;scale=Math.min(w/68,h/49)*zoom;
 cx=clamp(cx,-25,25);cz=clamp(cz,-25,25);
 Object.assign(cam,{left:-w/2/scale,right:w/2/scale,top:h/2/scale,bottom:-h/2/scale});
 cam.position.set(cx+Math.sin(angle)*80,104,cz+Math.cos(angle)*80);cam.lookAt(cx,0,cz);cam.updateProjectionMatrix();cam.updateMatrixWorld();
 updateCash();
 for(const l of lots){
  const mine=owned.includes(l.id),active=l===sel;
  
  l.tile.material.color.set(active?0xffca50:mine?0x4ac1a0:l.id%3?0xaada65:0xa4d461);
  const pt=new T.Vector3(l.X,stores[l.id]?7:l.project?1.6+2.6*Math.min(10,l.built):.4,l.Z).project(cam);
  l.sx=(pt.x+1)*w/2;l.sy=(1-pt.y)*h/2;
  Object.assign(l.pin.style,{left:l.sx+'px',top:l.sy+'px',display:scale<6.6&&!active?'none':''});
  l.pin.className='pin'+(mine?' mine':'')+(active?' active':'');
  l.pin.textContent=stores[l.id]?'Market':l.project?(l.done?'✓ '+l.project.n+' kat':l.built+'/'+l.project.n+' kat'):mine?'✓ '+(l.id+1):'₺'+l.price/1000+'B';
 }
 $('cash').textContent=money(balance);$('count').textContent=owned.length+' / 16';
 $('goal').textContent=!saved?'Kayıt kapalı · Bu oturuma özel':Object.keys(stores).length?'Marketine dokun ve stokları yönet':lots.some(l=>l.done)?'Dairelerini sat veya kiraya ver':owned.length?'Apartman inşa et veya market aç':'İlk arsanı seç';
 renderer.render(scene,cam)
}
function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(innerWidth,innerHeight);draw()}
const stepMs=7200000,projectsKey=key+'.construction',targets=lots.map(l=>l.tile);
let projects={},floors=2,timer,lastPurchase=0;
try{projects=JSON.parse(localStorage.getItem(projectsKey)||'{}')||{}}catch{saved=false}
const cost=n=>20000+40000*n;
function group(parent,y=0){
 const g=new T.Group();parent.add(g);g.position.y=y;return g
}
function model(l){
 const p=l.project,root=group(scene,.26);root.position.set(l.X,.26,l.Z);
 const white=0xfff6de,glass=0x38607e,accent=[0xcc6137,0x167979,0x426da0][l.id%3],gold=0xffaa16;
 function part(g,...args){
  const o=box(...args);o.castShadow=true;g.add(o);return o
 }
 part(root,0,.12,0,6.45,.24,5.9,0xa9a595);
 l.levels=[];l.shown=Math.min(p.n,10);
 for(let i=0;i<l.shown;i++){
  const g=group(root,.24+i*2.6);l.levels.push(g);
  const wall=part(g,0,1.25,0,5.8,2.5,5.2,white);wall.userData.lot=l.id;targets.push(wall);
  part(g,0,2.5,0,6.15,.2,5.56,0xe3d8c4);
  for(const s of [-1,1]){
   part(g,0,1.23,s*2.64,1.45,2.46,.12,accent);
   part(g,0,i?1.32:1.06,s*2.72,.96,i?1.34:2.12,.09,glass);
   for(const x of [-1.81,1.81]){
    part(g,x,1.31,s*2.64,1.44,1.48,.12,glass);
    part(g,x,1.31,s*2.73,.08,1.5,.07,white);
    part(g,x,.5,s*2.87,1.85,.15,.7,white);
    part(g,x,.81,s*3.17,1.82,.47,.08,accent);
    part(g,x,1.08,s*3.17,1.86,.08,.1,white)
   }
   for(const z of [-1.34,1.34]){
    part(g,s*2.93,1.36,z,.1,1.32,1.17,glass);
    part(g,s*3, .67,z,.23,.13,1.35,accent)
   }
  }
 }
 const top=.24+l.shown*2.6;
 l.roof=group(root,top);
 part(l.roof,0,.14,0,6.34,.28,5.76,0x263e56);
 part(l.roof,0,.31,0,5.88,.13,5.32,0x718595);
 part(l.roof,-1,.73,-.9,2.24,.82,1.94,white);
 part(l.roof,-1,1.18,-.9,2.42,.15,2.12,accent);
 for(let k=0;k<3;k++)part(l.roof,1.65,.55,k-1,1.15,.32,.8,0xc4d2d4);
 l.crane=group(root);const h=top+2;
 part(l.crane,3.55,h/2,-2,.43,h,.43,gold);
 for(let k=1;k<h;k+=1.1)part(l.crane,3.55,k,-2,.46,.22,.46,0x3f4653);
 part(l.crane,1.2,h,-2,7.9,.39,.45,gold);
 part(l.crane,3.5,h+.52,-2,.95,.72,.83,glass);
 part(l.crane,4.75,h-.6,-2,.87,.9,.86,0x465260);
 part(l.crane,-1,h-.7,-2,.07,1.18,.07,glass);
 part(l.crane,-1,h-1.4,-2,.5,.38,.5,gold)
}
function progress(l,now){
 const p=l.project,ms=p.ms||6000,t=Math.min(p.n,Math.max(0,(now-p.start)/ms));
 l.done=t===p.n;l.built=Math.floor(t);l.left=Math.ceil(Math.max(0,p.n*ms-Math.max(0,now-p.start))/1000);
 l.levels.forEach((g,i)=>{
  const visible=t<9?t:9+(t-9)/Math.max(1,p.n-9);g.visible=visible>i;g.scale.y=clamp(visible-i,.001,1)
 });
 l.roof.visible=l.done;l.crane.visible=!l.done;
 renderer.shadowMap.needsUpdate=true
}
function refresh(){
 clearTimeout(timer);const now=Date.now();
 for(const l of lots)if(l.project&&!l.done)progress(l,now);
 draw();
 if(sel?.project&&(!sel.done||!$('units')))statusPanel(sel);
 if(lots.some(l=>l.project&&!l.done))timer=setTimeout(refresh,document.hidden?30000:1000)
}
function statusPanel(l){
 const p=l.project;
 $('buy').hidden=true;
 if(l.done)return manage(l);
 $('details').innerHTML='<p>'+(l.built+1)+'. kat yükseliyor · '+duration(l.left)+' kaldı</p><progress style="width:100%;accent-color:#ffca51" max="'+p.n*(p.ms||6000)/1000+'" value="'+(p.n*(p.ms||6000)/1000-l.left)+'"></progress><p>'+l.built+' / '+p.n+' kat tamamlandı</p>'
}
const shopKey=key+'.shops',opening=50000,goods=[['Ekmek',10,15],['Süt',25,36],['Yumurta',45,65],['Kahve',80,120]];
let stores={},item=0,marketMode=false;
try{stores=JSON.parse(localStorage.getItem(shopKey)||'{}')||{}}catch{saved=false}
function shopSave(){
 try{localStorage.setItem(shopKey,JSON.stringify(stores))}catch{saved=false;notify('Kayıt yapılamadı')}
}
function mountShop(l){
 const m=proto.market.clone();m.scale.setScalar(.76);m.position.set(l.X,.27,l.Z-.74);m.userData.lot=l.id;scene.add(m);targets.push(m);
 const person=proto.memo.clone();scene.add(person);person.castShadow=false;
 l.walker=person;
 renderer.shadowMap.needsUpdate=true
}
function openShop(l){
 if(l.project||stores[l.id]||balance<opening)return;
 stores[l.id]={net:-opening,stock:goods.map(g=>({qty:0,price:g[2],sold:0})),sales:0,profit:0,msg:'İlk ürününü toptancıdan al.'};
 stores[l.id].next=Date.now()+4000;shopSave();mountShop(l);angle=.52;zoom=2.65;cx=l.X-4;cz=l.Z+2;openLot(l)
}
function shopNumbers(l){
 const s=stores[l.id],g=goods[item],a=s.stock[item];
 $('stock').textContent=a.qty+' adet · '+a.sold+' satıldı';
 $('totals').textContent='Ciro '+money(s.sales)+' · Brüt kâr '+money(s.profit);
 $('news').textContent=s.msg;
 $('unitprice').textContent='Raf '+money(a.price);
 const q=Number($('quantity').value),valid=Number.isSafeInteger(q)&&q>0&&Number.isSafeInteger(q*g[1]);
 $('order').textContent=valid?'Al · '+money(q*g[1]):'Adet gir';
 $('order').disabled=!valid||q*g[1]>balance;
 $('setprice').disabled=!Number.isSafeInteger(+$('price').value)||+$('price').value<1;
}
function shopPanel(l){
 const s=stores[l.id],a=s.stock[item],g=goods[item];
 $('buy').hidden=true;$('title').textContent='Komşu Market · '+(l.id+1);
 $('details').innerHTML='<div id="goods">'+goods.map((p,i)=>'<button data-item="'+i+'" aria-pressed="'+(i===item)+'">'+p[0]+'</button>').join('')+'</div><p id="stock"></p><small>Alış '+money(g[1])+' · Piyasa '+money(g[2])+' · <b id="unitprice"></b></small><div class="row"><label for="quantity">Adet</label><input id="quantity" type="number" min="1" value="10" inputmode="numeric"><button id="order"></button></div><div class="row"><label for="price">Fiyat ₺</label><input id="price" type="number" min="1" value="'+a.price+'" inputmode="numeric"><button id="setprice">Fiyatı kaydet</button></div><small id="totals"></small><p id="news"></p>';
 $('goods').onclick=e=>{if(e.target.dataset.item!=null){item=+e.target.dataset.item;shopPanel(l)}};
 $('quantity').oninput=$('price').oninput=()=>shopNumbers(l);
 $('order').onclick=()=>{
  const q=+$('quantity').value,total=q*g[1];if(!Number.isSafeInteger(q)||q<=0||total>balance)return;
  s.net-=total;a.qty+=q;s.msg=q+' adet '+g[0]+' rafa dizildi.';shopSave();updateCash();shopNumbers(l)
 };
 $('setprice').onclick=()=>{
  const price=+$('price').value;if(!Number.isSafeInteger(price)||price<1)return;
  a.price=price;s.msg=price<g[1]?'Dikkat, zararına satıyorsun.':price>g[2]*1.5?'Bu fiyata alıcı bulmak zor.':'Yeni fiyat: '+money(price);
  shopSave();shopNumbers(l)
 };
 shopNumbers(l)
}
function shoppers(){
 if(document.hidden)return;
 let active=false;
 for(const l of lots)if(l.walker){
  active=true;const m=l.walker,s=stores[l.id],now=Date.now();
  if(now>=s.next){
   trade(s,now);shopSave();updateCash();
   if(sel===l)shopNumbers(l)
  }
  const t=(4+(now-s.next)/1000+9)%9;
  const d=clamp(Math.min(t,9-t)/4,0,1);
  m.position.set(l.X-4.8*(1-d),.28+.075*Math.abs(Math.sin(t*5)),l.Z+4.5-1.55*d);
  m.rotation.y=t<4?1.89:t<5?Math.PI:-1.25;
  m.scale.setScalar(.9*Math.min(1,d*8))
 }
 if(active)renderer.render(scene,cam)
}
function duration(sec){
 const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60);
 return (h?h+' sa ':'')+(m?m+' dk ':'')+(!h?sec%60+' sn':'')
}
function quote(){
 const legal=Number.isSafeInteger(floors)&&floors>0&&Number.isSafeInteger(cost(floors));
 const amount=marketMode?opening:cost(floors);
 $('buy').hidden=false;$('buy').disabled=(!marketMode&&!legal)||balance<amount;
 $('buy').textContent=!marketMode&&!legal?'Kat sayısı gir':(marketMode?'Market aç':'İnşa et')+' · '+money(amount);
 $('quote').textContent=!marketMode&&!legal?'Pozitif tam sayı gir.':(marketMode?'Hemen açılır':floors*2+' sa · '+floors*2+' daire')+' · '+(balance>=amount?'Kalan '+money(balance-amount):'Eksik '+money(amount-balance))
}
function plan(l){
 if(stores[l.id])return shopPanel(l);
 if(l.project)return statusPanel(l);
 $('details').innerHTML='<div id="plans"><button aria-pressed="'+!marketMode+'">Apartman</button><button aria-pressed="'+marketMode+'">Market</button></div>'+
 (marketMode?'<p>Boş dükkân aç, ürün al ve fiyat belirle. Oyun kapalıyken de stok bitene kadar satış yapılır.</p>':'<p>Kat başına 40.000 TL · 2 saat</p><div class="row"><label for="floors">Kat</label><input type="number" inputmode="numeric" min="1" id="floors" value="'+floors+'"><button id="max">Bütçeme göre</button></div>')+'<p id="quote"></p>';
 Array.from($('plans').children).forEach((b,i)=>b.onclick=()=>{marketMode=!!i;plan(l)});
 if(!marketMode){
  $('floors').oninput=()=>{floors=+$('floors').value;quote()};
  $('max').onclick=()=>{$('floors').value=floors=Math.max(1,Math.floor((balance-20000)/40000));quote()}
 }
 quote()
}

function build(l){
 if(l.project||stores[l.id])return;if(marketMode)return openShop(l);if(!Number.isSafeInteger(floors)||floors<1||balance<cost(floors))return;
 projects[l.id]=l.project={n:floors,ms:stepMs,start:Date.now()};
 try{localStorage.setItem(projectsKey,JSON.stringify(projects))}catch{saved=false}
 model(l);
 zoom=Math.min(2.15,14/Math.min(floors,10));angle=.52;
 const offset=Math.min(6,innerWidth/innerHeight*2.9);
 cx=l.X-offset*Math.cos(angle)-3*Math.sin(angle);
 cz=l.Z+offset*Math.sin(angle)-3*Math.cos(angle);
 refresh()
}
for(const l of lots){
 if(owned.includes(l.id)&&stores[l.id]){mountShop(l);continue}
 const p=projects[l.id];
 if(owned.includes(l.id)&&p&&Number.isSafeInteger(p.n)&&p.n>0&&Number.isFinite(p.start)){l.project=p;model(l);progress(l,Date.now())}
}

for(const s of Object.values(stores))if(!s.next){s.next=Date.now()+4000;shopSave()}
window.onresize=resize;resize();refresh();document.addEventListener("visibilitychange",refresh);
function openLot(l){
 marketMode=false;item=0;$('info').scrollTop=0;chosen=0;confirming=false;sel=l;draw();$('info').hidden=!l;$('hint').hidden=!!l;if(!l)return;
 const mine=owned.includes(l.id),low=l.price>balance;
 $('title').textContent='Arsa '+(l.id+1)+' · '+l.area+' m²';
 if(mine){floors=balance>=cost(2)?2:1;return plan(l)}
 $('details').innerHTML='<p>'+l.zone+' · '+money(l.price)+'</p><p>'+(low?'Eksik sermaye: '+money(l.price-balance):'Alımdan sonra kalan: '+money(balance-l.price))+'</p>';
 $('buy').hidden=mine;$('buy').disabled=low;$('buy').textContent=low?'Sermaye yetersiz':'Satın al · '+money(l.price)
}
$('close').onclick=()=>openLot(null);
$('buy').onclick=()=>{
 if(!sel)return;if(owned.includes(sel.id)){if(Date.now()-lastPurchase>450)build(sel);return}if(balance<sel.price)return;
 lastPurchase=Date.now();owned.push(sel.id);try{localStorage.setItem(key,JSON.stringify(owned));saved=true}catch{saved=false}
 openLot(sel);
};
$('help').onclick=()=>{
 openLot(null);$('info').hidden=false;$('hint').hidden=true;$('buy').hidden=true;
 $('title').textContent='Mahalle turu';
 $('details').innerHTML='<p>Haritayı sürükle. İki parmakla veya + / − ile yakınlaş. ↻ ile yön değiştir.</p><p>Fiyatına dokunup arsayı incele. ₺120B = 120.000 TL. Meydana yakın arsalar daha pahalı.</p><p>Boş arsana market veya apartman kur. Markette ürün al, fiyat koy. Yüksek fiyat satışları azaltır. Market kapalıyken de stoktan satış yapar. Bankadan taksitli kredi alabilirsin. Temel 20.000 TL, her kat 40.000 TL ve 2 saat. İnşaat sayfa kapalıyken de sürer. Bitmiş binaya dokun. Her daireyi satabilir veya kiraya verebilirsin. Kiralar çevrimdışıyken de birikir.</p>'
};
$('home').onclick=()=>{cx=cz=0;angle=.52;zoom=1;openLot(null)};
$('turn').onclick=()=>{angle+=Math.PI/2;draw()};
function magnify(n){zoom=clamp(zoom*n,.72,3);draw()}
$('plus').onclick=()=>magnify(1.22);$('minus').onclick=()=>magnify(1/1.22);
canvas.onwheel=e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.0015))};
const points=new Map();let tap=false,dist=0,start;
function distance(){let [a,b]=points.values();return Math.hypot(a.x-b.x,a.y-b.y)}
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,e);tap=points.size===1;start=e;if(!tap)dist=distance()
};
canvas.onpointermove=e=>{
 const p=points.get(e.pointerId);if(!p)return;points.set(e.pointerId,e);
 if(points.size>1){let d=distance();if(dist)magnify(d/dist);dist=d;return}
 if(tap&&Math.hypot(e.x-start.x,e.y-start.y)<6)return;tap=false;
 const dx=(e.x-p.x)/scale,dy=(e.y-p.y)/scale/.793;
 cx-=dx*Math.cos(angle)+dy*Math.sin(angle);cz+=dx*Math.sin(angle)-dy*Math.cos(angle);draw()
};
canvas.onpointercancel=e=>{points.delete(e.pointerId);tap=false};
canvas.onpointerup=e=>{
 points.delete(e.pointerId);if(!tap)return;tap=false;
 const ray=new T.Raycaster();ray.setFromCamera({x:e.x/innerWidth*2-1,y:1-e.y/innerHeight*2},cam);
 const hit=ray.intersectObjects(targets.filter(o=>o.parent.visible))[0];
 openLot(lots.find(l=>Math.abs(l.sx-e.x)<22&&Math.abs(l.sy-e.y)<15)||lots.find(l=>hit&&(l.tile===hit.object||hit.object.userData.lot===l.id)))
};


resume();
window.addEventListener('pagehide',markSeen);
window.addEventListener('pageshow',e=>{if(e.persisted)resume()});
document.addEventListener('visibilitychange',()=>document.hidden?markSeen():resume());
setInterval(()=>{
 if(document.hidden)return;
 const prev=balance;updateCash();
 const paid=repay(Date.now());
 if(paid)notify('Otomatik taksit · −'+money(paid));
 if(prev!==balance&&sel&&!sel.project){
  if(stores[sel.id])shopNumbers(sel);else if(owned.includes(sel.id))quote();else openLot(sel)
 }
},1000);
setInterval(()=>{if(!document.hidden)markSeen()},15000);

setInterval(shoppers,65);

