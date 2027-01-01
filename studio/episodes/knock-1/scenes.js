// Five Knocks: a base three miles down, a giant gentle sea creature, a small submarine, sunrise, a rescue boat. Everyone and everything here is original.
import * as K from '../../kit.js';
const {T,S,box,mix,ease,look,stage,rest,person,worry,talk,gasp,blink,run,sun,hemi,rnd,tl}=K;
const V=(x,y,z)=>new T.Vector3(x,y,z);
const set=x=>{const g=new T.Group();g.position.set(x,0,0);S.add(g);g.visible=false;return g};
const lamp=(g,c,i,d,x,y,z)=>{const l=new T.PointLight(c,i,d,1.4);l.position.set(x,y,z);g.add(l);return l};
const cyl=(g,x,y,z,r,h,c,o={})=>{const m=new T.Mesh(new T.CylinderGeometry(o.r2??r,r,h,o.n??16,1,!!o.open),typeof c!=='number'?c:o.b?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c}));m.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=!o.b;g.add(m);return m};
const ringM=(g,x,y,z,r,w,c)=>{const m=new T.Mesh(new T.TorusGeometry(r,w,10,40),new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);m.castShadow=true;g.add(m);return m};
const canvas=(w,h,W2,H2)=>{const cv=document.createElement('canvas');cv.width=W2;cv.height=H2;const c=cv.getContext('2d'),t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return{m:new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t})),c,t}};
const cm=(g,p,q,f)=>{BKW.visible=p[2]<0;look(g.position.x+p[0],p[1],p[2],g.position.x+q[0],q[1],q[2],f)};
const at=(l,s)=>{const x=tl[l],i=x.text.indexOf(s);if(i<0)throw Error('no "'+s+'" in line '+l);return (x.end-x.start)*i/x.text.length};   // when a word is said, seconds after the line starts
const end=l=>tl[l].end-tl[l].start;
const tap=(ts,T)=>T.reduce((v,x)=>Math.max(v,1-Math.abs(ts-x)/.17),0);
const clear=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide});
// ---------------- people
const LOOK={me:{leg:0x1d4a58,top:0x22a394,skin:0x94613f,hair:0x1c1414,face:1,pocket:0},cap:{leg:0x2a2c40,top:0x2b3d78,skin:0xf0c29c,hair:0xb9bcc6,face:1,pocket:0},cook:{leg:0x4a4f60,top:0xf3efe4,skin:0xe9a679,hair:0xb8481f,face:1,pocket:0}};
const mkMe=()=>{const q=person(LOOK.me);box(q.g,0,2.2,.5,2.04,.34,.14,0xffcf3d,{r:.03});for(const s of[-1,1]){box(q.head,s*1.06,.55,0,.3,.8,.7,0xff7a2e,{r:.1});box(q.head,s*1.06,1.2,0,.16,.95,.3,0xe9edf2,{r:.04})}box(q.head,0,2.06,0,2.3,.16,.32,0xe9edf2,{r:.05});box(q.head,.72,.2,.98,.7,.13,.13,0xe9edf2,{r:.04});return q};
const mkCap=()=>{const q=person(LOOK.cap);box(q.head,0,1.95,-.5,1,.85,.9,0xb9bcc6,{r:.2});for(const s of[-1,1]){box(q.g,s*1.42,3.28,0,.86,.16,.95,0xf2c14e,{r:.04});box(q.g,s*.28,1.9,.53,.14,1.4,.06,0xf2c14e)}box(q.g,0,3.25,.35,1.1,.3,.5,0xffffff,{r:.05});return q};
const mkCook=()=>{const q=person(LOOK.cook);box(q.g,0,1.1,.55,1.5,1.9,.1,0xd8563f,{r:.03});box(q.head,0,.48,.98,1.25,.28,.22,0xb8481f,{r:.08});for(const s of[-1,1])box(q.head,s*.62,.36,.96,.22,.3,.2,0xb8481f,{r:.06});return q};
const ME=mkMe(),CAP=mkCap(),COOK=mkCook(),SEAT=[mkCap(),mkMe(),mkCook()],PM=mkMe();
const wide=(q,k=1.3)=>{q.f.eL.scale.set(k,k,1);q.f.eR.scale.set(k,k,1)};
const smile=(q,v=1)=>{if(!q.sm)q.sm=[-1,1].map(s=>box(q.head,s*.36,.44,.88,.12,.16,.05,0x6b2a2a,{b:1}));q.sm.forEach(m=>m.visible=!!v);if(v)q.f.m.scale.set(1.5,1,1)};
const scared=q=>{worry(q);gasp(q);wide(q)};
const put=(q,g,x,y,z,ry=0,k=1)=>{g.add(q.g);q.g.visible=true;q.g.position.set(x,y,z);q.g.rotation.set(0,ry,0);q.g.scale.setScalar(k)};
// ---------------- soft arms: blocks that follow a curve
const UP=V(0,0,1),tmp=new T.Quaternion();
function mkArm(c,n=20){const g=new T.Group(),s=[];for(let i=0;i<n;i++){const q=new T.Group();g.add(q);box(q,0,-.5,0,1,1,1.22,i%2?c[0]:c[1],{r:.2});for(const x of[-.24,.24])box(q,x,-.62,0,.3,.16,.5,c[2],{r:.05});if(i%3===1)box(q,0,.46,0,.26,.1,.4,c[3],{b:1});s.push(q)}return{g,s}}
function bend(a,pts,r0,r1){const cu=new T.CatmullRomCurve3(pts.map(p=>V(...p))),n=a.s.length,P=cu.getSpacedPoints(n);for(let i=0;i<n;i++){const q=a.s[i],d=P[i+1].clone().sub(P[i]),L=d.length(),w=mix(r0,r1,(i/(n-1))**.8);q.position.copy(P[i]).addScaledVector(d,.5);q.quaternion.copy(tmp.setFromUnitVectors(UP,d.normalize()));q.scale.set(w,w*.9,L)}}
// ---------------- the creature
const SKIN=[0x7a3f9e,0x6c3690,0xf0a8c8,0x5ff0e6];
function octo(c,o={}){
  const g=new T.Group(),h=new T.Group();g.add(h);const e=o.eye??1;
  box(h,0,0,0,10.4,7.6,9,c[0],{r:2.2});box(h,0,4.6,-2.6,9.4,8.6,9,c[1],{r:2.8});box(h,0,11,-4.6,6.6,4,6.4,c[0],{r:1.8});
  for(const[x,y,z,s]of[[-2.6,10.2,1.9,.9],[0,11.6,1.6,.7],[2.4,9.6,2,.8],[3.9,7.9,1.7,.5],[-4,8,1.7,.55],[.3,8.6,2,.55],[-1.2,13,-1.2,.6],[1.5,13.6,-1.2,.5]])box(h,x,y,z,s,s,.35,c[3],{b:1,r:.1});
  const eyes=[-1,1].map(s=>{const q=new T.Group();q.position.set(s*3.1,4.6,4.5);h.add(q);box(q,0,-1.7*e,-.5,3.5*e,3.4*e,1.5,c[1],{r:.6});box(q,0,-1.3*e,.2,2.7*e,2.6*e,.6,0xffc94a,{b:1,r:.28});box(q,0,-1*e,.3,2*e,2*e,.56,0xff9a2e,{b:1,r:.25});
    const p=box(q,0,-.38*e,.42,1.7*e,.76*e,.5,0x140a1e,{b:1,r:.2});box(q,-.55*e,.35*e,.72,.42*e,.42*e,.3,0xffffff,{b:1});const lid=new T.Group();lid.position.set(0,1.75*e,0);q.add(lid);const lm=box(lid,0,-3.5*e,.35,3.55*e,3.5*e,1,c[0],{r:.4});return{q,p,lid}});
  const arms=[];for(let i=0;i<8;i++){const a=mkArm(c,o.n??12);g.add(a.g);arms.push(a)}
  return{g,h,eyes,arms,
    open(v){eyes.forEach(x=>x.lid.scale.y=Math.max(.16,1-v*.84))},
    idle(t,k=1,skip=-1,lift=0){arms.forEach((a,i)=>{a.g.visible=i!==skip;const th=(i+.5)/8*Math.PI*2,c=Math.cos(th),s=Math.sin(th),w=Math.sin(t*1.3+i*1.7),w2=Math.sin(t*1.6+i*2.3+1);
      bend(a,[[c*3.2,1,s*3],[c*6.2*k,-1.6+.4*w,s*5.6*k],[c*9*k+w*.7,-3.6+lift+.9*w2,s*8*k],[c*11.5*k+w2,-2.8+lift*2+1.6*w,s*10*k+w],[c*10.6*k+w*1.6,-.6+lift*2.4+1.4*w2,s*9.6*k+w2]],2.5,.5)})}}}
