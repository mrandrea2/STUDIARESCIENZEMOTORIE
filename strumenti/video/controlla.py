import sherpa_onnx, numpy as np, re, difflib, sys
from scipy.io import wavfile; from scipy.signal import resample_poly
from testo import T
W=sherpa_onnx.OfflineRecognizer.from_whisper(encoder="whisper/small-encoder.int8.onnx",decoder="whisper/small-decoder.int8.onnx",tokens="whisper/small-tokens.txt",language="it",task="transcribe",num_threads=2)
n=lambda s:re.sub(r"[^a-zàèéìòù0-9 ]","",s.lower().replace("'"," ").replace("4.000","quattromila").replace("4000","quattromila").replace("15 kg","quindici chili").replace("5 miliardi","cinque miliardi").replace(" 6 "," sei ")).split()
sr,X=wavfile.read(sys.argv[1]); x=resample_poly(X.astype(float).mean(1)/32768,1,3); ok=tot=0
for i,(a,b,t) in enumerate(T):
    e=T[i+1][0]-.05 if i+1<len(T) else 77.6; s=W.create_stream(); s.accept_waveform(16000,np.concatenate([x[int(max(0,a-.1)*16000):int(min(e,b+.3)*16000)],np.zeros(9000)]).astype(np.float32)); W.decode_stream(s); h=s.result.text.strip(); g=sum(q.size for q in difflib.SequenceMatcher(None,n(t),n(h)).get_matching_blocks()); ok+=g; tot+=len(n(t))
    if g<len(n(t)): print(f"  {a}: {t}  ≠ {h}")
print("con la musica:",ok,"/",tot)
