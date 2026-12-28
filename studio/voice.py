"""python3 voice.py episodes/NAME  -> records narration, writes tl.json + voice.wav. Needs models/ (see setup.sh)."""
import sys,json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D=sys.argv[1];ep=json.load(open(D+"/story.json"));k=Kokoro("models/kokoro.onnx","models/voices.bin")
out=[np.zeros(3600,'f4')];t=.15;tl=[]
for x in ep["lines"]:
    a,sr=k.create(x["say"],voice=ep.get("voice","am_michael"),speed=ep.get("speed",1.2),lang="en-us")
    i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-400):i[-1]+1500];d=len(a)/sr;p=x.get("pause",.3)
    tl.append(dict(text=x.get("show",x["say"]),start=t,end=t+d,stop=t+d+p,phone=x.get("phone_from")));out+=[a,np.zeros(int(p*sr),'f4')];t+=d+p
sf.write(D+"/voice.wav",np.concatenate(out),24000);json.dump(tl,open(D+"/tl.json","w"),indent=1)
for i,x in enumerate(tl):print(i,round(x["start"],2),round(x["end"],2),x["text"])
print("TOTAL",round(t,1),"seconds (aim for 60-120)")
