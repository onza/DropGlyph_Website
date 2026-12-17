---
heroTag: OTF · TTF · Type 1 · LWFN · dfont · Suitcase · TTC · WOFF2 · WOFF
heroTitle: |-
  Schriften *konvertieren*.
  Lokal am Mac.
heroSub: |-
  DropGlyph konvertiert Schriften lokal — nach WOFF2, OTF oder TTF, inklusive Variable Fonts, Familien-CSS und Glyph-Subsetting.
  Ein Fenster, Drop, fertig. Kein Upload. Kein Account.
audiences:
  - label: Web & Agentur
    title: Webfonts generieren
    body: OTF oder TTF droppen, WOFF2-Paket mit CSS holen — inklusive Variable Fonts und optional einer CSS für alle Schnitte, ohne Upload von Lizenzfonts. Stapelweise, fertig für Produktion.
  - label: Grafikbüro
    title: Altbestände retten
    body: Type 1 und klassische Mac-Formate werden zu modernem OTF oder TTF — für aktuelle Desktop- und Creative-Cloud-Workflows.
  - label: Druckerei & Prepress
    title: Kundenfonts retten
    body: Suitcase, LWFN und dfont aus Lieferungen in brauchbare Formate bringen — offline, ohne fremde Cloud.
whyHeading: Darum DropGlyph.
features:
  - num: '01'
    title: Offline & privat
    body: Kein Internet nötig. Schriften verlassen den Rechner nicht — DropGlyph lädt sie nie hoch.
  - num: '02'
    title: Webfonts und OTF ↔ TTF
    body: WOFF2 und WOFF mit CSS erzeugen, optional eine CSS für alle Schnitte — und Desktop nach OTF oder TTF. Ein Drop und fertig.
  - num: '03'
    title: Variable Fonts
    body: Beim Drop Schnitte wählen — Named Instances, CSS-Weights, eigene Achsenlagen. Optional dieselbe Auswahl für alle wartenden VFs.
  - num: '04'
    title: Subsetting — nur die Zeichen, die du brauchst
    body: Unnötige Zeichen weglassen — kleinere Dateien, schnellere Webfonts. Du entscheidest, was drinbleibt.
  - num: '05'
    title: Vorschau
    body: Generiertes Ergebnis prüfen. Eigener Text, Größe und Schnitte, Glyphen im Überblick, Hell- und Dunkelthemen.
  - num: '06'
    title: Type-1-Rettung
    body: PFA/PFB und LWFN werden intern normalisiert und speisen dieselbe Ausgabe-Pipeline.
  - num: '07'
    title: Klassische Mac-Formate
    body: dfont, Suitcases, AppleDouble und TTC/OTC — flache Schnitte, plus Web-Paket wenn Webfonts an.
  - num: '08'
    title: Glyphs & Specimen
    body: Pangramm, Wasserfall und OpenType-Features. Glyphen im Überblick mit Auswahl — auf Wunsch nur die gewählten Zeichen generieren.
howEyebrow: So arbeitest du damit
howTitle: Einstellungen und Workflow.
howRows:
  - tag: Hauptfenster
    title: Drop, Vorschau und Jobs in einem Fenster
    body: >-
      Ausgabeformat wählen — Webfonts, OTF oder TTF — und Schriften droppen. Die Vorschau deckt Pangramm, Einzeln oder
      Wasserfall sowie Größe und OpenType-Features ab. Jobs listen fertige Dateien mit fsType, Schnittanzahl und
      Finder-Zugang; der erste Job zeigt WOFF2, WOFF und CSS. Der Standard-Ordner bleibt im Blick — lokal, ohne Upload.
    visual: after-convert
  - tag: Vorschau
    title: Jede Glyphe mit Unicode-Code
    body: >-
      Über die Glyphenanzahl öffnest du die Übersicht: Schriftname, Suche nach Zeichen oder Codepoint, Block-Filter und
      Zoom. Jede Zelle zeigt Glyphe und Unicode — zum Prüfen vor Subsetting oder Export, ohne die Vorschau zu verlassen.
    visual: glyph-preview
  - tag: Ausgabe
    title: Webfonts, Desktop und Report
    body: >-
      Webfonts erzeugen, WOFF (WOFF2 bleibt an), CSS (@font-face), optional eine CSS für alle Schnitte und Original
      kopieren. Desktop als OTF oder TTF nach Bedarf. Standard-Ordner mit Pfadwahl; optional ein Job-Report (report.txt)
      mit Formaten, Hinting, cu2qu und fsType.
    visual: settings-output
  - tag: CSS
    title: font-family, Display und URL
    body: >-
      Eigener font-family-Name (sonst aus der Datei), font-display und optionales URL-Präfix — bestätigt mit Übernehmen
      oder Enter. Live-Vorschau des @font-face-Blocks, inklusive unicode-range bei aktivem Subsetting. Verfügbar, sobald
      Webfonts und CSS erzeugt werden.
    visual: settings-css
  - tag: Subsetting
    title: Nur die Zeichen, die du brauchst
    body: >-
      Unicode-Blöcke der Vorschau-Schrift als Listen, Bereiche wie U+0000-007F oder einzelne Zeichen behalten. Optional
      unicode-range in der CSS. Listen/Bereiche oder Zeichen — nicht beides. Leer bedeutet keine Einschränkung. Sperrt
      die Schrift Subsetting, folgt eine Bestätigung; fsType bleibt unverändert.
    visual: settings-subsetting
  - tag: Variable
    title: Instanzen nur, wenn du sie brauchst
    body: >-
      Mit Schnittauswahl öffnet der Drop einer Variable Font die Instanzwahl. Ohne bleibt die VF variabel — nur
      Formatwechsel, keine statischen Schnitte. So baust du eine Familie aus Named Instances oder reichst die Datei
      unverändert weiter.
    visual: settings-variable
  - tag: Presets
    title: Benannte Sets speichern
    body: >-
      Gespeicherte Toggle-Sets anwenden oder neu anlegen: speichern, aktualisieren, umbenennen, löschen. Der letzte
      Stand bleibt zusätzlich — Wechsel zwischen Webfont-only, Desktop-OTF und gemischten Pipelines ohne jedes Mal alle
      Schalter neu zu setzen.
    visual: settings-presets
  - tag: Schnitte wählen
    title: Named Instances, Weights, Achsen
    body: >-
      Schnittauswahl mit Pangramm, Größe und Live-Vorschau. Named Instances einzeln oder Alle/Keine; optional
      CSS-Weights und eigene Achsenlagen. Die Fußzeile zeigt die Exportanzahl; Abbrechen oder Konvertieren schließt den
      Vorgang ab.
    visual: variable-instance
  - tag: Pro
    title: Eigene Achsenlagen
    body: >-
      Für Sonderfälle die Achsen frei setzen, Schnitt hinzufügen und die Liste eigener Lagen pflegen. Die Live-Vorschau
      folgt den Sliderwerten. Die meisten Workflows reichen mit Named Instances — eigene Achsen sind der Pro-Schritt
      darüber.
    visual: variable-custom-axes
---

## Für alle, die Schriften in brauchbare Formate bringen.

Statt Schriften für die Konvertierung hochzuladen, bleibt DropGlyph lokal: Formate wählen, droppen, fertig — Webfonts mit Familien-CSS, Desktop-OTF/TTF, Variable Fonts und Altbestand in einem Fenster. Für Agenturen, Freelancer, Prepress und alle, die Schriften ohne Upload konvertieren.
