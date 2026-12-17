---
heroTag: OTF · TTF · Type 1 · LWFN · dfont · Suitcase · TTC · WOFF2 · WOFF
heroTitle: |-
  *Convertir* tipografías.
  En local en el Mac.
heroSub: |-
  DropGlyph convierte tipografías en local — a WOFF2, OTF o TTF, con variable fonts, CSS de familia y subsetting de glifos.
  Una ventana, soltar, listo. Sin subidas. Sin cuenta.
audiences:
  - label: Web y agencias
    title: Generar webfonts
    body: Suelta OTF o TTF y obtén un paquete WOFF2 con CSS — incluidas variable fonts y, si quieres, un solo CSS para todos los cortes, sin subir tipografías con licencia. Por lotes, listo para producción.
  - label: Estudios de diseño
    title: Rescatar archivos antiguos
    body: Type 1 y formatos Mac clásicos pasan a OTF o TTF modernos — para flujos de desktop y Creative Cloud actuales.
  - label: Impresión y preimpresión
    title: Rescatar tipografías del cliente
    body: Suitcases, LWFN y dfont de entregas a formatos usables — offline, sin nube de terceros.
whyHeading: Por qué DropGlyph.
features:
  - num: '01'
    title: Offline y privado
    body: Sin internet. Las tipografías no salen del Mac — DropGlyph nunca las sube.
  - num: '02'
    title: Webfonts y OTF ↔ TTF
    body: Genera WOFF2 y WOFF con CSS, opcionalmente un solo CSS para todos los cortes — más salidas desktop OTF o TTF. Un drop y listo.
  - num: '03'
    title: Variable fonts
    body: Elige los cortes al soltar — named instances, pesos CSS, posiciones de eje personalizadas. Si quieres, aplica la misma selección a todas las variable fonts en cola.
  - num: '04'
    title: Subsetting — solo los caracteres que necesitas
    body: Quita caracteres que no uses — archivos más ligeros, webfonts más rápidos. Tú eliges qué se queda.
  - num: '05'
    title: Vista previa
    body: 'Revisa el resultado generado: tu texto, tamaño y cortes, vista de glifos y temas claro y oscuro.'
  - num: '06'
    title: Rescate Type 1
    body: PFA/PFB y LWFN se normalizan por dentro y alimentan el mismo pipeline de salida.
  - num: '07'
    title: Formatos Mac clásicos
    body: dfont, suitcases, AppleDouble y TTC/OTC — caras planas, más paquete web si webfonts está activo.
  - num: '08'
    title: Glifos y espécimen
    body: Pangrama, cascada y funciones OpenType. Vista de glifos con selección — si quieres, genera solo los elegidos.
howEyebrow: Cómo trabajas con ello
howTitle: Ajustes y flujo de trabajo.
howRows:
  - tag: Ventana principal
    title: Drop, vista previa y trabajos en una ventana
    body: >-
      Elige el formato de salida — webfonts, OTF o TTF — y suelta las fuentes. La vista previa cubre pangrama,
      individual o cascada, más tamaño y funciones OpenType. Los trabajos listan archivos con fsType, número de
      estilos y acceso al Finder; el primero muestra WOFF2, WOFF y CSS. La carpeta por defecto permanece a la vista —
      en local, sin subida.
    visual: after-convert
  - tag: Vista previa
    title: Cada glifo con su Unicode
    body: >-
      Abre la rejilla desde el recuento de glifos: nombre de familia, búsqueda por carácter o codepoint, filtro de
      bloque y zoom. Cada celda muestra el glifo y el Unicode — para revisar el juego antes del subsetting o la
      exportación, sin salir de la vista previa.
    visual: glyph-preview
  - tag: Salida
    title: Webfonts, escritorio e informe
    body: >-
      Generar webfonts, WOFF (WOFF2 sigue activo), CSS (@font-face), opcionalmente un CSS para todos los cortes, y
      copiar el original. OTF o TTF de escritorio según haga falta. Carpeta por defecto con elección de ruta;
      opcionalmente un informe de trabajo (report.txt) con formatos, hinting, cu2qu y fsType.
    visual: settings-output
  - tag: CSS
    title: font-family, display y URL
    body: >-
      Nombre font-family propio (o el del archivo), font-display y prefijo URL opcional — confirmados con Aplicar o
      Intro. Vista previa en vivo del bloque @font-face, con unicode-range si el subsetting está activo. Disponible
      cuando se generan webfonts y CSS.
    visual: settings-css
  - tag: Subsetting
    title: Solo los caracteres que necesitas
    body: >-
      Bloques Unicode de la fuente de vista previa como listas, rangos como U+0000-007F o caracteres a conservar.
      unicode-range en CSS es opcional. Listas/rangos o caracteres — no ambos. Vacío = sin restricción. Si la fuente
      no permite subsetting, confirmación; fsType no cambia.
    visual: settings-subsetting
  - tag: Variable
    title: Instancias solo si las quieres
    body: >-
      Con selección de estilos, al soltar una fuente variable se abre el selector de instancias. Sin ella, la VF sigue
      variable — solo cambio de formato, sin cortes estáticos. Crea una familia de instancias con nombre, o deja pasar
      el archivo tal cual.
    visual: settings-variable
  - tag: Presets
    title: Sets con nombre
    body: >-
      Aplica sets de conmutadores guardados o crea nuevos: guardar, actualizar, renombrar, eliminar. El último estado
      también se conserva — cambia entre solo webfont, OTF de escritorio y pipelines mixtos sin rearmar todo.
    visual: settings-presets
  - tag: Elegir cortes
    title: Instancias, pesos y ejes
    body: >-
      Selección de estilos con pangrama, tamaño y vista previa en vivo. Instancias con nombre una a una o Todas/Ninguna;
      pesos CSS y ejes propios opcionales. El pie muestra cuántos cortes se exportan; Cancelar o Convertir cierra el
      proceso.
    visual: variable-instance
  - tag: Pro
    title: Posiciones de ejes propias
    body: >-
      Para casos especiales: ajustar ejes a voluntad, añadir un corte y gestionar la lista. La vista previa sigue los
      deslizadores. Las instancias con nombre bastan casi siempre — los ejes propios son el paso Pro de encima.
    visual: variable-custom-axes
---

## Para quien necesita tipografías en formatos útiles.

En lugar de subir tipografías para convertirlas, DropGlyph se queda en local: elige formatos, suelta, listo — webfonts con CSS de familia, OTF/TTF de escritorio, variable fonts y archivos antiguos en una sola ventana.
