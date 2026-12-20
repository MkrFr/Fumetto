# Zero Day al Livello Zero — Istruzioni e Sceneggiatura per 50 Pagine a Fumetti

Adattamento a fumetti del romanzo **Zero Day al Livello Zero** di Mauro Tedesco.

## 1. Specifiche Tecniche e Stile Globale
- **Formato**: Orizzontale **16:9** (es. `1920x1080` o `1536x864` / `1536x1024`).
- **Struttura**: **5–6 vignette per pagina**, con margini bianchi netti (gutter) tra le vignette.
- **Stile grafico**: Graphic novel europea / *bande dessinée* realistica, linee a china pulite, colorazione a acquerello/gouache digitale, illuminazione cinematografica (toni caldi e ambrati negli interni d'aula e in osteria; toni freddi blu/grigi e neon/rosso allarme in azienda e alla centrale).
- **Testo e lettering**: Italiano corretto e ben leggibile dentro balloon bianchi per i dialoghi e riquadri color crema per le didascalie narrative.
- **Cartella di salvataggio**: `Output/` (`pag_01.jpg` ... `pag_50.jpg` oppure `.png`).

---

## 2. Schede Personaggi e File di Riferimento
Passare sempre i file corrispondenti come immagini di riferimento al generatore:

| Personaggio | File immagine nella cartella `Fumetto` | Descrizione visiva per coerenza |
|---|---|---|
| **Marco** | `Personaggio Marco.jpeg` | Uomo italiano ~50 anni, capelli ricci brizzolati, barba incolta, giacca blu scuro su camicia grigio scuro. Espressione calma e ironica. Porta spesso un pennarello o un laptop. |
| **Leo** | `Personaggio Leo.jpeg` | Ragazzo italiano 24 anni, capelli castani ribelli, occhiali spessi neri, felpa con zip verde oliva aperta su camicia chiara, jeans scuri, zaino con cavi, laptop. |
| **Elena Vasari** | `Personaggio Elena Vasari.jpeg` | CISO di Ampera Energia, ~50 anni, capelli castano chiaro a caschetto, tailleur scuro leggermente stropicciato, camicetta malva/bordeaux, badge aziendale al collo, smartphone in mano. |
| **Sara Nkemba** | `Personaggio Sara Nkemba.jpeg` | Responsabile Conformità, capelli scuri raccolti in coda, tailleur blu scuro, camicetta azzurra, badge, occhiali da lettura, cartellina "SBOM R-40". |
| **Renzo Baldi** | `Personaggio Renzo Baldi Mautentore.jpeg` | "Il Manutentore", architetto firmware ~55 anni, capelli ricci brizzolati, occhiali tondi, camicia azzurra sgualcita con maniche rimboccate, badge, bicchierino di caffè. |
| **Matteo Baldi** | `Personaggio Matteo Baldi.jpeg` | Figlio di Renzo, giovane tecnico, capelli scuri disordinati, occhiali tondi, tuta da lavoro blu con targhetta "M. BALDI", chiave inglese, sorriso aperto. |
| **Ingegner Craveri** | `Personaggio Ingegner Craveri.jpeg` | AD di Ampera Energia, ~55 anni, capelli castano chiaro stempiati, occhiali rettangolari scuri, completo elegante blu scuro con cravatta e cappotto, badge CEO. |

---

## 3. Stato Avanzamento Attuale
- **Già generate in `Output/`**:
  - `pag_02.jpg` (Cap. 1 — Corsa in auto e IT vs OT)
  - `pag_04.jpg` (Cap. 1 — Linea di collaudo R-40 e nota di riscatto)
  - `pag_05.jpg` (Cap. 1 — "Nessuno spenga niente!")
- **Da generare**: `pag_01`, `pag_03`, `pag_06` → `pag_50`.

---

## 4. Prompt Dettagliati per Tutte le 50 Pagine

### Prompt base (da anteporre a ogni pagina)
> Generate a horizontal (16:9 landscape) Italian comic book page for "Zero Day al Livello Zero".
> STYLE: European graphic novel / bande dessinée style, clean ink outlines, soft watercolor/gouache washes, cinematic lighting, white borders/gutters between panels. Crisp, legible Italian text in comic speech balloons and rectangular cream narration boxes. Keep characters strictly consistent with their reference sheets.

---

### Capitolo 1 — Venerdì, 17:42 (Pagine 1–5)

**Pag. 01 — Da generare** (6 vignette) | Ref: Marco, Leo
- V1 (larga in alto): Titolo dentro la vignetta "ZERO DAY AL LIVELLO ZERO" / sottotitolo "Venerdì, 17:42". Aula moderna all'EUR a Roma al tramonto; Marco e Leo smontano un proiettore.
- V2: Marco tiene un alimentatore sorridendo, Leo arrotola i cavi. Didascalia: "Fine giornata di corso. Ventidue ingegneri che alle nove non sapevano cosa fosse una SBOM."
- V3: Primo piano dello smartphone di Marco che vibra sul tavolo, prefisso 06, ora "17:42". Didascalia: "Ci sono telefonate che arrivano di venerdì alle 17:42. Non chiedono un'oretta."
- V4: Marco risponde serio. Balloon telefono: "Ingegnere, sono Elena Vasari di Ampera Energia. Ci hanno cifrato tutto!"
- V5: Sfondo sfocato con ufficio nel panico e schermi rossi. Balloon telefono: "La produzione si sta fermando! Stiamo staccando tutto..."
- V6: Marco posa bruscamente l'alimentatore, sguardo intenso. Marco: "NO! Non staccate niente. Non spegnete niente. Datemi l'indirizzo."

**Pag. 02 — GIÀ GENERATA (`Output/pag_02.jpg`)** (5 vignette) | Ref: Marco, Leo
- Corsa sul raccordo verso est al tramonto; dialogo su IT (riservatezza, spegni e riformatti) vs OT (disponibilità, safety, dispositivi fisici); inserto relè/valvola/turbina; "Nel dubbio, in OT non si spegne. Si osserva."

**Pag. 03 — Da generare** (5 vignette) | Ref: Marco, Leo, Elena
- V1 (larga): Esterno notturno di Ampera Energia, capannone oltre Tivoli, colline della valle dell'Aniene sullo sfondo, parcheggio pieno. Didascalia: "Ampera Energia, oltre Tivoli. Un parcheggio pieno di auto che dovevano già essere a casa."
- V2: Atrio a vetri; Elena va incontro a Marco e Leo stringendo telefono e badge. Elena: "Ingegnere, grazie. Non abbiamo staccato niente."
- V3: Stretta di mano tra Marco ed Elena. Marco: "Ha fatto benissimo. Lui è Leo. Mi dica tutto dall'inizio."
- V4 (larga): Open space al neon, 15 dipendenti davanti a monitor rosso sangue identici. Didascalia: "Quindici schermi con la stessa, identica tonalità di rosso."
- V5: Primo piano Elena tesa. Elena: "I file sono cifrati. Ma ciò che mi spaventa davvero... è la linea di collaudo."

**Pag. 04 — GIÀ GENERATA (`Output/pag_04.jpg`)** (5 vignette) | Ref: Marco, Leo, Elena
- Banchi della linea di collaudo relè R-40; Leo si irrigidisce; Marco legge lo schermo rosso con le mani dietro la schiena; riga "Sappiamo cosa avete messo nel firmware della serie R-40."; Marco chiede cos'è la serie R-40.

**Pag. 05 — GIÀ GENERATA (`Output/pag_05.jpg`)** (5 vignette) | Ref: Marco, Leo, Elena
- Elena impallidisce; Marco chiede due sedie e tanto caffè; ordina di non spegnere nulla; vista notturna dell'ufficio; conto alla rovescia riflesso negli occhi di Marco.

---

### Capitolo 2 — La scena del crimine è fatta di log (Pagine 6–10)

**Pag. 06** (5 vignette) | Ref: Marco, Leo
- V1: Sala riunioni trasformata in *war room* alle 7:00 del mattino. Due monitor extra, bicchieri di caffè, parete di vetro col pennarello.
- V2: Leo stanco ma carico con portatile. Leo: "Da dove partiamo? Dai server cifrati?"
- V3: Marco sorride calmo. Marco: "Partiamo dai log."
- V4: Leo fa una smorfia. Leo: "File di testo? Mentre l'azienda perde soldi ogni ora?"
- V5: Marco serio. Marco: "Se entri in una stanza e c'è un morto, prima guardi per terra. I log sono i nostri testimoni."

**Pag. 07** (5 vignette) | Ref: Marco, Leo, Sara
- V1: Leo chiede: "E se l'attaccante li ha cancellati?" Marco: "Anche un testimone sparito è un indizio."
- V2: Inserto di Sara Nkemba che in passato insiste per centralizzare i log su Splunk. Didascalia: "Mesi prima Sara Nkemba aveva insistito per copiare i log su un server separato."
- V3: Metafora visiva: telecamera rotta in casa, ma il nastro è al sicuro in un registratore in un'altra città.
- V4: Leo guarda il monitor del raccoglitore centrale. Leo: "Perché non lo fanno tutti?"
- V5: Marco: "Perché costa e sembri un rompiscatole... finché non ti salva."

**Pag. 08** (5 vignette) | Ref: Marco, Leo
- V1: I due costruiscono la *timeline* su schermo. Didascalia: "Rimettere in fila le tessere del domino cadute."
- V2: Sequenza visiva: accessi ad orari strani, account di servizio, piccoli spostamenti laterali.
- V3: Leo sgrana gli occhi fissando il portatile. Leo: "Marco... guarda la data del primo accesso anomalo."
- V4: Primo piano di entrambi ammutoliti. Leo: "Undici mesi fa. Erano dentro da undici mesi."
- V5: Marco scrive col pennarello sul vetro: `Primo accesso anomalo: ~11 mesi fa`.

**Pag. 09** (5 vignette) | Ref: Marco, Leo
- V1: Marco spiega: chi entra per soldi fa in fretta. Chi resta undici mesi vuole qualcos'altro.
- V2: Marco scorre la timeline della linea di collaudo e si ferma su una riga.
- V3: Primo piano riga di log: `03:14 - Aggiornamento firmware R-40 - Firma valida - Secure Boot OK`.
- V4: Leo incuriosito: "Perché fai quella faccia?" Marco: "Sono le tre e quattordici di notte... ma la firma è valida."
- V5: Marco archivia la riga come rumore. Didascalia: "Non sapevo che avevo appena archiviato l'indizio più importante."

**Pag. 10** (5 vignette) | Ref: Marco, Leo
- V1: Marco scrive sul vetro i tre punti della triade CIA: `RISERVATEZZA - INTEGRITÀ - DISPONIBILITÀ`.
- V2: Icona/vignetta per Riservatezza (cosa hanno letto).
- V3: Icona/vignetta per Integrità (cosa hanno cambiato).
- V4: Icona/vignetta per Disponibilità (cosa hanno fermato — gli schermi rossi fuori).
- V5: Marco punta il dito sulla parola `INTEGRITÀ`. Marco: "Chi sa cosa c'è nel firmware di un relè, di solito sa come cambiarlo."

---

### Capitolo 3 — Il clic delle 18:00 (Pagine 11–15)

**Pag. 11** (5 vignette) | Ref: Marco, Leo
- V1: Giorno 3. Marco e Leo camminano nel corridoio verso gli uffici tecnici.
- V2: Marco: "Non stiamo cercando un colpevole. Stiamo cercando un testimone che non sa di esserlo."
- V3: Leo scettico: "Però un po' scemo bisogna esserlo per aprire un allegato sospetto..."
- V4: Marco si ferma: "L'attaccante non cerca lo scemo. Cerca la persona giusta nei suoi trenta secondi di distrazione."
- V5: Arrivano davanti alla porta di un ingegnere firmware: Marcello Furlan.

**Pag. 12** (5 vignette) | Ref: Marco, Leo
- V1: Ufficio di Furlan (ingegnere sui 38 anni, aria competente ma insonne). Marco: "Non siamo qui per darle la colpa."
- V2: Furlan si rilassa appena: "Da quando è successo non dormo."
- V3: Flashback: venerdì sera alle 18:00, email dal capo "Bianchi" per una revisione urgente della R-40.
- V4: Dettaglio zoom dell'indirizzo email: `Bianchi` vs `BianchI` (i maiuscola al posto di i minuscola).
- V5: Furlan allarga le braccia: "Erano le sei di venerdì, ho aperto l'allegato. C'erano davvero le specifiche R-40."

**Pag. 13** (5 vignette) | Ref: Marco, Leo
- V1: Uscendo dall'ufficio di Furlan. Leo silenzioso e pensieroso.
- V2: Leo: "Come facevano a sapere di Bianchi e della R-40?"
- V3: Marco spiega lo *spear phishing*: grafica metaforica di una rete a strascico vs una fiocina mirata.
- V4: Leo: "E l'intelligenza artificiale?" Marco: "L'AI scrive bene la mail. Ma l'organigramma non lo inventa: glielo passa qualcuno di dentro."
- V5: Marco guarda fuori dalla vetrata verso il piazzale industriale. "La conoscenza dentro la mail viene da un essere umano."

**Pag. 14** (5 vignette) | Ref: Marco, Leo, Sara
- V1: Nella *war room* li aspetta Sara Nkemba con una cartellina.
- V2: Sara: "Marcello è uno dei migliori. Se ci è cascato lui, ci sarebbe cascato chiunque."
- V3: Sara apre un foglio con un grafico a barre che scende: **40% → 15% → 6%**.
- V4: Sara: "Avevo avviato simulazioni di phishing. Stava funzionando. Me l'hanno chiusa: demoralizzava il personale."
- V5: Marco: "La sicurezza fatta bene è una serie infinita di cose che non accadono. E chiedere budget per ciò che non accade è durissimo."

**Pag. 15** (5 vignette) | Ref: Marco, Leo
- V1: Leo alla lavagna elenca i 5 anelli: 1) Ricognizione, 2) Mail su misura, 3) Venerdì ore 18, 4) Clic, 5) Dentro.
- V2: Leo capisce: "Il punto debole non era un computer."
- V3: Marco: "E le persone non le aggiorni con una patch."
- V4: Leo fa la domanda chiave: "Se sono entrati 11 mesi fa... perché aspettare tanto?"
- V5: Esterno pioggia autunnale verso le colline e le centrali della valle dell'Aniene.

