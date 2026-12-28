"""python3 render.py episodes/NAME still [t1 t2 ...]   -> episodes/NAME/still.png (one frame per scene if no times)
python3 render.py episodes/NAME part J N              -> render part J of N (run two in parallel, in the background)
python3 render.py episodes/NAME join                  -> episodes/NAME/final.mp4 with sound"""
import sys,json,base64,subprocess,os,glob,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
D=sys.argv[1];MODE=sys.argv[2];ep=json.load(open(D+"/story.json"));tl=json.load(open(D+"/tl.json"));W,H,FPS=1080,1920,30
if MODE=="join":
    ps=sorted(glob.glob(D+"/part[0-9]*.mp4"));open(D+"/l.txt","w").write("".join(f"file {os.path.basename(p)}\n" for p in ps))
    subprocess.check_call(["ffmpeg","-nostdin","-y","-v","error","-f","concat","-i",D+"/l.txt","-i",D+"/mix.wav","-map","0:v","-map","1:a","-c:v","copy","-af","loudnorm=I=-14:TP=-1.5:LRA=9","-ar","48000","-c:a","aac","-b:a","192k","-movflags","+faststart",D+"/final.mp4"])
    print(subprocess.check_output(["ffprobe","-v","error","-show_entries","stream=codec_name,width,height,duration","-show_entries","format=size","-of","compact",D+"/final.mp4"],text=True));sys.exit()
subprocess.check_call(["npx","esbuild",D+"/scenes.js","--bundle","--format=iife","--minify","--log-level=error","--outfile="+D+f"/b{sys.argv[3] if MODE=='part' else 's'}.js"])
FT=lambda s,f:ImageFont.truetype("fonts/"+f,s);F1="Poppins-Bold.ttf";F2="Anton-Regular.ttf"
def txt(lines,font,col,cy,stroke=9,gap=1.12):
    im=Image.new("RGBA",(W,H));d=ImageDraw.Draw(im);h=font.size*gap;y=cy-h*(len(lines)-1)/2
    for l in lines:d.text((W/2-20,y),l,font=font,fill=col,anchor="mm",stroke_width=stroke,stroke_fill=(4,7,10));y+=h
    a=np.array(im);r=np.where(a[:,:,3].any(1))[0];y0,y1=r[0],r[-1]+1;a=a[y0:y1].astype('f4');return y0,y1,a[:,:,2::-1].copy(),a[:,:,3:]/255
def put(f,Q,al=1):y0,y1,c,a=Q;a=a*al;f[y0:y1]=(f[y0:y1]*(1-a)+c*a).astype(np.uint8)
CAP=[];ft=FT(74,F1)
for x in tl[:-1]:
    gs=[];g=[]
    for w in x["text"].split():
        g.append(w)
        if w[-1] in ".,:?!" or len(" ".join(g))>=20:gs.append(g);g=[]
    if g:gs.append(g)
    m=[]
    for g in gs:
        if m and len(g)==1 and m[-1][-1][-1] not in ".:?!" and len(" ".join(m[-1]+g))<34:m[-1]+=g
        else:m.append(g)
    wt=[len(" ".join(g))+(5 if g[-1][-1] in ".?!" else 2 if g[-1][-1] in ",:" else 0) for g in m];wt[-1]=max(3,wt[-1]-4);t=x["start"];L=x["end"]-t
    for i,(g,w) in enumerate(zip(m,wt)):
        e=t+L*w/sum(wt);s=" ".join(g);ls=[s]
        if ft.getlength(s)>860 and len(g)>1:
            k=min(range(1,len(g)),key=lambda k:abs(len(" ".join(g[:k]))-len(" ".join(g[k:]))));ls=[" ".join(g[:k])," ".join(g[k:])]
        CAP.append((t-.04,(e if i<len(m)-1 else x["end"]+.25)-.04,txt(ls,ft,(240,238,228),1440)));t=e
def fit(ls,s,mx=940):
    while max(FT(s,F2).getlength(l) for l in ls)>mx:s-=4
    return FT(s,F2)
