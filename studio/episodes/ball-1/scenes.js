// The New Year's Ball: town square, tilted main street, bakery, snow hill with ski jump, night sky. Everyone and everything here is original.
import * as K from '../../kit.js';
const {T,S,box,mix,ease,look,stage,rest,person,worry,talk,gasp,blink,run,sun,hemi,rnd,cam}=K;
const set=(x,tilt=0)=>{const g=new T.Group();g.position.set(x,0,0);g.rotation.x=tilt;S.add(g);g.visible=false;g.updateMatrixWorld();return g};
const lamp=(g,c,i,d,x,y,z)=>{const l=new T.PointLight(c,i,d,1.5);l.position.set(x,y,z);g.add(l);return l};
const cyl=(g,x,y,z,r,h,c,o={})=>{const m=new T.Mesh(new T.CylinderGeometry(o.r2??r,r,h,o.n??12),o.b?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c}));m.position.set(x,y+h/2,z);m.castShadow=!o.b;m.receiveShadow=!o.b;g.add(m);return m};
const label=(w,h,W2,H2,paint)=>{const cv=document.createElement('canvas');cv.width=W2;cv.height=H2;const c=cv.getContext('2d');paint(c);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}))};
const lk=(g,p,q,f)=>{const a=g.localToWorld(new T.Vector3(...p)),b=g.localToWorld(new T.Vector3(...q));look(a.x,a.y,a.z,b.x,b.y,b.z,f)};   // camera in the set's own coordinates
const GLOW=[0xff4f7b,0xffc93d,0x44d7ff,0x6fe06f,0xff9a3d,0xffffff];
// ---- people
const smile=(q,v=1)=>{if(!q.sm)q.sm=[-1,1].map(s=>box(q.head,s*.36,.44,.88,.12,.16,.05,0x6b2a2a,{b:1}));q.sm.forEach(m=>m.visible=!!v);if(v)q.f.m.scale.set(1.5,1,1)};
const scarf=(q,c)=>{box(q.g,0,3.2,.02,1.7,.42,1.3,c,{r:.08});box(q.g,.5,2.1,.6,.42,1.25,.16,c,{r:.04})};
const hat=(q,c,d)=>{box(q.head,0,1.42,0,2.2,.42,2.05,d,{r:.08});box(q.head,0,1.8,-.02,2.06,.55,1.9,c,{r:.12});box(q.head,0,2.3,0,.6,.55,.6,d,{r:.14})};
const N=person({leg:0x3a3140,top:0x2fa35c,skin:0xa86c45,hair:0x2b1a14,face:1,pocket:0});hat(N,0xffc42e,0xfff3d0);scarf(N,0xe23b3b);   // Ned, the ball man
const MAY=person({leg:0x23253a,top:0x35407a,skin:0xf0bd98,hair:0xe6e6ea,face:1,pocket:0});box(MAY.head,0,1.6,0,2.7,.22,2.5,0x1d1d28,{r:.05});box(MAY.head,0,1.8,0,1.9,1.6,1.75,0x1d1d28,{r:.06});box(MAY.head,0,1.85,0,1.96,.35,1.82,0xc33a3a,{r:.03});
box(MAY.head,0,.5,.95,1.05,.22,.14,0xe6e6ea,{r:.05});for(const s of[-1,1])box(MAY.g,s*.42,2.45,.55,.16,.9,.08,0xf2c14e);box(MAY.g,0,2,.56,.7,.6,.12,0xf2c14e,{r:.08});
const TEARS=[];for(let i=0;i<8;i++)TEARS.push([box(MAY.head,0,0,1,.16,.26,.12,0x6fd0ff,{b:1}),i%2?1:-1,i/8]);
const tears=(t,v)=>TEARS.forEach(([m,s,p])=>{const u=(t*1.1+p)%1;m.visible=v;m.position.set(s*(.5+.25*u),.62-1.2*u,.98)});
const BAK=person({leg:0x5a6a8a,top:0xf7f3ea,skin:0xd9956a,hair:0x6b3a20,face:1,pocket:0});box(BAK.head,0,1.5,0,2.2,.6,2.05,0xffffff,{r:.08});box(BAK.head,0,2,0,2.5,1.2,2.3,0xffffff,{r:.25});
const pals=[[0x3f7fd8,0xf0c49a,0x5a3320,0xffd24a],[0xe0567a,0x7b4a2e,0x1f1714,0x7fe0d0],[0xf08a35,0xe8b48a,0xb5502c,0x4c8adf],[0x8a5cd0,0xc98d5f,0x2b1a14,0xff7a9a],[0x2aa198,0xf0bd8c,0xe0b050,0xe23b3b],[0xd8412f,0x9a6440,0x201612,0xffffff],[0xf2c640,0xf3cfae,0x7a3a1e,0x8a5cd0],[0x5fae4f,0xb87a50,0x32201a,0xf08a35]];
const mk=i=>{const [a,s,h,c]=pals[i%8],q=person({leg:[0x3a3f5a,0x4a3a3a,0x2f4a50][i%3],top:a,skin:s,hair:h,face:1,pocket:0});if(i%3!==1)hat(q,c,0xfff3e0);scarf(q,c);return q};
// ---- the ball: a glittering ball that collects frosting, a tuba, snow and a snowman
const BALL=new T.Group(),BR=3;
const ico=(r,keep,cols,basic)=>{const g=new T.IcosahedronGeometry(r,4),p=g.attributes.position,P=[],C=[],c=new T.Color();for(let i=0;i<p.count;i+=3){const v=[0,1,2].map(k=>new T.Vector3().fromBufferAttribute(p,i+k)),m=v[0].clone().add(v[1]).add(v[2]).normalize();if(!keep(m))continue;c.set(cols[Math.floor(rnd()*cols.length)]);v.forEach(q=>{P.push(q.x,q.y,q.z);C.push(c.r,c.g,c.b)})}
  const n=new T.BufferGeometry();n.setAttribute('position',new T.Float32BufferAttribute(P,3));n.setAttribute('color',new T.Float32BufferAttribute(C,3));n.computeVertexNormals();const m=new T.Mesh(n,basic?new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}):new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));m.castShadow=true;return m};
