// Block-world kit: renderer, original block characters, and reusable sets.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const W=1080,H=1920,tl=window.TL;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.setPixelRatio(1);document.body.appendChild(R.domElement);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.shadowMap.autoUpdate=false;
const S=new T.Scene();S.fog=new T.FogExp2(0x2a4668,.008);
const cam=new T.PerspectiveCamera(45,W/H,.1,600);
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)},mix=(a,b,p)=>a+(b-a)*p;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const mats={};const M=(c,basic)=>mats[c+(basic?'b':'')]??=basic?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c});
const geo={};
function box(p,x,y,z,w,h,d,c,o={}){ // centre x, BASE y, centre z
  const r=o.r??0,k=[w,h,d,r].map(v=>v.toFixed(3)).join();
  const g=geo[k]??=r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d);
  const m=new T.Mesh(g,typeof c==='number'?M(c,o.b):c);m.position.set(x,y+h/2,z);m.castShadow=!o.b&&!o.ns;m.receiveShadow=!o.b;p.add(m);return m}
const shade=(c,k)=>new T.Color(c).multiplyScalar(k).getHex();
// ---- block person (original design): big cube head, hoodie, short legs
function person(o){
  const g=new T.Group(),r=.09;
  box(g,-.5,0,0,.92,1.6,.95,o.leg,{r});box(g,.5,0,0,.92,1.6,.95,o.leg,{r});
  const legs=g.children.slice();
  box(g,0,1.55,0,2,1.95,1.05,o.top,{r});
  if(o.pocket){box(g,0,1.75,.5,1.2,.65,.12,shade(o.top,.78),{r:.04});box(g,-.22,2.75,.53,.08,.6,.06,0xf4efe4);box(g,.22,2.75,.53,.08,.6,.06,0xf4efe4)}
  const head=new T.Group();head.position.y=3.55;g.add(head);
  box(head,0,0,0,1.95,1.85,1.75,o.skin,{r:.12});
  if(o.hair){box(head,0,1.5,-.05,2.12,.55,1.95,o.hair,{r:.08});box(head,0,.55,-.72,2.12,1.2,.6,o.hair,{r:.08});box(head,-.55,1.22,.82,.9,.4,.3,o.hair,{r:.06});box(head,.35,1.35,.82,.6,.3,.3,o.hair,{r:.06})}
  const f={};
  if(o.face){f.eL=box(head,-.45,.72,.88,.3,.46,.06,0x18141c,{b:1});f.eR=box(head,.45,.72,.88,.3,.46,.06,0x18141c,{b:1});
    f.gL=box(head,-.39,1,.92,.1,.12,.03,0xffffff,{b:1});f.gR=box(head,.51,1,.92,.1,.12,.03,0xffffff,{b:1});
    f.bL=box(head,-.45,1.24,.89,.44,.1,.06,o.hair);f.bR=box(head,.45,1.24,.89,.44,.1,.06,o.hair);f.m=box(head,0,.34,.88,.42,.1,.05,0x6b2a2a,{b:1})}
  else{f.eL=box(head,-.42,.85,.88,.24,.24,.06,0xf6fbff,{b:1});f.eR=box(head,.42,.85,.88,.24,.24,.06,0xf6fbff,{b:1})}
  const arm=s=>{const a=new T.Group();a.position.set(s*1.42,3.3,0);g.add(a);box(a,0,-1.55,0,.8,1.7,.9,o.top,{r});box(a,0,-2.05,0,.74,.55,.84,o.skin,{r:.08});return a};
  const aL=arm(-1),aR=arm(1);
  return{g,head,aL,aR,legs,f}}
