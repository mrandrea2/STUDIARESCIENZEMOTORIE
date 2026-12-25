import numpy as np, json
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve
from scipy.io import wavfile
SR=48000; T=66.0; N=int(T*SR); B=1/3; BAR=4*B; rng=np.random.default_rng(7)
nt=lambda s:440*2**((s-69)/12)
NOTE={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def m(n): # 'C5','Bb4'
    b=n[1]=='b'; return NOTE[n[0]]-(1 if b else 0)+12*(int(n[-1])+1)
tt=lambda d:np.arange(int(d*SR))/SR
def filt(x,kind,f,o=2): return sosfilt(butter(o,f,kind,fs=SR,output='sos'),x,axis=0)
def fade(x,a=.002,r=.01):
    n=len(x); a=min(int(a*SR),n//2); r=min(int(r*SR),n//2); x=x.copy(); e=np.ones(n); e[:a]=np.linspace(0,1,a); e[n-r:]*=np.linspace(1,0,r); return x*(e[:,None] if x.ndim==2 else e)
# ---- strumenti ----
CA={}; LOG={}; TUNE={(16, 'cont'):0.668,(16, 'ottoni'):1.259,(16, 'hat'):1.259,(16, 'ride'):1.413,(24, 'basso'):0.447,(24, 'chit'):1.995,(24, 'piano'):1.585,(24, 'mani'):1.585,(24, 'rull'):1.259,(32, 'basso'):0.562,(32, 'ottoni'):1.259,(32, 'clav'):1.778,(32, 'rull'):1.413,(32, 'mani'):1.585,(32, 'sub'):0.794,(40, 'basso'):0.501,(40, 'sega'):1.334,(40, 'rull'):1.259,(40, 'mani'):1.413,(48, 'sub'):0.562,(48, 'sega'):1.413,(48, 'rull'):1.122,(48, 'goccia'):1.259,(56, 'sub'):0.631,(56, 'piano'):1.122,(56, 'ottoni'):1.122}
def cache(f):
    def g(*a):
        k=(f.__name__,)+a
        if k not in CA: CA[k]=f(*a)
        return CA[k]
    return g
@cache
def piano(n,d,honk=6.0,br=1.0):
    f=nt(n); D=d+.35; t=tt(D); x=np.zeros_like(t)
    for c in (-honk,0,honk*.8):
        g=f*2**(c/1200)
        for k in range(1,15):
            fk=k*g*np.sqrt(1+3.5e-4*k*k)
            if fk>9500: break
            a=(1/k**(1.25/br))*(1-.55*np.cos(k*np.pi*.24)); x+=a*np.exp(-t*(1.6+.55*k+f/420))*np.sin(2*np.pi*fk*t+k*.7)
    h=rng.standard_normal(int(.018*SR)); h=filt(h,'bandpass',[700,3800])*np.exp(-tt(.018)*220); x[:len(h)]+=h*1.3
    e=np.ones_like(t); r=int(.30*SR); e[-r:]=np.exp(-np.linspace(0,7,r)); return fade(x*e/3.2,.0008,.01)
@cache
def cont(n,d): # contrabbasso
    f=nt(n); t=tt(d+.12); x=sum((1/k**1.5)*np.exp(-t*(2.2+k*1.5))*np.sin(2*np.pi*k*f*t) for k in range(1,9)); c=rng.standard_normal(len(t))*np.exp(-t*160); return fade(x+.25*filt(c,'lowpass',1400),.002,.06)
@cache
def basso(n,d,cut=900): # basso elettrico
    f=nt(n); t=tt(d+.05); x=np.zeros_like(t)
    for k in range(1,24):
        if k*f>5000: break
        x+=(1/k)*np.sin(2*np.pi*k*f*t)*np.exp(-t*(1.2+k*.9))*(1/(1+(k*f/cut)**2))
    return fade(np.tanh(1.8*x),.002,.04)
def ks(f,d,damp=.5,bright=.6):
    n0=int(d*SR); p=int(SR/f-.5); q=f*(p+.5)/SR; n=int(n0*max(q,1/q))+p+4; b=rng.uniform(-1,1,p); b=filt(np.tile(b,3),'lowpass',min(9000,1500+9000*bright))[p:2*p]; y=np.zeros(n+p); y[:p]=b; g=.5**(1/(f*damp))
    i=p
    while i<n+p-1:
        j=min(i+p-1,n+p); seg=y[i-p:j-p]; prev=np.concatenate(([y[i-p-1] if i-p-1>=0 else y[i-p]],seg[:-1])); y[i:j]=g*(.5*seg+.5*prev); i=j
    return np.interp(np.arange(n0)*q,np.arange(len(y)),y)
@cache
def chit(n,d,drive=3.0):
    x=ks(nt(n),d+.06,.5,.8); x=np.tanh(drive*x); return fade(filt(filt(x,'lowpass',4200),'highpass',160),.001,.04)
@cache
def clav(n,d):
    x=ks(nt(n),d+.03,.18,1.0); t=tt(d+.03)[:len(x)]; return fade(filt(np.tanh(2.5*x),'bandpass',[500,4200]),.001,.02)
@cache
def ottoni(n,d,mute=0,br=1.0):
    f=nt(n); t=tt(d+.07); b=np.minimum(t/.045,1)*(.72+.28*np.exp(-t*7)); x=np.zeros_like(t); vib=.0035*np.sin(2*np.pi*5.4*t)*np.minimum(t/.25,1)
    for c in (-7,5,0):
        ph=2*np.pi*f*2**(c/1200)*(t+np.cumsum(vib)/SR)
        for k in range(1,22):
            if k*f>9000: break
            a=1/k*np.exp(-k*(1.03-b)*.55/br); 
            if mute: a=a*np.exp(-((np.log2(k*f/1500))**2)/1.3)*2.0
            x+=a*np.sin(k*ph+c)
    r=int(.07*SR); e=np.minimum(t/.018,1); e[-r:]*=np.linspace(1,0,r); return x*e/3.4
@cache
def sega(n,d,cut=3000,voci=5,sp=14,dec=0.0,rel=.08): # supersaw
    f=nt(n); t=tt(d+rel); o=np.zeros((len(t),2))
    for i in range(voci):
        c=(i/(max(voci-1,1))*2-1)*sp; g=f*2**(c/1200); x=np.zeros_like(t); ph=rng.uniform(0,6.28)
        for k in range(1,60):
            if k*g>11000: break
            x+=np.sin(2*np.pi*k*g*t+k*ph)/k/np.sqrt(1+(k*g/cut)**4)
        p=.5+.42*(i/(max(voci-1,1))*2-1); o[:,0]+=x*np.cos(p*np.pi/2); o[:,1]+=x*np.sin(p*np.pi/2)
    e=np.minimum(t/.006,1)*np.exp(-t*dec); r=int(rel*SR); e[-r:]*=np.linspace(1,0,r); return o*e[:,None]/voci*1.6
@cache
def sub(n,d):
    t=tt(d+.04); f=nt(n); x=np.sin(2*np.pi*f*t)+.28*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t); return fade(np.tanh(1.3*x),.004,.04)
@cache
def cassa(p=1,d=.26): t=tt(d); f=48+120*p*np.exp(-t*38); return fade(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*11)+.25*rng.standard_normal(len(t))*np.exp(-t*500),.0005,.03)
@cache
def rull(kind=0):
    t=tt(.22); n=rng.standard_normal(len(t)); body=np.sin(2*np.pi*190*t)*np.exp(-t*26)+.6*np.sin(2*np.pi*335*t)*np.exp(-t*34); s=filt(n,'highpass',1500 if not kind else 900)*np.exp(-t*(20 if not kind else 15)); return fade(.7*body+.62*s,.0005,.03)