---

### Capitolo 4 — Il relè che rispondeva da solo (Pagine 16–20)

**Pag. 16** (5 vignette) | Ref: Marco, Leo
- V1: Giorno 4. Metafora del ladro che passa davanti alla casa per giorni studiando persiane, luci e antifurto.
- V2: Marco: "In gergo si chiama ricognizione (*recon*). Non fa rumore."
- V3: Marco mostra il laptop a Leo: profili pubblici LinkedIn.
- V4: Vignetta esempio di profilo: "Ingegnere firmware presso Ampera Energia — relè serie R".
- V5: Marco: "Si chiama OSINT. Intelligence da fonti aperte." Leo fa la faccia di chi vuole cancellare il proprio profilo.

**Pag. 17** (5 vignette) | Ref: Marco, Leo
- V1: Marco digita `shodan.io` sul browser.
- V2: Spiegazione: Google indicizza le pagine web; Shodan indicizza i *dispositivi*.
- V3: Leo rigido: "Sistemi OT su Internet?! Non dovrebbero essere isolati?"
- V4: Marco: "Dovrebbero. Ma qualcuno apre una porta 'giusto un attimo'... e dura tre anni."
- V5: Schermo con mappa mondiale che si riempie di decine di puntini luminosi (relè Ampera esposti).

