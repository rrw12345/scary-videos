import json,base64,io,numpy as np
from PIL import Image,ImageDraw,ImageFont
from playwright.sync_api import sync_playwright
tl=[dict(start=0,end=1,stop=1,text="")]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--no-sandbox"]);pg=b.new_page();pg.on("pageerror",lambda e:print("ERR",e))
    pg.set_content("<body></body>");pg.evaluate("x=>{window.TL=x}",tl);pg.add_script_tag(path="brand/b.js")
    im=lambda f:Image.open(io.BytesIO(base64.b64decode(pg.evaluate(f+"()")))).convert("RGB")
    L=im("logo").resize((800,800),Image.LANCZOS);L.save("brand/TwistBox logo.png")
    B=im("banner");b.close()
d=ImageDraw.Draw(B);A=ImageFont.truetype("fonts/Anton-Regular.ttf",168);P=ImageFont.truetype("fonts/Poppins-Bold.ttf",46)
d.text((1280,655),"TWISTBOX",font=A,fill=(255,255,255),anchor="mm",stroke_width=10,stroke_fill=(20,12,54))
d.text((1280,800),"NEW ANIMATED STORIES EVERY DAY",font=P,fill=(255,199,90),anchor="mm",stroke_width=6,stroke_fill=(20,12,54))
B.save("brand/TwistBox banner.png")
# preview: logo at real sizes in a circle, banner with phone-safe area
C=Image.new("RGB",(1500,1180),(245,245,245));C.paste(B.resize((1500,844)),(0,0));dd=ImageDraw.Draw(C);s=1500/2560;dd.rectangle([(1280-773)*s,(720-211)*s,(1280+773)*s,(720+211)*s],outline=(255,0,0),width=2)
x=40
for n in(300,150,88,48):
    m=Image.new("L",(n*4,n*4));ImageDraw.Draw(m).ellipse([0,0,n*4-1,n*4-1],fill=255);C.paste(L.resize((n,n),Image.LANCZOS),(x,865),m.resize((n,n),Image.LANCZOS));x+=n+50
C.save("/tmp/brand.png")