BALL.add(ico(BR,()=>true,[0xffd84a,0xffb82e,0xfff0a0,0xff5f8f,0x4fd8ff,0xffe680,0xffc93d,0x8df08d],1));
const bl=new T.PointLight(0xffd070,90,26,1.4);S.add(bl);
const FROST=new T.Group();BALL.add(FROST);FROST.add(ico(BR+.16,m=>Math.sin(m.x*4+1)+Math.sin(m.y*5)+Math.sin(m.z*4+2)>-.75,[0xff8fc0,0xff9fca,0xff84b8]));
for(let i=0;i<70;i++){const v=new T.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize();const m=box(FROST,0,0,0,.14,.4,.14,GLOW[i%6],{b:1});m.position.copy(v).multiplyScalar(BR+.2);m.rotation.set(rnd()*3,rnd()*3,rnd()*3)}
const tuba=()=>{const g=new T.Group(),c=0xf2b82e;cyl(g,0,2.2,0,.35,1.5,c,{r2:1.35,n:16});cyl(g,0,3.62,0,1.2,.1,0x7a5010,{n:16});cyl(g,0,.2,0,.3,2.2,c);const t=new T.Mesh(new T.TorusGeometry(.95,.27,8,20),new T.MeshLambertMaterial({color:c}));t.position.set(.7,1,0);g.add(t);const u=new T.Mesh(new T.TorusGeometry(.5,.2,8,16),new T.MeshLambertMaterial({color:0xffd268}));u.position.set(.7,1,.2);g.add(u);box(g,1.6,1.7,0,.7,.22,.22,c);return g};
const TUB=tuba();TUB.scale.setScalar(1.15);TUB.position.set(-1.1,2.1,.6);TUB.rotation.z=.42;BALL.add(TUB);
const SNW=ico(BR+.3,m=>Math.sin(m.x*5+.5)+Math.sin(m.y*4+2)+Math.sin(m.z*5)>-.75,[0xffffff,0xf0f6ff,0xe4eefb]);BALL.add(SNW);
const snowman=()=>{const g=new T.Group(),w=0xf6faff;box(g,0,0,0,2.4,2,2.2,w,{r:.3});box(g,0,1.85,0,1.9,1.6,1.8,w,{r:.28});box(g,0,3.3,0,1.6,1.45,1.5,w,{r:.22});for(const y of[2.2,2.75])box(g,0,y,.9,.22,.22,.1,0x20202a);
  g.e=[-1,1].map(s=>box(g,s*.38,4,.74,.26,.32,.08,0x18141c,{b:1}));g.br=[-1,1].map(s=>{const m=box(g,s*.4,4.42,.76,.5,.1,.08,0x3a2a1a);m.rotation.z=-s*.4;return m});box(g,0,3.78,1.05,.22,.22,.75,0xff8a2a,{r:.05});g.m=box(g,0,3.42,.75,.5,.2,.08,0x18141c,{b:1});box(g,0,4.7,0,2,.16,1.9,0x5a3aa0);box(g,0,4.85,0,1.3,.85,1.25,0x5a3aa0,{r:.05});box(g,0,3.15,0,1.7,.3,1.6,0x33b0a0,{r:.06});
  g.a=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.9,2.9,0);g.add(a);box(a,s*.9,0,0,1.8,.16,.16,0x6b4528);box(a,s*1.7,.1,0,.14,.5,.14,0x6b4528);return a});return g};
