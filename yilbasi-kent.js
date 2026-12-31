/* Komşukent şehir içi yılbaşı süsü. Sadece görüntü: çarpışma, para, kayıt ve Firebase'e dokunmaz.
   7 Ocak 2027 sonunda kendiliğinden kalkar. Kaldırmak için index.html'deki yilbasi-kent.js satırını silmek yeterli. */
(function(){try{
var BITIS=Date.UTC(2027,0,7,21);if((window.__YB_SIMDI?window.__YB_SIMDI():Date.now())>BITIS)return;
var RENK=['#ff3b4e','#ffd23f','#2ee67a','#3fb4ff','#ff7ad9'],isik=null,geo=null;
function malz(){ /* 5 ortak renk: hepsi birlikte yanıp söner, telefonu yormaz */
  if(isik)return;geo=new THREE.BoxGeometry(1,1,1);isik=RENK.map(function(c){return new THREE.MeshBasicMaterial({color:c})})}
/* aynı renkteki bütün ampuller tek parça çizilir */
function ampuller(liste,grup){
  malz();var o=new THREE.Object3D();
  for(var r=0;r<5;r++){var l=liste.filter(function(a,i){return i%5===r});if(!l.length)continue;
    var m=new THREE.InstancedMesh(geo,isik[r],l.length);
    l.forEach(function(a,i){o.position.set(a[0],a[1],a[2]);o.scale.setScalar(a[3]||.11);o.updateMatrix();m.setMatrixAt(i,o.matrix)});
    m.frustumCulled=false;grup.add(m)}
}
function sira(l,x1,y1,z1,x2,y2,z2,ara,sark,boy){ /* iki nokta arasına ampul dizisi */
  var n=Math.max(2,Math.round(Math.hypot(x2-x1,y2-y1,z2-z1)/ara));
  for(var i=0;i<=n;i++){var t=i/n;l.push([x1+(x2-x1)*t,y1+(y2-y1)*t-(sark||0)*4*t*(1-t),z1+(z2-z1)*t,boy])}
}
/* oyuncu evleri: saçağa ışık */
if(typeof hvHouse==='function'){
  var asil=hvHouse;
  hvHouse=function(own,p,g,cx,cz){var s=asil.apply(this,arguments);
    try{var l=[],z=cz+1.16,y=2.36;sira(l,cx-1.66,y,z,cx+1.66,y,z,.33,.14,.14);ampuller(l,g)}catch(e){}
    return s};
}
function yazi(w,h,metin,boy){
  var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');
  x.fillStyle='#c4142f';x.fillRect(0,0,w,h);x.strokeStyle='#ffd23f';x.lineWidth=14;x.strokeRect(7,7,w-14,h-14);
  x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';
  x.font='900 '+boy+'px Arial,sans-serif';x.fillText(metin,w/2,h/2+4,w-40);
  var t=new THREE.CanvasTexture(c);if(THREE.SRGBColorSpace)t.colorSpace=THREE.SRGBColorSpace;return t;
}
function kur(){
  malz();
  var kok=new THREE.Group();kok.name='yb-kent';scene.add(kok);
  var L=[];
  function mat2(c){return new THREE.MeshLambertMaterial({color:c})}
  function parca(g,m,x,y,z,ana){var me=new THREE.Mesh(g,m);me.position.set(x,y,z);(ana||kok).add(me);return me}
  /* 1) şehirdeki ağaçlar yılbaşı ağacı olsun: tepeye yıldız, dallara ışık (yerleri oyunun kendi kuralıyla bulunur) */
  var camlar=[];
  var trees=camlar;
  for (let gy = CO; gy < WN; gy++) for (let gx = CO; gx < WN; gx++) {
    if (isRoad(gx, gy) || isRoad(gx - 1, gy) || isRoad(gx, gy - 1) || isRoad(gx + 1, gy) || isRoad(gx, gy + 1) || (gx * 7 + gy * 13) % 9) continue;
    if (BUILD.some(b => gx >= b.x - 1 && gx <= b.x + b.w && gy >= b.y - 1 && gy <= b.y + b.h + 1)) continue;
    if (PLOTS.some(p => gx >= p.x - 1 && gx <= p.x + p.w && gy >= p.y - 1 && gy <= p.y + p.h)) continue;
    trees.push([gx + 0.5, gy + 0.5]);
  }
  camlar.forEach(function(c,k){for(var i=0;i<12;i++){var h=-.62+(i%5)*.31,r=Math.sqrt(1-h*h*.8),a=i*2.4+k;L.push([c[0]+Math.cos(a)*r,1.85+h,c[1]+Math.sin(a)*r,.13])}});
  var yi=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.27),new THREE.MeshBasicMaterial({color:'#ffe14d'}),camlar.length),o=new THREE.Object3D();
  camlar.forEach(function(c,i){o.position.set(c[0],3.12,c[1]);o.updateMatrix();yi.setMatrixAt(i,o.matrix)});yi.frustumCulled=false;kok.add(yi);
  /* 2) sokak lambaları: ışık halkası */
  for(var k=CO;k<=WN-RW;k+=BLK)for(var i=CO;i<WN;i++)if(bmod(i)===8)[[i,k+RW+.25],[k+RW+.25,i]].forEach(function(q){
    for(var j=0;j<6;j++){var a=j*1.047;L.push([q[0]+Math.cos(a)*.24,2.02-(j%2)*.14,q[1]+Math.sin(a)*.24,.09])}});
  /* 3) şehir binaları: ön yüze sarkan ışık dizisi */
  BUILD.forEach(function(b){if(b.open||!b.H||b.yo)return;var z=b.y+b.h+.12,y=Math.max(1.6,b.H-.3);
    for(var x=b.x+.2;x<b.x+b.w-.4;x+=1.6)sira(L,x,y,z,Math.min(x+1.6,b.x+b.w-.2),y,z,.27,.22,.13)});
  /* 4) yolların üstüne pankart */
  var direk=mat2('#8a1c2b'),bez=[yazi(512,112,'✨ MUTLU YILLAR 2027 ✨',54),yazi(512,112,'🎄 HOŞ GELDİN 2027 🎄',54)],say=0;
  var dg=new THREE.BoxGeometry(.14,4,.14),pg=new THREE.PlaneGeometry(2.3,.55);
  for(var ky=CO;ky+BLK<=WN;ky+=BLK)for(var kx=CO;kx+BLK<=WN;kx+=BLK){
    if(((kx-CO)/BLK+(ky-CO)/BLK)%2)continue;
    var px=kx+RW+5.5,z1=ky-.2,z2=ky+RW+.2;          /* doğu-batı yolunun üstünden geçer */
    parca(dg,direk,px,2,z1);parca(dg,direk,px,2,z2);
    var bm=new THREE.MeshBasicMaterial({map:bez[say++%2]});
    var p1=parca(pg,bm,px+.02,3.6,ky+RW/2);p1.rotation.y=Math.PI/2;var p2=parca(pg,bm,px-.02,3.6,ky+RW/2);p2.rotation.y=-Math.PI/2;
    sira(L,px,4,z1,px,4,z2,.24,.08,.13);
  }
  /* 5) belediye önünde büyük ağaç ve 2027 tabelası */
  var B=BMAP.belediye,ax=B.x-.9,az=B.y+B.h+.9;
  parca(new THREE.CylinderGeometry(.22,.28,.9,8),mat2('#6b4423'),ax,.45,az);
  [[1.45,1.7,1.5],[1.15,1.5,2.5],[.82,1.3,3.45],[.5,1.1,4.3]].forEach(function(t){parca(new THREE.ConeGeometry(t[0],t[1],10),mat2('#1f7a3d'),ax,t[2],az);
    for(var i=0;i<14;i++){var a=i/14*6.283,y=t[2]-t[1]/2+.12+(i%3)*.16,r=t[0]*(t[2]+t[1]/2-y)/t[1]+.04;L.push([ax+Math.cos(a)*r,y,az+Math.sin(a)*r,.15])}});
  parca(new THREE.OctahedronGeometry(.42),new THREE.MeshBasicMaterial({color:'#ffe14d'}),ax,5.1,az);
  [['#e63950',.55,.5],['#3a7bff',-.6,.4],['#2ecc71',.05,.85]].forEach(function(h){var hx=ax+h[1]*1.6,hz=az+1.1+h[2]*.4;
    parca(new THREE.BoxGeometry(.5,.45,.5),mat2(h[0]),hx,.23,hz);parca(new THREE.BoxGeometry(.53,.47,.1),mat2('#ffd23f'),hx,.23,hz);parca(new THREE.BoxGeometry(.1,.48,.53),mat2('#ffd23f'),hx,.23,hz)});
  var tx=B.x+B.w/2,tz=B.y+B.h+2.2;
  parca(dg,direk,tx-2.1,1.5,tz).scale.y=.75;parca(dg,direk,tx+2.1,1.5,tz).scale.y=.75;
  parca(new THREE.PlaneGeometry(4.2,1.3),new THREE.MeshBasicMaterial({map:yazi(512,160,'2027',130),side:THREE.DoubleSide}),tx,3.4,tz);
  sira(L,tx-2.1,4.12,tz+.05,tx+2.1,4.12,tz+.05,.27,0,.14);sira(L,tx-2.1,2.68,tz+.05,tx+2.1,2.68,tz+.05,.27,0,.14);
  ampuller(L,kok);
  return kok;
}
var kok=null,adim=0;
var saat=setInterval(function(){try{
  if((window.__YB_SIMDI?window.__YB_SIMDI():Date.now())>BITIS){if(kok)scene.remove(kok);if(isik)isik.forEach(function(m){m.visible=false});clearInterval(saat);return}
  if(!kok){if(typeof scene==='undefined'||!scene||!scene.getObjectByProperty('isInstancedMesh',true)||!plotGroup)return;kok=kur();return}
  if(isik){adim++;for(var i=0;i<5;i++)isik[i].color.set(RENK[(i+adim)%5])}
}catch(e){console.warn('yb-kent',e);clearInterval(saat)}},700);
}catch(e){console.warn('yb-kent',e)}})();
