# Film della home: «Come abbiamo imparato a guardare lo sport»

Disegni e musica sono originali e nascono da questi file. Per rifarlo, lavorare in una copia di questa cartella:

1. `npm i @napi-rs/canvas`, `pip install fonttools brotli numpy scipy`, poi `python3 font.py` (serve `assets/fonts` due livelli sopra).
2. `node passi.js` calcola quando il piede tocca terra (`passi.json`); `python3 musica.py` crea `musica.wav` e `amp.json`.
3. `node still.js prova.png 3 10 34 60` disegna i fotogrammi ai secondi indicati, per controllare prima di montare.
4. `CRF=28 node render.js p1.mp4 0 16` (poi `p2` 16-32, `p3` 32-48, `p4` 48-65.5), unione con il demuxer `concat` di ffmpeg e `-c:v copy`,
   audio AAC, `-movflags +faststart`. La versione 720 si ricava da quella 1080 con `-crf 30`.

`run.js` è il corridore (angoli articolari, falcata), `styles.js` gli atleti, `scene.js` le otto scene, i testi (`CAP`) e la copertina.
Un passo dura un terzo di secondo e coincide con il battito della musica (180 al minuto): se si cambia una durata, cambiare anche `musica.py`.