const BIG=octo(SKIN),BABY=octo([0xff8fb8,0xf57aa8,0xffe0ea,0xfff27a],{eye:1.25,n:8});
const big=(g,x,y,z,s=2.5,ry=0,rx=0)=>{g.add(BIG.g);BIG.g.visible=true;BIG.g.position.set(x,y,z);BIG.g.rotation.set(rx,ry,0);BIG.g.scale.setScalar(s);BIG.h.rotation.set(0,0,0);BIG.open(1)};
const baby=(g,x,y,z,s=.2,ry=0)=>{g.add(BABY.g);BABY.g.visible=true;BABY.g.position.set(x,y,z);BABY.g.rotation.set(0,ry,0);BABY.g.scale.setScalar(s);BABY.open(1)};
const ARM=mkArm(SKIN,30),arm2=(g,pts,a,b)=>{g.add(ARM.g);ARM.g.visible=true;bend(ARM,pts,a,b)};
// a scrap of old net the baby still wears like a scarf
const netM=0xe8dfae,NETB=new T.Group();BABY.h.add(NETB);for(let i=-3;i<4;i++)box(NETB,i*1.55,-1.2,4.75,.3,2.5,.3,netM);for(let j=0;j<3;j++)box(NETB,0,-1.1+j*1.05,4.8,10.6,.3,.3,netM);for(const s of[-1,1])for(let j=0;j<3;j++)box(NETB,s*5.35,-1.1+j*1.05,0,.3,.3,9.6,netM);
// ---------------- submarine: glass nose at +z. Real people are twice this size.
function mkSub(c,d,seats,o={}){
  const g=new T.Group();box(g,0,-3.1,-3.6,6.6,6.2,7.4,c,{r:1.6});box(g,0,-2.6,-8,4.6,5,3.4,d,{r:1.2});cyl(g,0,2.8,-3.4,1.5,1.5,d);cyl(g,0,4.2,-3.4,1.75,.35,0xe9edf2);
  const rr=ringM(g,0,0,.2,3.15,.42,0xe9edf2);box(g,0,-2.5,-.2,5,5,.3,0x20344a,{r:.1});box(g,0,-3.05,1.1,4.6,.5,2.6,0x2b3c52,{r:.1});
  for(const[x,y,k]of[[-1.3,1.2,0xff5a4a],[-.5,1.5,0x5ff0a0],[.4,1.4,0xffd24a],[1.3,1.2,0x5fc8ff]])box(g,x,y,0,.34,.24,.1,k,{b:1});
  const gl=new T.Mesh(new T.SphereGeometry(3.15,24,16,0,Math.PI*2,0,Math.PI*.62),clear(0xa8e6ff,.16));gl.rotation.x=Math.PI/2;gl.position.z=.9;g.add(gl);const hi=box(g,-1.5,1.6,2.95,.9,.22,.08,clear(0xffffff,.55),{b:1});hi.rotation.set(-.5,-.4,.5);
  for(const s of[-1,1]){box(g,s*3.7,-.6,-4.4,1.6,.5,4,d,{r:.2});cyl(g,s*2.9,-3.6,.4,.6,1,0x3a4658);box(g,s*2.9,-3.5,1,.8,.8,.3,0xfff4b8,{b:1,r:.1});box(g,s*2.2,-4.1,-4,.5,1,5.4,0x3a4658,{r:.15})}
  const pr=new T.Group();pr.position.set(0,0,-10.1);g.add(pr);for(let i=0;i<4;i++){const b=new T.Group();b.rotation.z=i*Math.PI/2;pr.add(b);box(b,0,.3,0,.8,2.2,.25,0xf2c14e,{r:.1})}box(pr,0,-.45,0,.9,.9,.8,0x3a4658,{r:.2});
  box(g,0,2.1,-3.6,.4,1.2,6,d,{r:.15});const l=new T.PointLight(0xffe6b8,o.l??14,11,1.4);l.position.set(0,1.9,3.6);g.add(l);
  const P=seats.length===3?[[-1.55,.3],[0,1],[1.55,.3]]:[[0,.9]];seats.forEach((q,i)=>{g.add(q.g);q.g.position.set(P[i][0],-2.5,P[i][1]);q.g.scale.setScalar(seats.length===3?.47:.62)});return{g,pr,l,seats}}
const SUB=mkSub(0xf0512e,0xb93a22,SEAT),POD=mkSub(0x8fd14a,0x5f9a34,[PM]);
const CLAW=new T.Group();POD.g.add(CLAW);CLAW.position.set(2.9,-2.2,1);box(CLAW,0,-.3,1.8,.5,.5,3.6,0xe9edf2,{r:.12});const CJ=[-1,1].map(s=>{const q=new T.Group();q.position.set(0,0,3.6);CLAW.add(q);box(q,s*.3,-.2,.8,.28,.4,1.7,0xf2c14e,{r:.08});return q});
const subAt=(s,g,x,y,z,o={})=>{g.add(s.g);s.g.visible=true;s.g.position.set(x,y,z);s.g.rotation.set(o.rx??0,o.ry??0,o.rz??0);s.g.scale.setScalar(o.s??1);s.pr.rotation.z=(o.sp??12)*NOW;s.l.intensity=(o.l??14)*((o.s??1)**1.4);s.seats.forEach((q,i)=>{q.g.visible=true;rest(q);smile(q,0);wide(q,1);blink(q,NOW+i*.8)})};
// ---------------- drifting bits and bubbles
const SNW=[];for(let i=0;i<170;i++){const s=.1+rnd()*.16;SNW.push([box(S,0,0,0,s,s,s,0x9fd6e8,{b:1}),rnd(),rnd(),rnd(),.3+rnd()*.7])}
const drift=(t,x,y,z,w=50,h=40,d=40,on=1,v=1)=>SNW.forEach(([m,a,b,c,q])=>{m.visible=!!on;m.position.set(x+(a-.5)*w+Math.sin(t*.5+b*9)*.8,y+h/2-((((b*h+t*q*v)%h)+h)%h),z+(c-.5)*d)});
const bm=clear(0xbdf0ff,.5),BUB=[];for(let i=0;i<80;i++){const s=.2+rnd()*.5;BUB.push([box(S,0,0,0,s,s,s,bm,{b:1,r:s*.3}),rnd(),rnd(),rnd(),4+rnd()*6])}
const bub=(t,x,y,z,w=3,h=18,on=1)=>BUB.forEach(([m,a,b,c,q])=>{m.visible=!!on;const u=(b+t*q/h)%1;m.position.set(x+(a-.5)*w*(1+u)+Math.sin(t*3+a*9)*.3,y+u*h,z+(c-.5)*w*(1+u))});
const ROCKS=[];for(let i=0;i<46;i++){const s=.8+rnd()*2.6;ROCKS.push([box(S,0,0,0,s,s*.8,s,[0x35566a,0x2c485c,0x456a7c][i%3],{r:.15}),rnd()-.5,rnd(),rnd()-.5,rnd()*6])}
const beamG=new T.ConeGeometry(5,70,28,1,true).translate(0,-35,0),BEAM=new T.Mesh(beamG,new T.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,fog:false}));S.add(BEAM);
const beam=(g,p,q,on=1,o=.2)=>{g.add(BEAM);BEAM.visible=!!on;BEAM.material.opacity=o;BEAM.position.set(...p);BEAM.quaternion.setFromUnitVectors(V(0,-1,0),V(q[0]-p[0],q[1]-p[1],q[2]-p[2]).normalize())};
// ================= the base from outside =================
const EX=set(4000),FH=[-1,1].map(s=>{const g=new T.Group();EX.add(g);box(g,s*60,-40,-20,120,40,160,0x2b5063,{ns:1});return g});
for(let i=0;i<26;i++){const z=46-i*5,w=2+rnd()*5;box(FH[0],w/2-.4,-36-rnd()*3,z,w*1.0,36,5,0x254659,{ns:1});box(FH[1],-w/2+w+.2,-36,z,w,35.9,5,0x254659,{ns:1})}
for(const[i,g]of FH.entries()){const s=i?1:-1;for(let k=0;k<44;k++){const w=1+rnd()*4.5;box(g,s*(8+rnd()*46),-.5,40-rnd()*90,w,.8+rnd()*w*.8,w,[0x36627a,0x2f566b,0x43748a][k%3],{r:.2})}
  for(let k=0;k<14;k++){const x=s*(9+rnd()*24),z=26-rnd()*46,c=[0xff6f91,0x54e0c8,0xffb04a,0xb07aff][k%4],q=new T.Group();q.position.set(x,0,z);g.add(q);for(let j=0;j<4;j++){const h=1+rnd()*3;box(q,(rnd()-.5)*2,0,(rnd()-.5)*2,.45,h,.45,c,{r:.12});box(q,q.children[q.children.length-1].position.x,h,q.children[q.children.length-1].position.z,.6,.4,.6,0xffffff,{r:.1,b:1})}}}
const BS=new T.Group();EX.add(BS);
{const w=0xe6ebf0,d=0xb9c4cf,o=0xf08a2e;box(BS,0,2,0,13,8.6,11,w,{r:2});box(BS,0,1.6,0,13.3,1,11.3,o,{r:.3});box(BS,0,8.4,0,13.1,.8,11.1,o,{r:.3});ringM(BS,0,6.1,5.6,2.3,.42,0x6c7a88);
 const wd=cyl(BS,0,0,0,2.25,.3,0xffc766,{b:1,n:32});wd.rotation.x=Math.PI/2;wd.position.set(0,6.1,5.5);
 for(const s of[-1,1]){const t=cyl(BS,0,0,0,1.7,5,d);t.rotation.z=Math.PI/2;t.position.set(s*8.4,5,0);box(BS,s*13,2.2,0,6.6,6.6,7.6,w,{r:1.5});box(BS,s*13,5,0,6.8,.7,7.8,o,{r:.2});for(const x of[-1.5,1.5]){const m=cyl(BS,0,0,0,.85,.3,0xffd98a,{b:1,n:20});m.rotation.x=Math.PI/2;m.position.set(s*13+x,6.9,3.75);}for(const x of[-2,2])for(const z of[-2.5,2.5])box(BS,s*13+x,-.5,z,.7,3,.7,0x6c7a88,{r:.1})}
 for(const x of[-5,5])for(const z of[-4,4]){box(BS,x,-.5,z,1,3,1,0x6c7a88,{r:.1});box(BS,x,-.3,z,2.2,.7,2.2,0x6c7a88,{r:.15})}
 box(BS,4,9.2,-2,.35,6,.35,0x6c7a88);box(BS,-3.4,9.2,2,2.2,1,2.2,0x6c7a88,{r:.2});box(BS,-3.4,10,2,1.7,1.5,1.9,0x3a4658,{r:.3})}