const HERO={leg:0x2f4a86,top:0xe8702a,skin:0xf0bd8c,hair:0x5a3320,face:1,pocket:1},SHADE={leg:0x14141c,top:0x1a1a24,skin:0x20202b};
const waveArm=(q,t,sp=5.2,a=1)=>{q.aR.rotation.z=.08+a*(2.62+.34*Math.sin(t*sp))};
function handset(q){const h=new T.Group();box(h,0,-.75,0,.34,1.5,.32,0xe9e2cd,{r:.08});box(h,0,-.85,.18,.42,.42,.4,0xe9e2cd,{r:.08});box(h,0,.45,.18,.42,.42,.4,0xe9e2cd,{r:.08});return h}
function onPhone(q){q.aR.rotation.set(0,0,2.55);q.aR.position.x=1.5;const h=handset();h.position.set(1.18,.85,.35);q.head.add(h);q.aR.rotation.x=-.25;return h}
// ---- house
function house(){
  const g=new T.Group(),w=[0x9a6238,0x8d5832,0xa56b3e],h={g};let n=0;
  const row=(x0,x1,y,z=0)=>box(g,(x0+x1)/2,y,z,x1-x0-.04,.94,1,w[n++%3],{r:.05});
  for(let y=1;y<9;y++){const win=y>=3&&y<7,door=y<7;let s=[[-8,8]];
    if(win)s=[[-8,-6.3],[-2.2,2],[5,8]];else if(door)s=[[-8,2],[5,8]];s.forEach(q=>row(q[0],q[1],y))}
  const hw=y=>8.6-(y-9)*.78;
  for(let y=9;y<20;y++){const q=hw(y);if(q<.4)break;(y>=11&&y<16?[[-q,-2.6],[2.6,q]]:[[-q,q]]).forEach(s=>{if(s[1]-s[0]>.2)row(s[0],s[1],y)});
    for(const s of[-1,1])box(g,s*(q+.35),y+.1,-6,1.5,1.05,15,y%2?0x3b4a63:0x445673,{r:.05})}
  box(g,0,19.4,-6,2,1,15.2,0x3b4a63,{r:.05});
  box(g,5.4,13,-4,2,8.5,2,0x8a4a44,{r:.05});box(g,5.4,21.3,-4,2.5,.7,2.5,0x6b3834,{r:.05});
  box(g,0,0,-5.5,18,1,14,0x6d7480,{r:.05});box(g,3.5,0,2,4.4,.9,3,0x7e8692,{r:.05});box(g,3.5,0,4,3.6,.45,1.6,0x7e8692,{r:.05});
  for(const s of[-1,1])box(g,s*8,1,-6,1,8,12,0x85522e);
  box(g,3.5,1,.1,2.9,6,.6,0x3f6b57,{r:.05});box(g,3.5,4.6,.42,1.9,1.5,.12,0x355c4a);box(g,4.55,3.6,.5,.28,.28,.3,0xf2c14e,{r:.05});
  const frame=(x,y,W2,H2)=>{const c=0xe8dcc2,t=.38;box(g,x,y-t,.35,W2+t*2,t,.9,c,{r:.05});box(g,x,y+H2,.35,W2+t*2,t,.8,c,{r:.05});for(const s of[-1,1])box(g,x+s*(W2/2+t/2),y,.35,t,H2,.8,c,{r:.05});box(g,x,y,.3,.16,H2,.2,c);box(g,x,y+H2*.48,.3,W2,.16,.2,c)};
  frame(-4.25,3,4.1,4);frame(0,11,5.2,4.85);
  const room=(x,y,W2,H2,D)=>{const m=[0xffb44a,0xe08a30,0xc06a22].map(c=>new T.MeshBasicMaterial({color:c}));const base=m.map(q=>q.color.clone());
    box(g,x,y,-D,W2+3,H2,.3,m[0],{b:1});for(const s of[-1,1])box(g,x+s*(W2/2+1),y,-D/2-.3,.3,H2,D-.6,m[1],{b:1});box(g,x,y-.1,-D/2-.4,W2+2,.2,D-.6,m[2],{b:1});box(g,x,y+H2-.1,-D/2-.4,W2+2,.2,D-.6,m[2],{b:1});
    const cu=new T.MeshBasicMaterial({color:0xa02c2c}),cb=cu.color.clone();for(const s of[-1,1])box(g,x+s*(W2/2-.22),y,-.75,.55,H2,.25,cu,{b:1});
    const l=new T.PointLight(0xffa040,60,22,1.6);l.position.set(x,y+H2*.5,2.2);g.add(l);
    return v=>{m.forEach((q,i)=>q.color.copy(base[i]).multiplyScalar(v).add(new T.Color(0x0c1220).multiplyScalar(1-v)));cu.color.copy(cb).multiplyScalar(.12+.88*v);l.intensity=70*v}};
  h.down=room(-4.25,2.6,4.1,5,5);h.up=room(0,9.9,5.2,6.2,5);
  h.ghost=person(SHADE);h.ghost.g.position.set(-.55,10.1,-1.7);g.add(h.ghost.g);
  h.me=person(HERO);h.me.g.position.set(-4.5,1.55,-1.7);onPhone(h.me);g.add(h.me.g);return h}
