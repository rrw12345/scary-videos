import * as K from '../kit.js';
const {T,S,R,cam,box,person,HERO,SHADE,rest,stage,waveArm,hemi,rnd}=K;
const tube=(c,i,d,x,y,z,g=S)=>{const l=new T.PointLight(c,i,d,1.4);l.position.set(x,y,z);g.add(l);return l};
function twist(){const g=new T.Group(),O=0xff8a2a;
  box(g,0,0,0,6,3.5,6,O,{r:.35});box(g,0,3.2,0,5.3,1.75,5.3,0x120d22,{r:.1});
  const q=box(g,0,1.05,3.02,1.5,1.5,.12,0xffc75a,{r:.12});                         // latch plate
  box(g,0,1.45,3.12,.5,.7,.12,0x7a3a10,{r:.05});
  for(const s of[-1,1])box(g,s*1.12,3.72,2.62,.92,.92,.14,0xffffff,{b:1});
  const lid=new T.Group();lid.position.set(.15,4.95,-.1);lid.rotation.set(-.16,.42,.13);g.add(lid);box(lid,0,0,0,6.5,1.45,6.5,0xffa040,{r:.35});box(lid,0,1.3,0,2,.55,2,0xffc75a,{r:.16});
  return g}
function sky(a,b,c){const v=document.createElement('canvas');v.width=16;v.height=512;const x=v.getContext('2d'),g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,a);g.addColorStop(.6,b);g.addColorStop(1,c);x.fillStyle=g;x.fillRect(0,0,16,512);const t=new T.CanvasTexture(v);t.colorSpace=T.SRGBColorSpace;return t}
function shoot(w,h,f){R.setSize(w,h);cam.aspect=w/h;f();R.render(S,cam);return R.domElement.toDataURL('image/png').slice(22)}
window.logo=()=>{stage('NONE');S.background=sky('#2a1a66','#3a2390','#1b1147');hemi.intensity=1.5;hemi.color.set(0xd8ccff);const g=twist();g.position.y=-.4;g.rotation.y=-.38;S.add(g);
  const a=tube(0xfff0d8,420,60,-7,13,15),b=tube(0x7a5cff,260,40,11,3,5);const r=shoot(1600,1600,()=>K.look(-.35,7.6,27,-.35,3.05,0,23));S.remove(g,a,b);return r};
window.banner=()=>{stage('NONE');S.background=sky('#150d3a','#2a1a66','#4a2f9e');hemi.intensity=1.25;hemi.color.set(0xd8ccff);const g=new T.Group();S.add(g);
  box(g,0,-1,20,160,1,90,0x2c1d63);
  for(let i=0;i<40;i++){const x=(i-19.5)*2.9,h=3+((i*37)%7)*1.1;box(g,x,0,-11-(i%3)*2.5,2.6,h+3,2.6,i%2?0x33237a:0x3b2a8a,{r:.08});if(i%2)box(g,x-.4,h*.6+1,-9.6-(i%3)*2.5,.7,.9,.1,(i%4==1)?0xffc75a:0x1c1346,{b:1})}
  for(let i=0;i<90;i++)box(g,(rnd()-.5)*110,9+rnd()*24,-24,.16,.16,.1,0xe8e0ff,{b:1});
  const t=twist();t.scale.setScalar(.5);t.position.set(-8.3,0,0);t.rotation.y=.35;g.add(t);
  const add=(o,x,z,ry,f)=>{const q=person(o);q.g.position.set(x,0,z);q.g.rotation.y=ry;q.g.scale.setScalar(.8);g.add(q.g);rest(q);f&&f(q)};
  add(HERO,8.5,0,-.35,q=>{q.aR.rotation.z=2.7;q.f.m.scale.set(1.6,1,1)});
  add({leg:0x3a3f4a,top:0x2aa198,skin:0xc98d5f,hair:0xd8412f,face:1,pocket:1},13.6,0,-.4,q=>q.f.m.scale.set(.8,2.4,1));
  add(SHADE,-13.8,-.6,.4,q=>{q.g.scale.setScalar(1.05);q.aL.rotation.z=-2.6;q.head.rotation.z=.2});
  const a=tube(0xffe6c0,620,90,0,16,24,g),b=tube(0xff9a40,40,20,-9,4,8,g);const r=shoot(2560,1440,()=>K.look(0,4.6,44,0,2.3,0,26));S.remove(g);return r};