**Pag. 18** (5 vignette) | Ref: Marco, Leo
- V1: Marco filtra la mappa sull'Italia, poi sulla valle dell'Aniene (Tivoli, Subiaco).
- V2: Un puntino rosso/luminoso si accende proprio nella valle.
- V3: Marco: "Questo non è un cliente lontano. È una centrale idroelettrica qui vicino."
- V4: Leo controlla la data di prima apparizione su Shodan e sbianca.
- V5: Primo piano data: **esposto da ~11 mesi**. Stesso numero degli accessi e della mail a Furlan!

**Pag. 19** (5 vignette) | Ref: Marco, Leo, Renzo Baldi
- V1: Marco mette in guardia Leo dalla trappola della coincidenza.
- V2: Sul vetro scrive: `Relè centrale Aniene — esposto da ~11 mesi. Coincidenza? NON innamorarsi.`
- V3: Uscendo dalla *war room* incontrano un uomo appoggiato allo stipite della sua porta con un bicchierino di caffè: **Renzo Baldi**.
- V4: Didascalia: "Architetto firmware. In azienda da vent'anni. Ha scritto metà del codice di Ampera."
- V5: Baldi sarcastico: "Voi siete quelli della sicurezza. Date ancora la colpa alle password deboli?"

**Pag. 20** (5 vignette) | Ref: Marco, Leo, Renzo Baldi
- V1: Marco calmo: "No, uno spear phishing cucito addosso." Un lampo impercettibile negli occhi di Baldi.
- V2: Baldi: "L'avevo detto io che l'autenticazione a più fattori (MFA) serviva anche a noi. Me l'hanno bocciata."
- V3: Baldi rientra nel suo ufficio lasciando la porta appena accostata.
- V4: Leo: "Quindi è dalla nostra parte."
- V5: Marco: "È dalla parte del suo lavoro. E chi ama i suoi dispositivi come figli non sempre reagisce in modo prevedibile."

