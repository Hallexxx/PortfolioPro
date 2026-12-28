import type { XrText } from '../types'

const xr: XrText = {
  pole: {
    label: "Nova área",
    title: "Spatial computing",
    titleEm: "e realidade virtual.",
    text: "Aplicações WebXR que abrem no navegador do Meta Quest, no Safari do Apple Vision Pro ou num simples computador. O mesmo código serve o ecrã e os óculos, sem instalar nada. Seis produtos, em fases diferentes.",
    targets: ["Meta Quest", "Apple Vision Pro", "Computador sem óculos"],
    cta: "Ver a aplicação",
  },
  cases: {
    atlas: {
      kind: "Geopolítica em realidade virtual",
      status: "Protótipo online",
      eyebrow: "Óculos de realidade virtual",
      title: "Um globo para explorar com óculos de RV.",
      lead: "O Atlas abre-se em óculos de realidade virtual. O globo flutua à sua frente, os painéis de dados rodeiam-no e toca nos países com a mão ou com o comando. Também funciona num computador, com o rato.",
      intro: "Pensado para os óculos.",
      introText: "O Atlas funciona no navegador do Meta Quest e no Safari do Apple Vision Pro, sem instalar nada. Os números vêm do Banco Mundial e os conflitos da Universidade de Uppsala, duas fontes públicas. Estão integrados na aplicação, que por isso também funciona offline.",
      chip: "Meta Quest e Apple Vision Pro",
      features: [
        { title: "Pensado para a realidade virtual", text: "Os painéis ficam à altura dos olhos e o texto lê-se bem a um metro. A vista nunca se mexe sem um gesto seu, para evitar o enjoo." },
        { title: "Um país, uma ficha", text: "Toque num país para ver a capital, a população, a área, a esperança de vida e o PIB. Cinco mapas colorem o globo e podem mostrar-se dez organizações, da UE à OPEP." },
        { title: "Oitenta anos de conflitos", text: "Uma cronologia de 1946 a 2025 mostra, ano a ano, os países atingidos por um conflito armado. As guerras aparecem a vermelho. O botão Reproduzir faz avançar os anos." },
        { title: "Comparar e classificar", text: "Escolha dois países e os seus números ficam frente a frente. As classificações ordenam a população, a área, a densidade, a esperança de vida e o PIB per capita." },
      ],
      steps: [
        { title: "Ponha os óculos", text: "Abra o endereço do Atlas no navegador dos óculos ou num computador." },
        { title: "Escolha", text: "Explorar livremente, seguir uma aula ou iniciar o quiz." },
        { title: "Explore", text: "Rode o globo, toque num país, mude de ano." },
      ],
      shotCaptions: ["Ficha do país", "Dois países comparados", "Classificação por esperança de vida", "Aula sobre o canal do Suez"],
      imageLabel: "Capturas do protótipo, feitas no computador",
      pricing: "Para experimentar online",
      pricingNote: "Protótipo em desenvolvimento, aberto a experiências. Abre-se no navegador de uns óculos ou de um computador. A interface está em francês.",
      linkLabels: ["Abrir a aplicação"],
      faq: [
        { q: "Que óculos estão previstos?", a: "O Meta Quest, no seu navegador e depois como aplicação instalável, e o Apple Vision Pro no Safari." },
        { q: "São precisos óculos de RV?", a: "Não. O Atlas também abre num computador e usa-se com o rato. Os óculos acrescentam a imersão e a manipulação com a mão." },
        { q: "De onde vêm os números?", a: "Do Banco Mundial para a população, a área, a esperança de vida e o PIB, e da Universidade de Uppsala para os conflitos armados. Um script atualiza-os antes de cada versão." },
        { q: "Já se pode experimentar?", a: "Sim, no navegador de um computador ou de uns óculos. O protótipo está online e foi verificado num emulador de óculos." },
      ],
      deepdive: {
        index: "Aprender",
        title: "Aulas",
        titleEm: "para seguir com os óculos.",
        text: "Quinze aulas para o ensino básico e secundário, uma cronologia dos conflitos e um quiz. Em cada etapa, os países em causa acendem-se e o globo roda na sua direção.",
        cards: [
          { tag: "História", title: "A Guerra Fria", text: "Seis etapas, dos dois blocos de 1947 à queda do muro em 1989. Os países de cada lado acendem-se à vez.", alt: "Aula do Atlas sobre a Guerra Fria" },
          { tag: "Geografia", title: "Estreitos e canais", text: "Suez, Panamá, Ormuz, Malaca: o globo roda para cada passagem e mostra quem a ladeia.", alt: "Aula do Atlas sobre estreitos e canais" },
          { tag: "Quiz", title: "Que país tem Quito por capital?", text: "Encontrar um país ou uma capital, numa região ou no mundo inteiro. Cada aula termina com o seu próprio quiz.", alt: "Quiz do Atlas sobre as capitais" },
        ],
      },
      vr: {
        label: "Pré-visualização do Atlas em óculos de realidade virtual",
        labels: ["Explorar", "Aulas", "Comparar", "Quiz"],
        hint: "Mova o rato ou o dedo para olhar à sua volta.",
        note: "Ilustração: capturas do protótipo mostradas em óculos.",
      },
    },
    agora: {
      kind: "Entrevistas e provas orais",
      status: "Em conceção",
      eyebrow: "Simulação com personagens de IA",
      title: "Ensaiar antes do dia.",
      lead: "O Agora coloca o utilizador frente a personagens controladas por IA para treinar uma entrevista de emprego ou uma prova oral, e devolve depois uma avaliação segundo uma grelha de critérios.",
      intro: "Uma sala, personagens, um cenário.",
      introText: "Cada cenário descreve uma sala, as personagens, as etapas da conversa e a grelha de avaliação. O primeiro cenário escrito é uma entrevista para programador júnior. O motor de simulação é comum ao Agora e ao Praetor.",
      chip: "Em conceção",
      features: [
        { title: "Interlocutores que reagem", text: "Um recrutador ou um júri interpretado pela IA faz perguntas, insiste e segue o fio da conversa, com uma personalidade definida pelo cenário." },
        { title: "Um cenário por etapas", text: "Apresentação, projeto, perguntas: a entrevista avança por etapas, cada uma com o seu objetivo. Os cenários são ficheiros de conteúdo, não código." },
        { title: "Uma avaliação clara", text: "No fim, uma grelha ponderada classifica critérios como a clareza ou a pertinência técnica, para saber o que trabalhar." },
      ],
      steps: [
        { title: "Escolha", text: "A entrevista ou prova oral a preparar." },
        { title: "Fale", text: "Responda em voz alta, como no próprio dia." },
        { title: "Reveja", text: "Leia a avaliação critério a critério." },
      ],
      shotCaptions: [],
      imageLabel: "Ilustração: a aplicação está em conceção",
      pricing: "Ainda não disponível",
      pricingNote: "Aplicação em conceção: o motor e o primeiro cenário estão prontos, a experiência ainda não é jogável.",
      linkLabels: [],
      faq: [
        { q: "As personagens são reais?", a: "Não. São interpretadas por um modelo de IA, chamado apenas a partir do servidor da aplicação, com uma quota por utilizador." },
        { q: "É preciso falar em voz alta?", a: "É esse o objetivo. O reconhecimento de voz do navegador será testado primeiro nos óculos; só será acrescentado um serviço pago se não for suficiente." },
        { q: "Quando estará disponível?", a: "Não foi anunciada data. O Agora é a próxima aplicação depois do protótipo Atlas." },
      ],
      deepdive: {
        index: "O motor",
        title: "Um mesmo motor,",
        titleEm: "várias simulações.",
        text: "O Agora e o Praetor são a mesma mecânica com conteúdo diferente: uma sala, personagens, etapas e uma grelha.",
        cards: [
          { tag: "Sala", title: "Um lugar credível", text: "Escritório, sala de reuniões ou anfiteatro: o ambiente 3D muda conforme o cenário." },
          { tag: "Etapas", title: "Um percurso guiado", text: "Cada etapa fixa o objetivo da troca e a seguinte, para que a simulação se mantenha enquadrada." },
          { tag: "Grelha", title: "Critérios ponderados", text: "A avaliação segue critérios definidos de antemão, com o seu peso, em vez de uma nota global." },
        ],
      },
    },
  },
}

export default xr
