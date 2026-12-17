---
heroTag: OTF · TTF · Type 1 · LWFN · dfont · Suitcase · TTC · WOFF2 · WOFF
heroTitle: |-
  *Convertire* i font.
  In locale sul Mac.
heroSub: |-
  DropGlyph converte i font in locale — in WOFF2, OTF o TTF, con variable fonts, CSS di famiglia e subsetting dei glifi.
  Una finestra, trascina, fatto. Niente upload. Niente account.
audiences:
  - label: Web e agenzie
    title: Generare webfont
    body: Trascina OTF o TTF e ottieni un pacchetto WOFF2 con CSS — inclusi variable fonts e, se vuoi, un solo CSS per tutti i tagli, senza caricare font con licenza. In batch, pronto per la produzione.
  - label: Studi di design
    title: Recuperare gli archivi
    body: Type 1 e formati Mac classici diventano OTF o TTF moderni — per i workflow desktop e Creative Cloud attuali.
  - label: Stampa e prepress
    title: Recuperare i font del cliente
    body: Suitcase, LWFN e dfont dalle consegne in formati usabili — offline, senza cloud di terzi.
whyHeading: Perché DropGlyph.
features:
  - num: '01'
    title: Offline e privato
    body: Niente internet. I font non lasciano il Mac — DropGlyph non li carica mai.
  - num: '02'
    title: Webfont e OTF ↔ TTF
    body: Genera WOFF2 e WOFF con CSS, facoltativamente un solo CSS per tutti i tagli — più output desktop OTF o TTF. Un drop e via.
  - num: '03'
    title: Variable fonts
    body: Scegli i tagli al drop — named instances, pesi CSS, posizioni d’asse personalizzate. Se vuoi, applica la stessa selezione a tutte le variable fonts in coda.
  - num: '04'
    title: Subsetting — solo i caratteri che ti servono
    body: Togli i caratteri inutili — file più leggeri, webfont più veloci. Decidi tu cosa resta.
  - num: '05'
    title: Anteprima
    body: 'Controlla il risultato generato: testo, dimensione e tagli, panoramica dei glifi e temi chiaro e scuro.'
  - num: '06'
    title: Recupero Type 1
    body: PFA/PFB e LWFN vengono normalizzati internamente e alimentano la stessa pipeline di output.
  - num: '07'
    title: Formati Mac classici
    body: dfont, suitcase, AppleDouble e TTC/OTC — facce piatte, più pacchetto web se i webfont sono attivi.
  - num: '08'
    title: Glifi e specimen
    body: Pangramma, waterfall e funzioni OpenType. Panoramica glifi con selezione — se serve, genera solo quelli scelti.
howEyebrow: Come ci lavori
howTitle: Impostazioni e workflow.
howRows:
  - tag: Finestra principale
    title: Drop, anteprima e job in una finestra
    body: >-
      Scegli il formato di output — webfont, OTF o TTF — e trascina i font. L’anteprima copre pangramma, singolo o
      cascata, più corpo e funzioni OpenType. I job elencano i file con fsType, numero di stili e accesso al Finder; il
      primo mostra WOFF2, WOFF e CSS. La cartella predefinita resta in vista — in locale, senza upload.
    visual: after-convert
  - tag: Anteprima
    title: Ogni glifo con il suo Unicode
    body: >-
      Apri la griglia dal conteggio glifi: nome famiglia, ricerca per carattere o codepoint, filtro blocco e zoom. Ogni
      cella mostra glifo e Unicode — per controllare il set prima di subsetting o export, senza lasciare l’anteprima.
    visual: glyph-preview
  - tag: Output
    title: Webfont, desktop e report
    body: >-
      Genera webfont, WOFF (WOFF2 resta attivo), CSS (@font-face), opzionalmente un CSS per tutti i tagli, e copia
      l’originale. OTF o TTF desktop secondo necessità. Cartella predefinita con scelta del percorso; opzionale un
      report di job (report.txt) con formati, hinting, cu2qu e fsType.
    visual: settings-output
  - tag: CSS
    title: font-family, display e URL
    body: >-
      Nome font-family personalizzato (o dal file), font-display e prefisso URL opzionale — confermati con Applica o
      Invio. Anteprima live del blocco @font-face, con unicode-range se il subsetting è attivo. Disponibile quando si
      generano webfont e CSS.
    visual: settings-css
  - tag: Subsetting
    title: Solo i caratteri che ti servono
    body: >-
      Blocchi Unicode del font di anteprima come elenchi, intervalli come U+0000-007F o caratteri da conservare.
      unicode-range nel CSS è opzionale. Elenchi/intervalli o caratteri — non entrambi. Vuoto = nessuna restrizione. Se
      il font non consente subsetting, conferma; fsType invariato.
    visual: settings-subsetting
  - tag: Variable
    title: Istanze solo se le vuoi
    body: >-
      Con selezione stili, al drop di un variable font si apre la scelta delle istanze. Senza, il VF resta variabile —
      solo cambio formato, niente tagli statici. Crea una famiglia di istanze con nome, o lascia passare il file così
      com’è.
    visual: settings-variable
  - tag: Preset
    title: Set con nome
    body: >-
      Applica set di toggle salvati o creane di nuovi: salva, aggiorna, rinomina, elimina. L’ultimo stato resta anche —
      passa da solo webfont a OTF desktop e pipeline miste senza risistemare ogni interruttore.
    visual: settings-presets
  - tag: Scegli i tagli
    title: Istanze, pesi, assi
    body: >-
      Selezione stili con pangramma, corpo e anteprima live. Istanze con nome una a una o Tutti/Nessuno; pesi CSS e
      assi personalizzati opzionali. Il piè di pagina mostra quanti tagli verranno esportati; Annulla o Converti chiude
      il processo.
    visual: variable-instance
  - tag: Pro
    title: Posizioni assi personalizzate
    body: >-
      Per casi speciali: imposta gli assi liberamente, aggiungi un taglio e gestisci l’elenco. L’anteprima segue i
      cursori. Le istanze con nome bastano quasi sempre — gli assi personalizzati sono il livello Pro sopra.
    visual: variable-custom-axes
---

## Per chi ha bisogno di font in formati utili.

Invece di caricare i font per convertirli, DropGlyph resta in locale: scegli i formati, trascina, fatto — webfont con CSS di famiglia, OTF/TTF desktop, variable fonts e archivi in una sola finestra.
