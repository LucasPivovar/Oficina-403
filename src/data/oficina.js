// ============================================================================
// CONFIGURAÇÃO CENTRAL DA OFICINA 043
// Edite aqui WhatsApp, horários, endereço ou o vídeo local de fundo.
// ============================================================================

export const oficinaConfig = {
  nome: 'Oficina 043',
  slogan: 'Excelência em cada detalhe',
  responsavel: 'Arthur Mendes',
  cnpj: '39.372.387/0001-42',
  fundacao: '2020',

  // Substitua pelo número real com DDI + DDD (ex: '5541999999999')
  whatsappNumero: '5541999999999',
  whatsappFormatado: '(41) 99999-9999',

  endereco: {
    rua: 'Av. Fredolin Wolf, 4516',
    bairro: 'Santa Felicidade',
    cidade: 'Curitiba',
    estado: 'PR',
    cep: '82410-330',
    completo: 'Av. Fredolin Wolf, 4516 – Santa Felicidade, Curitiba - PR',
    mapsQuery: 'Av. Fredolin Wolf, 4516, Santa Felicidade, Curitiba - PR',
    mapsLink:
      'https://www.google.com/maps/search/?api=1&query=Av.+Fredolin+Wolf+4516+Santa+Felicidade+Curitiba+PR'
  },

  horarios: [
    { dias: 'Segunda a Sexta', hora: '08h00 às 18h00' },
    { dias: 'Sábado', hora: '08h00 às 12h00' },
    { dias: 'Domingo e Feriados', hora: 'Fechado' }
  ],

  heroMedia: {
    // Vídeo local em HD salvo em public/videos/hero-oficina043.mp4
    localVideo: '/videos/hero-oficina043.mp4',
    posterImage: '/images/polimento_real.jpg'
  }
}

export const FALLBACK_CAR_IMAGE = '/images/polimento.jpg'

export function buildWhatsAppUrl(mensagem) {
  const texto = encodeURIComponent(mensagem)
  return `https://wa.me/${oficinaConfig.whatsappNumero}?text=${texto}`
}

export const categoriasVeiculo = [
  'Hatch',
  'Sedan',
  'SUV',
  'Picape',
  'Importado / Premium'
]

export const servicos = [
  {
    id: 'funilaria',
    tag: 'Estrutura e lataria',
    titulo: 'Funilaria e Lanternagem',
    resumo:
      'Recuperação de lataria, alinhamento de peças e reparo de para-choques respeitando as linhas originais do veículo.',
    destaques: ['Alinhamento de portas e capô', 'Recuperação de para-choques', 'Acabamento sem ondulações'],
    imagem: '/images/revisao.jpg',
    icon: 'Wrench'
  },
  {
    id: 'pintura',
    tag: 'Acabamento original',
    titulo: 'Pintura Automotiva',
    resumo:
      'Acertamento preciso da cor original de fábrica, preparação cuidadosa da peça e aplicação de verniz de alta durabilidade.',
    destaques: ['Colorimetria fiel ao código original', 'Pintura completa ou localizada', 'Brilho uniforme e duradouro'],
    imagem: '/images/pintura.jpg',
    icon: 'Paintbrush'
  },
  {
    id: 'express',
    tag: 'Reparo ágil',
    titulo: 'Funilaria Express',
    resumo:
      'Solução rápida para pequenos amassados, ralados de garagem e riscos superficiais, devolvendo o carro em menos tempo.',
    destaques: ['Ideal para danos leves', 'Retoque pontual na área afetada', 'Ótimo custo-benefício'],
    imagem: '/images/express_real.jpg',
    icon: 'Zap'
  },
  {
    id: 'polimento',
    tag: 'Correção de verniz',
    titulo: 'Polimento e Estética',
    resumo:
      'Remoção de marcas de lavagem, opacidade e micro-riscos, trazendo de volta o reflexo profundo e o aspecto de carro novo.',
    destaques: ['Polimento técnico em etapas', 'Remoção de hologramas e riscos leves', 'Revitalização de faróis'],
    imagem: '/images/polimento.jpg',
    icon: 'Sparkles'
  },
  {
    id: 'revisao',
    tag: 'Manutenção preventiva',
    titulo: 'Revisão e Reparos',
    resumo:
      'Inspeção e reparos preventivos para rodar com tranquilidade no dia a dia ou preparar o veículo antes de viajar.',
    destaques: ['Check-up pré-viagem', 'Diagnóstico transparente', 'Manutenção preventiva'],
    imagem: '/images/mecanica_real.jpg',
    icon: 'ShieldCheck'
  },
  {
    id: 'detalhamento',
    tag: 'Valorização do carro',
    titulo: 'Detalhamento Automotivo',
    resumo:
      'Cuidado minucioso em frisos, plásticos, pintura e acabamentos para preservar o carro ou prepará-lo para venda.',
    destaques: ['Tratamento de acabamentos externos', 'Proteção de pintura', 'Entrega pronta para entrega ou venda'],
    imagem: '/images/detalhamento_real.jpg',
    icon: 'Award'
  }
]

