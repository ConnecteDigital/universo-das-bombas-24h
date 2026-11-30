// Bombas à venda. Cada uma vira a página /bombas/<slug>/.
// Foto real: coloque em fotos/<slug>/ (ver fotos/README.md). Sem foto, aparece um desenho.
import type { Faq } from './servicos';
import type { PumpArtKind } from './icons';

export interface Produto {
  slug: string;
  nome: string;
  // Palavra-chave principal (H1 e title)
  keyword: string;
  resumo: string;
  metaDescription: string;
  art: PumpArtKind;
  // Etiquetas técnicas curtas exibidas no card
  specs: string[];
  intro: string[];
  indicadaPara: string[];
  comoEscolher: string[];
  faq: Faq[];
}

export const produtos: Produto[] = [
  {
    slug: 'bomba-para-caixa-dagua',
    nome: 'Bomba para caixa d’água',
    keyword: 'Bomba para caixa d’água em BH',
    resumo: 'Leva a água da cisterna até a caixa d’água. A mais usada em casas e sobrados.',
    metaDescription:
      'Venda e instalação de bomba para caixa d’água em Belo Horizonte. Ajudamos a escolher a potência certa para a sua casa. Peça orçamento pelo WhatsApp.',
    art: 'centrifuga',
    specs: ['1/4 a 1 CV', 'monofásica', 'uso residencial'],
    intro: [
      'A bomba para caixa d’água, também chamada de bomba de recalque residencial, puxa a água da cisterna ou do reservatório inferior e leva até a caixa d’água no alto da casa.',
      'Escolher a bomba certa evita dois problemas comuns: bomba fraca, que não vence a altura e fica ligada o tempo todo, e bomba superdimensionada, que gasta energia à toa. Nosso técnico indica o modelo a partir da altura e da distância do seu imóvel.',
    ],
    indicadaPara: [
      'Casas e sobrados com cisterna',
      'Imóveis em que a pressão da rua não sobe até a caixa',
      'Troca de bomba antiga que queimou ou ficou fraca',
    ],
    comoEscolher: [
      'Altura entre a bomba e a entrada da caixa d’água (altura manométrica)',
      'Distância e diâmetro da tubulação até a caixa',
      'Volume da caixa e em quanto tempo você quer que ela encha',
      'Tensão disponível no local (127 V ou 220 V)',
    ],
    faq: [
      {
        q: 'Qual a potência de bomba para caixa d’água de casa?',
        a: 'Na maioria das casas, bombas entre 1/4 e 1/2 CV resolvem. Sobrados altos ou com tubulação longa podem precisar de 3/4 ou 1 CV. Mande pelo WhatsApp a altura e a distância e indicamos o modelo.',
      },
      {
        q: 'Vocês instalam a bomba que eu comprar com vocês?',
        a: 'Sim. Vendemos a bomba e fazemos a instalação completa, com tubulação, registros, válvula de retenção e ligação elétrica.',
      },
    ],
  },
  {
    slug: 'bomba-centrifuga-predial',
    nome: 'Bomba centrífuga predial',
    keyword: 'Bomba centrífuga para prédio e condomínio em BH',
    resumo: 'Recalque de água para prédios e condomínios, com conjunto reserva e revezamento.',
    metaDescription:
      'Bomba centrífuga para prédios e condomínios em Belo Horizonte: venda, instalação de conjunto com reserva e quadro de comando. Atendimento 24h.',
    art: 'centrifuga',
    specs: ['1 a 7,5 CV', 'trifásica', 'conjunto reserva'],
    intro: [
      'Em prédios e condomínios, a bomba de recalque é o coração do abastecimento: é ela que leva a água do reservatório inferior até a caixa da cobertura. Por isso o padrão é instalar duas bombas, uma trabalhando e outra de reserva.',
      'Fornecemos e instalamos o conjunto completo: bombas, tubulação de sucção e recalque, válvulas e quadro de comando com revezamento automático, para que uma bomba parada não deixe os moradores sem água.',
    ],
    indicadaPara: [
      'Prédios residenciais e comerciais',
      'Condomínios com reservatório inferior',
      'Substituição de conjunto antigo com baixo rendimento',
    ],
    comoEscolher: [
      'Altura do prédio e número de andares',
      'Consumo diário de água do condomínio',
      'Tensão disponível (normalmente trifásica)',
      'Espaço na casa de bombas e estado da tubulação existente',
    ],
    faq: [
      {
        q: 'Por que instalar duas bombas no prédio?',
        a: 'Com duas bombas e revezamento automático, cada uma trabalha menos e, se uma parar, a outra assume. O prédio não fica sem água enquanto a bomba vai para o conserto.',
      },
      {
        q: 'Vocês fazem o dimensionamento da bomba?',
        a: 'Sim. Avaliamos a altura, o consumo e a tubulação do prédio antes de indicar o modelo.',
      },
    ],
  },
  {
    slug: 'bomba-submersa-para-poco',
    nome: 'Bomba submersa para poço',
    keyword: 'Bomba submersa para poço artesiano em BH',
    resumo: 'Para poço artesiano e semiartesiano, com quadro de comando e proteção do motor.',
    metaDescription:
      'Venda e instalação de bomba submersa para poço artesiano e semiartesiano em BH e região metropolitana. Quadro de comando e proteção do motor.',
    art: 'submersa',
    specs: ['poço 4" e 6"', 'monofásica ou trifásica', 'com quadro'],
    intro: [
      'A bomba submersa trabalha dentro do poço, mergulhada na água, e empurra a água até a superfície. É a solução para poços artesianos e semiartesianos em casas, sítios, condomínios e empresas.',
      'Vendemos e instalamos a bomba com cabo, tubulação e quadro de comando com proteção contra falta de água e falta de fase, para o motor não queimar se o nível do poço baixar.',
    ],
    indicadaPara: [
      'Poço artesiano e semiartesiano',
      'Sítios, chácaras e condomínios com poço próprio',
      'Troca de bomba submersa queimada',
    ],
    comoEscolher: [
      'Diâmetro do poço (4 ou 6 polegadas)',
      'Profundidade do poço e nível da água',
      'Vazão que o poço consegue fornecer',
      'Altura até o reservatório de destino',
    ],
    faq: [
      {
        q: 'Vocês tiram a bomba de dentro do poço para conserto?',
        a: 'Sim. Fazemos a retirada da bomba submersa, o diagnóstico e o conserto ou a troca, e depois a reinstalação no poço.',
      },
      {
        q: 'Atendem poço fora de Belo Horizonte?',
        a: 'Sim, atendemos a região metropolitana, como Nova Lima, Lagoa Santa, Contagem e Betim.',
      },
    ],
  },
  {
    slug: 'pressurizador',
    nome: 'Pressurizador',
    keyword: 'Pressurizador de água em BH',
    resumo: 'Mais pressão no chuveiro e nas torneiras da casa toda.',
    metaDescription:
      'Venda e instalação de pressurizador de água em Belo Horizonte. Chuveiro fraco e torneira sem pressão? Indicamos o modelo certo para a sua casa.',
    art: 'pressurizador',
    specs: ['1/3 a 1/2 CV', 'com pressostato', 'liga sozinho'],
    intro: [
      'O pressurizador é uma bomba pequena instalada na saída da caixa d’água. Ele liga sozinho quando você abre o chuveiro ou a torneira e aumenta a pressão da água na casa.',
      'É a solução para casas e apartamentos de cobertura em que a caixa d’água fica pouco acima dos chuveiros, deixando a água fraca.',
    ],
    indicadaPara: [
      'Chuveiro fraco, principalmente no andar de cima',
      'Aquecedor a gás que não acende por falta de pressão',
      'Apartamentos de cobertura',
    ],
    comoEscolher: [
      'Quantos pontos de água vão funcionar ao mesmo tempo',
      'Se a casa tem aquecedor a gás ou solar',
      'Espaço disponível perto da caixa d’água',
    ],
    faq: [
      {
        q: 'Pressurizador serve para a casa toda?',
        a: 'Sim, quando instalado na saída principal da caixa d’água. Também é possível instalar um modelo menor só para um banheiro.',
      },
      {
        q: 'O pressurizador faz barulho?',
        a: 'Todo pressurizador faz algum ruído quando liga. Instalamos sobre base com amortecimento e em local adequado para reduzir o barulho.',
      },
    ],
  },
  {
    slug: 'bomba-para-piscina',
    nome: 'Bomba para piscina',
    keyword: 'Bomba para piscina em BH',
    resumo: 'Com pré-filtro, para filtragem e recirculação da água da piscina.',
    metaDescription:
      'Venda, instalação e conserto de bomba para piscina em Belo Horizonte e região. Bomba com pré-filtro para filtragem e recirculação.',
    art: 'piscina',
    specs: ['1/4 a 2 CV', 'pré-filtro', 'uso contínuo'],
    intro: [
      'A bomba da piscina faz a água circular pelo filtro, mantendo a piscina limpa. Ela trabalha várias horas por dia, então precisa ser do tamanho certo para o volume de água e para o filtro instalado.',
      'Vendemos, instalamos e consertamos bombas de piscina residenciais e de condomínios, incluindo troca de selo mecânico e de motor.',
    ],
    indicadaPara: [
      'Piscinas residenciais e de condomínio',
      'Troca de bomba que vaza ou não escorva',
      'Piscina com água turva por filtragem fraca',
    ],
    comoEscolher: [
      'Volume da piscina em litros',
      'Modelo e tamanho do filtro',
      'Distância entre a casa de máquinas e a piscina',
    ],
    faq: [
      {
        q: 'Bomba de piscina vazando tem conserto?',
        a: 'Na maioria dos casos, sim. O vazamento costuma ser no selo mecânico ou nas vedações, que podem ser trocados sem substituir a bomba inteira.',
      },
    ],
  },
  {
    slug: 'bomba-de-drenagem',
    nome: 'Bomba de drenagem',
    keyword: 'Bomba de drenagem e esgotamento em BH',
    resumo: 'Para esgotar garagens, fossos de elevador e áreas que alagam.',
    metaDescription:
      'Bomba de drenagem para garagem, fosso de elevador e áreas que alagam em Belo Horizonte. Venda e instalação com boia automática.',
    art: 'submersa',
    specs: ['com boia', 'liga sozinha', 'água de chuva'],
    intro: [
      'A bomba de drenagem retira a água acumulada em garagens no subsolo, fossos de elevador, caixas de passagem e áreas que alagam com chuva forte.',
      'Instalamos com boia automática, que liga a bomba sozinha quando a água sobe, e indicamos se o local precisa de uma segunda bomba de reserva.',
    ],
    indicadaPara: [
      'Garagens de subsolo',
      'Fossos de elevador',
      'Caixas de captação de água de chuva',
    ],
    comoEscolher: [
      'Volume de água que costuma acumular',
      'Se a água é limpa ou tem areia e sujeira',
      'Altura até o ponto de descarte',
    ],
    faq: [
      {
        q: 'A bomba de drenagem liga sozinha?',
        a: 'Sim. Ela é instalada com uma boia que liga a bomba quando a água atinge certo nível e desliga quando esvazia.',
      },
    ],
  },
];

export function getProduto(slug: string) {
  return produtos.find((p) => p.slug === slug);
}