const SMB=snowman();SMB.position.set(.7,2.7,.5);SMB.scale.setScalar(.85);SMB.rotation.set(.12,0,-.2);BALL.add(SMB);
const SMF=snowman();
const ball=(g,x,y,z,roll,o={})=>{g.add(BALL);BALL.visible=true;BALL.position.set(x,y,z);BALL.rotation.set(roll,0,0);BALL.scale.setScalar(o.s??1);FROST.visible=!!o.f;TUB.visible=!!o.t;SNW.visible=!!o.w;SMB.visible=!!o.m;const w=g.localToWorld(new T.Vector3(x,y+1,z+4*(o.s??1)));bl.position.copy(w);bl.intensity=(o.l??70)*.6};
// ---- shared weather, confetti, fireworks
const SN=[];for(let i=0;i<150;i++){const s=.09+rnd()*.12;SN.push([box(S,0,0,0,s,s,s,0xffffff,{b:1}),rnd(),rnd(),rnd(),3+rnd()*3])}
const snow=(t,x,y,z,on=1)=>SN.forEach(([m,a,b,c,v])=>{m.visible=!!on;m.position.set(x+(a-.5)*28+Math.sin(t+b*9)*.5,y+14-((b*28+t*v)%28),z+(c-.5)*30)});
const CF=[];for(let i=0;i<130;i++)CF.push([box(S,0,0,0,.3,.3,.06,GLOW[i%6],{b:1}),rnd(),rnd(),rnd(),4+rnd()*4]);
const conf=(t,x,y,z,on)=>CF.forEach(([m,a,b,c,v])=>{m.visible=!!on;m.position.set(x+(a-.5)*24,y+13-((b*26+t*v)%26),z+(c-.5)*18);m.rotation.set(t*3+a*9,t*4+b*9,0)});
const FW=[];for(let k=0;k<5;k++){const b=[];for(let i=0;i<42;i++){const v=new T.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize();b.push([box(S,0,0,0,.45,.45,.45,GLOW[k],{b:1}),v])}FW.push(b)}
const fire=(ts,x,y,z,on)=>FW.forEach((b,k)=>{const u=((ts-.1-k*.42)%2.1)/1.5,c=[[-8,6],[8,9],[-3,13],[9,1],[-9,12]][k];b.forEach(([m,v])=>{m.visible=!!on&&ts>.1+k*.42&&u<1;const r=9*(1-(1-u)**2.4);m.position.set(x+c[0]+v.x*r,y+c[1]+v.y*r-3*u*u,z+v.z*r);m.scale.setScalar(Math.max(.05,1.2*(1-u)))})});
const DEB=[];for(let i=0;i<60;i++)DEB.push([box(S,0,0,0,.45,.45,.45,[0xffffff,0xff9fca,0xf0f6ff,0xffd84a][i%4],{b:1}),(rnd()-.5)*18,4+rnd()*12,(rnd()-.2)*12]);
const burst=(u,x,y,z)=>DEB.forEach(([m,a,b,c])=>{m.visible=u>0&&u<1.6;m.position.set(x+a*u,y+b*u-11*u*u,z+c*u);m.rotation.set(u*5+a,u*4,0);m.scale.setScalar(Math.max(.05,1-u*.6))});
// ================= the square with the old clock tower =================
const SQ=set(4000);
box(SQ,0,-1,0,140,1,90,0xe9f1fb,{ns:1});for(let x=-7;x<8;x++)for(let z=-2;z<6;z++)box(SQ,x*3,-.02,z*3,2.92,.1,2.92,(x+z)&1?0x9aa3ba:0xa6afc6,{ns:1});
for(let y=0;y<11;y++)for(const s of[-1,1])box(SQ,s*9.5,y,-13,11,.97,8,y%2?0xb85f47:0xad563f,{r:.04});for(const s of[-1,1]){box(SQ,s*9.5,11,-13,12,.7,9,0xf4f8ff,{r:.2});for(const x of[-2.8,2.8])for(const y of[2,6.4]){box(SQ,s*9.5+x,y,-8.95,2.6,3.2,.2,0xf3e6c8);box(SQ,s*9.5+x,y+.3,-8.85,2,2.6,.2,0xffcf66,{b:1});box(SQ,s*9.5+x,y+.3,-8.7,.14,2.6,.1,0xf3e6c8);box(SQ,s*9.5+x,y-.25,-8.6,2.9,.35,.7,0xffffff,{r:.1})}}
for(let y=0;y<20;y++)box(SQ,0,y,-12,8.4,.97,8.4,y%2?0xe8cfa0:0xdfc492,{r:.05});for(const y of[10.4,20])box(SQ,0,y,-12,9.4,.7,9.4,0xf8f4e8,{r:.08});for(const a of[-1,1])for(const x of[-3.7,-1.9,0,1.9,3.7])if(a<0||Math.abs(x)>3)box(SQ,x,20.7,-12+a*4.2,.35,1.3,.35,0xf8f4e8);box(SQ,0,21.9,-16.2,8.6,.3,.4,0xf8f4e8);
box(SQ,0,0,-7.7,3.6,6,.3,0x6b3f2a,{r:.05});box(SQ,0,6,-7.6,4.4,.5,.6,0xf8f4e8);
const CK=new T.Group();CK.position.set(0,15.2,-7.7);SQ.add(CK);
cyl(CK,0,-.25,0,3.5,.5,0x6b3f2a,{n:32}).rotation.x=Math.PI/2;CK.children[0].position.set(0,0,0);const dial=cyl(CK,0,0,0,3.1,.5,0xfff6dc,{n:32,b:1});dial.rotation.x=Math.PI/2;dial.position.set(0,0,.08);
for(let i=0;i<12;i++){const a=i*Math.PI/6,m=box(CK,Math.sin(a)*2.55,Math.cos(a)*2.55-.25,.38,i%3?.18:.32,.5,.08,0x3a2a24);m.rotation.z=-a}
const hH=new T.Group(),hM=new T.Group();hH.position.z=.46;hM.position.z=.56;CK.add(hH,hM);box(hH,0,-.3,0,.34,1.9,.08,0x20181a);box(hM,0,-.3,0,.22,2.7,.08,0x20181a);box(CK,0,-.2,.6,.4,.4,.1,0xc33a3a);
const clock=m=>{hM.rotation.z=-m/60*Math.PI*2;hH.rotation.z=-m/720*Math.PI*2};   // minutes after 12
const TAG=new T.Group();TAG.position.set(1.4,-3.6,.75);TAG.rotation.z=-.1;CK.add(TAG);box(TAG,0,-.65,0,2.9,1.3,.08,0xfff0b8);const tg=label(2.8,1.2,560,240,c=>{c.fillStyle='#fff0b8';c.fillRect(0,0,560,240);c.fillStyle='#8a2f22';c.font='bold 74px sans-serif';c.textAlign='center';c.fillText('CLOCK LAST',280,100);c.fillText('SET: JULY',280,190)});tg.position.z=.06;TAG.add(tg);box(TAG,0,.6,0,.06,.6,.06,0x8a7050);
const webM=new T.MeshBasicMaterial({color:0xaab2c4});const WEB=new T.Group();CK.add(WEB);for(let i=0;i<5;i++){const m=box(WEB,-3.1,2.9,.7,.06,2.4,.05,webM);m.geometry=m.geometry.clone().translate(0,-1.2,0);m.position.y=3.2;m.rotation.z=.15+i*.32}for(let r=1;r<4;r++)for(let i=0;i<4;i++){const a=.31+i*.32,m=box(WEB,-3.1+Math.sin(a)*r*.65,3.2-Math.cos(a)*r*.65-.02,.7,.24*r*.9,.05,.05,webM);m.rotation.z=a}
const SPI=new T.Group();CK.add(SPI);box(SPI,0,0,0,.5,.42,.4,0x3a2a50,{r:.1});for(const s of[-1,1]){box(SPI,s*.12,.18,.2,.1,.12,.06,0xffffff,{b:1});for(let i=0;i<3;i++)box(SPI,s*.38,.05+i*.13,0,.34,.05,.05,0x3a2a50)}box(SPI,0,.4,0,.04,3,.04,webM);
const PT=21;box(SQ,0,20.7,-12,1.4,.6,1.4,0x8a92a6,{r:.05});cyl(SQ,0,PT,-12,.24,14,0xdfe6f2);cyl(SQ,0,PT+14,-12,.45,.6,0xf2c14e);
const RO=box(SQ,0,0,0,.14,1,.14,0xd9ae6a);
const strands=(g,a,b,n,sag)=>{for(let i=0;i<=n;i++){const u=i/n;box(g,mix(a[0],b[0],u),mix(a[1],b[1],u)-sag*4*u*(1-u),mix(a[2],b[2],u),.34,.44,.34,GLOW[i%5],{b:1})}};
strands(SQ,[-4.5,19.5,-7],[-16,11.5,-7],14,1.5);strands(SQ,[4.5,19.5,-7],[16,11.5,-7],14,1.5);
for(const s of[-1,1]){box(SQ,s*11.5,0,-3,.4,8,.4,0x2c3242);box(SQ,s*11.5,8,-3,1.1,1.4,1.1,0xffe39a,{b:1});box(SQ,s*11.5,9.4,-3,1.5,.3,1.5,0x2c3242)}
const sqL=lamp(SQ,0xffd9a0,260,44,-6,12,8),sqF=lamp(SQ,0xffe6c0,160,40,5,9,22);
const CROWD=[];[[-7.4,1],[-3.7,.2],[3.8,.4],[7.5,1],[-9.6,5],[-5.6,5],[5.5,5.4],[9.6,5],[-1.2,-2.5],[1.9,-2.6],[-7.6,8.8],[7.7,9]].forEach(([x,z],i)=>{const q=mk(i);SQ.add(q.g);q.x=x;q.z=z;q.k=rnd()*6;q.g.scale.setScalar(.9+.14*(i%3)/2);CROWD.push(q)});
const PHONE=new T.Group();SQ.add(PHONE);box(PHONE,0,-2.1,0,2.4,4.2,.22,0x20222c,{r:.1});const ps=label(2.1,3.8,420,760,c=>{const g=c.createLinearGradient(0,0,0,760);g.addColorStop(0,'#24327a');g.addColorStop(1,'#b0507a');c.fillStyle=g;c.fillRect(0,0,420,760);c.fillStyle='#fff';c.textAlign='center';c.font='bold 142px sans-serif';c.fillText('11:00',210,260);c.font='bold 54px sans-serif';c.fillText('PM',210,330);c.font='36px sans-serif';c.fillText('December 31',210,400)});ps.position.z=.13;PHONE.add(ps);
const RC=new T.Group();SQ.add(RC);for(let i=0;i<4;i++)box(RC,0,i*.22,0,1.5-i*.12,.2,1.2-i*.12,i%2?0xc79a5b:0xb58747,{r:.08});
// ================= main street, running downhill towards +z =================
const ST=set(5000,.17);box(ST,0,-1,-40,90,1,260,0xe6eefa,{ns:1});box(ST,0,-.96,-40,13,1,260,0x55607a,{ns:1});for(let i=0;i<60;i++)box(ST,0,.02,-165+i*4.4,.4,.05,2.2,0xd9e2f2,{ns:1});for(const s of[-1,1])box(ST,s*7.6,-.9,-40,2.4,1.15,260,0xc6d0e4,{ns:1});
const hc=[0xd9694f,0x4f9bb5,0xe0b050,0x7a9f5c,0x9a6fb5,0xd98a9a,0xc77a45];
for(let i=0;i<20;i++)for(const s of[-1,1]){const z=-150+i*10.6,h=9+((i*7+(s>0?3:0))%5)*1.3,c=hc[(i*3+(s>0?2:0))%7];box(ST,s*13.4,0,z,9,h,9.4,c,{r:.08});box(ST,s*13.4,h,z,10,.9,10.2,0xf6faff,{r:.2});box(ST,s*13.4,h+.9,z,6,1.2,7,0xf6faff,{r:.3});
  for(const y of[1.2,5.4])for(const d of[-2.4,2.4]){const lit=(i+d+y)%3>1?0x3a4670:0xffcf66;box(ST,s*8.86,y,z+d,.16,2.7,2.5,0xf6efe0);box(ST,s*8.8,y+.3,z+d,.18,2.1,1.9,lit,{b:1})}for(const d of[-2,2]){box(ST,s*13.4+d,5.2,z+4.74,2,2.6,.14,0xf6efe0);box(ST,s*13.4+d,5.5,z+4.8,1.4,2,.14,0xffcf66,{b:1})}
  if(i%2){box(ST,s*7,0,z+5.3,.3,7,.3,0x2c3242);box(ST,s*7,7,z+5.3,.9,1.1,.9,0xffe39a,{b:1});box(ST,s*7,8.1,z+5.3,1.2,.3,1.2,0xf6faff)}}
