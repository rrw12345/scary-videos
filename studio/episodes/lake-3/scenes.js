import * as K from '../../kit.js';
const {T,mix,ease,look,stage,real,mir,hero,kid,worry,talk,gasp,blink,run,waveArm,person,SHADE,HERO,box,tl}=K;
const loom=person(SHADE);loom.g.position.set(-.7,0,.2);loom.g.scale.setScalar(1.3);K.KIT.add(loom.g);
const kitchen=(gh,dim=.45)=>{stage('KIT');loom.g.visible=gh;K.rest(loom);K.hemi.intensity=dim;K.kl.intensity=dim*230;worry(kid)};
const loomWave=t=>{loom.aL.rotation.z=-(2.68+.36*Math.sin(t*4));loom.head.rotation.z=.28};
// open doorway on the far house (real + reflection): black void over the door
const holes=[real,mir].map(h=>[box(h.g,3.5,1,.75,2.9,6,.08,0x05060c,{b:1}),box(h.g,1.9,1,2.1,.4,6,2.8,0x3f6b57,{r:.05})]);
const out=(open=false)=>{stage('OUT');[real,mir].forEach(h=>h.ghost.g.visible=false);holes.flat().forEach(m=>m.visible=open);runner.g.visible=false};
const runner=person(HERO);K.S.add(runner.g);
const me=person(HERO);K.ROAD.add(me.g);const own=person(K.ghostOwner);K.ROAD.add(own.g);
const front=person(HERO);K.DOOR.add(front.g);
const real2=person(HERO),refl=person(HERO);K.BATH.add(real2.g,refl.g);
// mirror-writing sign for "every sign I read is reversed"
const cv=document.createElement('canvas');cv.width=512;cv.height=256;{const c=cv.getContext('2d');c.translate(512,0);c.scale(-1,1);c.fillStyle='#2f6e4a';c.fillRect(0,0,512,256);c.strokeStyle='#fff';c.lineWidth=12;c.strokeRect(14,14,484,228);c.fillStyle='#fff';c.font='bold 92px sans-serif';c.textAlign='center';c.fillText('LAKE',256,112);c.fillText('ROAD',256,208)}
const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;
const SIGN=new T.Group();SIGN.position.set(-1,0,-2);K.ROAD.add(SIGN);box(SIGN,0,0,0,.4,8,.4,0x8d949e);box(SIGN,0,5,.1,6.4,3.4,.3,0xf4f4f0,{r:.1});const face=new T.Mesh(new T.PlaneGeometry(6,3),new T.MeshBasicMaterial({map:tx}));face.position.set(0,6.7,.27);SIGN.add(face);
const road=()=>{stage('ROAD');SIGN.visible=false;K.CAR.visible=true;me.g.visible=own.g.visible=true;K.rest(me);K.rest(own);me.g.position.set(-2.1,0,3.4);me.g.rotation.y=.75;own.g.position.set(2.1,0,3.4);own.g.rotation.y=-.75};
const bath=()=>{stage('BATH');K.hemi.intensity=.5;K.rest(real2);K.rest(refl);real2.g.position.set(-.9,.7,5.6);real2.g.rotation.y=Math.PI;refl.g.position.set(.35,3.6,-1.6);refl.g.rotation.y=0};
K.play([
 {at:0,draw({t,p}){kitchen(true);loomWave(t);kid.g.position.set(1.7,0,2);blink(kid,t);look(399.6+mix(.5,-.1,p),5.6,mix(19.5,17,p),399.5,6,0)}},
 {at:1,draw({t,ts,p}){kitchen(true,.4);loomWave(t);kid.g.position.set(1.3,0,2.4);if(ts>1.7)talk(kid,t);kid.f.eL.position.x=-.45-.06;look(400.4,4.8,mix(13.4,11.6,p),400.1,4.3,1)}},
 {at:2,draw({t,p}){kitchen(false,.4);blink(kid,t);look(400,3.8,mix(8.8,7,p),399.6,3.4,1.4)}},
 {at:3,draw({t,p}){ // flashback: waving back on the first night, seen from the lake
   stage('OUT');[K.LAND,K.TREES,K.TM,real.g,mir.g].forEach(g=>g.visible=false);runner.g.visible=false;K.ROOM.visible=true;K.BACK.visible=true;K.lampL.position.set(3,8.5,-6);K.lampL.intensity=170;hero.g.position.set(-.6,2.2,2.4);hero.g.rotation.set(0,Math.PI,0);waveArm(hero,t,7);hero.f.m.scale.set(1.3,1.4,1);K.hemi.intensity=1;look(1.4,7.6,mix(58,55.5,p),-.2,4.2,74)}},
 {at:4,draw({t,ts,p}){const off=ts>1.5;kitchen(true,off?.1:.42);loomWave(t);if(off){K.kl.intensity=0;K.hemi.intensity=.22;gasp(kid)}kid.g.position.set(1.7,0,2);look(399.6,5.6,mix(18,16,p),399.5,5,0)}},
 {at:5,draw({t,p,fl}){out(true);[real,mir].forEach(h=>{h.up(0);h.down(0)});look(mix(-2,2.6,ease(p)),mix(6,5,p),mix(50,20,ease(p)),mix(0,3.2,ease(p)),mix(4,3.4,p),0)}},
 {at:6,shadows:1,draw({t,ts,p}){if(ts<2.3){stage('DOOR');front.g.visible=true;K.BOARDS.forEach(b=>b.visible=false);K.STAIRS.visible=false;K.FLOOR.visible=true;K.CRACK.visible=false;K.dl.intensity=0;K.PANEL.material.color.set(0x3f6b57);K.PMAT.color.set(0x355c4a);K.ds.intensity=130;K.hemi.intensity=.6;K.rest(front);front.g.rotation.y=Math.PI;const a=Math.min(1,ts/2.1);front.g.position.set(.2,0,mix(13,-3,a));run(front,t);K.LEAF.rotation.y=1.7*ease((ts-1)/.5);look(802,6.5,20,800,4.2,0)}
   else{out();[real,mir].forEach(h=>{h.up(1);h.down(0)});runner.g.visible=true;K.rest(runner);worry(runner);gasp(runner);run(runner,t);const u=(ts-2.3);runner.g.position.set(1.6-u*.5,0,3+u*1.1);runner.g.rotation.y=.05;K.PUFF.forEach(q=>q[0].material.opacity=.4);look(.6,4.6,17+u*1.1,.9,4.1,0)}}},
 {at:7,draw({t,p}){road();worry(me,.3);blink(me,t);blink(own,t+1);look(2000+mix(-2,1.4,p),5.6,mix(23,19,p),2000.2,3.9,2)}},
 {at:8,draw({t,ts,p}){road();me.g.visible=false;own.g.rotation.y=-.12;worry(own);if(ts>.9&&ts<3.1)talk(own,t);look(2001.4,4.7,mix(13.4,11.2,p),2002,3.6,3)}},
 {at:9,draw({t,ts,p}){road();own.g.visible=false;me.g.rotation.y=.12;me.f.m.scale.set(2,ts<.9?2.4+Math.sin(t*22):1.2,1);blink(me,t);look(1998.4,4.7,mix(12.8,11,p),1998.1,3.6,3)}},
 {at:10,draw({t,ts,p}){stage('CLK');K.hemi.intensity=.6;K.MH.rotation.z=t*2.4;K.HH.rotation.z=.9+t*.2;look(2800+mix(.9,0,p),7,mix(19.5,16.5,p),2800,5.6,0)}},
 {at:11,draw({t,p}){road();me.g.visible=own.g.visible=K.CAR.visible=false;SIGN.visible=true;look(1999+mix(1.4,-.4,p),5.2,mix(16,12,p),1999,5.2,-2)}},
 {at:12,draw({t,ts,p}){bath();look(2400+mix(1.2,.6,p),7.4,mix(19,15.5,p),2400,6.6,0)}},
 {at:13,draw({t,ts,p}){bath();real2.g.visible=true;worry(refl);refl.f.m.scale.set(1.3,3.6+1.2*Math.sin(t*20),1);refl.g.position.z=-1.35;const b=Math.sin(t*11);refl.aL.rotation.set(-1.9-.35*b,0,0);refl.aR.rotation.set(-1.9+.35*b,0,0);refl.head.rotation.z=.08*Math.sin(t*7);const sh=.05*Math.sin(t*44);look(2400.5+sh,8,mix(12.5,9.4,p),2400.35,7,0)}},
 {at:14,draw({t,p}){bath();real2.g.position.set(0,2.2,3);real2.g.rotation.y=0;blink(real2,t);real2.f.m.scale.set(1,1,1);refl.g.visible=false;look(2400,6.2,mix(12,10.6,p),2400,5.6,3)}},
 {at:15,draw({t,ts,p}){bath();real2.g.position.set(0,2.2,3);real2.g.rotation.y=0;refl.g.visible=false;real2.f.m.scale.set(2.4,1.3,1);waveArm(real2,t,3.2,ease(ts/.45));real2.head.rotation.z=.3*ease((ts-.3)/.6);
   const e=ease((ts-.7)/.4);[real2.f.gL,real2.f.gR].forEach(m=>{m.scale.set(1+2.2*e,1+2.8*e,1);m.position.y=mix(1.06,.95,e)});look(2400.3,6.2,mix(12.4,9.6,ease(p)),2400.3,5.6,3)}},
 {at:16,draw:K.endCard}]);
const hide=window.draw;window.draw=t=>{front.g.visible=false;real2.g.visible=refl.g.visible=true;hide(t)};