---

### Capitolo 5 — Il falso mito della password (Pagine 21–25)

**Pag. 21** (5 vignette) | Ref: Marco, Leo
- V1: Giorno 5. Leo chiede come siano passati dal PC di Furlan ai server critici senza password.
- V2: Marco spiega il *movimento laterale*: un servizio interno che risponde senza chiedere chi sei.
- V3: Metafora visiva del castello con un enorme ponte levatoio esterno ma tutte le porte interne spalancate.
- V4: Metafora del maggiordomo interno: "Buongiorno, cosa desidera?"
- V5: Marco: "Il falso mito crolla: dentro le mura ci si fida troppo."

**Pag. 22** (5 vignette) | Ref: Marco, Leo
- V1: Marco prende un foglio e disegna un modulo da 20 lettere. "E se ne scrivo mille?"
- V2: Metafora visiva del *buffer overflow*: un bicchiere d'acqua riempito oltre l'orlo che straripa su una presa elettrica.
- V3: Marco: "Il buffer è il bicchiere. L'overflow è l'acqua che esce."
- V4: Schema semplificato: riempimento + comandi dell'attaccante che sovrascrivono "cosa fare dopo".
- V5: Marco: "Non serviva nessuna password. Sei entrato come padrone."

**Pag. 23** (5 vignette) | Ref: Marco, Leo
- V1: Leo stupito: "Ma allora perché non è il caos totale?"
- V2: Marco disegna una sentinella / un piccolo canarino da miniera: *Stack Canary*.
- V3: Mini-riquadri per ASLR (stanze mescolate) e zona dati non eseguibile.
- V4: Marco: "Sui server moderni le sentinelle c'erano. Per questo hanno usato le porte interne aperte."
- V5: Marco serio: "Ma ci sono dispositivi così piccoli che il canarino non ha spazio nemmeno per respirare."