const real=house(),mir=house();S.add(real.g);mir.g.scale.y=-1;S.add(mir.g);mir.g.traverse(o=>{o.castShadow=false;if(o.isLight)o.visible=false});
// ---- lakeside
const LAND=new T.Group();S.add(LAND);
box(LAND,0,-3,-31,240,3,78,0x3d7a45,{ns:1});
for(let i=0;i<70;i++){const x=(rnd()-.5)*90,d=1.2+rnd()*3;box(LAND,x,-2.6,7.4+rnd()*1.2,d,2.5+rnd()*.5,d,[0x4c8a4e,0x7a7f86,0x3d7a45,0x8a7650][i%4],{r:.08,ns:1})}
const TREES=new T.Group(),TM=new T.Group();S.add(TREES,TM);
function tree(x,z,s){for(const[p,m]of[[TREES,0],[TM,1]]){const g=new T.Group();g.position.set(x,0,z);g.scale.set(s,m?-s:s,s);p.add(g);
  box(g,0,0,0,1.2,3,1.2,0x6b4528,{ns:m});[[6,2.2],[4.8,2.2],[3.5,2.1],[2.1,2],[.9,1.4]].reduce((y,[w,h],i)=>{box(g,0,y,0,w,h,w,[0x2c6e4a,0x337a52,0x2c6e4a,0x3a865a,0x449466][i],{r:.08,ns:m});return y+h-.05},2.4)}}
for(let i=0;i<46;i++){const s=i%2?1:-1;tree(s*(14+rnd()*46),-4-rnd()*34,1+rnd()*.8)}for(let i=0;i<14;i++)tree((rnd()-.5)*50,-24-rnd()*14,1.5+rnd()*.7);
const water=new T.Mesh(new T.PlaneGeometry(500,300),new T.MeshBasicMaterial({color:0x12304e,transparent:true,opacity:.52}));water.rotation.x=-Math.PI/2;water.position.set(0,-.9,157);S.add(water);
const RIP=[];for(let i=0;i<60;i++){const m=box(S,(rnd()-.5)*60,-.86,12+rnd()*55,2+rnd()*5,.04,.14,new T.MeshBasicMaterial({color:0x8fc4e8,transparent:true,opacity:.22}),{b:1});RIP.push([m,rnd()*6,m.position.x])}
// sky
const sk=document.createElement('canvas');sk.width=8;sk.height=512;{const c=sk.getContext('2d'),g=c.createLinearGradient(0,0,0,512);g.addColorStop(0,'#0a1230');g.addColorStop(.55,'#1f3a66');g.addColorStop(1,'#3a6288');c.fillStyle=g;c.fillRect(0,0,8,512)}
const skyT=new T.CanvasTexture(sk);skyT.colorSpace=T.SRGBColorSpace;const black=new T.Color(0);
const SKYG=new T.Group();S.add(SKYG);
for(let i=0;i<150;i++){const a=(rnd()-.5)*2.2,y=20+rnd()*170,s=.35+rnd()*.7,m=box(SKYG,Math.sin(a)*230,y,-Math.cos(a)*230,s,s,.1,0xdfeaff,{b:1});m.material=new T.MeshBasicMaterial({color:0xdfeaff,fog:false})}
{const m=new T.MeshBasicMaterial({color:0xfff3c9,fog:false}),e=new T.MeshBasicMaterial({color:0xe6d6a0,fog:false});const d=new T.Mesh(new T.CylinderGeometry(9,9,1,8),m);d.rotation.x=Math.PI/2;d.rotation.y=Math.PI/8;d.position.set(28,92,-220);SKYG.add(d);[[-3,3,3],[3,-2,2.4],[1,4.6,1.5]].forEach(q=>box(SKYG,28+q[0],92+q[1]-q[2]/2,-219,q[2],q[2],.2,e,{b:1}))}
// fog puffs
const fc=document.createElement('canvas');fc.width=fc.height=128;{const c=fc.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(200,222,245,.55)');g.addColorStop(.5,'rgba(190,215,240,.22)');g.addColorStop(1,'rgba(190,215,240,0)');c.fillStyle=g;c.fillRect(0,0,128,128)}
const ft=new T.CanvasTexture(fc),PUFF=[];for(let i=0;i<34;i++){const m=new T.Sprite(new T.SpriteMaterial({map:ft,transparent:true,depthWrite:false,opacity:.5,fog:false}));const s=12+rnd()*14;m.scale.set(s*1.7,s*.55,1);m.position.set((rnd()-.5)*70,rnd()*2.2,9+rnd()*34);S.add(m);PUFF.push([m,m.position.x,.5+rnd()*1.1])}
// lights
const hemi=new T.HemisphereLight(0x9dc0ff,0x3a3f58,1.15);S.add(hemi);
const sun=new T.DirectionalLight(0xbcd4ff,1.9);sun.position.set(-26,44,40);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-34,right:34,top:34,bottom:-24,near:1,far:130});sun.shadow.bias=-.0008;sun.shadow.normalBias=.06;S.add(sun);S.add(sun.target);
// ---- front room (looks out over the lake)
const ROOM=new T.Group();ROOM.position.set(0,-1,74);S.add(ROOM);
{const wl=[0x7d5a44,0x755340];for(let y=0;y<17;y++)(y>=4&&y<12?[[-12,-5],[5,12]]:[[-12,12]]).forEach(s=>box(ROOM,(s[0]+s[1])/2,y,0,s[1]-s[0],.97,1,wl[y%2],{r:.04}));
 for(let i=-6;i<7;i++)box(ROOM,i*2,-1,10,1.94,1,20,i%2?0x8a5d3b:0x7f5535,{r:.04});
 const c=0xe8dcc2;for(const z of[.55,-.55]){box(ROOM,0,3.5,z,11.4,.6,.7,c,{r:.05});box(ROOM,0,11.9,z,11.4,.6,.5,c,{r:.05});for(const s of[-1,1])box(ROOM,s*5.3,4,z,.6,8,.5,c,{r:.05})}
 box(ROOM,1.2,4,0,.25,8,.25,c);box(ROOM,0,8.6,0,10,.25,.25,c);
 for(const s of[-1,1])box(ROOM,s*6.1,3.2,1.1,1.5,9.8,.5,0xb23a3a,{r:.08});
 box(ROOM,4.2,2.9,4,3.6,.4,3,0x5e3b22,{r:.05});for(const a of[-1,1])for(const b of[-1,1])box(ROOM,4.2+a*1.4,0,4+b*1.1,.35,2.9,.35,0x5e3b22);
 box(ROOM,4.2,3.3,4,.9,.3,.9,0x3c3c46,{r:.05});box(ROOM,4.2,3.5,4,.25,1.6,.25,0x3c3c46)}
