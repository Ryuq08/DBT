(function(){var h=document.querySelector(".top");function f(){h.classList.toggle("scrolled",scrollY>40);}addEventListener("scroll",f,{passive:true});f();})();
(function(){
var fb=document.getElementById('fb'),note=document.getElementById('gl-note');
function fail(msg){ // show a still image and the reason instead of an empty hero
  if(fb&&window.INHALER_FRONT){fb.src=window.INHALER_FRONT;fb.hidden=false;}
  if(note){note.textContent='3D view unavailable: '+msg;note.hidden=false;}
}
if(typeof THREE==='undefined'){fail('three.min.js did not load. Keep it in the same folder as index.html.');return;}
var canvas=document.getElementById('c');
var renderer;
try{renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:true});}catch(e){fail('WebGL is turned off or not supported (try enabling hardware acceleration in your browser).');return;}
canvas.addEventListener('webglcontextlost',function(e){e.preventDefault();fail('the graphics context was lost. Reload the page.');});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.shadowMap.enabled=true;
var scene=new THREE.Scene();
var cam=new THREE.PerspectiveCamera(32,1,.1,100);

scene.add(new THREE.HemisphereLight(0xffffff,0x9db8b0,.62));
var key=new THREE.DirectionalLight(0xffffff,.75);key.position.set(3,12,6);key.castShadow=true;
key.shadow.mapSize.set(1024,1024);var sc=key.shadow.camera;sc.left=-8;sc.right=8;sc.top=8;sc.bottom=-8;
scene.add(key);
var rim=new THREE.DirectionalLight(0xcffaf0,.3);rim.position.set(-6,3,-5);scene.add(rim);
var fill=new THREE.PointLight(0xffffff,.22);fill.position.set(0,2,8);scene.add(fill);

var HH=4.1,CR=.2,i,an; // CR = corner radius: smaller means a squarer, sharper edge
var phys={color:0xf3f6f5,roughness:.28,metalness:0,clearcoat:.8,clearcoatRoughness:.18,side:THREE.DoubleSide};
var mat=new THREE.MeshPhysicalMaterial(phys);          // printed side (gets the photo texture)
var white=new THREE.MeshPhysicalMaterial(phys);        // plain white ends
var side=new THREE.CylinderGeometry(1,1,2*(HH-CR),160,1,true);
var uvs=side.attributes.uv,v0=CR/(2*HH);
for(i=0;i<uvs.count;i++)uvs.setY(i,v0+uvs.getY(i)*(1-2*v0)); // keep the texture height aligned with the bottle
uvs.needsUpdate=true;
var topPts=[],botPts=[new THREE.Vector2(0,-HH)];
for(i=0;i<=10;i++){an=Math.PI/2*i/10;topPts.push(new THREE.Vector2(1-CR+CR*Math.cos(an),HH-CR+CR*Math.sin(an)));}
topPts.push(new THREE.Vector2(0,HH));
for(i=0;i<=10;i++){an=Math.PI/2*i/10;botPts.push(new THREE.Vector2(1-CR+CR*Math.sin(an),-HH+CR-CR*Math.cos(an)));}
botPts.splice(1,0,new THREE.Vector2(.0001,-HH));
var body=new THREE.Mesh(side,mat);body.castShadow=true;
var capTop=new THREE.Mesh(new THREE.LatheGeometry(topPts,160),white);capTop.castShadow=true;
var capBot=new THREE.Mesh(new THREE.LatheGeometry(botPts,160),white);capBot.castShadow=true;
var texImg=new Image();
texImg.onload=function(){
  var tex=new THREE.Texture(texImg);tex.wrapS=THREE.RepeatWrapping;tex.offset.x=.5; // logo faces the camera at start
  tex.encoding=THREE.sRGBEncoding;tex.anisotropy=renderer.capabilities.getMaxAnisotropy();tex.needsUpdate=true;
  mat.map=tex;mat.needsUpdate=true;
};
texImg.src=window.INHALER_TEX;
var model=new THREE.Group();model.add(body,capTop,capBot);

var pivot=new THREE.Group();pivot.add(model);scene.add(pivot);

var floor=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:.22}));
floor.rotation.x=-Math.PI/2;floor.position.y=-4.12;floor.receiveShadow=true;scene.add(floor);

var HOME={yaw:0,pitch:.04,zoom:1};
var zoom=1,tZoom=1,q=new THREE.Quaternion(),tq=new THREE.Quaternion(),dq=new THREE.Quaternion(),E=new THREE.Euler(),AX=new THREE.Vector3(0,1,0);
tq.setFromEuler(E.set(HOME.pitch,HOME.yaw,0));q.copy(tq);
var auto=true,drag=false,lx=0,ly=0;