**Pag. 24** (5 vignette) | Ref: Marco, Leo
- V1: Pomeriggio. Leo setaccia i log degli accessi ai sistemi critici della linea di collaudo e si blocca.
- V2: Primo piano schermo: credenziali di alto livello usate alle 03:20, 04:10, 04:45.
- V3: Nome dell'account evidenziato: **Elena Vasari (CISO)**.
- V4: Incrocio coi badge d'ingresso: Elena non era in azienda in nessuna di quelle notti!
- V5: Leo scosso: "Marco... la persona che ci ha chiamati potrebbe essere..."

**Pag. 25** (5 vignette) | Ref: Marco, Leo
- V1: Marco lo ferma con calma: "Respira. Il tuo cervello sta facendo quello che l'attaccante vuole."
- V2: Ragionamento: perché una CISO lascerebbe le proprie impronte e chiamerebbe degli investigatori?
- V3: Leo: "Un depistaggio..."
- V4: Marco scrive sul vetro: `Credenziali Vasari di notte — lei assente. Furto? O lei?` e sotto `VERIFICARE, NON DECIDERE`.
- V5: Parcheggio di sera. Marco: "Domani smettiamo di guardare i server. Apriamo un dispositivo con le mani."

---

### Capitolo 6 — Quello che il dispositivo si porta dentro (Pagine 26–30)

**Pag. 26** (5 vignette) | Ref: Marco, Leo
- V1: Giorno 6. Laboratorio hardware. Un relè R-40 grigio sul bancone sotto la lampada come un paziente.
- V2: Marco svita il guscio col cacciavite: scheda verde, chip, piste.
- V3: Zoom su 4–5 piccoli fori metallici allineati: porte **JTAG / UART**.
- V4: Metafora: un palazzo con il ponteggio lasciato montato dopo l'inaugurazione.
- V5: Marco collega i suoi strumenti e guarda lo schermo ammutolito: "La porta di servizio è completamente aperta."

**Pag. 27** (5 vignette) | Ref: Marco, Leo
- V1: Dump del firmware sul laptop di Marco (flusso di caratteri esadecimali).
- V2: Marco spiega come cercare "conchiglie sulla battigia": password scritte in chiaro nel codice.
- V3: Primo piano riga sullo schermo: `user / password = ...` (credenziale *hardcoded*).
- V4: Marco: "Non è la chiave di una casa. È la chiave che apre *tutte* le case della serie R-40."
- V5: Leo: "È la chiave sotto lo zerbino..." Marco: "Messa qui molto tempo fa."

**Pag. 28** (5 vignette) | Ref: Marco, Leo
- V1: Marco spiega come si dovrebbe fare: *Secure Boot* e *Root of Trust*.
- V2: Disegno metaforico: un sigillo di cera speciale apposto sul firmware e una cassaforte nel chip.
- V3: Se il sigillo non corrisponde, il dispositivo si rifiuta di partire.
- V4: Marco: "Due errori rovinano tutto: inventarsi la crittografia in casa... oppure perdere la chiave segreta."
- V5: "Se il ladro ha la chiave di casa, la serratura perfetta non serve a niente." Un pensiero sfiora Marco (le 03:14).

**Pag. 29** (5 vignette) | Ref: Marco, Leo
- V1: Leo, per rendersi utile, si avvicina a un secondo bancone con un relè *vivo* della linea di collaudo e collega un cavo.
- V2: Marco urla: "Leo, FERMO!" Leo sbianca con la mano sul cavo.
- V3: Marco: "È un dispositivo vivo nella scena del crimine. Come camminare sulla neve fresca."
- V4: Leo spaventato: "Posso cancellare... nessuno deve..." Marco lo ferma con fermezza ma senza crudeltà.
- V5: Leo scrive la propria confessione sul vetro con mano tremante. Didascalia: "Nascondere un incidente è sempre peggio dell'incidente."

**Pag. 30** (6 vignette) | Ref: Marco, Leo
- V1: Proprio controllando i log del relè *vivo* per avere un riferimento pulito, Leo scopre qualcosa.
- V2: Schermo: aggiornamento firmware firmato con **firma autentica** alle **03:14**, 11 giorni prima del ransomware!
- V3: Marco e Leo capiscono: qualcuno *dentro* Ampera possiede la chiave della radice di fiducia.
- V4: Sera. Marco porta Leo a cena in un'osteria calda con i vetri appannati: l'oste Nello governa la brace come un direttore d'orchestra.
- V5: Nello: "La brace è tutta lì: non voltarsi mai dall'altra parte." Marco: "Noi sorvegliamo bracieri che non si vedono."
- V6: Uscendo nella notte fredda, Leo più sereno. Un attimo di pace prima della tempesta.