const shadeM=new T.MeshBasicMaterial({color:0xffdf90}),lampS=box(ROOM,4.2,4.9,4,2,1.5,2,shadeM,{r:.12,b:1});
const lampL=new T.PointLight(0xffb560,120,30,1.5);lampL.position.set(4.2,6.2,5.8);ROOM.add(lampL);
const BACK=new T.Group();BACK.visible=false;ROOM.add(BACK);for(let y=0;y<18;y++)box(BACK,0,y,13,30,.97,1,y%2?0x7d5a44:0x6b4a39,{r:.04});box(BACK,3.4,6.5,12.4,3.4,2.6,.3,0xe8dcc2,{r:.05});box(BACK,3.4,6.8,12.2,2.8,2,.2,0x4f86a8);const hero=person(HERO);ROOM.add(hero.g);
// ---- kitchen
const KIT=new T.Group();KIT.position.set(400,0,0);S.add(KIT);
for(let y=0;y<12;y++)for(let x=-6;x<7;x++)box(KIT,x*1.5,y*1.5,-1,1.45,1.45,.4,(x+y)&1?0x4f9b95:0x5aa9a2,{r:.05,ns:1});
for(let x=-6;x<7;x++)for(let z=0;z<6;z++)box(KIT,x*1.5,-.4,z*1.5,1.46,.4,1.46,(x+z)&1?0xd9d2c0:0x7b3b3b,{ns:1});
box(KIT,-4.6,0,.6,3.2,3.4,2.6,0xd0a060,{r:.08});box(KIT,-4.6,3.4,.6,3.5,.35,2.9,0xf0ead8,{r:.06});box(KIT,-4.6,3.75,.6,1,.9,1,0xc8402f,{r:.1});
const PH=new T.Group();PH.position.set(2.3,4.1,-.55);KIT.add(PH);box(PH,0,0,0,1.7,2.7,.6,0xe9e2cd,{r:.12});box(PH,0,2,.3,1.2,.45,.25,0x4a4a50,{r:.05});for(let r=0;r<4;r++)for(let c=0;c<3;c++)box(PH,-.45+c*.45,.25+r*.4,.32,.32,.28,.14,0x8f8a7c,{r:.04});
const cordM=new T.MeshLambertMaterial({color:0xcfc7b0});let cord=null;
const kid=person(HERO);kid.g.position.set(-.7,0,1.4);const hs=onPhone(kid);KIT.add(kid.g);
const restH=handset();restH.rotation.z=Math.PI/2;restH.position.set(0,2.55,.5);PH.add(restH);
const kl=new T.PointLight(0xffc880,130,26,1.5);kl.position.set(-3,9,7);KIT.add(kl);
function setCord(){if(cord){KIT.remove(cord);cord.geometry.dispose()}const p=[],a=new T.Vector3(1.75,4.4,-.2),b=new T.Vector3(.62,3.5,1.85);for(let i=0;i<=260;i++){const u=i/260,th=u*Math.PI*2*20;p.push(new T.Vector3(mix(a.x,b.x,u)+.1*Math.cos(th),mix(a.y,b.y,u)-1.5*Math.sin(Math.PI*u)+.1*Math.sin(th),mix(a.z,b.z,u)))}cord=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),420,.035,5),cordM);KIT.add(cord)}setCord();
// ---- boarded door
const BOARDS=[],LEAF=new T.Group(),LI=new T.Group(),STAIRS=new T.Group(),FLOOR=new T.Group();LEAF.position.x=-2.5;LI.position.x=2.5;LEAF.add(LI);const DOOR=new T.Group();DOOR.add(LEAF,STAIRS,FLOOR);for(let i=-6;i<7;i++)box(FLOOR,i*2,-1,8,1.94,1,18,i%2?0x8a5d3b:0x7f5535,{r:.04});FLOOR.visible=false;DOOR.position.set(800,0,0);S.add(DOOR);
for(let y=0;y<14;y++)(y<9?[[-9,-2.7],[2.7,9]]:[[-9,9]]).forEach(s=>box(DOOR,(s[0]+s[1])/2,y,0,s[1]-s[0],.97,1,y%2?0x5a5f86:0x535880,{r:.04}));
const PANEL=box(LI,0,.32,-.1,5,8.6,.5,new T.MeshLambertMaterial({color:0x6e4630}),{r:.05}),PMAT=new T.MeshLambertMaterial({color:0x5c3926});for(const x of[-1.15,1.15]){box(LI,x,5,.2,1.7,3.1,.12,PMAT,{r:.03});box(LI,x,1,.2,1.7,3,.12,PMAT,{r:.03})}
for(const s of[-1,1])box(DOOR,s*2.75,0,.3,.6,9.3,.8,0xe8dcc2,{r:.05});box(DOOR,0,9,.3,6.1,.6,.8,0xe8dcc2,{r:.05});box(LI,1.95,4.3,.35,.4,.4,.4,0xf2c14e,{r:.08});
for(const[y,a]of[[6.9,-.13],[4.6,.1],[2.2,-.07]]){const g=new T.Group();g.position.set(0,y,.95);g.rotation.z=a;BOARDS.push(g);DOOR.add(g);box(g,0,-.5,0,7.6,1,.35,0xb98a55,{r:.05});for(const x of[-3.4,-2.9,2.9,3.4])box(g,x,(rnd()-.5)*.4-.1,.2,.2,.2,.14,0xd8dde6,{r:.04})}
for(let i=0;i<4;i++)box(STAIRS,0,-1-i,2.2+i*1.6,18,1,3.2,i%2?0x7f5535:0x8a5d3b,{r:.05});
const CRACK=box(DOOR,0,0,-.35,5,.34,.1,0xffc558,{b:1});const dl=new T.PointLight(0xffa83c,40,13,1.6);dl.position.set(0,.4,1.8);DOOR.add(dl);
const FEET=[box(DOOR,0,0,-.2,.85,.36,.1,0x100c08,{b:1}),box(DOOR,0,0,-.2,.85,.36,.1,0x100c08,{b:1})];
const ds=new T.PointLight(0x9db8ff,110,30,1.4);ds.position.set(-5,9,10);DOOR.add(ds);
// ---- ceiling
const CEIL=new T.Group();CEIL.position.set(1200,0,0);S.add(CEIL);
for(let i=-6;i<7;i++)box(CEIL,i*1.75,12,0,1.6,.5,30,i%2?0x8a5d3b:0x7a5032,{r:.05});
box(CEIL,0,13.6,0,40,.1,40,0xffc050,{b:1});for(let y=0;y<13;y++)box(CEIL,0,y,-10,24,.97,1,y%2?0x4f9b95:0x478c86,{r:.04});
const WALK=box(CEIL,0,12.7,0,2.6,.6,3.4,0x0a0806,{b:1});
const k2=person(HERO);k2.g.position.set(-.3,0,-1.2);CEIL.add(k2.g);const cl=new T.PointLight(0xffc070,110,24,1.5);cl.position.set(0,10.8,3);CEIL.add(cl);const cf=new T.PointLight(0x9dc0ff,60,24,1.5);cf.position.set(-4,4,8);CEIL.add(cf);
const DUST=[];for(let i=0;i<46;i++){const s=.05+rnd()*.13;DUST.push([box(CEIL,0,0,0,s,s,s,0xffdf9c,{b:1}),(rnd()-.5)*4,(rnd()-.5)*4,rnd()])}

