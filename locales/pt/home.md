---
heroTag: OTF · TTF · Type 1 · LWFN · dfont · Suitcase · TTC · WOFF2 · WOFF
heroTitle: |-
  *Converter* fontes.
  Local no Mac.
heroSub: |-
  DropGlyph converte fontes localmente — para WOFF2, OTF ou TTF, com variable fonts, CSS de família e subsetting de glifos.
  Uma janela, soltar, pronto. Sem upload. Sem conta.
audiences:
  - label: Web e agências
    title: Gerar webfonts
    body: Solte OTF ou TTF e leve um pacote WOFF2 com CSS — incluindo variable fonts e, se quiser, um único CSS para todos os cortes, sem enviar fontes licenciadas. Em lote, pronto para produção.
  - label: Estúdios de design
    title: Resgatar arquivos antigos
    body: Type 1 e formatos Mac clássicos viram OTF ou TTF modernos — para fluxos de desktop e Creative Cloud atuais.
  - label: Gráfica e pré-impressão
    title: Resgatar fontes do cliente
    body: Leve suitcases, LWFN e dfont de entregas a formatos usáveis — offline, sem nuvem de terceiros.
whyHeading: Por que DropGlyph.
features:
  - num: '01'
    title: Offline e privado
    body: Sem internet. As fontes não saem do Mac — o DropGlyph nunca as envia.
  - num: '02'
    title: Webfonts e OTF ↔ TTF
    body: Gere WOFF2 e WOFF com CSS, opcionalmente um único CSS para todos os cortes — mais saídas desktop OTF ou TTF. Um drop e pronto.
  - num: '03'
    title: Variable fonts
    body: Escolha os cortes ao soltar — named instances, pesos CSS, posições de eixo personalizadas. Se quiser, aplique a mesma seleção a todas as variable fonts na fila.
  - num: '04'
    title: Subsetting — só os caracteres de que precisa
    body: Tire caracteres que não usa — arquivos menores, webfonts mais rápidos. Você escolhe o que fica.
  - num: '05'
    title: Pré-visualização
    body: 'Confira o resultado gerado: o seu texto, tamanho e cortes, visão de glifos e temas claro e escuro.'
  - num: '06'
    title: Resgate Type 1
    body: PFA/PFB e LWFN são normalizados por dentro e alimentam o mesmo pipeline de saída.
  - num: '07'
    title: Formatos Mac clássicos
    body: dfont, suitcases, AppleDouble e TTC/OTC — faces planas, mais pacote web se webfonts estiver ligado.
  - num: '08'
    title: Glifos e specimen
    body: Pangrama, cascata e funções OpenType. Visão de glifos com seleção — se quiser, gere só os escolhidos.
howEyebrow: Como você trabalha com isso
howTitle: Ajustes e fluxo de trabalho.
howRows:
  - tag: Janela principal
    title: Drop, prévia e jobs numa janela
    body: >-
      Escolha o formato de saída — webfonts, OTF ou TTF — e solte as fontes. A prévia cobre pangrama, individual ou
      cascata, além de tamanho e recursos OpenType. Os jobs listam arquivos com fsType, número de estilos e acesso ao
      Finder; o primeiro mostra WOFF2, WOFF e CSS. A pasta padrão permanece à vista — local, sem upload.
    visual: after-convert
  - tag: Prévia
    title: Cada glifo com seu Unicode
    body: >-
      Abra a grade a partir da contagem de glifos: nome da família, busca por caractere ou codepoint, filtro de bloco e
      zoom. Cada célula mostra o glifo e o Unicode — para conferir o conjunto antes do subsetting ou da exportação, sem
      sair da prévia.
    visual: glyph-preview
  - tag: Saída
    title: Webfonts, desktop e relatório
    body: >-
      Gerar webfonts, WOFF (WOFF2 permanece ligado), CSS (@font-face), opcionalmente um CSS para todos os cortes, e
      copiar o original. OTF ou TTF de desktop conforme a necessidade. Pasta padrão com escolha de caminho;
      opcionalmente um relatório de job (report.txt) com formatos, hinting, cu2qu e fsType.
    visual: settings-output
  - tag: CSS
    title: font-family, display e URL
    body: >-
      Nome font-family próprio (ou o do arquivo), font-display e prefixo de URL opcional — confirmados com Aplicar ou
      Enter. Prévia ao vivo do bloco @font-face, com unicode-range se o subsetting estiver ativo. Disponível quando
      webfonts e CSS são gerados.
    visual: settings-css
  - tag: Subsetting
    title: Só os caracteres que você precisa
    body: >-
      Blocos Unicode da fonte de prévia como listas, intervalos como U+0000-007F ou caracteres a manter. unicode-range
      no CSS é opcional. Listas/intervalos ou caracteres — não os dois. Vazio = sem restrição. Se a fonte não permite
      subsetting, confirmação; fsType permanece.
    visual: settings-subsetting
  - tag: Variable
    title: Instâncias só quando você quiser
    body: >-
      Com seleção de estilos, ao soltar uma fonte variável abre o seletor de instâncias. Sem ela, a VF permanece
      variável — só mudança de formato, sem cortes estáticos. Monte uma família de instâncias nomeadas, ou deixe o
      arquivo seguir como está.
    visual: settings-variable
  - tag: Presets
    title: Conjuntos nomeados
    body: >-
      Aplique conjuntos de toggles salvos ou crie novos: salvar, atualizar, renomear, excluir. O último estado também
      fica — alterne entre só webfont, OTF de desktop e pipelines mistos sem refazer cada interruptor.
    visual: settings-presets
  - tag: Escolher cortes
    title: Instâncias, pesos e eixos
    body: >-
      Seleção de estilos com pangrama, tamanho e prévia ao vivo. Instâncias nomeadas uma a uma ou Todos/Nenhum; pesos
      CSS e eixos próprios opcionais. O rodapé mostra quantos cortes serão exportados; Cancelar ou Converter fecha o
      processo.
    visual: variable-instance
  - tag: Pro
    title: Posições de eixos personalizadas
    body: >-
      Para casos especiais: definir eixos livremente, adicionar um corte e gerir a lista. A pré-visualização segue os
      controlos. Instâncias nomeadas bastam na maioria — eixos próprios são o passo Pro acima disso.
    visual: variable-custom-axes
---

## Para quem precisa de fontes em formatos úteis.

Em vez de enviar fontes para convertê-las, o DropGlyph fica local: escolha formatos, solte, pronto — webfonts com CSS de família, OTF/TTF desktop, variable fonts e arquivos antigos numa só janela.
