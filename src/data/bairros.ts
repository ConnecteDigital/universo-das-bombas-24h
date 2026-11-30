// Regiões atendidas. Cada uma vira a página /bombas-em-<slug>/.
export type Regiao =
  | 'Centro-Sul'
  | 'Oeste'
  | 'Pampulha'
  | 'Norte e Venda Nova'
  | 'Leste e Nordeste'
  | 'Noroeste'
  | 'Barreiro'
  | 'Região Metropolitana';

export interface Bairro {
  slug: string;
  nome: string;
  regiao: Regiao;
  // Texto exclusivo da página para não repetir conteúdo entre bairros
  sobre: string;
  vizinhos: string[];
}

export const ordemRegioes: Regiao[] = [
  'Centro-Sul',
  'Oeste',
  'Pampulha',
  'Noroeste',
  'Leste e Nordeste',
  'Norte e Venda Nova',
  'Barreiro',
  'Região Metropolitana',
];

export const bairros: Bairro[] = [
  {
    slug: 'centro-bh',
    nome: 'Centro',
    regiao: 'Centro-Sul',
    sobre:
      'O Centro de BH concentra prédios comerciais e residenciais antigos, muitos com casas de bombas pequenas e conjuntos que já passaram do tempo de troca. Atendemos condomínios, lojas e escritórios com conserto, rebobinamento e troca de bombas de recalque.',
    vizinhos: ['Funcionários', 'Lourdes', 'Santa Efigênia', 'Barro Preto'],
  },
  {
    slug: 'savassi',
    nome: 'Savassi',
    regiao: 'Centro-Sul',
    sobre:
      'Na Savassi convivem prédios residenciais, comércio e restaurantes. Os chamados mais comuns são bomba de recalque parada em prédio, pressurizador para apartamentos e manutenção preventiva para condomínios.',
    vizinhos: ['Funcionários', 'Lourdes', 'Cruzeiro', 'Santo Antônio'],
  },
  {
    slug: 'funcionarios',
    nome: 'Funcionários',
    regiao: 'Centro-Sul',
    sobre:
      'O Funcionários tem muitos prédios residenciais de médio e alto padrão. Atendemos conjuntos de bombas com revezamento, quadros de comando e contratos de manutenção para síndicos e administradoras.',
    vizinhos: ['Savassi', 'Centro', 'Santa Efigênia', 'Serra'],
  },
  {
    slug: 'lourdes',
    nome: 'Lourdes',
    regiao: 'Centro-Sul',
    sobre:
      'Lourdes tem prédios altos e bem estruturados, em que a bomba de recalque precisa vencer muitos andares. Fazemos dimensionamento, troca de conjunto e manutenção de bombas prediais e de piscina.',
    vizinhos: ['Santo Agostinho', 'Savassi', 'Centro', 'Funcionários'],
  },
  {
    slug: 'sion',
    nome: 'Sion',
    regiao: 'Centro-Sul',
    sobre:
      'O Sion é um bairro residencial de ruas inclinadas, com casas e prédios. Em casas em ladeira é comum a caixa d’água precisar de bomba ou pressurizador; nos prédios, conserto e troca de bombas de recalque.',
    vizinhos: ['Anchieta', 'Cruzeiro', 'Carmo', 'Belvedere'],
  },
  {
    slug: 'belvedere',
    nome: 'Belvedere',
    regiao: 'Centro-Sul',
    sobre:
      'O Belvedere reúne prédios altos e residências de alto padrão, muitos com piscina e sistemas com várias bombas. Atendemos recalque, pressurização, piscina e drenagem de garagens.',
    vizinhos: ['Sion', 'Mangabeiras', 'Vila da Serra', 'Olhos d’Água'],
  },
  {
    slug: 'buritis',
    nome: 'Buritis',
    regiao: 'Oeste',
    sobre:
      'O Buritis cresceu com muitos prédios altos em terreno inclinado. Garagens no subsolo pedem bomba de drenagem e os prédios dependem de recalque bem dimensionado. Atendemos 24 horas e fazemos manutenção para condomínios.',
    vizinhos: ['Estoril', 'Palmeiras', 'Havaí', 'Gutierrez'],
  },
  {
    slug: 'gutierrez',
    nome: 'Gutierrez',
    regiao: 'Oeste',
    sobre:
      'O Gutierrez mistura prédios residenciais e casas na região Oeste. Atendemos troca e conserto de bombas de recalque, pressurizadores e rebobinamento de motores.',
    vizinhos: ['Prado', 'Barroca', 'Nova Suíça', 'Buritis'],
  },
  {
    slug: 'pampulha',
    nome: 'Pampulha',
    regiao: 'Pampulha',
    sobre:
      'Na Pampulha predominam casas amplas, muitas com piscina, além de prédios novos. Vendemos e consertamos bombas de piscina, bombas para caixa d’água e pressurizadores.',
    vizinhos: ['São Luiz', 'Bandeirantes', 'Ouro Preto', 'Castelo'],
  },
  {
    slug: 'castelo',
    nome: 'Castelo',
    regiao: 'Pampulha',
    sobre:
      'O Castelo é um bairro residencial com muitos condomínios de prédios. Os chamados mais comuns são conserto de bomba de recalque, troca de conjunto e quadro de comando com revezamento.',
    vizinhos: ['Ouro Preto', 'Manacás', 'Itapoã', 'Pampulha'],
  },
  {
    slug: 'padre-eustaquio',
    nome: 'Padre Eustáquio',
    regiao: 'Noroeste',
    sobre:
      'O Padre Eustáquio tem muitas casas, sobrados e comércio. Atendemos bombas para caixa d’água, pressurizadores e conserto de motores de bombas residenciais.',
    vizinhos: ['Carlos Prates', 'Caiçara', 'Alto Caiçaras', 'Dom Cabral'],
  },
  {
    slug: 'santa-efigenia',
    nome: 'Santa Efigênia',
    regiao: 'Leste e Nordeste',
    sobre:
      'Santa Efigênia reúne casas antigas, prédios residenciais e clínicas. Atendemos troca de bombas antigas, conserto e manutenção de conjuntos prediais.',
    vizinhos: ['Floresta', 'Funcionários', 'Santa Tereza', 'Paraíso'],
  },
  {
    slug: 'cidade-nova',
    nome: 'Cidade Nova',
    regiao: 'Leste e Nordeste',
    sobre:
      'A Cidade Nova tem prédios residenciais e casas na região Nordeste. Fazemos conserto de bombas, instalação de pressurizador e manutenção em condomínios.',
    vizinhos: ['União', 'Silveira', 'Ipiranga', 'Nova Floresta'],
  },
  {
    slug: 'venda-nova',
    nome: 'Venda Nova',
    regiao: 'Norte e Venda Nova',
    sobre:
      'Venda Nova é uma região populosa, com muitas casas e sobrados com cisterna. Vendemos e instalamos bombas para caixa d’água e fazemos conserto de bombas residenciais.',
    vizinhos: ['Santa Mônica', 'Céu Azul', 'Candelária', 'Rio Branco'],
  },
  {
    slug: 'barreiro',
    nome: 'Barreiro',
    regiao: 'Barreiro',
    sobre:
      'O Barreiro é uma regional grande, com casas, prédios e empresas. Atendemos desde bomba de caixa d’água residencial até bombas industriais e rebobinamento de motores.',
    vizinhos: ['Milionários', 'Diamante', 'Lindéia', 'Flávio Marques Lisboa'],
  },
  {
    slug: 'contagem',
    nome: 'Contagem',
    regiao: 'Região Metropolitana',
    sobre:
      'Em Contagem atendemos casas, condomínios e empresas, incluindo a região industrial. Fazemos conserto, rebobinamento e instalação de bombas prediais e industriais.',
    vizinhos: ['Eldorado', 'Riacho', 'Betim', 'Barreiro'],
  },
  {
    slug: 'betim',
    nome: 'Betim',
    regiao: 'Região Metropolitana',
    sobre:
      'Em Betim atendemos empresas, condomínios e sítios com poço artesiano. Vendemos e instalamos bombas submersas, prediais e de drenagem.',
    vizinhos: ['Contagem', 'Igarapé', 'Juatuba', 'Citrolândia'],
  },
  {
    slug: 'nova-lima',
    nome: 'Nova Lima',
    regiao: 'Região Metropolitana',
    sobre:
      'Nova Lima tem muitos condomínios horizontais e casas com piscina e poço artesiano. Atendemos bombas de piscina, bombas submersas de poço, pressurizadores e manutenção de condomínios.',
    vizinhos: ['Vila da Serra', 'Vale do Sereno', 'Belvedere', 'Rio Acima'],
  },
  {
    slug: 'lagoa-santa',
    nome: 'Lagoa Santa',
    regiao: 'Região Metropolitana',
    sobre:
      'Em Lagoa Santa atendemos casas, condomínios e sítios, muitos abastecidos por poço. Vendemos e consertamos bombas submersas, bombas de piscina e pressurizadores.',
    vizinhos: ['Vespasiano', 'Confins', 'Pedro Leopoldo', 'Pampulha'],
  },
  {
    slug: 'sabara',
    nome: 'Sabará',
    regiao: 'Região Metropolitana',
    sobre:
      'Em Sabará atendemos casas e sobrados, muitos em ruas de ladeira que dependem de bomba para encher a caixa d’água. Vendemos, instalamos e consertamos bombas residenciais.',
    vizinhos: ['General Carneiro', 'Santa Luzia', 'Caeté', 'Belo Horizonte'],
  },
  {
    slug: 'santa-luzia',
    nome: 'Santa Luzia',
    regiao: 'Região Metropolitana',
    sobre:
      'Em Santa Luzia atendemos casas, condomínios e comércio com venda, instalação e conserto de bombas d’água e pressurizadores.',
    vizinhos: ['São Benedito', 'Sabará', 'Vespasiano', 'Venda Nova'],
  },
];

export function bairroPath(b: Bairro) {
  return `/bombas-em-${b.slug}/`;
}

export function bairrosPorRegiao() {
  return ordemRegioes
    .map((regiao) => ({ regiao, bairros: bairros.filter((b) => b.regiao === regiao) }))
    .filter((g) => g.bairros.length > 0);
}

export function nomeCompleto(b: Bairro) {
  return b.regiao === 'Região Metropolitana' ? b.nome : `${b.nome}, BH`;
}