// ---- sunrise road
const ROAD=new T.Group();ROAD.position.set(2000,0,0);S.add(ROAD);
box(ROAD,0,-1,0,120,1,120,0x6fa85a,{ns:1});box(ROAD,0,-.95,4,120,1,9,0x5a5f6b,{ns:1});for(let i=-12;i<13;i++)box(ROAD,i*4.5,.06,4,2.2,.04,.35,0xf2e6b8,{ns:1});
for(let i=0;i<26;i++){const x=(rnd()-.5)*70,z=-9-rnd()*22,k=1+rnd()*.7,g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(k);ROAD.add(g);box(g,0,0,0,1.2,3,1.2,0x7a5030);[[5.6,2.2],[4.2,2],[2.8,1.9],[1.4,1.6]].reduce((y,[w,h],j)=>{box(g,0,y,0,w,h,w,j%2?0x4f9a5a:0x458a50,{r:.08});return y+h-.05},2.4)}
const CAR=new T.Group();CAR.position.set(5.6,0,-.5);ROAD.add(CAR);box(CAR,0,.7,0,7.5,1.7,3.4,0xc8402f,{r:.15});box(CAR,.4,2.3,0,4.2,1.6,3,0xe8efF5,{r:.15});box(CAR,.4,3.8,0,4.4,.3,3.1,0xb03626,{r:.1});for(const x of[-2.3,2.3])for(const z of[-1.6,1.6])box(CAR,x,0,z,1.4,1.4,.5,0x22242c,{r:.2});
const dawn=document.createElement('canvas');dawn.width=8;dawn.height=512;{const c=dawn.getContext('2d'),g=c.createLinearGradient(0,0,0,512);g.addColorStop(0,'#6f9fd8');g.addColorStop(.55,'#f7c9a0');g.addColorStop(1,'#ffe3b0');c.fillStyle=g;c.fillRect(0,0,8,512)}
const dawnT=new T.CanvasTexture(dawn);dawnT.colorSpace=T.SRGBColorSpace;
// ---- bathroom mirror
const BATH=new T.Group();BATH.position.set(2400,0,0);S.add(BATH);
for(let y=0;y<10;y++)for(let x=-6;x<7;x++)if(!(Math.abs(x*1.5)<3.1&&y>=3&&y<8))box(BATH,x*1.5,y*1.5,0,1.45,1.45,.4,(x+y)&1?0x5f7fa8:0x6c8db6,{r:.05,ns:1});
for(const s of[-1,1])box(BATH,s*3.25,4.1,.3,.5,8.2,.6,0xe8dcc2,{r:.06});box(BATH,0,4,.3,7,.5,.6,0xe8dcc2,{r:.06});box(BATH,0,11.9,.3,7,.5,.6,0xe8dcc2,{r:.06});
box(BATH,0,2.6,1.2,5.4,1,2.4,0xf4f4f0,{r:.15});box(BATH,0,3.5,.5,.4,.9,.4,0xb9c2cc,{r:.05});
for(let y=0;y<14;y++)box(BATH,0,y,-12,40,.97,1,y%2?0x3a4a66:0x34435d,{ns:1});
const GLASS=new T.Mesh(new T.PlaneGeometry(6.2,7.8),new T.MeshBasicMaterial({color:0x9fd0ff,transparent:true,opacity:.13,depthWrite:false}));GLASS.position.set(0,8.2,.1);BATH.add(GLASS);
const bl1=new T.PointLight(0xfff0d0,120,26,1.5);bl1.position.set(0,12,5);BATH.add(bl1);const bl2=new T.PointLight(0x9dc0ff,55,20,1.5);bl2.position.set(0,10,-1.5);BATH.add(bl2);
// ---- wall clock (hands: CLOCK.h, CLOCK.m)
const CLK=new T.Group();CLK.position.set(2800,0,0);S.add(CLK);for(let y=-5;y<14;y++)box(CLK,0,y,-1,30,.97,1,y%2?0x7d5a44:0x755340,{r:.04,ns:1});
box(CLK,0,3.6,0,6.4,6.4,.6,0x5e3b22,{r:.2});box(CLK,0,4.1,.2,5.4,5.4,.6,0xf4efe0,{r:.15});for(let i=0;i<12;i++){const a=i*Math.PI/6;box(CLK,Math.sin(a)*2.2,6.8+Math.cos(a)*2.2-.18,.55,.22,.36,.1,0x2a2a30)}
const HH=new T.Group(),MH=new T.Group();for(const[g,w,h]of[[HH,.36,1.3],[MH,.24,1.95]]){g.position.set(0,6.8,.72);CLK.add(g);box(g,0,-.2,0,w,h,.1,0x2a2a30)}
const clkL=new T.PointLight(0xffd9a0,130,26,1.5);clkL.position.set(-3,10,8);CLK.add(clkL);
// ---- end card eyes
const END=new T.Group();END.position.set(1600,0,0);S.add(END);const EY=[-1,1].map(s=>box(END,s*1.05,3.6,0,.75,.75,.1,0xf6fbff,{b:1}));