for(let i=0;i<10;i++)strands(ST,[-8.8,10.5,-145+i*21],[8.8,10.5,-145+i*21],16,2);
const stL=lamp(ST,0xffd9a0,240,44,0,10,0);
const SLED=new T.Group();box(SLED,0,.55,0,2.6,.25,4.2,0xd8342f,{r:.08});for(const s of[-1,1]){box(SLED,s*1,.05,0,.22,.5,4.4,0xc79a5b,{r:.05});const m=box(SLED,s*1,.3,2.3,.22,.9,.3,0xc79a5b,{r:.05});m.rotation.x=.5}
const band=[];const uni=i=>{const q=person({leg:0x2a3a7a,top:0xd8342f,skin:[0xf0c49a,0x9a6440,0xc98d5f,0xe8b48a,0x7b4a2e][i%5],hair:0x2b1a14,face:1,pocket:0});box(q.head,0,1.5,0,2.2,1.5,2.05,0xd8342f,{r:.06});box(q.head,0,1.5,0,2.26,.35,2.1,0xf2c14e,{r:.04});box(q.head,0,3,.4,.4,1.1,.4,0xffffff,{r:.12});for(let k=0;k<3;k++)box(q.g,0,1.95+k*.45,.54,1.3,.14,.05,0xf2c14e);return q};
[[-3.6,0],[0,-1],[3.6,0],[-3.6,-6],[3.6,-6]].forEach(([x,z],i)=>{const q=uni(i);ST.add(q.g);q.x=x;q.z=z;band.push(q);let o;if(i===1){o=tuba();o.position.set(.3,.9,1.1);q.tub=o}else if(i%2){o=new T.Group();const d=cyl(o,0,.7,1.6,1.15,1.1,0xf4f4f0,{n:14});cyl(o,0,1.72,1.6,1.2,.14,0xf2c14e,{n:14});cyl(o,0,.65,1.6,1.2,.14,0xf2c14e,{n:14})}else{o=new T.Group();const c=cyl(o,0,3.6,1.9,.12,1.9,0xf2c14e,{r2:.5});c.rotation.x=Math.PI/2;c.position.set(0,3.85,1.9)}q.g.add(o)});
const WALKERS=[0,3].map(i=>{const q=mk(i+1);ST.add(q.g);return q});
// ================= bakery inside and back door =================
const BK=set(5600);for(let y=0;y<16;y++)box(BK,0,y,-5,34,.98,1,y%2?0xffd3df:0xffc4d4,{r:.03,ns:1});for(let x=-8;x<9;x++)for(let z=-2;z<6;z++)box(BK,x*2,-.4,z*2,1.96,.4,1.96,(x+z)&1?0xfff6ea:0xe88aa4,{ns:1});
const cake=(g,x,y,z,c,k=1)=>{const o=new T.Group();o.position.set(x,y,z);o.scale.setScalar(k);g.add(o);cyl(o,0,0,0,.8,.1,0xffffff);cyl(o,0,.1,0,.68,.65,c);cyl(o,0,.7,0,.72,.16,0xffffff);box(o,0,.86,0,.25,.25,.25,0xe2304a,{r:.08});return o};
for(const y of[5.6,8.8]){box(BK,0,y,-3.9,15,.3,1.9,0xb9794a,{r:.05});for(let i=0;i<7;i++)cake(BK,-6+i*2,y+.3,-3.8,[0x7a4528,0xffe08a,0xff8fc0,0x9fdcc0][(i+(y>6?1:0))%4])}
const bs=label(9,2,900,200,c=>{c.fillStyle='#7a3a58';c.fillRect(0,0,900,200);c.fillStyle='#fff3d8';c.font='bold 130px sans-serif';c.textAlign='center';c.fillText('BAKERY',450,146)});bs.position.set(0,13,-4.4);BK.add(bs);
box(BK,0,0,5,15,2.6,2,0xf3a0b8,{r:.08});box(BK,0,2.6,5,15.6,.35,2.5,0xfffaf0,{r:.06});const CAKES=[];for(let i=0;i<6;i++)CAKES.push([cake(BK,0,0,0,[0xff8fc0,0x7a4528,0xffe08a][i%3],1.25),-5+i*2]);BK.add(BAK.g);
const bkL=lamp(BK,0xffe6d0,260,40,-3,12,12);
const BD=set(5900);box(BD,0,-1,10,60,1,60,0xe6eefa,{ns:1});for(let y=0;y<16;y++)(y<8?[[-15,-3.6],[3.6,15]]:[[-15,15]]).forEach(s=>box(BD,(s[0]+s[1])/2,y,0,s[1]-s[0],.97,1,y%2?0xd98a9a:0xcf7d8e,{r:.04}));box(BD,0,0,-6,12,10,.3,0xffd9a0,{b:1});for(const s of[-1,1])box(BD,s*5,0,-3,.3,10,6,0xe8a860,{b:1});for(const s of[-1,1])box(BD,s*3.9,0,.4,.6,8.3,.6,0xfff6ea,{r:.05});box(BD,0,8,.4,8.6,.6,.6,0xfff6ea,{r:.05});
const b2=label(6.4,1.6,640,160,c=>{c.fillStyle='#7a3a58';c.fillRect(0,0,640,160);c.fillStyle='#fff3d8';c.font='bold 92px sans-serif';c.textAlign='center';c.fillText('BACK DOOR',320,112)});b2.position.set(0,10.3,.6);BD.add(b2);for(const x of[-9,9]){box(BD,x,0,2,2.6,2.8,2.2,0x5f8a6a,{r:.08});box(BD,x,2.8,2,2.9,.35,2.5,0xf6faff,{r:.1})}
const PL=[-1,1].map(s=>{const g=new T.Group();BD.add(g);box(g,0,0,0,3.3,7.6,.35,0x9a5a38,{r:.05});box(g,0,4.6,.2,2,2,.1,0xffd9a0,{b:1});g.s=s;return g});lamp(BD,0xffd9a0,200,34,-5,10,13);
// ================= snow hill with the ski jump =================
const HI=set(6400,.27);box(HI,0,-2,-20,240,2,240,0xf0f6ff,{ns:1});
const pine=(g,x,z,k)=>{const o=new T.Group();o.position.set(x,0,z);o.scale.setScalar(k);o.rotation.x=-g.rotation.x;g.add(o);box(o,0,-1,0,1.1,4,1.1,0x6b4528);[[5.8,2],[4.4,1.9],[3,1.8],[1.5,1.5]].reduce((y,[w,h],i)=>{box(o,0,y,0,w,h,w,i%2?0x2f7a62:0x2a6c58,{r:.1});box(o,0,y+h-.35,0,w*.86,.45,w*.86,0xf6faff,{r:.1});return y+h},2.2)};
for(let i=0;i<44;i++){const s=i%2?1:-1;pine(HI,s*(13+rnd()*26),-110+i*3.6,1+rnd()*.7)}
for(let i=0;i<40;i++){const w=1+rnd()*3;box(HI,(rnd()-.5)*22,-.12,-110+i*4.4,w,.3,.8+rnd(),0xd8e4f6,{r:.1,ns:1})}
const RZ=70;for(let i=0;i<11;i++){const u=i/10,a=-.75*u,m=box(HI,0,-1,0,11,1.2,2.9,i%2?0x9fd0ff:0xc6e4ff,{r:.05});m.position.set(0,-.4+u*u*8.4,RZ+i*2.05);m.rotation.x=a}for(const s of[-1,1])for(let i=0;i<4;i++){const y=(i*3.3/10)**2*8.4;box(HI,s*6,0,RZ+i*6.7,.35,y+3,.35,0x2c3a6a);box(HI,s*6+.9,y+2,RZ+i*6.7,1.6,1,.1,0xe23b3b,{b:1})}
for(const s of[-1,1])box(HI,s*7.4,-1,RZ-4,.9,14,.9,0xe23b3b,{r:.08});box(HI,0,10.4,RZ-4,16.6,4.2,.6,0xfff6e0,{r:.08});const sj=label(15.6,3.8,1560,380,c=>{c.fillStyle='#fff6e0';c.fillRect(0,0,1560,380);c.fillStyle='#d8342f';c.font='bold 260px sans-serif';c.textAlign='center';c.fillText('SKI JUMP',780,280)});sj.position.set(0,12.5,RZ-4.35);sj.rotation.y=Math.PI;HI.add(sj);
HI.add(SMF);const hiL=lamp(HI,0xffe0b0,140,50,0,10,0);
// ================= sky with a big moon =================
const SK=set(7000);{const d=new T.Mesh(new T.CylinderGeometry(9,9,1,36),new T.MeshBasicMaterial({color:0xfff0b8}));d.rotation.x=Math.PI/2;d.position.set(0,20,-40);SK.add(d);[[-3.4,3,3],[3.2,-2,2.6],[1,5,1.7],[-2,-5,2]].forEach(q=>{const m=cyl(SK,0,0,0,q[2]/2,.2,0xe8d28e,{b:1,n:20});m.rotation.x=Math.PI/2;m.position.set(q[0],20+q[1],-39.4)})}
for(let i=0;i<120;i++){const s=.2+rnd()*.4;box(SK,(rnd()-.5)*90,rnd()*70-10,-60,s,s,.1,0xdfeaff,{b:1})}for(let i=0;i<13;i++)pine(SK,(i-6)*4.4,-14-(i%3)*3,1.1+rnd()*.5);box(SK,0,-3,-14,90,4,16,0xf0f6ff);
const TWK=new T.Group();SK.add(TWK);box(TWK,0,-1.8,0,.26,3.6,.1,0xffffff,{b:1});box(TWK,0,-.13,0,3.6,.26,.1,0xffffff,{b:1});
// ---- helpers
const ALL=[SQ,ST,BK,BD,HI,SK];let NOW=0;
const show=(g,o={})=>{stage('NONE');ALL.forEach(q=>q.visible=q===g);S.background=K.skyT;K.SKYG.visible=g===SQ||g===ST||g===HI;K.SKYG.position.set(g.position.x,o.sky??-10,0);S.fog.color.set(0x35507e);S.fog.density=o.fog??0;
  hemi.color.set(0xb8ccff);hemi.intensity=o.h??1.15;sun.color.set(0xcfdcff);sun.intensity=o.sun??1.5;const c=o.at??[0,0,0],w=g.localToWorld(new T.Vector3(...c));sun.position.set(w.x-22,w.y+40,w.z+34);sun.target.position.copy(w);sun.target.updateMatrixWorld();
  BALL.visible=false;bl.intensity=0;snow(NOW,0,0,0,0);conf(0,0,0,0,0);fire(0,0,0,0,0);burst(-1,0,0,0);SLED.visible=false;for(const q of[N,MAY,BAK]){q.g.visible=false;rest(q);smile(q,0);q.g.rotation.set(0,0,0);q.f.eL.scale.set(1,1,1);q.f.eR.scale.set(1,1,1)}tears(0,false);PHONE.visible=RC.visible=RO.visible=false;WALKERS.forEach(q=>q.g.visible=false);band.forEach(q=>q.g.visible=false);SMF.visible=false;TWK.visible=false};