const BLINK=box(BS,4,15.1,-2,.8,.8,.8,0xff4a3a,{b:1}),LENS=box(BS,-3.4,10.25,2.95,1.2,1.1,.3,0xfff6d0,{b:1,r:.15});
const exA=lamp(EX,0xffc27a,90,34,0,8,13),exB=lamp(EX,0x49c6e8,160,60,-16,20,24),LAVA=lamp(EX,0xff7a2a,0,80,0,-10,4);
const GLOWP=box(EX,0,-44,-10,60,1,150,new T.MeshBasicMaterial({color:0xff6a1e,fog:false}),{b:1});
// ================= inside the base =================
const IN=set(4800),BKW=new T.Group();IN.add(BKW);
{const sh=new T.Shape();sh.moveTo(-13,-.5);sh.lineTo(13,-.5);sh.lineTo(13,16);sh.lineTo(-13,16);sh.closePath();const h=new T.Path();h.absarc(0,7.4,3.7,0,Math.PI*2,true);sh.holes.push(h);const w=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.8,bevelEnabled:false,curveSegments:40}),new T.MeshLambertMaterial({color:0x6f8fa6}));w.position.z=-4.8;w.receiveShadow=true;IN.add(w);
 for(const z of[-3.9,-4.9]){ringM(IN,0,7.4,z,3.8,.42,0xe08a34)}for(let i=0;i<12;i++){const a=i*Math.PI/6;box(IN,Math.sin(a)*3.8,7.4+Math.cos(a)*3.8-.2,-3.45,.4,.4,.3,0xf6e0b0,{r:.08})}
 for(let y=0;y<4;y++)for(const s of[-1,1]){box(IN,s*8.6,.3+y*3.9,-3.9,6.2,3.5,.25,y%2?0x7c9db4:0x84a6bd,{r:.1})}box(IN,0,.3,-3.9,10,2.5,.25,0x7c9db4,{r:.1});box(IN,0,12,-3.9,10,3.3,.25,0x7c9db4,{r:.1});
 for(let x=-6;x<7;x++)for(let z=-2;z<9;z++)box(IN,x*2,-.5,z*2,1.94,.5,1.94,(x+z)&1?0x41596c:0x4a6478,{ns:1});
 for(const s of[-1,1])for(let y=0;y<4;y++)for(let z=0;z<5;z++)box(IN,s*11,y*4,-2+z*4.2,.5,3.9,4.1,(y+z)&1?0x5d7c92:0x65869d,{r:.1});
 for(const[y,c,r]of[[13.4,0xe0574a,.4],[14.4,0xf2b94a,.3],[12.6,0x5ab0c8,.25]]){const p=cyl(IN,0,0,0,r,24,c);p.rotation.z=Math.PI/2;p.position.set(0,y,-3.1);for(const x of[-6,-2,3,7])box(IN,x,y-.55,-3.1,.5,1.1,1.1,0xe6ebf0,{r:.1})}
 for(const[x,c]of[[6.2,0xe0574a],[7.2,0x5ab0c8]]){cyl(IN,x,0,-3,.35,12.6,c);ringM(IN,x,5,-2.5,.6,.13,0xf2c14e)}
 for(const s of[-1])for(let i=0;i<3;i++)box(IN,s*7,1+i*2.3,-3.1,2.8,2,1.5,[0xd8a05a,0x6aa88c,0xc8705a][i],{r:.15});
 for(let y=0;y<4;y++)for(let x=-3;x<4;x++)box(BKW,x*3.6,y*4,17,3.5,3.9,.5,(x+y)&1?0x5d7c92:0x65869d,{r:.1});for(const y of[3,7.5]){box(BKW,-4.5,y,15.6,7,.4,2.6,0xd8a05a,{r:.1});for(let i=0;i<5;i++)box(BKW,-7+i*1.25,y+.4,15.6,.9,1+(i%3)*.5,.9,[0xe0574a,0xf2c14e,0x5ab0c8][i%3],{r:.1})}box(BKW,4.6,2,16.3,4,8,.5,0xe08a34,{r:.3})}