export const diferenciais = [
  {
    numero: '01',
    titulo: 'Acabamento padrão fábrica',
    descricao:
      'Materiais automotivos de primeira linha e cuidado rigoroso com alinhamento, tonalidade e reflexo do verniz.',
    icon: 'Gem'
  },
  {
    numero: '02',
    titulo: 'Orçamento claro antes do início',
    descricao:
      'Você sabe exatamente o que será feito, o valor e o prazo antes de aprovar o serviço, sem custos inesperados.',
    icon: 'FileCheck2'
  },
  {
    numero: '03',
    titulo: 'Compromisso com o prazo',
    descricao:
      'Organização na bancada e planejamento real de entrega — tanto em reparos rápidos quanto em funilaria completa.',
    icon: 'Clock'
  },
  {
    numero: '04',
    titulo: 'Atendimento direto com quem executa',
    descricao:
      'Em Santa Felicidade, você conversa diretamente com quem acompanha seu carro do orçamento até a entrega das chaves.',
    icon: 'UserCheck'
  }
]

export const etapasProcesso = [
  {
    passo: '01',
    titulo: 'Avaliação inicial',
    descricao:
      'Envie fotos pelo WhatsApp para uma pré-análise rápida ou agende uma visita à oficina.'
  },
  {
    passo: '02',
    titulo: 'Orçamento detalhado',
    descricao:
      'Definimos o procedimento ideal, o valor e o prazo antes de iniciar qualquer trabalho.'
  },
  {
    passo: '03',
    titulo: 'Execução técnica',
    descricao:
      'Reparo, preparação e pintura com insumos de primeira linha e atualização do andamento.'
  },
  {
    passo: '04',
    titulo: 'Inspeção final',
    descricao:
      'Conferência minuciosa sob luz técnica para entregar o carro pronto em cada detalhe.'
  }
]

export const perguntasFrequentes = [
  {
    pergunta: 'Posso receber uma estimativa enviando fotos pelo WhatsApp?',
    resposta:
      'Sim. Envie fotos bem iluminadas da peça afetada (uma de perto e outra mais aberta) junto com o modelo e o ano do carro. Retornamos com uma avaliação inicial rapidamente.'
  },
  {
    pergunta: 'Quando vale a pena fazer Funilaria Express?',
    resposta:
      'A Funilaria Express é indicada para danos leves — como ralados no para-choque, riscos superficiais e pequenos amassados. Para danos estruturais ou repintura completa de várias peças, fazemos a funilaria tradicional.'
  },
  {
    pergunta: 'A pintura mantém a cor exata do restante do carro?',
    resposta:
      'Sim. Trabalhamos com o código original da montadora e ajuste fino de tonalidade, garantindo uniformidade mesmo em cores metálicas e perolizadas.'
  },
  {
    pergunta: 'Vocês fazem revisão antes de viagens?',
    resposta:
      'Sim. Além da parte estética, funilaria e pintura, realizamos revisões e reparos para você pegar a estrada com tranquilidade.'
  },
  {
    pergunta: 'Onde fica a Oficina 043?',
    resposta:
      'Na Av. Fredolin Wolf, 4516 – Santa Felicidade, Curitiba - PR (CEP 82410-330).'
  }
]