const at=(q,g,x,y,z,ry=0)=>{g.add(q.g);q.g.visible=true;q.g.position.set(x,y,z);q.g.rotation.set(0,ry,0)};
const flail=(q,t)=>{q.aL.rotation.z=-2.3-.5*Math.sin(t*17);q.aR.rotation.z=2.3+.5*Math.cos(t*15)};
const sled=(g,x,z,t,y=0)=>{g.add(SLED);SLED.visible=true;SLED.position.set(x,y,z);SLED.rotation.set(0,.08*Math.sin(t*5),0);at(N,g,x,y+.8,z-.2);N.g.rotation.z=.09*Math.sin(t*7);flail(N,t);worry(N);gasp(N)};
const crowd=(f)=>CROWD.forEach((q,i)=>{rest(q);smile(q,0);q.g.visible=true;q.g.position.set(q.x,0,q.z);q.g.rotation.set(0,0,0);q.head.rotation.set(0,0,0);f(q,i)});
const lookUp=q=>{q.g.rotation.y=Math.PI+(-q.x)*-.04;q.head.rotation.x=-.45};
const cheer=(q,t,i)=>{q.g.position.y=Math.abs(Math.sin(t*7+q.k))*1.1;q.aL.rotation.z=-2.7+.3*Math.sin(t*12+i);q.aR.rotation.z=2.7+.3*Math.cos(t*12+i);smile(q,1);q.f.m.scale.set(1.5,1.8,1)};
const rope=(x1,y1,x2,y2,z)=>{RO.visible=true;const d=Math.hypot(x2-x1,y2-y1);RO.position.set((x1+x2)/2,(y1+y2)/2,z);RO.scale.set(1,d,1);RO.rotation.z=Math.atan2(-(x2-x1),y2-y1)};
const FULL={f:1,t:1,w:1,m:1};
K.play([
 // 0 hook: the ball thunders down the street at us
 {at:0,shadows:1,draw({t,ts}){NOW=t;const z=-70+ts*21;show(ST,{at:[0,0,z+4],fog:.004});stL.position.set(0,10,z+14);ball(ST,-1,3,z,ts*7);at(N,ST,3.5+.5*Math.sin(t*2.2),0,z-6.5);run(N,t,16);flail(N,t);worry(N);gasp(N);
   WALKERS.forEach((q,i)=>{const s=i?1:-1;rest(q);q.g.visible=true;const wz=-32+i*9,j=ease((z+20-wz)/8);q.g.position.set(s*mix(3.6,8.2,j),Math.sin(Math.PI*j)*2.4,wz);q.g.rotation.set(0,s*-.4,0);flail(q,t);gasp(q);worry(q)});snow(t,5000,-z*.17+4,z+8);lk(ST,[4.4,5.4,z+22-ts*1.8],[.6,4.4,z])}},
 {at:0,off:2.35,shadows:1,draw({t,ts,p}){NOW=t;const z=-30+ts*22;show(ST,{at:[0,0,z-4],fog:.004});stL.position.set(0,10,z-4);ball(ST,.4,3,z,ts*7);at(N,ST,-1.2,0,z-10.5-ts*1.2);run(N,t,16);flail(N,t);snow(t,5000,-z*.17+4,z-8);lk(ST,[-3.2,10.5,z-27-ts*1.5],[.2,3.4,z+3])}},
 // 1 how it should go
 {at:1,shadows:1,draw({t,ts,p}){NOW=t;show(SQ,{at:[0,10,-6]});clock(-1+1*ease(ts/1.8));crowd((q,i)=>{lookUp(q);if(i%3===0){q.aR.rotation.z=2.7}});ball(SQ,0,mix(32.4,24.3,ease((ts-2.1)/2.2)),-12,t*.0,{l:60});snow(t,4000,14,2);look(4000+mix(-5,3,p),7,mix(42,38,p),4000,15.2,-8,50)}},
 // 2 clock clue
 {at:2,draw({t,ts,p}){NOW=t;show(SQ,{at:[0,14,-6],h:1.3});clock(-20);SPI.position.set(-2.5,.9+.7*Math.sin(t*1.6),.95);snow(t,4000,16,6);look(4000+mix(-1.5,1.3,p),15.4,mix(12,7.2,p),mix(4000,4000.2,p),mix(14,13,p),-8)}},
 // 3 the test pull, on the tower roof
 {at:3,shadows:1,draw({t,ts,p}){NOW=t;show(SQ,{at:[0,22,-8]});sqL.position.set(-6,30,2);crowd(()=>{});at(N,SQ,2.5,20.7,-8.8,-.5);smile(N,1);blink(N,t);const pull=ease((ts-2.3)/.35);N.aL.rotation.set(-1.9+.7*pull,0,.35);N.aR.rotation.set(-1.4+.6*pull,0,-.3);rope(1.6,24.4-.7*pull,.6,32.3,-10.6);ball(SQ,0,31.6-.25*pull,-12,0,{l:50});snow(t,4000,26,-4);look(4000+mix(4.5,2.5,p),25.2,mix(14.5,12.5,p),4000.4,27.2,-11)}},
 // 4 snap, hop, away
 {at:4,shadows:1,draw({t,ts,p}){NOW=t;show(SQ,{at:[0,20,-6]});sqL.position.set(-6,30,4);clock(-5);crowd((q,i)=>{lookUp(q);gasp(q)});at(N,SQ,3,20.7,-9,-.4);gasp(N);worry(N);const a=Math.min(1,ts/.42),d=31.4-7.4*a*a;let x=0,y=d,z=-12;if(ts>.42){const u=ts-.42;x=-u*6.4;z=-12+u*7;y=24+u*13-15*u*u}ball(SQ,x,y,z,ts*3,{l:50});if(ts<1){rope(1.8,23.6,1.2+ts,26+ts*3,-8.6);N.aL.rotation.x=-1.8}else flail(N,t);snow(t,4000,20,2);look(4000+mix(1.5,-1,p),24,19,mix(4000,3999,p),mix(27,22.5,ease(ts/1.4)),-10)}},
 {at:4,off:1.75,shadows:1,draw({t,ts,p}){NOW=t;const z=-118+ts*17;show(ST,{at:[0,0,z],fog:.004});stL.position.set(0,10,z+12);const y=3+Math.abs(Math.sin(ts*5))*2.4*(1-p*.6);ball(ST,-.6*Math.sin(ts*3),y,z,ts*6);snow(t,5000,-z*.17+4,z+8);lk(ST,[-4.6,3.4,z+19-ts*2],[0,4.7,z])}},
 // 5 sled
 {at:5,shadows:1,draw({t,ts,p}){NOW=t;const z=-90+ts*24;show(ST,{at:[0,0,z],fog:.004});stL.position.set(0,10,z+9);sled(ST,.8*Math.sin(t*3),z,t,Math.abs(Math.sin(t*9))*.25);snow(t,5000,-z*.17+4,z+4);lk(ST,[mix(5,2,p),4.4,z+14],[.4,4.3,z])}},
 // 6 bakery, front to back
 {at:6,draw({t,ts,p}){NOW=t;show(BK,{sun:0,h:.95});const x=-13+ts*11.5;ball(BK,x,3,1.2,0,{f:x>-1,l:50});BALL.rotation.set(0,0,-ts*4.2);at(BAK,BK,2.4,0,-2);const hit=x>-6;if(hit){gasp(BAK);worry(BAK);flail(BAK,t);BAK.g.position.y=.9*Math.abs(Math.sin(t*9))}else{smile(BAK,1);BAK.aR.rotation.z=2.6+.3*Math.sin(t*9)}
   CAKES.forEach(([c,cx],i)=>{const u=Math.max(0,(x-cx+1.5)/11.5);c.position.set(cx+u*(i%2?3:-2),2.95+u*(9+i%3*3)-9*u*u,5+u*(i%2?4:2));c.rotation.set(u*(3+i),0,u*4)});burst((x+3)/11.5,5600,4,3);look(5600+mix(-1.5,1.2,p),7,22.5,5600,5.6,0)}},
 {at:6,off:2.55,shadows:1,draw({t,ts,p}){NOW=t;show(BD,{h:.95,at:[0,2,6]});const go=ts-.25,z=-4+Math.max(0,go)*9;ball(BD,0,3.1+.8*Math.abs(Math.sin(go*5)),z,ts*4.4,{f:1,l:40});PL.forEach(g=>{const u=Math.max(0,go-.1);g.position.set(g.s*(1.75+u*6),u*7-6*u*u,.3+u*9);g.rotation.set(u*4,g.s*u*3,g.s*u*2)});burst(go-.15,5900,4,2);at(BAK,BD,0,0,-3.4);BAK.g.visible=ts>1.3;worry(BAK);flail(BAK,t);snow(t,5900,8,12);look(5900+mix(3.5,2,p),5.4,mix(23,29,p),5900,5.4,4)}},
 // 7 marching band
 {at:7,shadows:1,draw({t,ts,p}){NOW=t;const bz=-60+ts*3,z=-96+ts*21;show(ST,{at:[0,0,bz+2],fog:.004});stL.position.set(0,11,bz+13);ball(ST,0,3,z,ts*6,{f:1,l:50});band.forEach((q,i)=>{rest(q);q.g.visible=true;const wz=bz+q.z,j=ease((z+8-wz)/6),s=q.x<0||i===1?-1:1;q.g.position.set(mix(q.x,s*(7.4+(i%2)),j),Math.sin(Math.PI*j)*2.8,wz);q.g.rotation.set(0,0,s*-.5*Math.sin(Math.PI*j));if(j>0){flail(q,t);gasp(q);worry(q)}else{run(q,t,9,.45);q.aL.rotation.x=q.aR.rotation.x=-.9+.25*Math.sin(t*18)}if(q.tub)q.tub.visible=j<.6});snow(t,5000,-bz*.17+4,bz+6);lk(ST,[2.2,6.4,bz+21],[0,4.5,bz-2])}},
 {at:7,off:1.72,shadows:1,draw({t,ts,p}){NOW=t;const z=-20+ts*18;show(ST,{at:[0,0,z],fog:.004});stL.position.set(0,10,z+13);ball(ST,-.6,3,z,-.75+ts*1.25,{f:1,t:1,l:45});sled(ST,4,z-11,t);snow(t,5000,-z*.17+4,z+6);lk(ST,[3.4,5.6,z+17],[-.2,4.6,z])}},
 // 8 snowball
 {at:8,shadows:1,draw({t,ts,p}){NOW=t;const s=mix(.85,2.1,ease(ts/2.3)),z=-80+ts*19;show(HI,{at:[0,2,z],fog:.004});hiL.position.set(-4,14,z+18);ball(HI,0,3*s,z,ts*3.6,{f:1,t:1,w:ts>.35,s,l:60});snow(t,6400,-z*.27+6,z+8);lk(HI,[mix(5,9,p),mix(4,8,p),z+mix(20,33,p)],[0,mix(4,7,p),z])}},
 {at:8,off:2.35,shadows:1,draw({t,ts,p}){NOW=t;const z=-30+ts*12,s=1.7;show(HI,{at:[0,3,z],fog:.004});hiL.position.set(-3,14,z+17);const r=ts<.75?0:1;ball(HI,0,5.1,z,mix(-.5,.62,ease((ts-.5)/2)),{...FULL,m:r,s,l:55});if(!r){SMF.visible=true;SMF.position.set(1.5,0,-14.5);SMF.rotation.y=0}
   SMB.a.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.5+.5*Math.sin(t*16)));SMB.m.scale.set(.8,2+.8*Math.sin(t*14),1);if(ts>.6&&ts<2)burst((ts-.6)*.8,6400,-z*.27+5,z*.96+5);snow(t,6400,-z*.27+6,z+8);const k=ease((ts-.9)/1.3);lk(HI,[mix(5,1.8,k),mix(7,10.5,k),z+mix(24,18,k)],[mix(.4,1,k),mix(6,9.7,k),z])}},
 // 9-10 ski jump
 {at:9,shadows:1,draw({t,ts,p}){NOW=t;const z=20+ts*9;show(HI,{at:[0,2,z+20],fog:.002,sky:-40});hiL.position.set(0,16,58);ball(HI,-3.4,4.4,z,ts*2.6,{...FULL,s:1.45,l:50});sled(HI,3.6,z-7,t);snow(t,6400,-z*.27+6,z+4);lk(HI,[1,13+ts,z-27],[0,mix(6.6,7.6,p),RZ-4])}},
 {at:10,shadows:1,draw({t,ts,p}){NOW=t;const z=20+ts*16;show(HI,{at:[0,2,z],fog:.004});hiL.position.set(-3,12,z+10);sled(HI,0,z,t);rest(N);N.g.rotation.z=.03*Math.sin(t*9);N.f.m.scale.set(1,1,1);worry(N,0);N.f.eL.scale.y=N.f.eR.scale.y=.45;N.f.bL.rotation.z=N.f.bR.rotation.z=0;snow(t,6400,-z*.27+6,z+4);lk(HI,[.6,5.3,z+mix(10,8.6,p)],[0,5,z])}},
 // 11 lift off
 {at:11,shadows:1,draw({t,ts,p}){NOW=t;const u=Math.max(0,ts-.55),k=Math.min(1,ts/.55),z=ts<.55?RZ-2+k*22:RZ+20+u*17,y=ts<.55?4.4+k*k*8.4:12.8+u*21;show(HI,{at:[0,6,RZ+10],sky:-30});hiL.position.set(18,16,RZ+12);ball(HI,0,y,z,ts*5,{...FULL,s:1.45,l:60});snow(t,6400,-10,RZ+10);lk(HI,[52,14,RZ+12],[0,12+u*12,RZ+12+u*5])}},
 {at:11,off:1.35,draw({t,ts,p}){NOW=t;show(SK,{sun:.9,h:1.1,at:[0,4,-14]});const u=ts/1.75,s=mix(.75,.12,ease(u));ball(SK,mix(-13,9,u),mix(6,25.5,1-(1-u)**1.7),-30-u*4,ts*4,{...FULL,s,l:0});BALL.visible=u<1;if(u>1){const v=(ts-1.75)/.6;TWK.visible=v<1;TWK.position.set(9,25.5,-33);TWK.scale.setScalar(Math.sin(Math.PI*Math.min(1,v))*1.5);TWK.rotation.z=v*1.6}look(7000,13+ts*.4,25,7000,15.2,-40,42)}},
 // 12 countdown
 {at:12,shadows:1,draw({t,ts,p}){NOW=t;show(SQ,{at:[0,8,-2]});clock(-.6);crowd(lookUp);snow(t,4000,14,4);look(4000+mix(-3,1,p),mix(5,6.5,p),mix(33,30,p),4000,mix(15,17.5,p),-8,54)}},
 {at:12,off:3.15,shadows:1,draw({t,ts,p}){NOW=t;show(SQ,{at:[0,3,3]});sqL.position.set(-6,11,18);crowd((q,i)=>{q.head.rotation.x=-.16;talk(q,t+.0*i);smile(q,0);const b=Math.max(0,Math.sin(ts*8.2));q.aR.rotation.z=2.5+.3*b;q.g.position.y=.35*b;if(i>9)q.g.visible=false});snow(t,4000,8,8);look(4000+mix(-1.4,1.4,p),7.2,mix(27,24.5,p),4000,4.6,2)}},
 // 13 the mayor and the shoes
 {at:13,shadows:1,draw({t,ts,p}){NOW=t;show(SQ,{at:[0,3,10]});clock(-.3);sqL.position.set(-5,10,21);crowd((q,i)=>{lookUp(q);if(i>7)q.g.visible=false});at(MAY,SQ,-2.15,0,12,.75);at(N,SQ,2.1,0,12,ts<1?-.35:-.12);worry(MAY,-1);MAY.head.rotation.y=.25;MAY.f.m.visible=false;blink(MAY,t);worry(N);if(ts<1.05){N.head.rotation.y=-.3}else{N.head.rotation.x=.42*ease((ts-1.05)/.3);N.f.eL.scale.y=N.f.eR.scale.y=.5}snow(t,4000,8,14);look(4000+mix(.8,-.4,p),5.2,mix(31,28.8,p),4000,4.6,12)}},
 {at:13,off:1.85,draw({t,ts,p}){NOW=t;show(SQ,{at:[0,14,-6],h:1.3});clock(mix(-.8,0,ease(ts/1.2)));SPI.position.set(-2.5,.4,.95);snow(t,4000,16,6);const sh=.05*Math.sin(t*30);look(4000+sh,14.6,mix(9.5,4.5,p),4000,14.7,-8)}},
 // 14 landing
 {at:14,shadows:1,draw({t,ts,p}){NOW=t;show(SQ,{at:[0,12,-6]});clock(0);const L=1.42,s=1.35;let y;if(ts<L)y=mix(70,33,(ts/L)**1.6);else y=mix(33,25.5,ease((ts-L)/.45))+(ts>L+.45?.7*Math.abs(Math.sin((ts-L-.45)*8))*Math.exp(-(ts-L-.45)*4):0);
   ball(SQ,0,y,-12,ts<L?ts*6-L*6:0,{...FULL,s,l:80});crowd((q,i)=>{lookUp(q);if(ts>2.2){q.aL.rotation.z=-2.6;q.aR.rotation.z=2.6}});at(MAY,SQ,-2,0,10.5,Math.PI);at(N,SQ,2,0,10.5,Math.PI);N.head.rotation.x=MAY.head.rotation.x=-.45;SMB.a.forEach((a,i)=>a.rotation.z=(i?1:-1)*.7);burst(ts-L-.4,4000,25,-8);const sh=ts>L+.35&&ts<L+.8?.25*Math.sin(t*60):0;snow(t,4000,14,2);look(4000+sh,7,mix(38,34,p),4000,mix(18.5,16.5,p),-8,56)}},
 {at:14,off:3.05,shadows:1,draw({t,ts,p}){NOW=t;show(SQ,{at:[0,22,-8]});sqL.position.set(-6,31,6);clock(0);crowd(()=>{});ball(SQ,0,25.4,-12,0,{...FULL,s:1.35,l:70});SMB.m.scale.set(1.2,.6,1);SMB.a.forEach((a,i)=>a.rotation.z=(i?1:-1)*(.8+.3*Math.sin(t*9)));fire(ts,4000,30,-34,1);snow(t,4000,26,-2);look(4000+mix(-3,2,p),mix(20,22,p),mix(17,15,p),4000,mix(22.8,25.4,p),-11)}},
 // 15 joy
 {at:15,shadows:1,draw({t,ts,p}){NOW=t;show(SQ,{at:[0,3,3]});sqL.position.set(-6,11,18);crowd((q,i)=>{cheer(q,t,i);if(i>9)q.g.visible=false});conf(t,4000,9,8,1);fire(ts+1,4000,16,-30,1);look(4000+mix(2,-1.5,p),6.6,mix(27,25,p),4000,5.8,2)}},
 {at:15,off:1.4,shadows:1,draw({t,ts,p}){NOW=t;show(SQ,{at:[0,3,10]});sqL.position.set(-5,10,21);crowd((q,i)=>{cheer(q,t,i);if(i>7)q.g.visible=false});at(MAY,SQ,-1.7,0,12,.35);at(N,SQ,2.3,0,12,-.3);worry(MAY,.8);MAY.f.m.visible=false;tears(t,true);MAY.aL.rotation.x=-.6;MAY.aR.rotation.set(0,0,1.25);MAY.head.rotation.z=.08*Math.sin(t*10);smile(N,1);blink(N,t);N.aR.rotation.z=2.6+.2*Math.sin(t*9);conf(t,4000,9,14,1);look(4000+mix(-.8,.2,p),5.2,mix(30,27.5,p),4000.2,4.7,12)}},
 // 16 the phone
 {at:16,shadows:1,draw({t,ts,p}){NOW=t;show(SQ,{at:[0,3,10]});sqL.position.set(-5,10,21);crowd((q,i)=>{cheer(q,t,i);if(i>7)q.g.visible=false});at(N,SQ,1.35,0,11.5,-.2);const k=ease((ts-1)/.4);N.aR.rotation.x=-1.3;N.head.rotation.x=.16*(1-k);if(ts>1.5){gasp(N);N.f.eL.scale.set(1.35,1.35,1);N.f.eR.scale.set(1.35,1.35,1)}worry(N,k);PHONE.visible=true;PHONE.position.set(-1.35,mix(1.5,4.9,k),14.4);PHONE.rotation.set(0,.12,.05);conf(t,4000,9,6,ts<1.4);look(4000+.1,5,mix(27.5,25,p),4000,4.6,12)}},
 // 17 the clue again
 {at:17,draw({t,ts,p}){NOW=t;show(SQ,{at:[0,14,-6],h:1.3});clock(0);SPI.position.set(-2.5,.9+.5*Math.sin(t*1.6),.95);snow(t,4000,16,6);const k=ease((ts-.5)/1);look(4000+mix(0,1.2,k),mix(15,12.2,k),mix(11,2.2,k),4000+mix(0,1.2,k),mix(14.5,10.7,k),-8)}},
 // 18 again
 {at:18,shadows:1,draw({t,ts,p}){NOW=t;show(SQ,{at:[0,3,10]});clock(0);sqL.position.set(-5,10,21);crowd((q,i)=>{smile(q,1);blink(q,t+q.k);if(i>7)q.g.visible=false});at(MAY,SQ,-2.1,0,12,.6);at(N,SQ,2.2,0,12,-.45);worry(MAY,0);MAY.f.m.visible=false;if(ts>1.7&&ts<4.6)MAY.head.rotation.x=.06*Math.sin(t*14);MAY.aR.rotation.set(-1.25*ease(ts/.7),0,0);RC.visible=true;RC.position.set(mix(-1.2,.35,ease((ts-.4)/.8)),2.2,14.2);N.aL.rotation.set(-1.2*ease((ts-.6)/.6),0,0);
   if(ts>1.5){worry(N);gasp(N)}if(ts>3.6){N.g.rotation.y=mix(-.45,0,ease((ts-3.6)/.3));N.f.eL.scale.set(1.3,1.3,1);N.f.eR.scale.set(1.3,1.3,1);N.f.m.scale.set(1,1,1)}const u=ts-4.35;if(u>0){ball(SQ,-15+u*20,4,5.5,0,{...FULL,s:1.35,l:40});BALL.rotation.set(0,0,-u*3);CROWD.forEach((q,i)=>{if(i<8){q.g.position.y=Math.abs(Math.sin(t*9+i));gasp(q);smile(q,0);flail(q,t)}})}
   snow(t,4000,8,14);look(4000+mix(-.5,.6,p),5.2,mix(30.5,28,p),4000.1,4.8,12)}},
 {at:19,draw(a){show(null_());K.endCard(a)}}]);
function null_(){return END_}
const END_=new T.Group();