const GLASS=new T.Mesh(new T.CircleGeometry(3.7,40),clear(0x8fdcf0,.1));GLASS.position.set(0,7.4,-4.4);IN.add(GLASS);const RIP=[0,1].map(()=>{const m=new T.Mesh(new T.RingGeometry(.92,1,40),clear(0xd8fbff,.7));m.position.set(.2,7.6,-4.2);IN.add(m);return m});
const inL=lamp(IN,0xffdcae,190,34,-3,12.5,9),inC=lamp(IN,0x59e0ff,0,26,1.5,9,-9);
const SEA=box(IN,0,-30,-70,160,90,1,new T.MeshBasicMaterial({color:0x051824,fog:false}),{b:1});
const LEV=new T.Group();LEV.position.set(4.6,5.6,-3.4);IN.add(LEV);box(LEV,0,-1.4,0,2,2.8,.5,0xf2c14e,{r:.1});box(LEV,0,-1.1,.15,1.4,2.2,.5,0x2c3646,{r:.1});const LVH=new T.Group();LVH.position.z=.5;LEV.add(LVH);box(LVH,0,0,0,.35,1.7,.35,0xe6ebf0,{r:.08});box(LVH,0,1.5,0,1,.6,.6,0xe0352a,{r:.15});
const LT=canvas(2.2,.7,440,140);LT.c.fillStyle='#f2c14e';LT.c.fillRect(0,0,440,140);LT.c.fillStyle='#20242e';LT.c.font='bold 92px sans-serif';LT.c.textAlign='center';LT.c.fillText('BIG LIGHT',220,102);LT.t.needsUpdate=true;LT.m.position.set(0,1.95,.1);LEV.add(LT.m);
// the board where the knocks are counted
const BRD=new T.Group();IN.add(BRD);box(BRD,0,-4.3,-.2,8.4,8.6,.3,0x8a5a34,{r:.1});const BC=canvas(7.8,8,780,800);BRD.add(BC.m);let bk='';
const board=n=>{if(bk===n)return;bk=n;const c=BC.c;c.fillStyle='#f6f8f4';c.fillRect(0,0,780,800);c.lineCap='round';[5,4,3,2].slice(0,n).forEach((k,i)=>{c.fillStyle='#20364a';c.font='bold 74px sans-serif';c.textAlign='left';c.fillText('NIGHT '+(i+1),36,128+i*150);c.strokeStyle='#d8342f';c.lineWidth=20;for(let j=0;j<k;j++){c.beginPath();c.moveTo(390+j*72,62+i*150);c.lineTo(382+j*72,138+i*150);c.stroke()}});if(n>4){c.fillStyle='#d8342f';c.font='bold 92px sans-serif';c.fillText('NIGHT 5',36,738);c.fillRect(520,660,24,88);c.lineWidth=14;c.beginPath();c.arc(532,704,76,.3,Math.PI*2+.1);c.stroke()}BC.t.needsUpdate=true};
const MUG=new T.Group();box(MUG,0,0,0,.8,.9,.8,0xffffff,{r:.15});box(MUG,0,.25,0,.84,.25,.84,0xe0574a,{r:.05});const POT=new T.Group();cyl(POT,0,0,0,1.1,1.3,0x8b97a5);cyl(POT,0,1.3,0,1.2,.2,0xc9d2db);box(POT,0,1.5,0,.4,.35,.4,0x2c3646,{r:.1});IN.add(MUG,POT);
// ================= the dock =================
const DK=set(5400);for(let x=-7;x<8;x++)for(let z=-6;z<9;z++)if(!(Math.abs(x)<4&&z>-4&&z<5))box(DK,x*3,-.6,z*3,2.92,.6,2.92,(x+z)&1?0x506a7e:0x5a768b,{ns:1});
for(let y=0;y<8;y++)for(let x=-6;x<7;x++)box(DK,x*4,y*4,-18,3.9,3.9,.6,(x+y)&1?0x3e5a70:0x46647b,{r:.1,ns:1});const PW=box(DK,0,-2.2,1.5,21,.6,24,0x1fa8b8,{b:1});for(const[x,z,w,d]of[[0,-10.4,23,1],[0,13.6,23,1],[-10.9,1.5,1,24],[10.9,1.5,1,24]])box(DK,x,0,z,w,.5,d,0xf2c14e,{r:.1});
for(const s of[-1,1]){box(DK,s*12.5,0,-14,1.2,24,1.2,0xe08a34,{r:.1});for(let i=0;i<3;i++)box(DK,s*(15),0+i*2.6,-11+i*.4,4.4,2.5,4,[0xd8a05a,0x6aa88c,0xc8705a][(i+(s>0?1:0))%3],{r:.15})}box(DK,0,23,-14,27,1.3,1.3,0xe08a34,{r:.1});
const dkL=lamp(DK,0xffe2b8,520,70,-9,24,20),dkR=lamp(DK,0xff3a2a,0,60,8,20,14);const SPK=[];for(let i=0;i<34;i++)SPK.push([box(DK,0,0,0,.22,.22,.22,i%2?0xfff2a0:0xffb03a,{b:1}),rnd()-.5,rnd(),rnd()]);
const sparks=(t,x,y,z,on)=>SPK.forEach(([m,a,b,c],i)=>{const u=(t*1.9+b)%1;m.visible=!!on;m.position.set(x+a*9*u,y+(3+c*5)*u-9*u*u,z+c*4*u)});
const TORCH=new T.Group();DK.add(TORCH);box(TORCH,0,0,0,.35,.35,1.6,0x3a4658,{r:.08});box(TORCH,0,.02,.95,.25,.3,.5,0x8ff0ff,{b:1});
// ================= old net on the sea floor =================
const NT=set(6000);box(NT,0,-4,0,140,4,120,0x2f5a6e,{ns:1});for(let i=0;i<34;i++){const w=1+rnd()*4,a=rnd()*6.3,r=13+rnd()*26;box(NT,Math.cos(a)*r,-.4,Math.sin(a)*r-8,w,w*(.6+rnd()*.7),w,[0x3b6d86,0x325f76,0x4a8098][i%3],{r:.2})}
for(let i=0;i<16;i++){const x=(rnd()-.5)*34,z=-7-rnd()*12,c=[0xff6f91,0x54e0c8,0xffb04a,0xb07aff][i%4];for(let j=0;j<3;j++)box(NT,x+j*.8,0,z+(j%2),.5,1.4+rnd()*4,.5,c,{r:.12})}
box(NT,3.8,0,-3.4,6.4,8.6,5,0x3b6d86,{r:.8});box(NT,1.5,0,-4,5,4,5,0x325f76,{r:.6});const NET=new T.Group();NT.add(NET);NET.position.set(3.2,4.4,0);for(let i=-4;i<5;i++){box(NET,i*.95,-3.4,0,.16,6.8,.16,netM);box(NET,0,i*.8-.08,.05,7.8,.16,.16,netM)}
const NET2=NET.clone();NT.add(NET2);const ntA=lamp(NT,0xffe2b0,150,40,-6,10,14),ntB=lamp(NT,0xff9ac0,0,16,3,5,3);
// ================= open water, on the way up =================
const WU=set(6500);const RAY=[];for(let i=0;i<7;i++){const m=new T.Mesh(new T.PlaneGeometry(3+i%3*2,90),clear(0xe8ffff,.09));m.position.set(-16+i*5.4,24,-34-i);m.rotation.z=.22;WU.add(m);RAY.push(m)}
const wuA=lamp(WU,0xffe6c0,110,60,-10,8,22),wuB=lamp(WU,0x59e0ff,120,70,10,-10,16);
// ================= the surface =================
const SF=set(7200),sg=new T.PlaneGeometry(200,200,48,48);sg.rotateX(-Math.PI/2);const sb=sg.attributes.position.array.slice(),SEAM=new T.Mesh(sg,new T.MeshLambertMaterial({color:0x2f9fc4,flatShading:true,side:T.DoubleSide}));SEAM.receiveShadow=true;SF.add(SEAM);
const wv=(x,z,t)=>.55*Math.sin(x*.21+t*1.1)+.5*Math.sin(z*.27+t*1.4)+.3*Math.sin((x+z)*.5+t*1.9);
const waves=t=>{const p=sg.attributes.position;for(let i=0;i<p.count;i++)p.array[i*3+1]=wv(sb[i*3],sb[i*3+2],t);p.needsUpdate=true;sg.computeVertexNormals()};
const SUNB=cyl(SF,0,0,-150,20,1,new T.MeshBasicMaterial({color:0xfff0b0,fog:false}),{b:1,n:40});SUNB.rotation.x=Math.PI/2;SUNB.position.set(6,20,-150);
const BOAT=new T.Group();SF.add(BOAT);{box(BOAT,0,-2,0,9,4.4,22,0xe8452e,{r:1});box(BOAT,0,-2.6,11,6,4.6,5,0xe8452e,{r:1.2});box(BOAT,0,2.2,0,9.4,.7,22.4,0xffffff,{r:.2});box(BOAT,0,2.6,-3,6.6,5,9,0xffffff,{r:.4});box(BOAT,0,7.4,-3,7.2,.6,9.8,0xe8452e,{r:.2});for(const s of[-1,1])for(const z of[-5.5,-3,-.5])box(BOAT,s*3.32,4.6,z,.15,1.6,1.6,0xffd98a,{b:1,r:.05});for(const x of[-2,0,2])box(BOAT,x,4.6,1.5,1.6,1.7,.15,0xffd98a,{b:1,r:.05});box(BOAT,0,8,-4,.4,6,.4,0x6c7a88);for(let i=0;i<6;i++)for(const s of[-1,1])box(BOAT,s*4.5,2.8,-9+i*3.6,.2,1.6,.2,0xffffff)}
const BBL=box(BOAT,0,14,-4,1,.8,1,0xff4a3a,{b:1});{const t=canvas(9,1.5,900,150);t.c.fillStyle='#e8452e';t.c.fillRect(0,0,900,150);t.c.fillStyle='#fff';t.c.font='bold 118px sans-serif';t.c.textAlign='center';t.c.fillText('RESCUE',450,116);t.t.needsUpdate=true;t.m.position.set(-4.54,.9,0);t.m.rotation.y=-Math.PI/2;BOAT.add(t.m);const u=t.m.clone();u.position.x=4.54;u.rotation.y=Math.PI/2;BOAT.add(u)}
const sfL=lamp(SF,0xffc27a,0,40,0,9,8);
// ================= the boat cabin =================
const CB=set(7900);for(let y=0;y<9;y++)box(CB,0,y*1.6,-4,26,1.55,.6,y%2?0xa86f42:0x9c653a,{r:.06,ns:1});for(let x=-6;x<7;x++)box(CB,x*2,-.5,3,1.94,.5,16,x%2?0x7a4c2c:0x845432,{ns:1});
{box(CB,0,0,0,11,2,5.6,0x6b4226,{r:.15});box(CB,0,2,0,10.6,1,5.2,0xf4f0e6,{r:.3});box(CB,-5.6,0,0,.6,5.4,5.8,0x6b4226,{r:.15});box(CB,-4.1,2.9,0,2.3,.9,4,0xffffff,{r:.35})}const BLK=box(CB,2.1,2.8,0,7,3.9,5.3,0xe8452e,{r:.7});for(const x of[.2,2.4,4.4])box(CB,x,2.78,0,.5,3.94,5.36,0xffd24a,{r:.1});
ringM(CB,2.4,8.6,-3.6,1.9,.35,0xf2c14e);{const m=cyl(CB,0,0,0,1.85,.2,0x1c3a6a,{b:1,n:30});m.rotation.x=Math.PI/2;m.position.set(2.4,8.6,-3.65);box(CB,2.9,8.7,-3.5,1,1,.1,0xfff3c9,{b:1,r:.05});box(CB,1.5,9.3,-3.5,.16,.16,.1,0xffffff,{b:1});box(CB,1.7,8,-3.5,.12,.12,.1,0xffffff,{b:1})}
const LN=new T.Group();CB.add(LN);LN.position.set(-3.2,12.4,-1);box(LN,0,-1.6,0,.1,1.6,.1,0x2c2018);box(LN,0,-3,0,1.1,1.4,1.1,0xffd98a,{b:1,r:.15});box(LN,0,-1.7,0,1.4,.3,1.4,0x3a2a1c,{r:.08});const cbL=lamp(CB,0xffb868,130,26,-3,9.4,3),cbM=lamp(CB,0x7fb0ff,70,26,5,9,8);
// ================= under the boat at night =================
const UB=set(8600);{const h=new T.Group();UB.add(h);UB.h=h;box(h,0,0,0,9,5,24,0xb93a26,{r:2});box(h,0,-.5,0,1.4,2,20,0x8a2a1c,{r:.3});box(h,0,.4,13,5.6,4.6,6,0xb93a26,{r:1.8});const p=new T.Group();p.position.set(0,-.4,-13);h.add(p);h.p=p;for(let i=0;i<3;i++){const b=new T.Group();b.rotation.z=i*2.1;p.add(b);box(b,0,.2,0,.8,2,.25,0xf2c14e,{r:.1})}const s=new T.Mesh(new T.PlaneGeometry(260,260),clear(0x3f7fb8,.5));s.rotation.x=Math.PI/2;s.position.y=3;UB.add(s);const m=new T.Mesh(new T.CircleGeometry(9,30),clear(0xe8f6ff,.5));m.rotation.x=Math.PI/2;m.position.set(-13,2.8,-16);UB.add(m)}
const ubL=lamp(UB,0xa8d4ff,260,60,-8,-9,18),ubC=lamp(UB,0x59e0ff,160,50,8,-20,8);
// ---------------- scene helper
const ALL=[EX,IN,DK,NT,WU,SF,CB,UB];let NOW=0;
const show=(g,t,o={})=>{NOW=t;stage('NONE');ALL.forEach(q=>q.visible=q===g);const c=new T.Color(o.bg??0x06202e);S.background=o.sky??c;K.SKYG.visible=!!o.stars;K.SKYG.position.set(g?g.position.x:0,-25,0);if(!g)return hideAll();S.fog.color.copy(o.fc?new T.Color(o.fc):c);S.fog.density=o.fog??0;hemi.color.set(o.hc??0x9fd4ff);hemi.intensity=o.h??.9;sun.color.set(o.sc??0xbfe6ff);sun.intensity=o.sun??.9;
  const a=o.at??[0,4,0],d=o.dir??[-20,40,26];sun.position.set(g.position.x+a[0]+d[0],a[1]+d[1],a[2]+d[2]);sun.target.position.set(g.position.x+a[0],a[1],a[2]);sun.target.updateMatrixWorld();
  for(const q of[ME,CAP,COOK]){q.g.visible=false;rest(q);smile(q,0);wide(q,1);q.g.rotation.set(0,0,0);blink(q,t+(q===CAP?1:q===COOK?2:0))}
  inC.color.set(0x59e0ff);BIG.g.visible=BABY.g.visible=ARM.g.visible=SUB.g.visible=POD.g.visible=BEAM.visible=MUG.visible=POT.visible=BRD.visible=TORCH.visible=false;LAVA.intensity=0;inC.intensity=0;ntB.intensity=0;dkR.intensity=0;dkL.intensity=520;inL.intensity=190;inL.color.set(0xffdcae);GLOWP.visible=false;NETB.visible=true;
  drift(t,0,0,0,1,1,1,0);bub(t,0,0,0,1,1,0);sparks(t,0,0,0,0);ROCKS.forEach(r=>r[0].visible=false);RIP.forEach(m=>m.visible=false);BS.visible=true;BS.position.set(0,0,0);BS.rotation.set(0,0,0);FH.forEach(f=>f.position.set(0,0,0));LENS.material.color.set(0x56616e);BLINK.visible=(t%1)<.5;LVH.rotation.x=-.7};