const sets={ROOM,KIT,DOOR,CEIL,ROAD,BATH,CLK,END};
const OUT=[LAND,TREES,TM,SKYG,water,real.g,mir.g];
export const ghostOwner={leg:0x4a4a52,top:0x4f7a4a,skin:0xe8b48a,hair:0xb9b9bd,face:1,pocket:0};
function look(px,py,pz,tx,ty,tz,f=45){cam.fov=f;cam.position.set(px,py,pz);cam.lookAt(tx,ty,tz);cam.updateProjectionMatrix()}
let shadowKey='';
// Put every set and character back to a neutral state, then show one. name: 'OUT' (lake + house at night) or a key of sets.
function stage(name){
  for(const n in sets)sets[n].visible=n===name;const o=name==='OUT';OUT.forEach(g=>g.visible=o);
  PUFF.forEach(([m,x,v])=>{m.visible=o;m.position.x=x+v*NOW;m.material.opacity=.5});RIP.forEach(([m,a,x])=>{m.visible=o;m.position.x=x+Math.sin(NOW*.8+a)*.8});
  S.background=o?skyT:name==='ROAD'?dawnT:black;S.fog.density=o?.0075:0;hemi.intensity=o?1.15:name==='ROAD'?1.6:.55;hemi.color.set(name==='ROAD'?0xfff0dc:0x9dc0ff);sun.intensity=o?1.9:name==='ROAD'?2.4:0;sun.color.set(name==='ROAD'?0xffd9a8:0xbcd4ff);
  sun.position.set(-26,44,40);sun.target.position.set(0,0,0);if(name==='ROAD'){sun.position.x+=2000;sun.target.position.x=2000}sun.target.updateMatrixWorld();
  real.g.position.z=mir.g.position.z=0;mir.g.position.y=TM.position.y=-1.8;ROOM.position.set(0,-1,74);BACK.visible=false;lampL.position.set(4.2,6.2,5.8);lampL.intensity=150;shadeM.color.set(0xffdf90);
  for(const h of[real,mir]){h.up(1);h.down(1);h.ghost.g.visible=true;h.me.g.visible=false;rest(h.ghost)}
  for(const q of[hero,kid,k2]){rest(q)}hero.g.position.set(0,0,3);hero.g.rotation.set(0,0,0);kid.g.position.set(-.7,0,1.4);kid.g.rotation.set(0,0,0);kid.g.visible=true;phoneOn(true);kl.intensity=150;kl.color.set(0xffc880);
  BOARDS.forEach((b,i)=>{b.visible=true;b.position.set(0,[6.9,4.6,2.2][i],.95);b.rotation.set(0,0,[-.13,.1,-.07][i])});LEAF.rotation.y=0;STAIRS.visible=true;FLOOR.visible=false;CRACK.visible=true;FEET.forEach(m=>m.visible=false);dl.intensity=50;ds.intensity=110;PANEL.material.color.set(0x6e4630);PMAT.color.set(0x5c3926);DUST.forEach(d=>d[0].visible=false)}
