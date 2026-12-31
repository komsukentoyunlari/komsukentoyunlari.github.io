/* Oyunların içine yılbaşı ağaçları. Sadece görüntü: kayıt, para ve çarpışmaya dokunmaz.
   7 Ocak 2027 sonunda kendiliğinden kalkar. Sayfanın başında (three.js'ten önce) durmalı. */
(function(){try{
var BITIS=Date.UTC(2027,0,7,21);if(Date.now()>BITIS)return;
var oyun=(document.currentScript&&document.currentScript.dataset.oyun)||'',sahneler=[];
if(!window.__THREE_DEVTOOLS__)window.__THREE_DEVTOOLS__=new EventTarget();
window.__THREE_DEVTOOLS__.addEventListener('observe',function(e){if(e.detail&&e.detail.isScene&&sahneler.length<12)sahneler.push(e.detail)});
var RENK=['#ff3b4e','#ffd23f','#2ee67a','#3fb4ff','#ff7ad9'],isik,kutu,malzemeler={},T,lin=oyun==='sahil'||oyun==='kafe'||oyun==='ciftlik';
function renk(h){var c=new T.Color(h);if(lin)c.convertSRGBToLinear();return c}
function mat(h){return malzemeler[h]||(malzemeler[h]=new T.MeshLambertMaterial({color:renk(h)}))}
function hazirla(){if(isik)return;kutu=new T.BoxGeometry(1,1,1);isik=RENK.map(function(c){return new T.MeshBasicMaterial({color:renk(c)})})}
function koy(g,m,x,y,z,ana){var o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;ana.add(o);return o}
function ampuller(l,ana,boy){
  var o=new T.Object3D();
  for(var r=0;r<5;r++){var p=l.filter(function(a,i){return i%5===r});if(!p.length)continue;
    var m=new T.InstancedMesh(kutu,isik[r],p.length);
    p.forEach(function(a,i){o.position.set(a[0],a[1],a[2]);o.scale.setScalar(boy);o.updateMatrix();m.setMatrixAt(i,o.matrix)});
    m.frustumCulled=false;ana.add(m)}
}
var sablon=null;
function agacSablon(){ /* 1 birim boyunda süslü çam; her yere ölçeklenerek kopyalanır */
  var g=new T.Group(),L=[];
  koy(new T.CylinderGeometry(.05,.06,.18,7),mat('#6b4423'),0,.09,0,g);
  [[.34,.34,.3],[.27,.3,.48],[.2,.27,.65],[.13,.23,.8]].forEach(function(t,k){
    koy(new T.ConeGeometry(t[0],t[1],10),mat('#1f8a45'),0,t[2],0,g);
    var n=11-k*2;for(var i=0;i<n;i++){var a=i/n*6.283+k,y=t[2]-t[1]/2+.04+(i%2)*.05,r=t[0]*(t[2]+t[1]/2-y)/t[1]+.012;L.push([Math.cos(a)*r,y,Math.sin(a)*r])}});
  koy(new T.OctahedronGeometry(.085),new T.MeshBasicMaterial({color:renk('#ffe14d')}),0,.98,0,g);
  ampuller(L,g,.045);return g;
}
function agac(ana,x,y,z,boy,hediye){
  sablon=sablon||agacSablon();var g=sablon.clone(true);g.position.set(x,y,z);g.scale.setScalar(boy);g.rotation.y=x+z;ana.add(g);
  if(hediye)[['#e63950',.34,.16,.13],['#3a7bff',-.3,.26,.11],['#ffb02e',.02,.4,.1]].forEach(function(h){
    var x2=h[1],z2=h[2],s=h[3];
    koy(kutu,mat(h[0]),x2,s/2,z2,g).scale.setScalar(s);koy(kutu,mat('#fff1b8'),x2,s/2,z2,g).scale.set(s*1.06,s*1.04,s*.2);koy(kutu,mat('#fff1b8'),x2,s/2,z2,g).scale.set(s*.2,s*1.06,s*1.04)});
  return g;
}
function dizi(l,a,b,ara,sark){var n=Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])/ara));
  for(var i=0;i<=n;i++){var t=i/n;l.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-sark*Math.abs(Math.sin(t*Math.PI*Math.max(1,Math.round(n/9)))),a[2]+(b[2]-a[2])*t])}}