const ring=(ts,T)=>RIP.forEach((m,i)=>{const u=T.map(x=>(ts-x-.02-i*.07)/.35).find(u=>u>0&&u<1);m.visible=u!==undefined;if(u!==undefined){m.scale.setScalar(.4+u*3);m.material.opacity=.75*(1-u)}});
// an arm tip that comes out of the dark and taps the glass
const tipArm=(t,k,far=0)=>{const w=.35*Math.sin(t*2);arm2(IN,[[13,-5-far,-34],[9.5,1,-24],[6,9+w,-15-far*.3],[2.6,11+w,-10+k*.8-far*.4],[.7,8.6+w*.4,-7.6+k*1.9-far*.5],[.15,7.5,-6.6+k*1.75-far*.6]],3,.75)};
const seaIn=t=>drift(t,4800,7,-16,26,22,18);
const quake=(t,a)=>[a*Math.sin(t*47),a*Math.cos(t*39)];
const exW=t=>{drift(t,4000,18,10,70,50,60);exB.intensity=160};
const N5=[0,.36,.72,1.08,1.44].map(x=>x+.1),f=x=>x-.08;   // knocks; f = offset used by the cue list
const J=(l,s)=>at(l,s)-.02;
const wob=(t,a=1)=>({rx:.05*a*Math.sin(t*1.7),rz:.06*a*Math.sin(t*1.3),ry:.1*a*Math.sin(t*.9)});
K.play([
 // 0 something taps the glass
 {at:0,draw({t,ts,p}){show(IN,t,{h:.55});seaIn(t);const k=tap(ts,N5);tipArm(t,k);ring(ts,N5);inC.position.set(2,9.5,-7.5);inC.intensity=150;inL.intensity=120;put(ME,IN,-2.1,0,.8,mix(.5,2.6,ease((ts-.25)/.4)));scared(ME);ME.g.position.x-=.5*ease((ts-.3)/.5);ME.aR.rotation.z=.5;ME.aL.rotation.z=-.5;cm(IN,[mix(.9,.3,p),7,mix(19,15.5,p)],[mix(-.4,-.2,p),6.8,-4])}},
 {at:0,off:J(0,'And we'),shadows:1,draw({t,ts,p}){show(EX,t,{bg:0x04141e,fog:.0105,h:.55,sun:.45});exW(t);exA.intensity=130;bub(t,4005,15,-2,1.5,16);arm2(EX,[[46,-6,-34],[30+ts*3,6,-24],[20+ts*5,18+ts,-13],[13+ts*6,15+ts*1.5,-3],[9+ts*7,9+ts*2,5],[6+ts*7,8+ts*2,9]],5,1);const k=ease(p);cm(EX,[mix(3,-5,k),mix(9,26,k),mix(25,74,k)],[0,mix(7,15,k),0],50)}},
 // 1 he looks out
 {at:1,draw({t,ts,p}){show(IN,t,{h:.7});inC.position.set(-2,10,-10);inC.color.set(0xd8ecff);inC.intensity=45;const k=ease((ts-.5)/.6);put(ME,IN,0,1.6,mix(2,-1.7,k),Math.PI);ME.head.rotation.y=.5*Math.sin(ts*2.2);worry(ME);wide(ME,1.15);if(ts>1)[-1,1].forEach(s=>{const a=s<0?ME.aL:ME.aR;a.rotation.set(-1.9,0,s*.35)});drift(t,4800,7,-10,14,14,8);cm(IN,[mix(1,-.6,p),7.3,mix(-16.5,-14,p)],[0,7.3,-3])}},
 {at:1,off:J(1,'Nothing'),draw({t,ts,p}){show(IN,t,{h:.55});seaIn(t);put(ME,IN,-1.3,0,.6,Math.PI+.1);ME.aR.rotation.x=-1.2;inL.intensity=130;cm(IN,[mix(1.6,.9,p),8.2,mix(14,9.5,p)],[.2,7.6,-4])}},
 // 2 the three of them
 {at:2,draw({t,ts,p}){show(IN,t,{h:.85});seaIn(t);put(CAP,IN,-3.3,0,2.2,.35);put(ME,IN,0,0,-.6,0);put(COOK,IN,3.3,0,2.2,-.35);POT.visible=true;POT.position.set(3.1,1.9,3.9);COOK.aR.rotation.x=COOK.aL.rotation.x=-.9;const w=(s)=>J(2,s);
   ME.aR.rotation.z=.08+2.4*ease((ts-w('Me'))/.2)*(1-ease((ts-w('captain'))/.25));CAP.aL.rotation.z=-.08-2.4*ease((ts-w('captain'))/.2)*(1-ease((ts-w('cook'))/.25));if(ts>w('cook')&&ts<w('All'))COOK.g.position.y=.5*Math.abs(Math.sin(ts*9));if(ts>w('All')){[ME,CAP,COOK].forEach(q=>worry(q));CAP.head.rotation.y=.5;COOK.head.rotation.y=-.5}else{smile(ME);smile(COOK)}cm(IN,[mix(-2,1.6,p),7,mix(22,19.5,p)],[0,6,0])}},
 // 3 the job, and the net
 {at:3,shadows:1,draw({t,ts,p}){show(EX,t,{bg:0x0a3244,fog:.011,h:1,sun:1});exW(t);bub(t,4000-2,8,14,2,14);subAt(POD,EX,mix(-9,3,p),mix(11,8.5,p),mix(13,27,p),{ry:.5,...{rz:.05*Math.sin(t*2)}});smile(PM);PM.aR.rotation.x=PM.aL.rotation.x=-1;CJ.forEach((c,i)=>c.rotation.y=(i?1:-1)*(.3+.25*Math.sin(t*9)));cm(EX,[mix(6,9,p),11,mix(46,48,p)],[mix(-4,2,p),mix(9.5,8.6,p),10],46)}},
 {at:3,off:J(3,'Once'),shadows:1,draw({t,ts,p}){show(NT,t,{bg:0x0d3c50,fog:.012,h:1,sun:1,at:[0,2,0]});drift(t,6000,8,2,40,26,30);const c=1.05,u=Math.max(0,ts-c);subAt(POD,NT,-4.7,5.6,1.6,{ry:.95,s:.95,rz:.04*Math.sin(t*2)});PM.head.rotation.y=.3;smile(PM,u>.3);CLAW.rotation.y=.2;CJ.forEach((q,i)=>q.rotation.y=(i?1:-1)*(ts<c?.35+.35*Math.sin(t*16):.1));
   NET.rotation.set(-u*.9,0,-.12-u*.2);NET.position.set(3.2,4.4-u*u*5,0+u*1.5);NET2.visible=false;ntB.intensity=70;const k=ease(u/1.1);NETB.visible=u>0;baby(NT,mix(3.1,1.6,k)+.25*Math.sin(t*9)*(u?0:1),mix(3.9,7.6,k)+.2*Math.sin(t*5),mix(-.9,4,k),.27,mix(.1,-.25,k));BABY.idle(t*(u?3.4:6),.62,-1,0);if(!u)BABY.open(.75);cm(NT,[mix(-.6,.6,p),7.6,mix(25,20.5,p)],[mix(-.6,.2,p),5.4,0])}},
 // 4 four knocks
 {at:4,draw({t,ts,p}){show(IN,t,{h:.5});seaIn(t);inL.intensity=90;inL.color.set(0x9fc0ff);put(ME,IN,2.3,0,2.6,-.35);MUG.visible=true;MUG.position.set(1.3,2.5,4.6);ME.aL.rotation.x=-1.1;const j=ease((ts-1.15)/.2);if(j>0){worry(ME);wide(ME,1.25);ME.head.rotation.y=-.6*j}else{smile(ME);blink(ME,t*1.3)}inC.position.set(2,9.5,-7.5);inC.intensity=70;cm(IN,[mix(-1.4,-.4,p),6.6,mix(17.5,14.5,p)],[.7,5.3,0])}},
 {at:4,off:J(4,'But only'),draw({t,ts,p}){show(IN,t,{h:.45});seaIn(t);const T=[0,1,2,3].map(i=>end(4)-J(4,'But only')+.15+i*.33),k=tap(ts,T);tipArm(t,k,1.2*(1-ease(ts/.6)));ring(ts,T);inL.intensity=80;inL.color.set(0x9fc0ff);inC.position.set(2,9.5,-7.5);inC.intensity=190;cm(IN,[mix(-.4,.5,p),7.6,mix(10.5,8.4,p)],[.1,7.5,-5])}},
 // 5 pipes do not count
 {at:5,draw({t,ts,p}){show(IN,t,{h:.85});seaIn(t);put(CAP,IN,1.4,0,2.6,-.1);CAP.aL.rotation.z=-2.5-.15*Math.sin(t*9);talk(CAP,t);CAP.head.rotation.x=-.12;put(ME,IN,-2.4,0,.6,.5);ME.head.rotation.x=-.2;worry(ME,-.8);ME.f.m.scale.set(.8,1,1);cm(IN,[mix(-1,.6,p),5.4,mix(17,15.4,p)],[-.2,mix(6.9,6.4,p),0])}},
 {at:5,off:J(5,'But pipes'),draw({t,ts,p}){show(IN,t,{h:1});BRD.visible=true;board(2);BRD.position.set(0,7.2,2);put(ME,IN,2.5,0,4.1,-.55);worry(ME,-.9);ME.aL.rotation.set(-.5,0,-1.9+.06*Math.sin(t*18));cm(IN,[mix(-1.4,-.4,p),6.9,mix(24.5,21.5,p)],[0,6.3,2])}},
 // 6 third night
 {at:6,draw({t,ts,p}){show(IN,t,{h:.5});seaIn(t);const T=[1.0,1.36,1.72],k=tap(ts,T);tipArm(t,k,.4);ring(ts,T);inL.intensity=90;inL.color.set(0x9fc0ff);inC.position.set(2,9.5,-7.5);inC.intensity=150;put(CAP,IN,-2.6,0,.6,2.6);put(COOK,IN,2.9,0,.9,-2.7);put(ME,IN,.3,0,4.2,Math.PI);[CAP,COOK].forEach(q=>{if(k>0)q.g.position.y=.3*k;q.aL.rotation.z=-.4;q.aR.rotation.z=.4});cm(IN,[mix(-.8,.8,p),8.6,mix(20,16.5,p)],[0,6.9,-3])}},
 {at:6,off:J(6,'So I switched'),draw({t,ts,p}){show(IN,t,{h:.6});seaIn(t);const k=ease((ts-.45)/.25);LVH.rotation.x=mix(-.7,1.15,k);put(ME,IN,3,0,-.6,2.45);ME.g.rotation.y=.75;ME.head.rotation.y=.2;ME.aL.rotation.set(-1.5+.55*k,0,.5);ME.aR.rotation.set(-1.6+.7*k,0,.15);worry(ME,-1);inL.intensity=130;if(k>.5)inC.intensity=160;inC.color.set(k>.5?0xfff0c0:0x59e0ff);cm(IN,[mix(1.4,2.4,p),6.6,mix(12.5,10.6,p)],[3.5,5.9,-2.5])}},
 {at:6,off:J(6,'So I switched')+1.0,shadows:1,draw({t,ts,p}){show(EX,t,{bg:0x04141e,fog:.01,h:.5,sun:.4});exW(t);LENS.material.color.set(0xfff6d0);const a=mix(-.9,.55,ease(ts/1.1));beam(EX,[-3.4,11,2.6],[-3.4+Math.sin(a)*40,24,Math.cos(a)*18+8],1,ts<.1?.1:.26);cm(EX,[mix(-3,2,p),8,mix(44,40,p)],[0,14,0],50)}},
 // 7 the eye
 {at:7,draw({t,ts,p}){show(IN,t,{h:.5});inL.intensity=45;inC.color.set(0xffe8b0);const o=J(7,'an eye')-.1,k=ease((ts-o)/.35);inC.position.set(mix(-7,1,ease(ts/.7)),9,-7.5);inC.intensity=230;big(IN,-7.75,-4.1,-20.4,2.5);BIG.idle(t,1);BIG.open(k);const q=BIG.eyes[1].p;q.scale.set(mix(1.25,.95,ease((ts-o-.6)/.4)),mix(1.7,1,ease((ts-o-.6)/.4)),1);q.position.x=.18*Math.sin(t*1.5);put(ME,IN,-1.6-.5*k,0,2.6+k,Math.PI-.15);ME.aR.rotation.z=.08+.9*k;ME.aL.rotation.z=-.08-.9*k;const s=k>0&&k<1?quake(t,.06):[0,0];cm(IN,[mix(.6,0,p)+s[0],mix(7.7,7.5,p)+s[1],mix(19,15,p)],[0,7.3,-4])}},
 // 8 it only looks, then points up
 {at:8,draw({t,ts,p}){show(IN,t,{h:.6});inC.color.set(0xffc060);inC.position.set(1,8.5,-10);inC.intensity=190;put(ME,IN,0,1.6,-1.6,Math.PI);scared(ME);if(ts>1.1){rest(ME);wide(ME,1.25);worry(ME,.6)}ME.aL.rotation.set(-1.9,0,-.35);drift(t,4800,7,-10,14,14,8);cm(IN,[mix(-1,.3,p),7.4,mix(-15,-12.6,p)],[0,7.3,-3])}},
 {at:8,off:J(8,'It just'),shadows:1,draw({t,ts,p}){show(EX,t,{bg:0x08293a,fog:.0062,h:1,sun:.9,at:[0,14,-6]});exW(t);exB.position.set(-16,26,10);LENS.material.color.set(0xfff6d0);big(EX,0,9,-27,2.5,0,.16);BIG.idle(t,1.1,1);BIG.eyes.forEach(e=>{e.p.position.y=-.38-.35;e.p.position.x=.1*Math.sin(t)});BIG.open((t%3.1)<.16?.1:1);arm2(EX,[[8,8,-20],[24,2,-16],[32,5+2*Math.sin(t),-10],[31,12,-4],[25,13+Math.sin(t*1.5),0]],6,1.2);cm(EX,[mix(7,2,p),mix(12,17,p),mix(66,70,p)],[0,mix(18,21,p),-10],50)}},
 {at:8,off:J(8,'Then it lifted'),shadows:1,draw({t,ts,p}){show(EX,t,{bg:0x08293a,fog:.0062,h:1,sun:.9,at:[0,20,-6]});exW(t);exB.position.set(-16,30,10);LENS.material.color.set(0xfff6d0);big(EX,0,9,-27,2.5,0,.1);BIG.idle(t,1.1,1);const k=ease((ts-.1)/1.5),w=Math.sin(t*1.4);BIG.eyes.forEach(e=>e.p.position.y=mix(-.73,.1,k));arm2(EX,[[8,8,-20],[mix(24,17,k),mix(2,10,k),-15],[mix(32,20,k),mix(5,28,k),-10],[mix(31,18,k)+w*.6,mix(12,44,k),-6],[mix(25,15.5,k)+w,mix(13,61,k),-4]],6,1.2);const c=ease((ts-.3)/1.8);cm(EX,[2,mix(17,13,c),mix(70,76,c)],[mix(0,3,c),mix(21,31,c),-10],mix(50,54,c))}},
 // 9 two knocks and a quake
 {at:9,draw({t,ts,p}){const sh=J(9,'the floor')-.15,on=ts>sh;const[a,b]=on?quake(t,.16):[0,0];show(IN,t,{h:.6});seaIn(t);const T=[.95,1.35],k=tap(ts,T);if(!on)tipArm(t,k,.3);ring(ts,T);inC.color.set(0x59e0ff);inC.position.set(2,9.5,-7.5);inC.intensity=110;inL.intensity=on&&(t*9%1)<.35?60:140;if(on)inL.color.set(0xff7a5a);
   put(CAP,IN,-3.1,0,2.4,.2);put(COOK,IN,3.1,0,2.4,-.2);put(ME,IN,.1,0,.2,on?0:Math.PI);[CAP,COOK,ME].forEach((q,i)=>{if(on){scared(q);q.g.rotation.z=.12*Math.sin(t*17+i*2);q.aL.rotation.z=-1.5-.3*Math.sin(t*21+i);q.aR.rotation.z=1.5+.3*Math.sin(t*19+i)}else if(q!==ME){worry(q);q.head.rotation.y=q===CAP?.5:-.5}});POT.visible=true;const u=Math.max(0,ts-sh);POT.position.set(3.1+u*.6,Math.max(.2,on?3+u*4-9*u*u:1.9),4+u*1.5);if(!on)COOK.aR.rotation.x=COOK.aL.rotation.x=-.9;POT.rotation.z=-u*3*(u<.9?1:0);cm(IN,[mix(-1,1,p)+a,7+b,mix(21.5,19.5,p)],[a,6.2+b,0])}},
 // 10 it is a countdown
 {at:10,draw({t,ts,p}){show(IN,t,{h:1});BRD.visible=true;board(4);BRD.position.set(0,7.4,2);put(ME,IN,-2.3,0,6,Math.PI-.35);ME.head.rotation.y=.3*Math.sin(t*2);ME.aR.rotation.set(-1.2,0,.3);cm(IN,[mix(2,1,p),7.4,mix(24.5,21.5,p)],[0,6.4,2])}},
 {at:10,off:J(10,'It was counting')-.1,draw({t,ts,p}){show(IN,t,{h:1});BRD.visible=true;board(ts>.75?5:4);BRD.position.set(0,7.4,2);const k=ease((ts-.5)/.4);put(ME,IN,3.15,-1.5,4.4,-.35);ME.aL.rotation.set(-.4,0,-1.45);if(ts>.8)scared(ME);else worry(ME);cm(IN,[mix(0,-.4,p),mix(7.4,6,k),mix(21.5,18,p)],[mix(0,.5,k),mix(6.4,5.2,k),2])}},
 // 11 fixing the submarine
 {at:11,shadows:1,draw({t,ts,p}){show(DK,t,{h:.9,bg:0x0c2230,sun:.8});subAt(SUB,DK,0,4.4+.15*Math.sin(t*2),-3,{s:2,ry:-.55,sp:1.5});SEAT.forEach(q=>q.g.visible=false);put(CAP,DK,-6.4,0,11.5,2.3);CAP.aR.rotation.x=-1.5;TORCH.visible=true;TORCH.position.set(-4.3,3,9.4);TORCH.rotation.y=Math.PI*.8;sparks(t,-3.6,3.1,8,1);put(COOK,DK,mix(9.5,5.5,p),0,14.5,-1.3);run(COOK,t,10,.6);COOK.aL.rotation.set(-1.3,0,0);COOK.aR.rotation.set(-1.3,0,0);POT.visible=false;worry(CAP);cm(DK,[mix(9,3,p),13,mix(46,42,p)],[0,6.4,0],46)}},
 {at:11,off:J(11,'We were'),shadows:1,draw({t,ts,p}){show(DK,t,{h:.8,bg:0x0c2230,sun:.7});const kt=end(11)-J(11,'We were')+.4,sh=Math.max(0,1-Math.abs(ts-kt-.1)/.35),[a,b]=quake(t,.25*sh);SEAT.forEach((q,i)=>q.g.visible=i!==1);subAt(SUB,DK,0,4.4+.15*Math.sin(t*2),-3,{s:2,ry:-.2,sp:3});SEAT[1].g.visible=false;dkR.intensity=180*(.5+.5*Math.sin(t*9));dkL.intensity=340;const k=ease(ts/1.1);put(ME,DK,1.25,mix(13.2,10.6,k),-9.5,-.1);const fr=ts>kt-.55;ME.aL.rotation.z=fr?-.9:-1.2-.4*Math.sin(t*11);ME.aR.rotation.z=fr?.9:1.2+.4*Math.sin(t*11);if(ts>kt)scared(ME);else worry(ME);PW.position.y=-1.9+sh*.3*Math.sin(t*30);cm(DK,[mix(-4,-1,p)+a,mix(15,15.6,p)+b,mix(36,27,p)],[a,mix(10.5,12.4,p)+b,-5],44)}},
 // 12 one
 {at:12,draw({t,ts,p}){show(DK,t,{h:.5,bg:0x0c2230,sun:.4});subAt(SUB,DK,0,4.4,-3,{s:2,ry:-.2,sp:3});SEAT.forEach(q=>q.g.visible=false);dkR.intensity=420*(.6+.4*Math.sin(t*11));dkL.intensity=170;put(ME,DK,1.25,10.6,-9.5,-.1);scared(ME);wide(ME,1.4);cm(DK,[.9,15.9,mix(3.5,1.6,p)],[1.2,15.4,-9.5],44)}},
 // 13 away, and the floor opens
 {at:13,shadows:1,draw({t,ts,p}){show(EX,t,{bg:0x08293a,fog:.008,h:.95,sun:.9,at:[0,8,10]});exW(t);const[a,b]=quake(t,.14);subAt(SUB,EX,mix(6,-1,p),mix(7,13,p),mix(10,33,p),{ry:mix(-.5,.1,p),rx:-.18,sp:26});SEAT.forEach(q=>scared(q));bub(t,4000+mix(6,-1,p),9,mix(0,22,p),4,14);cm(EX,[3+a,15+b,58],[mix(3,0,p)+a,mix(8.6,11.6,p)+b,10],46)}},
 {at:13,off:J(13,'And the whole'),shadows:1,draw({t,ts,p}){const k=ease((ts-.25)/1.6),[a,b]=quake(t,.3);show(EX,t,{bg:0x08293a,fog:.0045,h:.8,sun:.8,at:[0,0,0]});exW(t);FH.forEach((f,i)=>{f.position.x=(i?1:-1)*k*12;f.position.y=.25*Math.sin(t*31+i)});GLOWP.visible=true;LAVA.intensity=900*k;LAVA.position.set(0,-12,6);BS.rotation.set(0,0,.14*k+.03*Math.sin(t*23));BS.position.y=-2.5*k;ROCKS.forEach(([m,x,u,z,q],i)=>{m.visible=ts>.3;const v=((ts*.55+u)%1);m.position.set(4000+(i%2?1:-1)*(6+k*9)+x*6,1-v*v*44,z*80+4);m.rotation.set(t*2+q,t+q,0)});bub(t,4000,-10,4,22,46);cm(EX,[mix(-3,3,p)+a,mix(40,50,p)+b,mix(52,58,p)],[a,mix(1,-2,p)+b,2],50)}},
 // 14 home falls, and so do they
 {at:14,shadows:1,draw({t,ts,p}){const[a,b]=quake(t,.2);show(EX,t,{bg:0x08293a,fog:.0045,h:.8,sun:.8,at:[0,-6,0]});exW(t);FH.forEach((f,i)=>f.position.x=(i?1:-1)*mix(17,23,p));GLOWP.visible=true;LAVA.intensity=1100;LAVA.position.set(0,-22,10);const u=ts;BS.position.y=-3-u*3-u*u*5.5;BS.rotation.set(.25*u,.12*u,.16+.28*u);ROCKS.forEach(([m,x,c,z,q],i)=>{m.visible=true;const v=((ts*.6+c)%1);m.position.set(4000+(i%2?1:-1)*(17)+x*8,2-v*v*46,z*80+4);m.rotation.set(t*2+q,t+q,0)});bub(t,4000,-30,2,26,60);cm(EX,[a,mix(36,31,p)+b,mix(40,30,p)],[a,-10+b,0],52)}},
 {at:14,off:J(14,'And it was'),shadows:1,draw({t,ts,p}){const[a,b]=quake(t,.13);show(WU,t,{bg:0x0a1c28,fog:.008,h:.75,sun:.6});RAY.forEach(r=>r.visible=false);wuA.color.set(0xff8a3a);wuA.position.set(0,-16,14);wuA.intensity=420;wuB.intensity=60;subAt(SUB,WU,Math.sin(ts*2)*1.2,mix(3,-2,p),0,{rx:-.25+.2*Math.sin(t*3),rz:.35*Math.sin(t*2.6),ry:.3*Math.sin(t*1.9),sp:3,l:18});SEAT.forEach((q,i)=>{scared(q);q.aL.rotation.z=-2.2-.4*Math.sin(t*19+i);q.aR.rotation.z=2.2+.4*Math.sin(t*17+i)});ROCKS.forEach(([m,x,c,z,q],i)=>{m.visible=i<30;const v=((ts*.7+c)%1);m.position.set(6500+x*34,20-v*40,-9+z*9);m.rotation.set(t*2+q,t+q,0)});drift(t,6500,0,2,30,40,20,1,-26);cm(WU,[mix(2,-1,p)+a,1+b,mix(21,18,p)],[a,mix(1,-.4,p)+b,0])}},
 // 15 caught, and carried up
 {at:15,shadows:1,draw({t,ts,p}){const k=ease(ts/1.15);show(WU,t,{bg:0x0a2636,fog:.006,h:.95,sun:.8});RAY.forEach(r=>r.visible=false);wuA.color.set(0xffc890);wuA.position.set(-8,8,20);wuA.intensity=200;wuB.intensity=260;wuB.position.set(8,-6,16);subAt(SUB,WU,0,mix(-1.6,0,k),0,{rx:mix(-.2,0,k),rz:.3*(1-k)*Math.sin(t*3),sp:3,l:18});SEAT.forEach(q=>scared(q));if(k>.8)SEAT.forEach((q,i)=>{rest(q);wide(q,1.25);worry(q);q.head.rotation.y=.5-.5*i});coil(t,k);drift(t,6500,0,2,34,40,24,1,-8);cm(WU,[mix(5,2,p),mix(1,2.4,p),mix(25,23,p)],[0,mix(-1,-.6,p),-2])}},
 {at:15,off:J(15,'And it carried'),shadows:1,draw({t,ts,p}){const c=new T.Color(0x0a2636).lerp(new T.Color(0x3fb8dc),ease(p*1.05));show(WU,t,{bg:c,fog:.004,h:mix(1,1.7,p),sun:mix(.8,2,p),at:[0,-8,0],dir:[-14,50,24]});RAY.forEach((r,i)=>{r.visible=true;r.material.opacity=.16*p*(.7+.3*Math.sin(t*1.4+i))});wuA.color.set(0xfff0d0);wuA.position.set(-8,8,24);wuA.intensity=240;wuB.intensity=260;wuB.position.set(6,-14,22);
   const y=.5*Math.sin(t*1.6);subAt(SUB,WU,0,y,0,{rz:.05*Math.sin(t*1.6),sp:4,l:16});SEAT.forEach((q,i)=>{wide(q,1.1);if(p>.4)smile(q)});big(WU,-1.5,-42,-14,2.3,0,-.34);BIG.idle(t*1.7,.85,1,-5);BIG.eyes.forEach(e=>e.p.position.y=-.1);BIG.open((t%2.9)<.15?.1:1);coil(t,1,y);bub(t,6500,-34,-4,26,60);drift(t,6500,0,2,60,70,40,1,26);cm(WU,[mix(4,-3,p),mix(3,6,p),mix(36,52,p)],[0,mix(-4,-9,p),-4],50)}},
 {at:15,off:J(15,'All the way'),shadows:1,draw({t,ts,p}){show(SF,t,{sky:K.dawnT,bg:0xf7c9a0,fog:.004,h:1.5,hc:0xfff0e0,sc:0xffd9a8,sun:2.3,dir:[16,26,-22],at:[0,2,0]});SEAM.material.color.set(0x2f9fc4);SUNB.visible=true;BOAT.visible=false;sfL.intensity=200;sfL.position.set(-5,8,16);waves(t);const u=Math.max(0,ts-.15),y=Math.max(1+wv(0,0,t),-7+u*22-16*u*u+ (u>1?0:0));subAt(SUB,SF,0,ts<1.15?-7+22*u-12.4*u*u+1:3.4+wv(0,0,t)*.8,0,{rx:-.35*(1-ease(ts/1.2)),rz:.08*Math.sin(t*2),sp:10});SEAT.forEach(q=>{smile(q);q.aL.rotation.z=-2.4;q.aR.rotation.z=2.4});splash(ts-.25,7200,0,2);cm(SF,[mix(-5,-3,p),mix(4,5,p),mix(27,24,p)],[0,mix(3.6,4,p),0])}},
 // 16 who was riding on its head
 {at:16,shadows:1,draw({t,ts,p}){dawn(t);const r=ease(ts/1.5);big(SF,3,mix(-34,-8,r),-34,2,-.08,.06);BIG.idle(t,1,1,-3);baby(SF,3,mix(-34,-8,r)+30.4,-42.5,.45,-.1);BABY.idle(t*2,.7,-1,2);BIG.open((t%2.6)<.15?.1:1);subAt(SUB,SF,-3.5,2.4+wv(-3,8,t),9,{ry:Math.PI-.5,sp:1,rz:.08*Math.sin(t*2)});splash(ts-.5,7203,-.5,-20,2.2);const c=ease((ts-1.6)/1.2);cm(SF,[mix(-1,1,c),mix(7,13,c),mix(36,16,c)],[mix(.6,2.8,c),mix(8.5,13.5,c),mix(-16,-34,c)],mix(50,46,c))}},
 // 17 the baby from the net
 {at:17,shadows:1,draw({t,ts,p}){dawn(t);big(SF,3,-8,-34,2,-.08,.06);BIG.idle(t,1,1,-3);const h=.35*Math.abs(Math.sin(t*6));baby(SF,3,22.4+h,-42.5,.45,-.05);BABY.idle(t*3,.7,-1,.9);BABY.arms[2].g.visible=true;bend(BABY.arms[1],[[3,1,3],[7,1,4],[9,5,4],[9+1.6*Math.sin(t*10),9,4],[9+3*Math.sin(t*10),12,4]],2.2,.6);BABY.h.rotation.z=.12*Math.sin(t*6);cm(SF,[mix(1.5,3.4,p),mix(25,25.6,p),mix(-18,-22.5,p)],[3.1,mix(24.6,25.2,p),-42],42)}},
 // 18 safe on the boat
 {at:18,shadows:1,draw({t,ts,p}){show(SF,t,{sky:K.skyT,stars:1,bg:0x16304f,fog:.006,h:.9,sun:1.3,sc:0xbcd4ff,at:[0,3,0]});SUNB.visible=false;SEAM.material.color.set(0x1b4a78);waves(t);BOAT.visible=true;BOAT.position.set(0,.8+wv(0,0,t)*.7,0);BOAT.rotation.set(.04*Math.sin(t*1.3),.75,.06*Math.sin(t*1.1));BBL.visible=(t%1)<.5;sfL.position.set(6,9,10);sfL.intensity=170;cm(SF,[mix(3,-2,p),mix(9,8,p),mix(41,36,p)],[0,mix(6.5,6,p),0],48)}},
 {at:18,off:J(18,'I finally'),draw({t,ts,p}){bed(t);const k=ease((ts-.6)/.9);ME.f.eL.scale.y=ME.f.eR.scale.y=mix(.75,.1,k);smile(ME);cm(CB,[mix(-.6,-1.6,p),mix(9.6,8.8,p),mix(14.5,10,p)],[mix(-1.8,-2.9,p),mix(4.9,4.3,p),0])}},
 // 19 five more knocks
 {at:19,draw({t,ts,p}){bed(t);if(ts<.55)ME.f.eL.scale.y=ME.f.eR.scale.y=.1;else{wide(ME,1.4);worry(ME);gasp(ME)}cm(CB,[mix(-2.2,-2.6,p),mix(8.2,7.6,p),mix(7.6,5.4,p)],[mix(-3.1,-3.5,p),mix(4.2,4.1,p),0])}},
 {at:19,off:J(19,'five slow')-.1,shadows:1,draw({t,ts,p}){show(UB,t,{bg:0x08243c,fog:.007,h:.75,sun:.5,dir:[-10,-20,30],at:[0,0,0]});UB.h.position.y=.2*Math.sin(t*1.5);UB.h.rotation.z=.04*Math.sin(t*1.2);const T=K5,k=tap(ts,T),w=.3*Math.sin(t*2);drift(t,8600,-10,0,50,44,40);const o=ease((ts-2.2)/.4);big(UB,-3,-39,-20,1.9,0,-.5);BIG.idle(t,1,1);BIG.open(ease((ts-.2)/.5));BIG.eyes.forEach(e=>{e.p.position.y=.05});arm2(UB,[[7,-40,-14],[14,-28,-5],[13+w,-15,3],[7.5+w,-7.5,7],[2.6,-5.6+k*1.1,7.6],[.6,-3.1+k*2.3,7.6]],4.4,1);cm(UB,[mix(-5,-2,p),mix(-17,-20,p),mix(36,40,p)],[1,mix(-9,-13,p),-2],54)}},
 {at:20,draw(a){show(null,a.t);K.endCard(a)}}]);