---

### Capitolo 7 — La lista degli ingredienti (Pagine 31–35)

**Pag. 31** (5 vignette) | Ref: Marco, Leo, Sara
- V1: Giorno 7. Sara Nkemba diventa ospite fissa nella *war room*.
- V2: Metafora iniziale: "Chi legge la lista degli ingredienti al supermercato?"
- V3: Marco disegna alla lavagna 3 scatole: `SENSORE → GATEWAY → CLOUD`.
- V4: Spiegazione del *threat modeling*: "Si modella prima di versare il cemento, non dopo che il ponte è caduto."
- V5: Sara a voce bassa: "Se lo avessimo fatto sul serio sulla R-40, forse non saremmo qui."

**Pag. 32** (5 vignette) | Ref: Marco, Leo, Sara
- V1: Marco spiega cos'è la **SBOM** (*Software Bill of Materials*): la distinta base del software.
- V2: Riferimento al *Cyber Resilience Act* europeo (obbligatorio dal 2027).
- V3: Marco: "Quando salta fuori un difetto in un componente comune, la SBOM è la differenza tra sapere e sperare."
- V4: Sara apre il portatile e gira lo schermo verso Marco: "Eccola. La distinta della R-40."
- V5: Marco scorre la lista e si ferma su una libreria vecchia con una vulnerabilità nota.

**Pag. 33** (5 vignette) | Ref: Marco, Leo, Sara
- V1: Primo piano della riga della libreria vulnerabile.
- V2: Marco lentamente: "Sara, sai che questa versione ha un buco noto e catalogato?"
- V3: Sara non alza gli occhi: "Lo so."
- V4: Flashback: Sara consegna una relazione scritta alla direzione chiedendo di riparare i relè sul campo.
- V5: Risposta della direzione: "Troppo costoso ricertificare la linea. È solo *rischio medio*. Rinviata."

**Pag. 34** (5 vignette) | Ref: Marco, Leo, Sara
- V1: Leo indignato: "Ma *medio* non vuol dire niente se protegge una centrale!"
- V2: Marco va al vetro e rilegge tutti gli indizi: 11 mesi, mail Furlan, relè Aniene, porta JTAG, credenziale hardcoded, 03:14, vulnerabilità rinviata.
- V3: Marco rivela: "Ho fatto controllare i mercati clandestini. Dei dati rubati ad Ampera non c'è traccia."
- V4: Leo stupito: "Allora non l'ha fatto per soldi..."
- V5: Marco: "No. Vuole dimostrare qualcosa. A qualcuno. E adesso."

**Pag. 35** (5 vignette) | Ref: Marco, Leo, Sara
- V1: Marco si volta verso Sara, che è pallida: "È rimasto teorico? O ha già fatto qualcosa su un impianto vero?"
- V2: Silenzio pesante nella *war room*, solo il ronzio dei neon.
- V3: Sara con voce bassa: "Dovete chiederlo a chi c'era sull'Aniene, sei mesi fa. Mi hanno detto di non farci domande."
- V4: Marco fa cancellare `movente: denaro` dal vetro.
- V5: Marco scrive sul vetro: `Cosa è successo sull'Aniene sei mesi fa?`

---

### Capitolo 8 — Il numero che inganna (Pagine 36–40)

**Pag. 36** (5 vignette) | Ref: Marco, Leo
- V1: Giorno 8. Lavagna con due soli numeri enormi: **6.5** e **9.2**. Didascalia: "Il numero, da solo, mente."
- V2: Marco spiega il punteggio **CVSS** (da 0 a 10): il voto "di fabbrica".
- V3: Metafora visiva: una serratura difettosa (voto "medio") montata su un **ripostiglio di scope**.
- V4: La stessa identica serratura montata sulla **gabbia di una tigre**.
- V5: Marco: "Nel ripostiglio ti rubano le scope. Nella cella è un problema di funerale."

**Pag. 37** (5 vignette) | Ref: Marco, Leo
- V1: Marco spiega **CVSS v4.0** e la metrica **SAFETY**.
- V2: Se qualcuno può farsi male o morire, il voto schizza e sovrascrive tutto il resto.
- V3: Applicazione pratica al relè R-40 sulla centrale sull'Aniene: Riservatezza (basso), Disponibilità (grave), Integrità (non scatta!).
- V4: Marco traccia una freccia dal `medio` di fabbrica e scrive col gessetto: **CATASTROFICO**.
- V5: Leo pallidissimo davanti alla lavagna.

