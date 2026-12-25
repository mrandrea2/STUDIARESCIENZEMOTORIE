import numpy as np, soundfile as sf, re, sys, difflib, json
from testo import T
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
K=Kokoro("kokoro-v1.0.onnx","voices-v1.0.bin"); tk=Tokenizer()
FIX=[("kʊˈɔ","kwˈɔ"),("pʊˈɔ","pwˈɔ"),("ziˈone","zjˈone"),("miliˈardɪ","miljˈardi"),("atˈene","atˈɛne"),("e rimˈasto","ɛ rimˈasto"),("kˈɔrɾ","kˈorr"),("tˈɛla","tˈela"),("rˈadio","rˈadjo"),("bˈɔnio","bˈɔnjo"),("olˈimpia","olˈimpja"),("ɡrˈetʃa","ɡrˈɛtʃa"),("kˈambia","kˈambja"),("pjʊ","pjˈu"),("limpˈiadɪ","limpˈiadi"),("ɪ","i"),("ʊ","u"),("ɾ","r")]
def fon(x):
    p=tk.phonemize(x,"it")
    for a,b in FIX: p=p.replace(a,b)
    return p
def rif(x,sr=24000):
    e=np.convolve(np.abs(x),np.ones(240)/240,'same'); k=np.where(e>.006)[0]; return x[max(0,k[0]-int(.03*sr)):k[-1]+int(.12*sr)]
def crea(voce):
    out=[]
    for i,(a,b,t) in enumerate(T):
        v=.92 if i>=19 else 1.0; x,sr=K.create(fon(t),voice=voce,speed=v,lang="it",is_phonemes=True); x=rif(x); 
        lim=(T[i+1][0] if i+1<len(T) else 99)-a-.14
        if len(x)/sr>lim: x,sr=K.create(fon(t),voice=voce,speed=v*len(x)/sr/lim*1.02,lang="it",is_phonemes=True); x=rif(x)
        out.append(x)
    return out
if __name__=="__main__":
    import sherpa_onnx
    W=sherpa_onnx.OfflineRecognizer.from_whisper(encoder="whisper/small-encoder.int8.onnx",decoder="whisper/small-decoder.int8.onnx",tokens="whisper/small-tokens.txt",language="it",task="transcribe",num_threads=2)
    n=lambda s:re.sub(r"[^a-zàèéìòù0-9 ]","",s.lower().replace("'"," ").replace("4.000","quattromila").replace("15 kg","quindici chili").replace("5 miliardi","cinque miliardi").replace(" 6 "," sei ")).split()
    for v in ("if_sara","im_nicola"):
        ok=tot=0; L=crea(v); np.save(v+".npy",np.array(L,dtype=object),allow_pickle=True)
        for (a,b,t),x in zip(T,L):
            s=W.create_stream(); s.accept_waveform(24000,np.concatenate([np.zeros(6000),x,np.zeros(12000)]).astype(np.float32)); W.decode_stream(s); h=s.result.text.strip(); g=sum(q.size for q in difflib.SequenceMatcher(None,n(t),n(h)).get_matching_blocks()); ok+=g; tot+=len(n(t))
            print(f"{v} {a:6.2f}-{a+len(x)/24000:6.2f}", "" if g==len(n(t)) else "≠ "+h)
        print("==",v,ok,"/",tot)
