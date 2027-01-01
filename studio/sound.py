"""python3 sound.py episodes/NAME -> mix.wav. Cues in story.json: [line, seconds_after_line_start, type, gain]
"mood":"funny" plays a bouncy oom-pah band instead of the drone ("music_gap":[from line, to line] = silence for the joke) and adds
sounds: whoosh rumble boing honk cheer boom bell sad
under water: knock (deep tap on thick glass) bubbles groan (huge friendly creature) sonar warm (gentle chord, 7 s) alarm
types: hit click swell creak thud crack ring slam bang rain ding splash whistle crash scribble;
Optional "mood":"curious" adds a light plucked tune (until line "music_until") and softens the drone. swell gain ~.1, others ~.3-.5"""
import sys,json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
D=sys.argv[1];ep=json.load(open(D+"/story.json"));tl=json.load(open(D+"/tl.json"))
SR=48000;v,_=sf.read(D+"/voice.wav");v=resample_poly(v,2,1);N=len(v);t=np.arange(N)/SR;r=np.random.default_rng(2);L=np.zeros((N,2))
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x);E=tl[-1]["start"]
env=np.interp(t,[0,.4,E*.4,E*.8,E-.5,E-.1,N/SR],[.5,.6,.8,1,1.2,.12,.1])
for c in(0,1):
    d=sum(a*np.sin(2*np.pi*f*(1+.0015*c)*t+c+k) for k,(f,a) in enumerate([(55,.5),(82.6,.3),(110.4,.28),(116.7,.16),(164.6,.09),(233.5,.05)]))*(.8+.2*np.sin(2*np.pi*.07*t+c))
    w=bp(r.standard_normal(N),180,900)*(.55+.45*np.sin(2*np.pi*.11*t+1.5*c)*np.sin(2*np.pi*.043*t));L[:,c]=(.085*d+.075*w)*env
MOOD=ep.get("mood")
if MOOD=="curious":L*=.4
if MOOD=="funny":L*=0
def add(x,at,g,pan=.5):
    i=max(0,int(at*SR));n=min(len(x),N-i)
    if n>0:L[i:i+n,0]+=x[:n]*g*(1.4*(1-pan))**.5;L[i:i+n,1]+=x[:n]*g*(1.4*pan)**.5
T=lambda d:np.arange(int(d*SR))/SR;nz=lambda x:r.standard_normal(len(x))
def hit(d=2.6):x=T(d);return np.sin(2*np.pi*(48*x+7.3*(1-np.exp(-x*9))))*np.exp(-x*2)+.35*bp(nz(x),90,420)*np.exp(-x*5)+.14*np.sin(2*np.pi*138*x)*np.exp(-x*2.4)
def click():x=T(.09);return bp(nz(x),1500,6000)*(np.exp(-x*300)+.6*np.exp(-abs(x-.035)*500))
def swell(d=2.2):
    x=T(d);u=x/d;return(bp(nz(x),400,2600)*.6+.3*np.sin(2*np.pi*(220*x+60*x*x/d))+.3*np.sin(2*np.pi*(233*x+66*x*x/d)))*u**3*np.minimum(1,(d-x)/.03)
def creak(d=1.25):
    e=np.zeros(int(d*SR));p=0
    while p<d:u=p/d;e[int(p*SR)]=r.uniform(.6,1)*np.sin(np.pi*u)**.6;p+=1/((38+70*np.sin(np.pi*u*.8)**2)*r.uniform(.9,1.1))
    x=T(.12);b=sum(a*np.sin(2*np.pi*f*x)*np.exp(-x*q) for f,a,q in((310,1,45),(545,.8,60),(890,.6,75),(1460,.4,100),(2300,.2,140)));y=fftconvolve(e,b)[:len(e)];return y/abs(y).max()