function tabela(ana,x,y,z,en,boy){
  var c=document.createElement('canvas');c.width=512;c.height=Math.round(512*boy/en);var k=c.getContext('2d'),h=c.height;
  k.fillStyle='#c4142f';k.fillRect(0,0,512,h);k.strokeStyle='#ffd23f';k.lineWidth=12;k.strokeRect(6,6,500,h-12);
  k.fillStyle='#fff';k.textAlign='center';k.textBaseline='middle';k.font='900 '+Math.round(h*.5)+'px Arial,sans-serif';k.fillText('MUTLU YILLAR 2027',256,h/2+3,470);
  var t=new T.CanvasTexture(c);koy(new T.PlaneGeometry(en,boy),new T.MeshBasicMaterial({map:t}),x,y,z,ana).castShadow=false;
}
/* Patron: şehrin kenarlarına tabelalar, çimlere dev 2027, sahile ışık, kardan adam. Yazılar oyunun bakış açısına dönük (45°). */
function yazi2027(w,h,metin,zemin){
  var c=document.createElement('canvas');c.width=w;c.height=h;var k=c.getContext('2d');
  k.textAlign='center';k.textBaseline='middle';k.lineJoin='round';
  if(zemin){k.fillStyle=zemin;k.fillRect(0,0,w,h);k.strokeStyle='#ffd23f';k.lineWidth=18;k.strokeRect(9,9,w-18,h-18)}
  var y=h/2,p=Math.round(h*(metin.length>6?.46:.8));k.font='900 '+p+'px Arial,sans-serif';
  if(!zemin){k.strokeStyle='#ffd23f';k.lineWidth=p*.2;k.strokeText(metin,w/2,y,w-40);k.strokeStyle='#8a0f22';k.lineWidth=p*.09;k.strokeText(metin,w/2,y,w-40)}
  k.fillStyle=zemin?'#fff':'#e8233f';k.fillText(metin,w/2,y,w-40);
  var t=new T.CanvasTexture(c);t.anisotropy=8;return new T.MeshBasicMaterial({map:t,transparent:true});
}
function patronEk(g,s){
  var L=[],ACI=Math.PI/4,sx=Math.cos(ACI),sz=-Math.sin(ACI);
  /* dev yer yazıları: altında kalan ağaç ve çalılar küçültülür (7 Ocak'tan sonra kendiliğinden geri gelir) */
  var YER=[[0,57,34,11,'2027'],[-70,6,26,8.5,'2027'],[70,-4,26,8.5,'2027']],M=new T.Matrix4(),v=new T.Vector3(),sifir=new T.Vector3(1e-4,1e-4,1e-4),q=new T.Quaternion(),olc=new T.Vector3();
  s.updateMatrixWorld(true);
  s.traverse(function(o){if(!o.isInstancedMesh)return;var degisti=false;
    for(var i=0;i<o.count;i++){o.getMatrixAt(i,M);M.premultiply(o.matrixWorld);v.setFromMatrixPosition(M);
      for(var j=0;j<YER.length;j++){var y=YER[j],dx=v.x-y[0],dz=v.z-y[1],u=dx*sx+dz*sz,w=-dx*sz+dz*sx;
        if(v.y<8&&Math.abs(u)<y[2]/2+1&&Math.abs(w)<y[3]/2+2.5){o.getMatrixAt(i,M);M.decompose(v,q,olc);if(Math.max(olc.x,olc.z)<6){M.compose(v,q,sifir);o.setMatrixAt(i,M);degisti=true}break}}}
    if(degisti)o.instanceMatrix.needsUpdate=true});
  YER.forEach(function(y){
    var d=new T.Group();d.position.set(y[0],.35,y[1]);d.rotation.y=ACI;g.add(d);
    var yz=new T.Mesh(new T.PlaneGeometry(y[2],y[3]),yazi2027(1024,Math.round(1024*y[3]/y[2]),y[4]));yz.rotation.x=-Math.PI/2;d.add(yz);
    var a=y[2]/2+.8,b=y[3]/2+.8,l=[];dizi(l,[-a,.2,-b],[a,.2,-b],1.7,0);dizi(l,[a,.2,-b],[a,.2,b],1.7,0);dizi(l,[a,.2,b],[-a,.2,b],1.7,0);dizi(l,[-a,.2,b],[-a,.2,-b],1.7,0);ampuller(l,d,.7)});
  /* ayaklı tabelalar */
  [[-44,56,'MUTLU YILLAR'],[40,54,'HOŞ GELDİN 2027'],[-66,34,'2027'],[66,30,'MUTLU YILLAR'],[-64,-30,'HOŞ GELDİN 2027'],[64,-34,'2027']].forEach(function(p){
    var d=new T.Group();d.position.set(p[0],0,p[1]);d.rotation.y=ACI;g.add(d);
    [-5.2,5.2].forEach(function(x){koy(new T.CylinderGeometry(.28,.28,5,8),mat('#6b4423'),x,2.5,-.2,d)});
    koy(new T.PlaneGeometry(12,4),yazi2027(768,256,p[2],'#c4142f'),0,6,0,d).castShadow=false;
    var l=[];dizi(l,[-6.1,8.15,.1],[6.1,8.15,.1],1,0);dizi(l,[-6.1,3.85,.1],[6.1,3.85,.1],1,0);dizi(l,[-6.15,3.85,.1],[-6.15,8.15,.1],1,0);dizi(l,[6.15,3.85,.1],[6.15,8.15,.1],1,0);ampuller(l,d,.42)});
  /* sahil boyunca ışık zinciri */
  for(var x=-60;x<60;x+=10){koy(new T.CylinderGeometry(.14,.14,3.4,6),mat('#7a1530'),x,1.7,-44.3,g);dizi(L,[x,3.4,-44.3],[x+10,3.4,-44.3],.9,.7)}
  koy(new T.CylinderGeometry(.14,.14,3.4,6),mat('#7a1530'),60,1.7,-44.3,g);ampuller(L,g,.42);
  /* kardan adamlar */
  [[-20,47],[22,46],[-57,20],[57,-14],[-55,-40],[53,44]].forEach(function(p){
    var d=new T.Group();d.position.set(p[0],0,p[1]);d.rotation.y=ACI;d.scale.setScalar(1.5);g.add(d);
    [[1,.85],[.7,2.2],[.48,3.2]].forEach(function(b){koy(new T.SphereGeometry(b[0],12,10),mat('#ffffff'),0,b[1],0,d)});
    koy(new T.ConeGeometry(.12,.55,8),mat('#ff8a1f'),0,3.2,.65,d).rotation.x=Math.PI/2;
    [-.17,.17].forEach(function(x){koy(new T.SphereGeometry(.07,6,6),mat('#1b1b1b'),x,3.38,.43,d)});
    koy(new T.CylinderGeometry(.55,.55,.2,12),mat('#e8233f'),0,2.75,0,d);
    koy(new T.CylinderGeometry(.34,.34,.55,10),mat('#1d2a44'),0,3.85,0,d);koy(new T.CylinderGeometry(.55,.55,.09,10),mat('#1d2a44'),0,3.6,0,d)});
  /* kenarlara daha çok süslü çam */
  [[-58,-18,3.8],[-58,44,4.4,1],[-46,44,3.4],[-32,62,4],[-10,45,3.2],[10,45,3.2],[26,62,4],[48,60,4.6,1],[58,44,3.6],[58,-24,3.8],[56,2,3.2],[-56,-6,3.2]].forEach(function(p){agac(g,p[0],0,p[1],p[2],p[3])});
}
var OYUNLAR={
  tasdevri:function(g){[[-1.55,-.85,.62,1],[1.2,1.75,.55,1],[-.75,2.15,.45],[2.05,-1.65,.55],[-2.3,1.1,.5],[.9,-2.25,.5]].forEach(function(p){agac(g,p[0],0,p[1],p[2],p[3])})},
  ciftlik:function(g){[[-6.5,5.6,1.9,1],[-2.7,4.4,1.8,1],[-6.8,-2,2.2],[7,-2.8,2],[7.6,5,2.2],[-4,8.5,2],[-8,10,3],[12,9,2.6],[-9,-7,2.6],[14,0,2.4],[-20,4,2.8],[22,-4,2.8]].forEach(function(p){agac(g,p[0],0,p[1],p[2],p[3])})},
  kafe:function(g){
    [[-13.7,-1.1,2.3,1],[3.7,-1.1,2.1,1],[3.6,-12.6,2.4,1],[12,-1.2,2.2],[12,-13,2.2]].forEach(function(p){agac(g,p[0],0,p[1],p[2],p[3])});
    var l=[];dizi(l,[-14.6,3.25,-13.75],[4.7,3.25,-13.75],.45,.28);dizi(l,[-14.55,3.25,-13.7],[-14.55,3.25,-.4],.45,.28);
    ampuller(l,g,.11);tabela(g,-.9,3.75,-13.68,4.6,.8);
  },
  patron:function(g,s){
    patronEk(g,s);
    [[-27,-21],[12,-22],[-11,19],[28,18]].forEach(function(p){agac(g,p[0],0,p[1],5.2,1)});
    [[-56,-30],[-57,6],[56,-26],[57,10],[-30,50],[8,50],[38,50]].forEach(function(p){agac(g,p[0],0,p[1],4.4)});
    /* parktaki ağaçlara ışık */
    var L=[],M=new T.Matrix4(),v=new T.Vector3();s.updateMatrixWorld(true);
    s.traverse(function(o){var q=o.isInstancedMesh&&o.geometry;if(!q||q.type!=='IcosahedronGeometry'||L.length>1400)return;q.computeBoundingBox();
      if(Math.abs(q.boundingBox.max.y-.85)>.05)return;
      for(var i=0;i<o.count&&L.length<1400;i++){o.getMatrixAt(i,M);M.premultiply(o.matrixWorld);v.setFromMatrixPosition(M);var sx=Math.hypot(M.elements[0],M.elements[1],M.elements[2]);
        if(v.y>.3&&v.y<6&&sx>.3&&Math.abs(v.x)<62&&Math.abs(v.z)<55&&(i%2===0))for(var j=0;j<3;j++){var a=j*2.1+i;L.push([v.x+Math.cos(a)*sx*.8,v.y+(j-1)*sx*.35,v.z+Math.sin(a)*sx*.8])}}});
    ampuller(L,g,.3);
  },
  sahil:function(g,s){
    var dunya=s.children.filter(function(c){return c.isGroup&&c.children.length>=3&&c.children.every(function(d){return d.isGroup&&d.children.length>4})})[0];
    if(!dunya)return false;
    dunya.children.forEach(function(parca){
      agac(parca,6.2,0,6,3,1);agac(parca,6.4,0,-6,2.4);
      var l=[];dizi(l,[4.35,4.1,-6],[4.35,4.1,6],.7,.45);ampuller(l,parca,.17)});
  }
};
var bitti=null,adim=0;
setInterval(function(){try{
  if(!window.THREE||Date.now()>BITIS)return;T=window.THREE;
  if(isik){adim++;for(var i=0;i<5;i++)isik[i].color.copy(renk(RENK[(i+adim)%5]))}
  if(bitti||!OYUNLAR[oyun])return;
  var s=sahneler.filter(function(x){return x.children.length>8})[0];if(!s)return;
  hazirla();var g=new T.Group();g.name='yb3d';
  if(OYUNLAR[oyun](g,s)===false)return;
  s.add(g);bitti=g;
}catch(e){console.warn('yb3d',e);bitti=true}},700);
}catch(e){console.warn('yb3d',e)}})();
