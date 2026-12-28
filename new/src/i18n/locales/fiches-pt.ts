import type { FichesText } from '../types'
import summaries from '../../fiches/pt.ts'

const fiches: FichesText = {
  sheets: {
    title: "Cinco aplicações,",
    titleEm: "cinco universos.",
    text: "Três jogos, um diário de leitura e uma aplicação para relógio. Cada uma tem a sua direção artística, a sua página e as suas animações.",
    cta: "Ver a página"
  },
  made: "O que construí",
  madeText: "Concebido e desenvolvido sozinho, da interface à publicação.",
  next: "Continuar",
  making: {
    marginalia: {
      title: "Um catálogo feito de várias fontes.",
      text: "A app móvel, a API e o site partilham o mesmo repositório e os mesmos esquemas de dados. A API consulta a Biblioteca Nacional de França, Inventaire, Open Library, Google Books e Wikidata, guarda as respostas em cache e completa as fichas em segundo plano. A biblioteca em 3D é desenhada na app com React Three Fiber."
    },
    redite: {
      title: "Uma partida repete-se de forma idêntica.",
      text: "O motor não usa relógio nem acaso: posições em números inteiros e 60 passos por segundo. Uma partida resume-se à sequência das teclas. O servidor volta a jogá-la com o mesmo motor para calcular a pontuação, e os testes repetem as soluções dos 200 níveis."
    },
    "mine-de-rien": {
      title: "Cada telemóvel só recebe o que pode ver.",
      text: "As regras são funções puras, as mesmas num só telemóvel e no servidor. Numa sala, o servidor retira da partida tudo o que uma pessoa não deve saber antes de lha enviar. Não é pedida nenhuma conta, e os jogos num só telemóvel funcionam offline."
    },
    "a-tatons": {
      title: "O servidor é o único juiz.",
      text: "Um telemóvel envia uma intenção, nunca um resultado. O servidor bloqueia a sala, aplica a regra e devolve a cada jogador uma vista feita para o seu papel. A voz passa diretamente de um telemóvel para o outro com WebRTC."
    },
    sourdine: {
      title: "Um contrato, três linguagens.",
      text: "Os seis sinais e as suas vibrações são descritos uma só vez. Esse ficheiro gera o TypeScript do servidor, o Swift do Apple Watch e o Kotlin do Wear OS. Depois de associado ao telemóvel, o relógio fala sozinho com a API: o telemóvel pode ficar no cacifo."
    },
    sellerine: {
      title: "O ofício no centro, o 3D à volta.",
      text: "As regras do atelier são funções puras que não conhecem React nem o 3D. O habitáculo é construído por um script a partir das suas medidas, e o mesmo código serve o ecrã e os óculos. Nada é calculado quando nada se mexe."
    },
    demontoir: {
      title: "Um objeto descrito pelas suas medidas.",
      text: "Cada peça é definida em milímetros. A sua forma, o seu lugar e o contorno deixado na parede são deduzidos daí, o que dá diferenças exatas entre duas versões. Uma nota visa uma peça e não um ponto: segue-a de uma versão para a outra."
    },
    praetor: {
      title: "Uma audiência que se joga sem rede.",
      text: "Um motor de simulação julga cada gesto: responder, contradizer com uma prova, alegar. A sala e as personagens são construídas pelo código, sem modelos a descarregar. O conteúdo é inventado e aguarda a revisão de um advogado, e a aplicação di-lo."
    },
    "nidovya-vr": {
      title: "Uma creche desenhada pelo código.",
      text: "A sala é feita de formas simples reunidas em poucos blocos, e as personagens são preparadas em segundo plano para que a imagem não bloqueie. Um mesmo motor suporta três exercícios: detetar, encadear gestos, dialogar. O conteúdo ainda tem de ser revisto por profissionais."
    }
  },
  summaries,
}

export default fiches
