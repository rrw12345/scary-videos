import * as K from '../../kit.js';
const {mix,ease,look,stage,real,mir,hero,kid,worry,talk,gasp,blink,run,waveArm,person,SHADE,HERO,box,tl}=K;
const L=i=>tl[i].start;
// the thing, close to the narrator, seen in the downstairs window (real + reflection)
const tall=[real,mir].map(h=>{const q=person(SHADE);q.g.position.set(-3.1,2.1,-3.4);q.g.scale.setScalar(.92);h.g.add(q.g);return q});
const boy=[real,mir].map(h=>{const q=person({...HERO,top:0x3f8fd0,hair:0x2f2018});q.g.scale.setScalar(.72);q.g.position.set(-.4,10.1,-1.7);h.g.add(q.g);return q});
const loom=person(SHADE);loom.g.position.set(-.7,0,.2);loom.g.scale.setScalar(1.3);K.KIT.add(loom.g);
const front=person(HERO);K.DOOR.add(front.g);
const inDoor=person(SHADE);K.DOOR.add(inDoor.g);
const out=(gh=false)=>{stage('OUT');tall.forEach(q=>q.g.visible=false);boy.forEach(q=>q.g.visible=false);[real,mir].forEach(h=>h.ghost.g.visible=gh)};
const door=()=>{stage('DOOR');front.g.visible=inDoor.g.visible=false;K.hemi.intensity=.35};
const flash=(c)=>{K.hemi.intensity=c};
K.play([
 {at:0,draw({t,ts,p,fl}){door();K.FEET.forEach((m,i)=>{m.visible=true;m.position.x=mix(2.6,-2.2,(ts%2.6)/2.6)+i*1.2-.6});K.dl.intensity=60*fl;look(800+mix(1.6,.3,p),mix(6.4,5.4,p),mix(24,19.5,p),800,mix(5,4.4,p),0)}},
 {at:1,draw({t,ts,p}){stage('KIT');loom.g.visible=false;K.hemi.intensity=.5;K.kl.intensity=110;worry(kid);blink(kid,t);kid.head.rotation.y=-.1+.14*Math.sin(t*1.4);look(400+mix(2.4,1.4,p),5,mix(15,13,p),400.1,3.6,0)}},
 {at:2,draw({t,ts,p}){stage('CEIL');K.hemi.intensity=.3;const s=Math.min(2.99,ts/.62),k=Math.floor(s);K.WALK.position.x=-3.4+k*2.6+ease((s-k)*3)*1.2;const q=(s-k)*.62,sh=s<2.99&&q<.25?.08*Math.sin(q*80)*(1-q/.25):0;worry(K.k2);gasp(K.k2);K.k2.head.rotation.x=-.5;
   K.DUST.forEach(([m,x,z,d])=>{const u=Math.max(0,ts-d*1.8);m.visible=u>0;m.position.set(x,12-(1.2+2*d)*u*u-u,z-1)});look(1201.6,1.7+sh,mix(9.5,8.6,p),1199.9,mix(6.7,7.2,p)+sh,-1.5,62)}},
 {at:3,draw({t,p}){stage('KIT');loom.g.visible=false;K.hemi.intensity=.45;K.kl.intensity=95;worry(kid);blink(kid,t);kid.head.rotation.x=-.12;look(400,3.9,mix(8.8,7.6,p),399.55,3.4,1.4)}},
 {at:4,draw({t,ts,p}){door();K.BOARDS.forEach(b=>b.visible=false);K.STAIRS.visible=false;K.FLOOR.visible=true;K.CRACK.visible=false;K.dl.intensity=0;K.PANEL.material.color.set(0x3f6b57);K.PMAT.color.set(0x355c4a);K.ds.intensity=150;K.hemi.intensity=.7;
   front.g.visible=true;K.rest(front);front.g.rotation.y=Math.PI;const a=ease(ts/1.1);front.g.position.set(mix(-5,.9,a),0,mix(12,2.6,a));front.g.rotation.y=Math.PI-mix(.6,0,a);
   if(a<1)run(front,t);else{const sh=Math.sin(t*32)*.09;front.aL.rotation.x=front.aR.rotation.x=-1.45;front.g.position.z=2.6+sh;K.LEAF.rotation.y=.015*Math.sin(t*32)}look(803.4,7,mix(22,18,p),800,4.2,0)}},
 {at:5,draw({t,ts,p}){door();K.BOARDS.forEach(b=>b.visible=false);K.STAIRS.visible=false;K.FLOOR.visible=true;K.dl.intensity=0;K.CRACK.material.color.set(0x7fb4ff);K.PANEL.material.color.set(0x3f6b57);K.PMAT.color.set(0x355c4a);K.ds.intensity=90;
   K.FEET.forEach((m,i)=>{m.visible=true;m.position.x=-.75+i*1.5});look(800,mix(4.4,2.4,ease(p)),mix(13,8.5,ease(p)),800,mix(3.6,1.5,ease(p)),0)}},
 {at:6,draw({t,p,fl}){K.CRACK.material.color.set(0xffc558);out(true);[real,mir].forEach(h=>{h.up(fl);h.down(fl);waveArm(h.ghost,t,2.9);h.ghost.g.visible=false});look(0,5.8,mix(62,54,p),0,3.6,0)}},
 {at:7,draw({t,p}){out();look(mix(2.6,1.2,p),12.6,mix(18.5,13.5,p),.1,12.3,0)}},
 {at:8,draw({t,ts,p,fl}){door();[.95,1.95,3.35].forEach((q,i)=>{const u=ts-q,b=K.BOARDS[i];if(u>0){b.position.y-=12*u*u;b.position.z+=2.2*u;b.rotation.z+=(i%2?-1:1)*2.6*u;b.rotation.x=1.5*u}});const n=[.95,1.95,3.35].filter(q=>ts>q&&ts<q+.22)[0],sh=n?.12*Math.sin((ts-n)*90):0;K.dl.intensity=70*fl;look(800+sh,5.4,mix(21,18,p),800,3.5+sh,0)}},
 {at:9,draw({t,ts,p}){door();K.BOARDS.forEach(b=>b.visible=false);const a=ease((ts-.6)/1.5);K.LEAF.rotation.y=1.75*a;K.dl.intensity=mix(60,14,a);K.CRACK.visible=a<.05;K.ds.intensity=80;look(800,mix(5.4,5,p),mix(20,12.5,ease(p)),800,mix(3.6,4,p),0)}},
 {at:10,draw({t,ts,p}){stage('KIT');loom.g.visible=false;K.hemi.intensity=.5;K.kl.intensity=110;worry(kid);if(ts<2.6)talk(kid,t);blink(kid,t);look(400+mix(1.8,1,p),5,mix(13.5,11.8,p),400.1,3.6,0)}},
 {at:11,draw({t,p}){out();boy.forEach(q=>{q.g.visible=true;K.rest(q);q.f.m.scale.set(1.3,1,1)});[real,mir].forEach(h=>h.down(.0));look(mix(-7,-4,p),9.5,mix(30,26,p),-.3,9.2,0)}},
 {at:12,draw({t,p}){out();boy.forEach(q=>{q.g.visible=true;K.rest(q);q.f.m.scale.set(1.3,1,1);waveArm(q,t,6)});[real,mir].forEach(h=>h.down(0));look(mix(2,-.8,p),12.4,mix(17,12.5,p),-.1,11.8,0)}},
 {at:13,draw({p}){out();[real,mir].forEach(h=>{h.down(0);h.up(mix(.55,.0,ease(p*1.6)))});look(-.6,12.4,mix(12.6,15.5,p),0,12,0)}},
 {at:14,draw({t,p,fl}){out();[real,mir].forEach(h=>{h.me.g.visible=true;h.down(fl);h.up(0)});look(mix(-2,-3.6,p),mix(6.6,5.6,p),mix(30,17,ease(p)),mix(-1,-4,p),mix(5,4.2,p),0)}},
 {at:15,draw({t,p,fl}){out();[real,mir].forEach(h=>{h.me.g.visible=true;h.me.g.position.x=-5.25;h.down(fl);h.up(0)});tall.forEach(q=>{q.g.visible=true;K.rest(q)});const a=ease(p*1.4);tall.forEach(q=>q.g.position.set(mix(-.4,-3.05,a),1.95,-3));look(-3.4,5.6,mix(16,12.5,p),-4,4.4,0)}},
 {at:16,draw({t,ts,p}){[real,mir].forEach(h=>h.me.g.position.x=-4.5);stage('KIT');loom.g.visible=true;K.hemi.intensity=.34;K.kl.intensity=85;worry(kid);gasp(kid);kid.g.position.set(1.7,0,2);K.phoneOn(true);K.rest(loom);loom.aL.rotation.z=-(.08+ease(ts/.3)*(2.6+.36*Math.sin(t*6)));loom.head.rotation.z=.28*ease(ts/.7);look(399.6,5.6,mix(18.5,16,ease(p)),399.5,4.6,0)}},
 {at:17,draw:K.endCard}]);