function rest(q){q.aL.rotation.set(0,0,-.08);q.aR.rotation.set(0,0,.08);q.aL.position.x=-1.42;q.aR.position.x=1.42;q.head.rotation.set(0,0,0);q.legs.forEach(l=>l.rotation.x=0);if(q.f.m){q.f.m.scale.set(1,1,1);q.f.bL.rotation.z=q.f.bR.rotation.z=0;q.f.eL.scale.y=q.f.eR.scale.y=1}}
function phoneOn(v){hs.visible=cord.visible=v;restH.visible=!v;kid.aR.rotation.set(v?-.25:0,0,v?2.55:.08);kid.aR.position.x=v?1.5:1.42}
const worry=(q,a=1)=>{q.f.bL.rotation.z=.35*a;q.f.bR.rotation.z=-.35*a};
const talk=(q,t)=>q.f.m.scale.set(.75,1.6+1.3*Math.abs(Math.sin(t*13)),1);
const gasp=q=>q.f.m.scale.set(.7,2.6,1);
const blink=(q,t)=>{const b=(t%2.7)<.12?.12:1;q.f.eL.scale.y=q.f.eR.scale.y=b};
const run=(q,t,sp=13,a=.9)=>{const w=Math.sin(t*sp)*a;q.legs.forEach((l,i)=>l.rotation.x=i?w:-w);q.aL.rotation.x=w;q.aR.rotation.x=-w};
let NOW=0;
// scenes: [{at:lineIndex, off:seconds, draw({t,ts,p,fl})}]. Each scene runs until the next one starts.
function play(scenes){
  const st=scenes.map((s,i)=>i?tl[s.at].start+(s.off||0)-.08:0),en=st.map((s,i)=>i<st.length-1?st[i+1]:tl[tl.length-1].stop);
  window.SCN=st.map((s,i)=>({s,e:en[i]}));
  window.draw=t=>{NOW=t;let i=st.length-1;while(i>0&&t<st[i])i--;const ts=t-st[i],p=ts/(en[i]-st[i]),fl=1-.07*(Math.sin(t*9)*Math.sin(t*5.3)>.6);
    scenes[i].draw({t,ts,p,fl,dur:en[i]-st[i]});if(sun.intensity>0&&(shadowKey!==i||scenes[i].shadows)){R.shadowMap.needsUpdate=true}shadowKey=i;R.render(S,cam)};
  window.shot=t=>{window.draw(t);return R.domElement.toDataURL('image/jpeg',.93).slice(23)}}
function endCard({ts}){stage('END');const b=(ts>1.15&&ts<1.27)?.08:Math.min(1,ts/.12);EY.forEach(m=>m.scale.y=b);look(1600,-2.2,24,1600,-2.2,0)}
export {LAND,TREES,TM,SKYG,T,S,R,cam,tl,W,H,ease,mix,rnd,M,box,shade,person,HERO,SHADE,waveArm,handset,onPhone,house,real,mir,water,PUFF,skyT,dawnT,black,hemi,sun,sets,ROOM,BACK,lampL,shadeM,hero,KIT,kid,kl,PH,DOOR,BOARDS,LEAF,STAIRS,FLOOR,CRACK,FEET,PANEL,PMAT,dl,ds,CEIL,WALK,k2,DUST,ROAD,CAR,BATH,GLASS,CLK,HH,MH,look,stage,rest,phoneOn,worry,talk,gasp,blink,run,play,endCard};