// ---------------- shared bits used above
function coil(t,k,y=0){const R=5.3,P=[[16,-42,-16],[15,-24,-12],[mix(13,8.6,k),-9,-7]],n=Math.max(2,Math.round(11*k));for(let i=0;i<=11;i++){if(i/11>Math.max(.15,k))break;const a=-.35+i/11*Math.PI*2.15;P.push([Math.cos(a)*R*1.04,y+Math.sin(a)*R*.98+.3,-5.2+i*.34])}arm2(WU,P,4,1)}
function splash(u,x,y,z,s=1.3){BUB.forEach(([m,a,b,c],i)=>{m.visible=u>0&&u<1.7;const th=a*6.283,r=(3+b*9)*u+2.5;m.position.set(x+Math.cos(th)*r*s,y+((7+c*11)*u-13*u*u)*s,z+Math.sin(th)*r*s);m.scale.setScalar(1)})}
function dawn(t){show(SF,t,{sky:K.dawnT,bg:0xf7c9a0,fog:.0028,h:1.5,hc:0xfff0e0,sc:0xffe0b8,sun:2,dir:[-22,34,30],at:[2,4,-20]});SUNB.visible=true;BOAT.visible=false;SEAM.material.color.set(0x2f9fc4);sfL.intensity=0;waves(t)}
function bed(t){show(CB,t,{h:.45,sun:0});LN.rotation.z=.12*Math.sin(t*1.3);cbL.intensity=85;put(ME,CB,.9,4.75,0,0);ME.g.rotation.set(0,0,Math.PI/2);ME.aR.visible=true}
const K5=[0,.4,.8,1.2,1.6].map(x=>end(19)-J(19,'five slow')+.1+.2+x);
function hideAll(){for(const q of[BIG.g,BABY.g,ARM.g,SUB.g,POD.g,BEAM])q.visible=false;SNW.forEach(a=>a[0].visible=false);BUB.forEach(a=>a[0].visible=false);ROCKS.forEach(a=>a[0].visible=false)}