**Pag. 38** (5 vignette) | Ref: Marco, Leo
- V1: Marco disegna la matrice 2D: asse X = *Probabilità*, asse Y = *Impatto*.
- V2: Trappola: la direzione guarda solo la bassa probabilità e archivia il rischio.
- V3: Marco: "Nessuno vola su un aereo che ha una probabilità bassa di esplodere."
- V4: Breve flashback simbolico: un verbale con scritto "rischio medio" accanto alla sagoma di un'ambulanza.
- V5: Leo: "Avevano letto il voto della serratura e si erano dimenticati della tigre."

**Pag. 39** (5 vignette) | Ref: Marco, Leo
- V1: Marco: "Il punteggio ufficiale è comodo per coprirsi nei verbali. Ma la tigre non legge i verbali."
- V2: Leo unisce i puntini: "Qualcuno il conto vero l'aveva già fatto."
- V3: Marco: "Non è un attaccante che vuole fare male ad Ampera."
- V4: Marco: "È qualcuno che vuole costringere l'azienda a guardare la tigre."
- V5: Sul vetro: `L'attaccante non vuole soldi. Vuole che qualcuno veda.`

**Pag. 40** (5 vignette) | Ref: Marco, Leo
- V1: Leo chiede: "Perché non gridare più forte invece di fare tutto questo?"
- V2: Marco: "Quando le tue relazioni finiscono nel cassetto per mesi, smetti di scrivere."
- V3: "E cominci a costruire una prova che nessuno può più nascondere."
- V4: Pioggia autunnale fuori dalle vetrate; l'acqua scende verso i bacini dell'Aniene.
- V5: Primo piano drammatico di una turbina e di un armadio elettrico con un relè R-40.

---

### Capitolo 9 — Il rumore che copre & Zone e condotti (Pagine 41–44)

**Pag. 41** (5 vignette) | Ref: Marco, Leo
- V1: Giorno 9. Metafora: se un ladro vuole rubare un piccolo oggetto, spacca i vetri e fa suonare l'allarme per farti guardare altrove.
- V2: "Il ransomware non è l'attacco: è il rumore che copre l'attacco."
- V3: Timeline delle 48 ore precedenti al blocco: grande esfiltrazione di dati silenziosa poco prima della cifratura.
- V4: Contenuto esfiltrato: il firmware completo della serie R-40 (sorgenti, configurazioni, versioni).
- V5: Sorpresa nei log: gli accessi sono stati fatti *di nuovo* con le credenziali di **Elena Vasari**.

**Pag. 42** (5 vignette) | Ref: Marco, Leo, Elena
- V1: Confronto teso nella *war room*. Marco mostra le date e gli orari notturni a Elena Vasari.
- V2: Elena, invece di impallidire, si arrabbia con dignità: mostra ricevute d'albergo e documenti del pronto soccorso.
- V3: Elena: "Io queste righe le avevo già viste settimane fa! L'ho segnalato e mi hanno dato della paranoica!"
- V4: Verifica incrociata: telecamere d'ingresso confermano l'assenza di Elena. *Credenziali clonate.*
- V5: Marco cancella `Elena Vasari?` e `attaccante esterno` dal vetro. Scrive: `Non è entrato. Era già dentro. E aspettava.`

**Pag. 43** (6 vignette) | Ref: Marco, Leo
- V1: Auto su tornanti nei boschi bagnati verso la valle dell'Aniene.
- V2: Arrivo alla piccola centrale idroelettrica in pietra. Fragore d'acqua, odore di olio caldo e rame.
- V3: Il responsabile dell'impianto (uomo sui 60 anni) indica l'armadio metallico con il relè R-40.
- V4: "Sei mesi fa c'è stato un guasto. Quel relè non ha scattato in tempo."
- V5: "Un tecnico giovane lavorava lì accanto. È ancora in ospedale. Non tornerà a fare questo lavoro."
- V6: "Uno dell'azienda è rimasto indietro e mi ha detto: *Lo sapevo. Gliel'avevo detto.*"