def thud():x=T(.5);return np.sin(2*np.pi*(70*x+3*(1-np.exp(-x*30))))*np.exp(-x*11)+.5*bp(nz(x),120,700)*np.exp(-x*28)
def crack():x=T(.5);y=bp(nz(x),500,5000)*(np.exp(-x*40)+.6*np.exp(-abs(x-.07)*90)*(x>.05));return .8*y/abs(y).max()+.5*thud()
def ring():x=T(1.6);return(np.sin(2*np.pi*440*x)+np.sin(2*np.pi*480*x))*.25*(np.sin(2*np.pi*20*x)>0)*np.minimum(1,(1.6-x)/.05)
def slam():x=T(.9);return thud_pad(.9)+.9*bp(nz(x),80,1800)*np.exp(-x*16)
def thud_pad(d):y=np.zeros(int(d*SR));q=thud();y[:len(q)]=q;return y
def bang():x=T(.7);return thud_pad(.7)+.35*sum(np.sin(2*np.pi*f*x)*np.exp(-x*12) for f in(610,1130,1790))
def rain(d=5.5):x=T(d);return bp(nz(x),900,7000)*.5*np.minimum(1,x/.15)*np.minimum(1,(d-x)/1.2)
def ding():x=T(1.8);return sum(a*np.sin(2*np.pi*f*x)*np.exp(-x*q) for f,a,q in((1046,.6,2.6),(2093,.25,4),(3140,.1,7)))
def splash():x=T(.6);return bp(nz(x),400,5000)*np.exp(-x*9)
def whistle():x=T(.95);f=2350+110*np.sign(np.sin(2*np.pi*27*x));return(np.sin(2*np.pi*np.cumsum(f)/SR)*(.75+.25*np.sin(2*np.pi*27*x))+.2*bp(nz(x),1800,5000))*np.minimum(1,x/.03)*np.minimum(1,(.95-x)/.12)*.6
def crash():x=T(2);y=np.zeros(len(x));b=bang();y[:len(b)]=b;return y+.8*bp(nz(x),60,1500)*np.exp(-x*3.5)+.7*np.sin(2*np.pi*42*x)*np.exp(-x*3)
def scribble():x=T(2.4);return bp(nz(x),1800,6000)*np.abs(np.sin(2*np.pi*4.6*x))**2*np.minimum(1,(2.4-x)/.1)
def whoosh(d=.9):x=T(d);u=x/d;return bp(nz(x),300,3500)*np.sin(np.pi*u)**2*1.2
def rumble(d=2.6):x=T(d);u=x/d;return(bp(nz(x),40,260)*1.6+.4*np.sin(2*np.pi*46*x))*(.65+.35*np.sin(2*np.pi*7*x))*np.sin(np.pi*u)**.7
def boing():x=T(.7);f=190+260*np.exp(-x*5)*(1+.35*np.sin(2*np.pi*13*x));return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x*5)
def honk():
    x=T(.75);f=np.where(x<.32,117,87);p=2*np.pi*np.cumsum(f)/SR;return np.tanh(1.8*sum(np.sin(p*k)/k for k in range(1,9)))*.6*np.minimum(1,x/.02)*np.minimum(1,(.75-x)/.1)*(1-.8*np.exp(-abs(x-.32)*60))
def cheer(d=3.6):
    x=T(d);e=np.minimum(1,x/.25)*np.minimum(1,(d-x)/1.3);y=.7*bp(nz(x),500,2600)*(.8+.2*np.sin(2*np.pi*5*x))
    for i in range(16):
        f0=r.uniform(280,720);a=r.uniform(0,d*.6);q=f0*(1+.25*np.sin(np.pi*np.clip((x-a)/.7,0,1))+.02*np.sin(2*np.pi*6*x));p=2*np.pi*np.cumsum(q)/SR;y+=.07*(np.sin(p)+.5*np.sin(2*p)+.3*np.sin(3*p))*np.exp(-((x-a-.4)/.35)**2)
    for i in range(70):
        a=int(r.uniform(.1,d-.3)*SR);c=T(.03);y[a:a+len(c)]+=.5*bp(nz(c),900,4000)*np.exp(-c*160)
    return y*e
def boom():x=T(1.3);y=np.sin(2*np.pi*(62*x+2.5*(1-np.exp(-x*22))))*np.exp(-x*6)+.5*bp(nz(x),80,900)*np.exp(-x*9);return y+.35*bp(nz(x),2500,8000)*(r.random(len(x))>.985)*6*np.exp(-x*3)*(x>.12)
def bell():x=T(2.8);return sum(a*np.sin(2*np.pi*f*x)*np.exp(-x*q) for f,a,q in((262,.5,1.1),(524,.35,1.6),(629,.25,2),(786,.2,2.4),(1048,.18,3),(1420,.08,5)))
def sad():   # slide down
    x=T(1);f=420-230*x;return .6*np.sin(2*np.pi*np.cumsum(f*(1+.03*np.sin(2*np.pi*6*x)))/SR)*np.minimum(1,x/.05)*np.minimum(1,(1-x)/.2)
def knock():x=T(1.1);return 1.1*np.sin(2*np.pi*(74*x+2.2*(1-np.exp(-x*40))))*np.exp(-x*9)+.5*sum(a*np.sin(2*np.pi*f*x)*np.exp(-x*q) for f,a,q in((196,.8,9),(331,.5,12),(512,.25,18)))+.5*bp(nz(x),200,1400)*np.exp(-x*60)
def bubbles(d=1.8):
    y=np.zeros(int(d*SR))
    for i in range(26):
        a=int(r.uniform(0,d-.15)*SR);c=T(.11);f=r.uniform(300,900);y[a:a+len(c)]+=r.uniform(.2,.5)*np.sin(2*np.pi*(f*c+f*2.2*c*c))*np.exp(-c*30)*np.minimum(1,c/.004)
    return y