@cache
def spaz(d=.16): t=tt(d); return fade(filt(rng.standard_normal(len(t)),'bandpass',[1200,6500])*np.minimum(t/.03,1)*np.exp(-t*16),.002,.03)
@cache
def hat(d=.05,o=0): t=tt(.30 if o else .09); return fade(filt(rng.standard_normal(len(t)),'highpass',7000)*np.exp(-t/(d if not o else .11)),.0005,.02)
@cache
def ride(): 
    t=tt(.5); x=sum(np.sign(np.sin(2*np.pi*f*t)) for f in (2437,3178,4211,5333,6121)); return fade(filt(x*.2+rng.standard_normal(len(t))*.35,'highpass',4500)*(.35*np.exp(-t*7)+.65*np.exp(-t*70)),.0005,.05)
@cache
def piatto(): t=tt(2.6); return fade(np.stack([filt(rng.standard_normal(len(t)),'highpass',3200)*np.exp(-t*1.9) for _ in (0,1)],1),.001,.4)
@cache
def mani(): 
    t=tt(.18); n=filt(rng.standard_normal(len(t)),'bandpass',[900,3500]); e=sum(np.where(t>=q,np.exp(-(t-q)*90),0) for q in (0,.011,.023))+.35*np.exp(-t*24); return fade(n*e*.6,.0005,.03)