function resize(){
  var w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||Math.round(innerHeight*.7);renderer.setSize(w,h,false);cam.aspect=w/h;
  var t=Math.tan(cam.fov*Math.PI/360),d=Math.max(4.75/t,1.7/(t*cam.aspect));
  cam.userData.d=d;cam.updateProjectionMatrix();
}
addEventListener('resize',resize);resize();

canvas.addEventListener('pointerdown',function(e){drag=true;lx=e.clientX;ly=e.clientY;canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',function(e){
  if(!drag)return;tq.premultiply(dq.setFromEuler(E.set((e.clientY-ly)*.009,(e.clientX-lx)*.009,0)));lx=e.clientX;ly=e.clientY;
});
function up(){drag=false;}
canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
canvas.addEventListener('wheel',function(e){if(!e.ctrlKey)return;e.preventDefault();tZoom=Math.max(.45,Math.min(2.2,tZoom*(e.deltaY>0?.92:1.09)));},{passive:false});
canvas.addEventListener('dblclick',function(){view(HOME.yaw,HOME.pitch);});

var autoBtn=document.getElementById('auto');
function setAuto(v){auto=v;autoBtn.setAttribute('aria-pressed',String(v));}
autoBtn.onclick=function(){setAuto(!auto);};
function view(y,p){setAuto(false);tq.setFromEuler(E.set(p,y,0));tZoom=1;}
function nearest(t){return t;}
document.getElementById('front').onclick=function(){view(nearest(0),0);};
document.getElementById('top').onclick=function(){view(nearest(0),1.35);};

var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce)setAuto(false);
var last=performance.now(),lastSy=scrollY;
function loop(now){
  var dt=Math.min((now-last)/1000,.05);last=now;
  var ds=scrollY-lastSy;lastSy=scrollY;if(ds&&!reduce)tq.premultiply(dq.setFromAxisAngle(AX,ds*.005));
  if(auto&&!drag)tq.premultiply(dq.setFromAxisAngle(AX,dt*.35));
  tq.normalize();q.slerp(tq,.14);zoom+=(tZoom-zoom)*.12;
  pivot.quaternion.copy(q);
  pivot.position.y=reduce?0:Math.sin(now/1000*1.3)*.13; // gentle idle bob for the 3D model
  var d=cam.userData.d/zoom;cam.position.set(0,0,d);cam.lookAt(0,0,0);
  renderer.render(scene,cam);if(note&&!note.hidden)note.hidden=true;requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
})();

(function(){
document.documentElement.classList.add('js');
var rv=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  rv.forEach(function(el){io.observe(el);});
}else rv.forEach(function(el){el.classList.add('in');});
var prog=document.getElementById('prog'),mq=document.getElementById('mq');
function tick(){
  var h=document.documentElement.scrollHeight-innerHeight;
  prog.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')';
  if(mq){var lim=Math.max(0,mq.scrollWidth-innerWidth);mq.style.transform='translateX('+Math.max(-lim,-scrollY*.4)+'px)';}
}
addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);tick();
})();

(function(){var s=document.querySelector('.showcase');if(!s)return;
if(!('IntersectionObserver' in window)){s.classList.add('show');return;}
new IntersectionObserver(function(es){es.forEach(function(e){
if(e.isIntersecting){s.classList.add('show');}
else if(e.boundingClientRect.top>0||e.intersectionRatio===0){s.classList.remove('show');}
});},{threshold:.25}).observe(s);})();

/* scroll-linked float: the bottle and splash drift and tilt as the section moves through the screen */
(function(){
var s=document.querySelector('.showcase');if(!s)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var cur=0,target=0,raf=0;
function calc(){var r=s.getBoundingClientRect();target=Math.max(-1.2,Math.min(1.2,(r.top+r.height/2-innerHeight/2)/innerHeight));}
function step(){
  cur+=(target-cur)*.12;
  s.style.setProperty('--sy',(-cur*90).toFixed(1)+'px');   // bottle: 90px of drift
  s.style.setProperty('--sr',(cur*7).toFixed(2)+'deg');    // bottle: 7deg of tilt
  s.style.setProperty('--sy2',(cur*50).toFixed(1)+'px');   // splash drifts the other way
  raf=Math.abs(target-cur)>.001?requestAnimationFrame(step):0;
}
function onScroll(){calc();if(!raf)raf=requestAnimationFrame(step);}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
})();