def groan(d=3):x=T(d);u=x/d;f=62+46*np.sin(np.pi*u)+5*np.sin(2*np.pi*3.1*x);q=2*np.pi*np.cumsum(f)/SR;return(.7*np.sin(q)+.45*np.sin(2*q)+.3*np.sin(3*q+1)+.15*np.sin(5*q))*np.sin(np.pi*u)**1.2
def sonar():x=T(2.2);return np.sin(2*np.pi*880*x)*np.exp(-x*2.6)*np.minimum(1,x/.01)*.5+.2*np.sin(2*np.pi*886*x)*np.exp(-x*1.6)
def warm(d=8):x=T(d);e=np.minimum(1,x/1.2)*np.minimum(1,(d-x)/2.2);return e*sum(a*np.sin(2*np.pi*f*x*(1+.0008*k)+k)*(.8+.2*np.sin(2*np.pi*(.3+.07*k)*x)) for k,(f,a) in enumerate([(130.8,.4),(196,.35),(261.6,.3),(329.6,.28),(392,.18),(523.3,.1),(659.3,.06)]))
def alarm():x=T(1.2);return .5*np.sign(np.sin(2*np.pi*np.cumsum(np.where((x%.6)<.3,520,410))/SR))*np.minimum(1,(1.2-x)/.1)*.5
F=dict(knock=knock,bubbles=bubbles,groan=groan,sonar=sonar,warm=warm,alarm=alarm,whoosh=whoosh,rumble=rumble,boing=boing,honk=honk,cheer=cheer,boom=boom,bell=bell,sad=sad,whistle=whistle,crash=crash,scribble=scribble,rain=rain,ding=ding,splash=splash,hit=hit,click=click,swell=swell,creak=creak,thud=thud,crack=crack,ring=ring,slam=slam,bang=bang)
if MOOD=="curious":   # soft plucks, A minor pentatonic with a slow bass note
    stop=tl[ep.get("music_until",len(tl)-1)]["start"];b=.27;seq=[57,64,69,72,67,64,60,64,55,62,67,71,67,62,59,62]
    for i in range(int(stop/b)):
        if i%8 in(5,):continue
        f=440*2**((seq[i%16]+(12 if i%32>=16 and i%4==2 else 0)-69)/12);x=T(.7);add((np.sin(2*np.pi*f*x)+.35*np.sin(4*np.pi*f*x)*np.exp(-x*9)+.12*np.sin(8*np.pi*f*x)*np.exp(-x*18))*np.exp(-x*6)*np.minimum(1,x/.004),.1+i*b,.085,.35+.3*(i%2))
if MOOD=="funny":   # oom-pah: low note on the beat, chord off the beat, a cheeky tune on top
    stop=tl[ep.get("music_until",len(tl)-1)]["start"];gap=ep.get("music_gap");ga,gb=(tl[gap[0]]["start"],tl[gap[1]]["start"]) if gap else (1e9,1e9);b=.21
    ch=[(48,60,64,67),(43,59,62,67),(48,60,64,67),(41,60,65,69),(48,60,64,67),(45,61,64,67),(43,59,62,65),(48,60,64,67)]
    tune=[76,0,79,76,0,72,74,0, 74,0,77,74,0,71,67,0, 76,0,79,84,0,79,76,0, 81,0,77,81,79,77,76,74, 76,0,79,76,0,72,74,76, 73,0,76,79,0,76,73,0, 74,0,71,74,77,74,71,67, 72,0,0,72,76,0,72,0]
    hz=lambda m:440*2**((m-69)/12)
    def pl(m,d,q,k):x=T(d);f=hz(m);return sum(a*np.sin(2*np.pi*f*n*x)*np.exp(-x*q*n**.6) for n,a in enumerate(k,1))*np.minimum(1,x/.004)*np.minimum(1,(d-x)/.02)
    for i in range(int(stop/b)):
        at=.1+i*b;c=ch[(i//8)%8]
        if ga-.05<=at<gb-.1:continue
        if i%4==0:add(pl(c[0] if i%8==0 else c[0]-5,.4,7,(1,.6,.35,.2)),at,.11,.45)
        if i%4==2:
            for n in c[1:]:add(pl(n,.16,14,(1,.3,.15)),at,.03,.6)
        if tune[i%64]:add(pl(tune[i%64],.5,8,(1,.1,.3,.05)),at,.042,.4)
        if i%2:x=T(.04);add(bp(nz(x),5000,11000)*np.exp(-x*110),at,.03,.65)
for ln,off,k,g in ep.get("cues",[]):add(F[k](),tl[ln]["start"]+off,g,.5)
if MOOD=="funny":add(ding(),E-.05,.35)
else:add(hit(),.02,.42);add(hit(3),E-.12,.5)
for x in tl:   # the part of a line after "phone_from" sounds like it comes down a phone
    if x.get("phone") is not None:
        s=x["text"].index(x["phone"])/len(x["text"]);a=int((x["start"]+s*(x["end"]-x["start"]))*SR);b=int((x["end"]+.05)*SR);v[a:b]=np.tanh(bp(v[a:b],380,3000)*3.2)*.42
ir=np.exp(-T(1.1)*6)*r.standard_normal(int(1.1*SR));ir/=np.sqrt((ir**2).sum());wet=fftconvolve(bp(v,250,4500),ir)[:N]*.10
duck=1-.35*np.convolve(abs(v)>.02,np.ones(4800)/4800,'same');m=L*duck[:,None]+(v*.95+wet)[:,None];m[-SR//2:]*=np.linspace(1,0,SR//2)[:,None]
sf.write(D+"/mix.wav",np.clip(m/max(1,abs(m).max()/.98),-1,1),SR)
