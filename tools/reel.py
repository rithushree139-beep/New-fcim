import subprocess as sp
from PIL import ImageEnhance,Image,ImageDraw,ImageFont
from functools import lru_cache
import numpy as np
from scipy.io.wavfile import write
from scipy.signal import butter,sosfilt
sr=48000
rng=np.random.default_rng(127)
audio=np.zeros(sr*20)
t=np.arange(sr*2)/sr
tau=2*np.pi
def add(start,x):
 n=int(start*sr)
 x=x[:len(audio)-n]
 audio[n:n+len(x)]+=x
def noise(freq):return sosfilt(butter(2,freq,fs=sr,btype='high',output='sos'),rng.normal(size=len(t)))
for b in range(37):
 beat=b*.5
 if b%4 in (0,2) or b in (7,15,31):
  add(beat,.87*np.sin(tau*(49*t+3.5*(1-np.exp(-45*t))))*np.exp(-10*t))
 if b%2==1:
  add(beat,.25*noise(1700)*np.exp(-24*t)+.21*np.sin(tau*182*t)*np.exp(-40*t))
 if b<36:
  add(beat+.25,.18*noise(8500)*np.exp(-53*t))
  if b%4==3:add(beat+.375,.1*noise(6500)*np.exp(-82*t))
 root=[41,41,44,39,41,41,44,39,41,41][b//4]
 f=440*2**((root-69)/12)
 ph=tau*t*f
 add(beat+.018,.43*np.tanh(2*np.sin(ph)+.42*np.sin(2*ph))*np.minimum(t*35,1)*np.exp(-(3 if b!=36 else 2)*t))
 if b%2==0:
  for i,j in enumerate([0,7,15]):
   hz=f*4*2**(j/12)
   tone=np.sin(tau*t*hz+1.6*np.sin(2*tau*t*hz)*np.exp(-12*t))
   add(beat+i*.125,.137*tone*np.minimum(t*280,1)*np.exp(-3.8*t))
audio=np.tanh(audio)*np.minimum(1,np.arange(len(audio))[::-1]/20000)
write('tools/music.wav',sr,np.array(29000*audio,dtype=np.int16))
W,H=1280,720
@lru_cache(None)
def font(size,weight=880):
 f=ImageFont.truetype("public/inter.woff2",size);f.set_variation_by_axes([weight]);return f
pieces=[("Refresh Cycles",13,"POSTERS","#ffd416","#111111",.77),("Phoenix Dates",2,"FLYERS","#6c1e1b","#ffe9be",.53),("Riyadh Villas",33,"BROCHURES","#a4d7f1","#111111",.56),("Vedha",17,"ADVERTISING","#21512f","#fffef4",.5),("Advi",15,"PACKAGING","#ffbd08","#1c1512",.47)]
pics={n:Image.open('public/portfolio/design-'+str(num)+'.jpg').convert('RGB') for n,num,*_ in pieces}
def picture(n,zoom,x=.5,y=.5):
 img=pics[n]
 scale=max(W/img.width,H/img.height)*zoom
 w,h=W/scale,H/scale
 a,b=(img.width-w)*x,(img.height-h)*y
 return img.resize((W,H),Image.Resampling.BILINEAR,box=(a,b,a+w,b+h))
def title(txt,size,color='white',y=360,x=640,weight=880):
 f=font(size,weight)
 fwidth=f.getlength(txt)-size*.065*(len(txt)-1)
 pos=x-fwidth/2
 for c in txt:
  d.text((pos,y),c,font=f,anchor='lm',fill=color)
  pos+=f.getlength(c)-size*.065
red='#ff4018'
def solid(c):return Image.new("RGB",(W,H),c)
def ease(x):return 1-(1-min(x,1))**4
logo=Image.open('public/flying-colours-white.png').convert('RGBA')
def frame(n):
 global d
 s=n/24
 if s<2:
  im=solid(red if s<1 else '#101010');d=ImageDraw.Draw(im)
  title('Make' if s<1 else 'noise.',round(310*ease((s%1)*2+.23)), 'black' if s<1 else red)
 elif s<17:
  idx=int((s-2)/3)
  name,num,cat,bg,ink,focus=pieces[idx]
  local=(s-2)%3
  if local<1:
   im=picture(name,2.3+.38*(1-ease(local)),focus,.33+.22*local)
   d=ImageDraw.Draw(im)
  else:
   im=solid(bg);d=ImageDraw.Draw(im)
   offset=round(760*(1-ease((local-1)*1.55)))
   title("0"+str(idx+1)+"    /    "+cat,23,ink,258-offset,312,600)
   title(name,round(810/len(name)) if len(name)>6 else 112,ink,378-offset,312)
   wid=round(610+35*(1-ease((local-1)*.5)))
   tile=pics[name].resize((wid,round(wid*1278/1792)),Image.Resampling.LANCZOS)
   im.paste(tile,(940-wid//2,360-tile.height//2+offset))
 elif s<18:
  im=solid('#111');d=ImageDraw.Draw(im)
  for i in range(41):
   x=40+30*i
   h=20+220*abs(np.sin(i*.32+s*8))*np.sin(i*np.pi/40)
   d.rounded_rectangle((x-10,360-h,x+10,360+h),radius=10,fill=red)
 else:
  im=solid('#111');d=ImageDraw.Draw(im)
  offset=round(48*(1-ease((s-18)*2)))
  im.paste(logo,((W-logo.width)//2,175+offset),logo)
  title('THALASSERY, KERALA    /    FCIM.IN',25,'#fcf9f5',538+offset,640,530)
 return im
proc=sp.Popen(['ffmpeg','-n','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1280x720','-r','24','-i','-','-i','tools/music.wav','-map','0:v','-map','1:a','-c:v','libx264','-crf','20','-threads','2','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart','-af','loudnorm=I=-16:TP=-1.5:LRA=9','-c:a','aac','-b:a','128k','-ar','48000','public/reel.mp4'],stdin=sp.PIPE)
for i in range(480):proc.stdin.write(frame(i).tobytes())
proc.stdin.close();assert proc.wait()==0