**Pag. 44** (6 vignette) | Ref: Marco, Leo, Sara
- V1: Rientro ad Ampera, sala backup. Marco: "Un backup mai provato non è un backup: è una speranza."
- V2: Scoprono buchi nei backup della linea di collaudo: le policy di conservazione sono state accorciate di notte per cancellare le tracce.
- V3: Mini-schema **IEC 62443**: un sottomarino diviso in compartimenti stagni (*zone* e *condotti*) vs reti aperte.
- V4: La modifica ai backup porta la stessa impronta notturna (ore 03:14) dell'aggiornamento firmware.
- V5: Marco scrive l'identikit sul vetro: `Chiave per firmare. Porte di servizio. Backup. Sapeva del difetto. Era sull'Aniene.`
- V6: Marco posa il pennarello: "Domani parliamo con Renzo Baldi."

---

### Capitolo 10 — Il Manutentore & Safety requires Security (Pagine 45–50)

**Pag. 45** (5 vignette) | Ref: Marco, Leo, Renzo Baldi
- V1: Giorno 10, sera. Ufficio vuoto. Marco, Leo e Renzo Baldi soli nella *war room*.
- V2: Baldi posa il caffè e sospira: "Ci avete messo dieci giorni. Non male. La direzione ci avrebbe messo dieci anni."
- V3: Marco indica il vetro: "Non ho scritto il suo nome. Volevo che lo dicesse lei."
- V4: Primo piano dignitoso e stanco di Baldi: "Non ho bucato niente. Non sono un hacker."
- V5: "Ho solo usato le chiavi che avevo in mano da vent'anni."

**Pag. 46** (5 vignette) | Ref: Marco, Leo, Renzo Baldi
- V1: Baldi confessa: le porte di servizio JTAG lasciate aperte per comodità, la password hardcoded scritta anni prima.
- V2: "La cassaforte della radice di fiducia me l'ero costruita io. Il ladro... ero il custode."
- V3: "L'aggiornamento delle 03:14 e il finto IP straniero li ho messi io. Volevo che arrivaste al firmware prima di arrivare a me."
- V4: Marco capisce tutto in un lampo: anche la lamentela sull'MFA era di chi voleva essere fermato.
- V5: Marco pone l'unica domanda che conta: "Perché?"

**Pag. 47** (5 vignette) | Ref: Marco, Leo, Renzo Baldi, Matteo
- V1: Baldi estrae dal portafogli una fotografia consumata agli angoli e la posa sul tavolo.
- V2: Primo piano della foto (`Personaggio Matteo Baldi.jpeg`): giovane in tuta da lavoro blu con targhetta "M. BALDI", sorridente davanti a un armadio elettrico.
- V3: Baldi: "Matteo. Mio figlio. Faceva il tecnico sull'Aniene."
- V4: "Sei mesi fa un relè R-40 — uno dei *miei* — non ha scattato in tempo. E mio figlio era lì accanto."
- V5: "Non è morto. Ma certe mattine non riconosce del tutto suo padre."

**Pag. 48** (5 vignette) | Ref: Marco, Leo, Renzo Baldi
- V1: Baldi: "Io e Sara avevamo segnalato tutto. Ma la direzione ha detto che era *rischio medio*."
- V2: "Non ho toccato un solo impianto sul campo. Solo i server d'ufficio. Ho fatto del male solo alle bugie di questa azienda."
- V3: Marco davanti al dilemma: il colpevole tecnico e l'innocente morale.
- V4: Marco: "Scriverò tutta la verità. E il difetto della R-40 non tornerà in nessun cassetto."
- V5: Baldi riprende la foto e se ne va lasciando la porta aperta dietro di sé.

**Pag. 49** (6 vignette) | Ref: Marco, Ingegner Craveri
- V1: Giorno 11. Ufficio dell'AD. Marco posa il rapporto completo sulla scrivania dell'**Ingegner Craveri**.
- V2: Craveri legge in silenzio; la mascella si indurisce, le mani si fermano sulla pagina di Matteo.
- V3: Craveri si toglie gli occhiali: "Ha un figlio, ingegnere? Io due."
- V4: "Faremo la cosa giusta. Anche se ci costerà moltissimo."
- V5: Montaggio rapido: notifica alle autorità europee, avviso di sicurezza ai clienti, patch R-40 testata e distribuita.
- V6: MFA attivata, porte JTAG chiuse, reti segmentate (IEC 62443), SBOM adottata per davvero.

**Pag. 50** (6 vignette — Epilogo) | Ref: Marco
- V1: Mes dopo. Nuova aula all'EUR. Un nuovo gruppo di 22 ingegneri.
- V2: Una ragazza in prima fila alza la mano: "Ingegnere, ma non è tutta teoria? Chi vuole entrare entra comunque."
- V3: Marco posa il proiettore, sorride e si siede sul bordo della cattedra.
- V4: Marco: "Le racconto una storia. Comincia di venerdì, alle 17:42, con un telefono che squilla..."
- V5: Panoramica serena sulla valle dell'Aniene, la diga, l'acqua che scorre verso le turbine e i relè ora sicuri.
- V6 (pannello finale): Testo solenne in riquadro crema: **"Dietro ogni riga di codice, in fondo, al Livello Zero, c'è sempre qualcuno. — Safety requires Security."**

---

## 5. Creazione del PDF Finale
Quando tutte le 50 immagini (`pag_01.jpg` ... `pag_50.jpg` o `.png`) saranno presenti nella cartella `Output/`, basterà uno script Python (`Pillow` o `img2pdf`) per unirle in ordine numerico in un unico PDF orizzontale:
`Output/ZeroDay_al_Livello_Zero_Fumetto.pdf`