TIT=txt(ep["title"],fit(ep["title"],104),(238,232,215),215,6,1.0);PT=txt([ep["part"]],FT(44,F1),(240,178,90),355,5)
END=txt(ep["end"],fit(ep["end"],190),(238,232,215),760,0,1.0);END2=txt([ep["end_small"]],FT(54,F1),(240,178,90),1010,0)
def brand():   # channel logo + name on the end card
    im=Image.new("RGBA",(W,H));L=Image.open("brand/TwistBox logo.png").convert("RGBA").resize((230,230),Image.LANCZOS)
    m=Image.new("L",(920,920));ImageDraw.Draw(m).ellipse([0,0,919,919],fill=255);im.paste(L,(W//2-20-115,1190),m.resize((230,230),Image.LANCZOS))
    ImageDraw.Draw(im).text((W/2-20,1482),"TWISTBOX STORIES",font=FT(58,F2),fill=(238,232,215),anchor="mm")
    a=np.array(im);r=np.where(a[:,:,3].any(1))[0];y0,y1=r[0],r[-1]+1;a=a[y0:y1].astype('f4');return y0,y1,a[:,:,2::-1].copy(),a[:,:,3:]/255
BRAND=brand()
ease=lambda x:(lambda u:u*u*(3-2*u))(min(1,max(0,x)));DUR=tl[-1]["stop"];N=round(DUR*FPS);E0=tl[-1]["start"]-.08
def over(f,t):
    if t<3.75:a=1-ease((t-3.35)/.35);put(f,TIT,a);put(f,PT,a)
    if t>=E0:put(f,END,ease((t-E0)/.3));put(f,END2,ease((t-E0-.6)/.4));put(f,BRAND,ease((t-E0-.3)/.4))
    for a,b,Q in CAP:
        if a<=t<b:put(f,Q);break
    return f
from playwright.sync_api import sync_playwright
CH=next(p for p in("/usr/bin/google-chrome","/usr/bin/google-chrome-stable","/usr/bin/chromium","/usr/bin/chromium-browser") if os.path.exists(p))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CH,args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--no-sandbox"])
    pg=b.new_page(viewport=dict(width=W,height=H));pg.on("pageerror",lambda e:print("PAGE ERROR",e));pg.on("console",lambda m:print("LOG",m.text[:300]) if m.type=="error" else None)
    pg.set_content("<style>body{margin:0}</style><body></body>");pg.evaluate("x=>{window.TL=x}",tl);pg.add_script_tag(path=D+f"/b{sys.argv[3] if MODE=='part' else 's'}.js")
    get=lambda n:over(cv2.imdecode(np.frombuffer(base64.b64decode(pg.evaluate("t=>shot(t)",n/FPS)),np.uint8),1),n/FPS)
    if MODE=="still":
        L=[float(x) for x in sys.argv[3:]] or [s['s']+(s['e']-s['s'])*.7 for s in pg.evaluate("SCN")];print("times",[round(x,1) for x in L])
        ims=[cv2.resize(get(int(x*FPS)),(378,672),interpolation=cv2.INTER_AREA) for x in L]
        while len(ims)%5:ims.append(ims[0]*0)
        cv2.imwrite(D+"/still.png",np.vstack([np.hstack(ims[i:i+5]) for i in range(0,len(ims),5)]))
    else:
        j,J=int(sys.argv[3]),int(sys.argv[4]);a,z=N*j//J,N*(j+1)//J
        q=subprocess.Popen(f"ffmpeg -y -v error -f rawvideo -pix_fmt rgb24 -s {W}x{H} -r 30 -i - -vf scale=out_color_matrix=bt709 -c:v libx264 -crf 19 -preset veryfast -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 {D}/tmp{j}.mp4".split(),stdin=subprocess.PIPE)
        for n in range(a,z):q.stdin.write(get(n)[:,:,::-1].tobytes())
        q.stdin.close();assert q.wait()==0;os.rename(f"{D}/tmp{j}.mp4",f"{D}/part{j}.mp4")
    b.close()
