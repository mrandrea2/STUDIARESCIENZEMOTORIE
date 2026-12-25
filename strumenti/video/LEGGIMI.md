# Film della home: «Come è cambiato lo sport»

Disegni e musica sono originali e nascono da questi file. Per rifarlo, lavorare in una copia di questa cartella:

1. `npm i @napi-rs/canvas`, `pip install fonttools brotli numpy scipy`, poi `python3 font.py` (serve `assets/fonts` due livelli sopra).
2. `node passi.js` calcola quando il piede tocca terra (`passi.json`); `python3 musica.py` crea `musica.wav` e `amp.json`.
3. `node still.js prova.png 3 10 34 60` disegna i fotogrammi ai secondi indicati, per controllare prima di montare.
4. `CRF=28 node render.js p1.mp4 0 20` (poi `p2` 20-40, `p3` 40-60, `p4` 60-81.5), unione con il demuxer `concat` di ffmpeg e `-c:v copy`,
   audio AAC, `-movflags +faststart`. La versione 720 si ricava da quella 1080 con `-crf 30`.

`run.js` è il corridore (`runner`) e la figura in posa libera (`corpo`), `styles.js` gli atleti, `attrezzi.js` le carrozzine, `oggetti.js` scarpe,
racchette e bici, `scene.js` le scene, i testi (`CAP`) e la copertina.
Un passo dura un terzo di secondo e coincide con il battito della musica (180 al minuto): se si cambia una durata, cambiare anche `musica.py`.

## Voce narrante
`testo.py` contiene le frasi con inizio e fine massima. `python3 voce.py` le legge con Kokoro (licenza Apache 2.0, voci `if_sara` e `im_nicola`;
`pip install kokoro-onnx sherpa-onnx soundfile`, modelli `kokoro-v1.0.onnx` e `voices-v1.0.bin` dalle release di thewh1teagle/kokoro-onnx),
corregge le pronunce (`FIX`) e le ricontrolla con Whisper. `python3 mix.py if_sara voce-mix.wav` abbassa la musica sotto la voce;
`controlla.py voce-mix.wav` verifica che si capisca anche con la musica. Per usare la voce del prof.: registrare le stesse frasi e sostituirle in `mix.py`.