@cache
def goccia(n): t=tt(.4); f=nt(n); return fade(np.sin(2*np.pi*f*t*(1+.02*np.exp(-t*60)))*np.exp(-t*13)+.3*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*40),.0008,.05)
@cache
def passo(h=0): t=tt(.16); return fade(filt(rng.standard_normal(len(t)),'bandpass',[140,900+500*h])*np.exp(-t*42)*1.4+.8*np.sin(2*np.pi*(62+70*np.exp(-t*60))*t)*np.exp(-t*30),.0008,.03)
# ---- bus ----
class Bus:
    def __init__(s): s.x=np.zeros((N,2))
    def put(s,snd,t,g=1.0,pan=0.0):
        nm=next((k[0] for k,v in CA.items() if v is snd),'altro'); g*=TUNE.get((int(t//8)*8,nm),1.0); LOG.setdefault(int(t//8),{}).setdefault(nm,0.0); LOG[int(t//8)][nm]+=float((snd**2).sum())*g*g/(snd.ndim)
        i=int(round(t*SR)); 
        if i<0: snd=snd[-i:]; i=0
        n=min(len(snd),N-i); 
        if n<=0: return
        if snd.ndim==1: a=(pan+1)*np.pi/4; s.x[i:i+n,0]+=snd[:n]*g*np.cos(a)*1.414; s.x[i:i+n,1]+=snd[:n]*g*np.sin(a)*1.414
        else: s.x[i:i+n]+=snd[:n]*g
E8=B/2
def terza(n,a): return m(n)-(5 if n[0]=='A' and a[0]=='C' else 4 if n[0] in 'EA' or (n[0]=='B' and n[1]!='b') else 3)
# ---- tema: sincope 3-3-2 su giro di dodici battute ----
TEMA=[[(0,'G4'),(2,'E4'),(3,'G4'),(5,'C5'),(7,'A4')],[(0,'G4'),(2,'E4'),(3,'C4'),(5,'D4'),(6,'E4')],[(0,'G4'),(2,'E4'),(3,'G4'),(5,'C5'),(7,'E5')],[(0,'D5'),(2,'C5'),(3,'A4'),(5,'G4'),(6,'Bb4')],
[(0,'A4'),(2,'F4'),(3,'A4'),(5,'C5'),(7,'D5')],[(0,'C5'),(2,'A4'),(3,'F4'),(5,'G4'),(6,'A4')],[(0,'G4'),(2,'E4'),(3,'G4'),(5,'C5'),(7,'A4')],[(0,'G4'),(2,'E4'),(3,'C4'),(5,'D4'),(6,'E4')],
[(0,'B4'),(2,'G4'),(3,'B4'),(5,'D5'),(7,'E5')],[(0,'C5'),(2,'A4'),(3,'C5'),(5,'F5'),(7,'D5')],[(0,'E5'),(2,'C5'),(3,'G4'),(5,'A4'),(7,'B4')],[(0,'D5'),(2,'B4'),(3,'G4'),(5,'A4'),(6,'B4')]]
ACC=['C','C','C','C7','F','F','C','C','G','F','C','G']
CH={'C':['E4','G4','C5'],'C7':['E4','G4','Bb4'],'F':['F4','A4','C5'],'G':['F4','G4','B4']}; RT={'C':'C2','C7':'C2','F':'F2','G':'G2'}; FI={'C':'G2','C7':'G2','F':'C2','G':'D2'}
WALK={'C':['C2','E2','G2','A2'],'C7':['Bb2','A2','G2','E2'],'F':['F2','A2','C3','D3'],'G':['G2','B2','D3','F2']}
def dur(bar,i): n=TEMA[bar]; a=n[i][0]; b=n[i+1][0] if i+1<len(n) else 8; return (b-a)*E8
bt=lambda ch,bar:(ch*12+bar)*BAR
# ---- 1 e 2: pianoforte ----
P1=Bus(); PIC=['C4','D4','E4','G4','A4','C5','D5','E5','G5','A5','C6','E6']
for i in range(12): P1.put(piano(m(PIC[i]),.5),i*B,.62); 
for k in range(3): P1.put(piano(m('C2'),1.0),k*BAR,.42); P1.put(piano(m('C3'),1.0),k*BAR,.22)
def rag(P,ch,bars,g=1.0,rh=1.0):
    for b in bars:
        t0=bt(ch,b); a=ACC[b]
        for q in range(4):
            if q%2==0: r=m(RT[a] if q==0 else FI[a]); P.put(piano(r,.26),t0+q*B,.50*g); P.put(piano(r+12,.26),t0+q*B,.28*g)
            else:
                for n in CH[a]: P.put(piano(m(n)-(12 if m(n)>66 else 0),.13),t0+q*B,.21*g)
        for i,(e,n) in enumerate(TEMA[b]): d=min(dur(b,i),.34); P.put(piano(m(n)+12,d),t0+e*E8,.46*g*rh); P.put(piano(m(n)+24,d),t0+e*E8,.17*g*rh)
rag(P1,0,[3,4,5],.92); rag(P1,0,[6,7,8,9,10,11],1.0)
# scatti
for i in range(12): t=tt(.05); P1.put(fade(filt(rng.standard_normal(len(t)),'highpass',1800)*(np.exp(-t*220)+.6*np.where(t>.022,np.exp(-(t-.022)*260),0)),.0004,.01),i*B-.004,.20)
# ---- 3: swing alla radio ----
P3=Bus(); sw=lambda e:(e//2)*B+(B*.64 if e%2 else 0)
for b in range(6):
    t0=bt(1,b); a=ACC[b]
    for q in range(4):
        P3.put(cont(m(WALK[a][q]),.30),t0+q*B,.62); P3.put(ride(),t0+q*B,.20)
        if q%2: P3.put(ride(),t0+q*B+B*.64,.15); P3.put(hat(.03),t0+q*B,.34); P3.put(rull(1),t0+q*B,.10)
        P3.put(cassa(.5),t0+q*B,.16)
    for i,(e,n) in enumerate(TEMA[b]):
        if b<1 and False: continue
        nx=TEMA[b][i+1][0] if i+1<len(TEMA[b]) else 8; d=max(.12,(sw(nx) if nx<8 else BAR)-sw(e)-.05); P3.put(ottoni(m(n),d,1),t0+sw(e),.42); P3.put(ottoni(terza(n,a),d,1),t0+sw(e),.24)
    for e in ((3,6) if b%2==0 else (1,4,7)):
        for n in CH[a]: P3.put(ottoni(m(n)-12,.10,0,.8),t0+sw(e),.10)
# ---- 4: rock'n'roll in TV ----
P4=Bus()
for b in range(6,12):
    t0=bt(1,b); a=ACC[b]; r=m(RT[a])
    for q in range(4):
        P4.put(cassa(.8),t0+q*B if q%2==0 else t0+q*B,.62 if q%2==0 else .20); 
        if q%2: P4.put(rull(),t0+q*B,.55); P4.put(mani(),t0+q*B,.50)
        if q==1: P4.put(rull(),t0+q*B+E8,.36)
        for h in (0,1): P4.put(hat(.03),t0+q*B+h*E8,.26)
        P4.put(basso(r+[0,4,7,9][q],.27),t0+q*B,.60)
        for h in (0,1): hi=[7,7,9,7][q]; P4.put(chit(r+12,.13,2.2),t0+q*B+h*E8,.13); P4.put(chit(r+12+hi,.13,2.2),t0+q*B+h*E8,.13)
    for i,(e,n) in enumerate(TEMA[b]): P4.put(chit(m(n)+12,min(dur(b,i),.3),2.0),t0+e*E8,.30); P4.put(piano(m(n)+24,.15,4),t0+e*E8,.15)
    for e in range(8):
        for n in CH[a]: P4.put(piano(m(n)+12,.08,4),t0+e*E8,.055)
# ---- 5: funk a colori ----
P5=Bus(); S16=E8/1.0
def funk(b,full=1):
    t0=bt(2,b); a=ACC[b]; r=m(RT[a])
    if b%2==0: ks_=[0,3,6]; sn=[4]
    else: ks_=[0,2,5]; sn=[4,7]
    for e in ks_: P5.put(cassa(1.0),t0+e*E8,.80)
    for e in sn: P5.put(rull(),t0+e*E8,.74 if e==4 else .30); 
    if full: P5.put(mani(),t0+4*E8,.40)
    for e in range(8): P5.put(hat(.028,1 if e==6 else 0),t0+e*E8,.26 if e%2==0 else .17,.35)
    for e,iv,d in ([(0,0,.2),(3,0,.1),(4,12,.09),(6,10,.14),(7,7,.12)] if b%2==0 else [(0,0,.2),(2,0,.1),(3,7,.12),(5,10,.1),(6,12,.16)]): P5.put(basso(r+iv,d,1400),t0+e*E8,.80)
    for e in (1,2,4,6,7): 
        for n in CH[a][1:]: P5.put(clav(m(n),.07),t0+e*E8+.0,.16,-.55 if e%2 else -.35)
    if full:
        for i,(e,n) in enumerate(TEMA[b]): d=min(dur(b,i)-.03,.24); P5.put(ottoni(m(n)+0,d,0,1.5),t0+e*E8,.42,.12); P5.put(ottoni(m(n)+12,d,0,1.3),t0+e*E8,.26,.42); P5.put(ottoni(terza(n,a),d,0,1.2),t0+e*E8,.24,-.3)
for b in range(3): funk(b)
P5.put(piatto(),32.0,.50)
# rallentatore: tutto si dilata
P5s=Bus()
for n in ('C3','G3','Bb3','E4'): P5s.put(sega(m(n),2.55,1100,5,16),36.0,.17)
for n in ('F2','C4','F3','A3'): P5s.put(sega(m(n),1.5,1500,5,16),38.67,.17)
P5s.put(sub(m('C2'),2.5),36.0,.42); P5s.put(sub(m('F2')-12,1.2),38.67,.42)
for k,(t,n) in enumerate([(36.0,'G5'),(36.67,'E5'),(37.33,'C5'),(38.0,'D5'),(38.67,'A5'),(39.33,'C6')]): P5s.put(goccia(m(n)),t,.34,[-.4,.4][k%2])
P=json.load(open('passi.json'))
for t in P:
    if 36.2<t<39.7: P5s.put(cassa(1.4,.26),t,.95); P5s.put(passo(1),t,.9)
t=tt(1.4); w=filt(rng.standard_normal(len(t)),'bandpass',[500,5000])*(t/1.4)**2.6; P5s.put(fade(w,.01,.01),38.6,.36)
# ---- 6: elettronica ----
P6=Bus()
for b in range(6,12):
    t0=bt(2,b); a=ACC[b]; r=m(RT[a]); ch=[m(x) for x in CH[a]]
    for e in range(8): 
        P6.put(basso(r+(12 if e%2 else 0),.12,2200),t0+e*E8,.50)
        P6.put(sega((ch+[ch[0]+12])[[0,1,2,3,2,1,0,2][e]]+12,.10,4200,3,8,6.0,.05),t0+e*E8,.20)
        P6.put(hat(.022),t0+e*E8,.17,.2)
        P6.put(hat(.018),t0+e*E8+E8/2,.09,-.3)
    for q in (0,2): P6.put(cassa(1.3),t0+q*B,.85)
    for q in (1,3): P6.put(rull(),t0+q*B,.46); P6.put(mani(),t0+q*B,.42)
    for i,(e,n) in enumerate(TEMA[b]): P6.put(sega(m(n)+12,min(dur(b,i)-.02,.26),5200,3,10,2.0),t0+e*E8,.27)
# ---- 7 e 8: oggi ----
P7=Bus()
def dnb(ch,b,g=1.0,lead=1):
    t0=bt(ch,b); a=ACC[b]; r=m(RT[a])
    for e in ([0,5] if b%2==0 else [0,3,5]): P7.put(cassa(1.5,.24),t0+e*E8,.92*g)
    for e in (2,6): P7.put(rull(),t0+e*E8,.70*g); P7.put(mani(),t0+e*E8,.30*g)
    for e in (4.5,7.5) if b%2 else (3.5,): P7.put(rull(1),t0+e*E8,.16*g)
    for e in range(16): P7.put(hat(.02),t0+e*E8/2,(.20 if e%2==0 else .10)*g,.4*(-1)**e)
    P7.put(sub(r,.5),t0,.62*g); P7.put(sub(r,.30),t0+3*E8,.56*g); P7.put(sub(r+(12 if b%2 else 7),.28),t0+6*E8,.46*g)
    for n in CH[a]+[RT[a][:-1]+'3']: P7.put(sega(m(n),BAR*.94,2600,7,20,.6),t0,.135*g)
    if lead:
        for i,(e,n) in enumerate(TEMA[b]): d=min(dur(b,i)-.02,.28); P7.put(sega(m(n)+12,d,6500,5,14,1.6),t0+e*E8,.32*g); P7.put(goccia(m(n)+24),t0+e*E8,.14*g,.3)
for b in range(6): dnb(3,b)
P7.put(piatto(),48.0,.34)
P8=Bus()
for b in range(6,10):
    dnb(3,b,.92,0); t0=bt(3,b)
    for i,(e,n) in enumerate(TEMA[b]): d=min(dur(b,i)-.02,.28); P8.put(ottoni(m(n),d,0,1.5),t0+e*E8,.32,-.2); P8.put(ottoni(m(n)+12,d,0,1.3),t0+e*E8,.22,.35); P8.put(piano(m(n)+12,d,4),t0+e*E8,.40,.0); P8.put(piano(m(n)+24,d,4),t0+e*E8,.18); P8.put(sega(m(n)+12,d,6000,3,10,2.),t0+e*E8,.15)
P8.put(piatto(),56.0,.42)
for i,n in enumerate(['C5','E5','G5','A5','C6']): P8.put(goccia(m(n)),56+i*B,.50,-.6+.3*i)
# finale: resta il pianoforte dell'inizio, e i passi
F=[(0,'E5'),(2,'C5'),(3,'G4'),(5,'A4'),(7,'B4')]; t0=bt(3,10)
for i,(e,n) in enumerate(F): d=[.33,.16,.33,.33,.16][i]; P8.put(piano(m(n)+0,d,5),t0+e*E8,.56); P8.put(piano(m(n)+12,d,5),t0+e*E8,.26)
for q,n in ((0,'C3'),(2,'G2')): P8.put(piano(m(n),.5,5),t0+q*B,.40)
for q,l in ((1,['E3','G3','C4']),(3,['E3','G3','C4'])): [P8.put(piano(m(n),.18,5),t0+q*B,.17) for n in l]
t0=bt(3,11)
for e,n in ((0,'D5'),(2,'B4'),(3,'G4'),(5,'A4'),(6,'B4')): P8.put(piano(m(n),.3,5),t0+e*E8,.56); P8.put(piano(m(n)+12,.3,5),t0+e*E8,.24)
for q,n in ((0,'G2'),(2,'D3')): P8.put(piano(m(n),.5,5),t0+q*B,.40)
for q,l in ((1,['F3','G3','B3']),(3,['F3','G3','B3'])): [P8.put(piano(m(n),.18,5),t0+q*B,.17) for n in l]
for n,g in (('C2',.45),('C3',.40),('G3',.30),('C4',.34),('E4',.34),('G4',.32),('C5',.50),('C6',.26)): P8.put(piano(m(n),1.5,5),64.0,g)
PS=Bus()
for t in P:
    if t>=61.3 and t<64.4: PS.put(passo(0),t,.62)
    elif 24<=t<32 or 32<=t<36: PS.put(passo(0),t,.10)
# ---- effetti ----
FX=Bus(); d=tt(.95); sw_=np.sin(2*np.pi*np.cumsum(700+1900*np.abs(np.sin(d*5.2))*np.exp(-d*1.8))/SR)*np.exp(-d*2.2)*.16+filt(rng.standard_normal(len(d)),'bandpass',[500,3500])*np.exp(-d*3.2)*.5; RAD=Bus(); RAD.put(fade(sw_,.01,.2),15.98,.55)
d=tt(.5); FX.put(fade(np.sin(2*np.pi*(60+240*np.exp(-d*22))*d)*np.exp(-d*9),.001,.1),24.0,.42); FX.put(fade(filt(rng.standard_normal(len(d)),'highpass',5000)*np.exp(-d*12),.001,.1),24.0,.10)
d=tt(8.6); cr=np.stack([filt(rng.standard_normal(len(d)),'bandpass',[350,1900]) for _ in (0,1)],1); e=np.minimum(d/.5,1)*(.35+.65*np.exp(-((d-1.1)/1.0)**2)); e*=np.where(d>4,np.exp(-(d-4)*2.2),1); FX.put(cr*e[:,None]*(1+.25*np.sin(2*np.pi*3.1*d))[:,None],31.75,.30)
d=tt(1.0); FX.put(fade(np.sin(2*np.pi*np.cumsum(500+3600*(d/1.0)**2)/SR)*np.sin(np.pi*d)**2,.01,.05),40.0,.09)
for i,t0 in enumerate((41.0,41.67,42.0)): FX.put(goccia(m('C6')+[0,4,7][i]),t0,.20,.6)
d=tt(.7); wh=np.stack([filt(rng.standard_normal(len(d)),'bandpass',[300,4000])*np.sin(np.pi*d/.7)**2 for _ in (0,1)],1); FX.put(wh,47.75,.40); FX.put(wh,55.75,.34); FX.put(wh,31.45,.34)
r2=np.random.default_rng(3); sc=['C6','E6','G6','A6','C7']
for k in range(20): t0=51.67+k*B/1+ (B/2 if k%3==1 else 0); 
for k in range(12): FX.put(goccia(m(sc[k%5])),51.67+k*B,.13,r2.uniform(-.8,.8))
for k in range(4): FX.put(goccia(m('G5')+[0,2,0,4][k]),49+k*.667,.20,.2)
# ---- carattere del suono: ogni epoca ha la sua banda ----
def mono(x): y=x.mean(1,keepdims=True); return np.repeat(y,2,1)
def banda(x,lo,hi,o=3,drv=0):
    y=mono(x); 
    if drv: y=np.tanh(y*drv)/drv
    return sosfilt(butter(o,[lo,hi],'bandpass',fs=SR,output='sos'),y,axis=0)
def finestra(x,a,b,fi=.01,fo=.03):
    t=np.arange(N)/SR; return x*(np.clip((t-a)/fi,0,1)*np.clip((b-t)/fo,0,1))[:,None]
def riverb(x,d,mix,hp=250,seed=1):
    r=np.random.default_rng(seed); t=tt(d); ir=np.stack([filt(r.standard_normal(len(t)),'bandpass',[hp,6500])*np.exp(-t*6.5/d) for _ in (0,1)],1); ir/=np.sqrt((ir**2).sum(0)); w=np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in (0,1)],1); return x+w*mix
def wow(x,amt=.0011): t=np.arange(N)/SR; o=amt*np.sin(2*np.pi*.55*t)+amt*.35*np.sin(2*np.pi*3.7*t); i=np.clip(np.arange(N)+o*SR,0,N-1); return np.stack([np.interp(i,np.arange(N),x[:,c]) for c in (0,1)],1)
rms=lambda x,a,b:np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9
def liv(x,a,b,tg): return x*(tg/rms(x,a,b))
A=banda(wow(riverb(P1.x,.5,.25)),260,3300,2,1.1); A=finestra(liv(A,8,16,.105),-.01,16.02,.01,.10)
cr=np.zeros(N); 
for _ in range(620): i=int(rng.uniform(0,16)*SR); cr[i:i+30]+=rng.uniform(-1,1)*np.exp(-np.arange(30)/6)*rng.uniform(.1,1)**2
A+=np.repeat((filt(cr,'bandpass',[800,6000])*.055+filt(rng.standard_normal(N),'bandpass',[400,4500])*.0032*(np.arange(N)<16*SR))[:,None],2,1)
C=banda(riverb(P3.x,.7,.35,300,2),190,4300,2,1.0); C=liv(C,17,24,.105); tC=np.arange(N)/SR; C*=(np.clip((tC-16.0)/.7,0,1)**1.5)[:,None]; C=finestra(C,15.9,24.02,.01,.04); RD=banda(RAD.x,250,4200); C+=RD*.5+finestra(np.repeat(filt(rng.standard_normal(N),'bandpass',[500,4000])[:,None]*.0035,2,1),16,24)
D=finestra(liv(banda(riverb(P4.x,.5,.22,300,3)+PS.x,95,7200,2,1.0),24.3,32,.115),23.99,32.02,.03,.03)
E5=riverb(P5.x,.8,.16,300,4); E5=finestra(liv(E5,32,36,.150),31.9,36.0+.9,.01,.9); E5s=finestra(liv(riverb(P5s.x,2.6,.55,200,5),36,39.8,.115),35.95,41.2,.02,1.2)
G=finestra(liv(riverb(P6.x,1.0,.14,300,6),40,44,.140),39.99,48.02,.01,.02)
# replay: nastro all'indietro, silenzio con il battito, poi si riparte
i0,i1,i2,i3=[int(x*SR) for x in (44.667,46.0,47.0,47.333)]; Gr=G.copy(); seg_=G[i0-(i1-i0):i0][::-1]; nn=i1-i0; q=np.linspace(0,1,nn); idx=(np.clip(1.15*q-.15*q*q,0,1)*(nn-1)).astype(int); Gr[i0:i1]=sosfilt(butter(2,[250,6000],'bandpass',fs=SR,output='sos'),seg_[idx],axis=0)*.9
Gr[i1:i2]=0; Gr[i2:i3]*=0
TK=Bus()
for k in range(3): TK.put(goccia(m('C5') if k%2 else m('G5')),46.0+k*B,.42); TK.put(hat(.02),46.0+k*B,.3)
d=tt(1.33); TK.put(fade(filt(rng.standard_normal(len(d)),'bandpass',[300,7000])*(d/1.33)**2.2,.01,.01),46.0,.26); 
for e in range(2): TK.put(rull(),47.0+e*B/2,.30+.1*e)
TK.put(cassa(1.4),47.0,.7); TK.put(sub(m('C2'),1.0),46.0,.24)
P7r=riverb(P7.x,1.1,.13,300,7); Hh=finestra(liv(P7r,48,56,.150),47.98,61.36,.01,.02); K8=riverb(P8.x,1.5,.17,250,8); K8=liv(K8,56,61.3,.085); a=int(61.333*SR); K8[a:]*=1.35; J=riverb(PS.x,.5,.2); J=J*(np.arange(N)/SR>=61.3)[:,None]*.62
mix=A+C+D+E5+E5s+Gr+TK.x*.62+Hh+K8+J+riverb(FX.x,1.2,.25,300,9)*.85
mix=sosfilt(butter(2,28,'highpass',fs=SR,output='sos'),mix,axis=0)
# limitatore morbido
env=np.abs(mix).max(1); w=int(.004*SR); from scipy.ndimage import maximum_filter1d, uniform_filter1d
mix*=1.16; env=np.abs(mix).max(1); g=np.minimum(1,.80/np.maximum(maximum_filter1d(env,2*w+1),1e-9)); g=uniform_filter1d(uniform_filter1d(g,2*w+1),w); mix*=g[:,None]; mix=np.clip(mix,-.89,.89)
t=np.arange(N)/SR; mix*=np.clip((65.5-t)/1.1,0,1)[:,None]; mix=mix[:int(65.5*SR)]
wavfile.write('musica.wav',SR,(mix*32767).astype(np.int16))
f=int(SR/30); e=[float(np.sqrt((mix[i*f:(i+1)*f]**2).mean())) for i in range(int(65.5*30))]; k=np.array(e); k=np.convolve(k,[.25,.5,.25],'same'); json.dump([round(float(x),4) for x in k],open('amp.json','w'))
for a,b,n in ((0,4,'scatti'),(4,8,'1887'),(8,16,'1896'),(16,24,'1928'),(24,32,'1960'),(32,36,'1968'),(36,40,'rall.'),(40,44.6,'2018'),(44.6,48,'VAR'),(48,56,'2024'),(56,61.3,'corsie'),(61.3,65.5,'finale')): print(n,'%.1f dB'%(20*np.log10(rms(mix,a,b))),end=' | ')

print()
for k in sorted(LOG): print(k*8,'s',{a:round(10*np.log10(v/(8*SR)+1e-12),1) for a,v in sorted(LOG[k].items(),key=lambda q:-q[1])})

for nome,x,n in (('chit',chit(m('F6'),.5),'F6'),('clav',clav(m('C5'),.5),'C5'),('piano',piano(m('A5'),.8),'A5'),('ott',ottoni(m('C5'),.6),'C5'),('sega',sega(m('E6'),.6)[:,0],'E6'),('basso',basso(m('G2'),.8),'G2')):
    X=np.abs(np.fft.rfft(x*np.hanning(len(x)),2**19)); f0=nt(m(n)); fr=np.fft.rfftfreq(2**19,1/SR); w=(fr>f0*.94)&(fr<f0*1.06); print(nome,n,'%.1f cent'%(1200*np.log2(fr[w][X[w].argmax()]/f0)),end='  ')
