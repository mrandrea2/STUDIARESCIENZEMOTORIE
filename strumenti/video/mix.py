import numpy as np, sys, json
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, resample_poly, fftconvolve
from scipy.ndimage import maximum_filter1d, uniform_filter1d
from testo import T
voce,out=sys.argv[1],sys.argv[2]; SR,M=wavfile.read("musica.wav"); M=M.astype(float)/32768; N=len(M)
f=lambda x,k,q,o=2: sosfilt(butter(o,q,k,fs=SR,output='sos'),x,axis=0)
L=np.load(voce+".npy",allow_pickle=True); V=np.zeros((N,2)); att=np.zeros(N); rng=np.random.default_rng(5)
t=np.arange(int(.28*SR))/SR; ir=np.stack([f(rng.standard_normal(len(t)),'bandpass',[300,5500])*np.exp(-t*22) for _ in (0,1)],1); ir/=np.sqrt((ir**2).sum(0))
for i,((a,b,x),y) in enumerate(zip(T,L)):
    y=resample_poly(np.asarray(y,dtype=float),2,1); y=f(y,'highpass',80); y=y+.30*f(y,'bandpass',[2200,5200]) # presenza
    e=np.sqrt(uniform_filter1d(y**2,int(.025*SR)))+1e-6; r=np.sqrt((y[e>.02*e.max()]**2).mean()); y=y/r*.115; e=e/r*.115
    y*=np.minimum(1,(.13/np.maximum(uniform_filter1d(e,int(.03*SR)),1e-4))**.45) # compressione leggera
    if i==5: y=np.tanh(f(f(y,'highpass',330,3),'lowpass',3600,3)*3.2)*.115*1.25 # la frase sulla radio esce dalla radio
    n=min(len(y),N-int(a*SR)); k=int(a*SR); s=np.repeat(y[:n,None],2,1); V[k:k+n]+=s; att[k:k+n]=1
    if i!=5: w=np.stack([fftconvolve(y[:n],ir[:,c]) for c in (0,1)],1); w=w[:N-k]; V[k:k+len(w)]+=w*.05
g=maximum_filter1d(att,int(.30*SR)); g=uniform_filter1d(uniform_filter1d(g,int(.22*SR)),int(.12*SR)) # la musica si abbassa poco prima e risale piano
bassi=f(M,'lowpass',220); alti=M-bassi; X=bassi*(1-g*.56)[:,None]+alti*(1-g*.79)[:,None]+V*1.55
env=np.abs(X).max(1); w=int(.004*SR); q=np.minimum(1,.80/np.maximum(maximum_filter1d(env,2*w+1),1e-9)); q=uniform_filter1d(uniform_filter1d(q,2*w+1),w); X=np.clip(X*q[:,None],-.86,.86)
wavfile.write(out,SR,(X*32767).astype(np.int16))
A=(att>0); print(voce,"voce/musica sotto la voce: %.1f dB"%(20*np.log10(np.sqrt(((V*1.55)[A]**2).mean())/np.sqrt(((X-V*1.55*q[:,None])[A]**2).mean()))))
