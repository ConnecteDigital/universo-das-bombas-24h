// Serviços de assistência técnica. Cada um vira a página /servicos/<slug>/.
import type { IconName } from './icons';

export interface Faq {
  q: string;
  a: string;
}

export interface Servico {
  slug: string;
  nome: string;
  // Palavra-chave principal da página (usada no H1 e no title)
  keyword: string;
  resumo: string;
  metaDescription: string;
  icon: IconName;
  intro: string[];
  sinais: string[];
  comoFazemos: string[];
  faq: Faq[];
}

export const servicos: Servico[] = [
  {
    slug: 'conserto-de-bomba-dagua',
    nome: 'Conserto de bomba d’água',
    keyword: 'Conserto de bomba d’água 24 horas em BH',
    resumo: 'Bomba que não liga, faz barulho, vaza ou não puxa água. Consertamos as principais marcas.',
    metaDescription:
      'Conserto de bomba d’água 24 horas em Belo Horizonte. Bomba que não liga, faz barulho ou vaza? Atendemos casas, prédios e empresas. Chame no WhatsApp.',
    icon: 'tool',
    intro: [
      'Bomba parada significa caixa d’água vazia, e isso não espera o horário comercial. A Universo das Bombas atende 24 horas, inclusive fins de semana e feriados, em Belo Horizonte e região metropolitana.',
      'O técnico faz o diagnóstico no local e explica o que aconteceu: muitas vezes o problema está no capacitor, no selo mecânico, nos rolamentos ou no rotor, peças que podem ser trocadas sem comprar uma bomba nova.',
    ],
    sinais: [
      'A bomba liga mas não puxa água',
      'O motor faz zumbido e não gira',
      'Barulho alto, ronco ou vibração diferente do normal',
      'Vazamento de água pelo eixo da bomba',
      'O disjuntor desarma quando a bomba liga',
      'A bomba esquenta demais ou desliga sozinha',
    ],
    comoFazemos: [
      'Avaliamos a bomba, a parte elétrica e a tubulação no local',
      'Explicamos o defeito e se vale consertar ou trocar',
      'Fazemos o reparo no local ou levamos para a oficina',
      'Testamos a bomba funcionando com você',
    ],
    faq: [
      {
        q: 'Vale a pena consertar ou é melhor comprar bomba nova?',
        a: 'Depende do defeito e da idade da bomba. Troca de capacitor, selo ou rolamento costuma compensar. Quando o conserto fica perto do preço de uma nova, avisamos e indicamos o modelo certo para trocar.',
      },
      {
        q: 'Vocês consertam bomba de qualquer marca?',
        a: 'Consertamos as principais marcas de bombas d’água vendidas no Brasil, residenciais e prediais.',
      },
      {
        q: 'Atendem de madrugada e no fim de semana?',
        a: 'Sim. O plantão funciona 24 horas, todos os dias, inclusive feriados.',
      },
    ],
  },
  {
    slug: 'rebobinamento-de-motor',
    nome: 'Rebobinamento de motor',
    keyword: 'Rebobinamento de motor de bomba em BH',
    resumo: 'Motor queimado recuperado na nossa oficina, com teste antes da entrega.',
    metaDescription:
      'Rebobinamento de motor de bomba d’água em Belo Horizonte. Motor queimado recuperado em oficina, monofásico e trifásico. Peça orçamento pelo WhatsApp.',
    icon: 'coil',
    intro: [
      'Quando o motor da bomba queima, nem sempre é preciso trocar a bomba inteira. O rebobinamento substitui o enrolamento de cobre do motor e devolve a bomba ao funcionamento.',
      'Fazemos o rebobinamento de motores monofásicos e trifásicos de bombas residenciais e prediais, e testamos o motor antes de reinstalar.',
    ],
    sinais: [
      'Cheiro de queimado vindo do motor',
      'O motor não gira e o disjuntor desarma',
      'O motor esquenta muito em pouco tempo de uso',
      'A bomba ficou sem água e trabalhou a seco',
    ],
    comoFazemos: [
      'Retiramos a bomba e levamos o motor para a oficina',
      'Medimos o enrolamento e confirmamos o defeito',
      'Fazemos o rebobinamento e trocamos rolamentos se necessário',
      'Testamos o motor e reinstalamos a bomba',
    ],
    faq: [
      {
        q: 'Rebobinar o motor compensa?',
        a: 'Em motores de maior potência e em bombas prediais, geralmente compensa bastante em relação a uma bomba nova. Em bombas pequenas, comparamos os dois valores e você decide.',
      },
      {
        q: 'O prédio fica sem água enquanto o motor está na oficina?',
        a: 'Se o prédio tem bomba reserva, ela assume. Se não tem, podemos instalar uma bomba provisória ou indicar a troca.',
      },
    ],
  },
  {
    slug: 'instalacao-de-bomba',
    nome: 'Instalação e troca de bomba',
    keyword: 'Instalação de bomba d’água em BH',
    resumo: 'Bomba nova instalada com tubulação, registros, válvula de retenção e parte elétrica.',
    metaDescription:
      'Instalação e troca de bomba d’água em Belo Horizonte: casas, prédios, poço e piscina. Tubulação, registros e ligação elétrica. Atendimento 24h.',
    icon: 'pipe',
    intro: [
      'Uma bomba boa mal instalada dura pouco. Sucção com ar, falta de válvula de retenção ou fiação fraca fazem a bomba trabalhar forçada e queimar antes do tempo.',
      'Instalamos bombas novas ou trocamos a bomba antiga, refazendo a tubulação, os registros e a ligação elétrica quando necessário, e deixamos a casa de bombas organizada.',
    ],
    sinais: [
      'Bomba antiga queimada ou sem conserto',
      'Casa de bombas com vazamentos e tubulação improvisada',
      'Obra nova que precisa de sistema de bombeamento',
      'Troca de bomba por um modelo mais adequado',
    ],
    comoFazemos: [
      'Avaliamos o local e indicamos a bomba certa',
      'Montamos a base, a sucção e o recalque',
      'Instalamos registros, válvula de retenção e ligação elétrica',
      'Ligamos e testamos todo o sistema com você',
    ],
    faq: [
      {
        q: 'Vocês instalam bomba comprada em outro lugar?',
        a: 'Sim. Instalamos a bomba que você já comprou, e avisamos antes se o modelo não for adequado ao local.',
      },
    ],
  },
  {
    slug: 'quadro-de-comando',
    nome: 'Quadro de comando',
    keyword: 'Quadro de comando para bomba em BH',
    resumo: 'Automação com boia elétrica, revezamento entre bombas e proteção do motor.',
    metaDescription:
      'Quadro de comando para bombas em Belo Horizonte: boia elétrica, revezamento automático e proteção do motor. Instalação e manutenção em prédios e casas.',
    icon: 'panel',
    intro: [
      'O quadro de comando liga e desliga a bomba sozinho de acordo com o nível das caixas e protege o motor contra falta de água, falta de fase e sobrecarga.',
      'Em prédios com duas bombas, o quadro faz o revezamento automático: cada dia uma bomba trabalha, o desgaste é dividido e, se uma falhar, a outra assume.',
    ],
    sinais: [
      'A bomba não desliga e a caixa transborda',
      'A bomba não liga quando a caixa esvazia',
      'Uma das bombas do prédio nunca é usada',
      'Motor queimando com frequência',
    ],
    comoFazemos: [
      'Avaliamos as bombas, as boias e a parte elétrica',
      'Instalamos ou reformamos o quadro de comando',
      'Ajustamos boias e proteções',
      'Testamos o liga e desliga automático',
    ],
    faq: [
      {
        q: 'Preciso de quadro de comando em casa?',
        a: 'Em casas com uma bomba simples, uma boia elétrica costuma bastar. O quadro é indicado para prédios, poços e sistemas com mais de uma bomba.',
      },
    ],
  },
  {
    slug: 'manutencao-de-bombas-em-condominios',
    nome: 'Manutenção em condomínios',
    keyword: 'Manutenção de bombas em condomínios em BH',
    resumo: 'Visitas programadas, relatório para o síndico e prioridade no atendimento de emergência.',
    metaDescription:
      'Manutenção preventiva de bombas d’água em condomínios de Belo Horizonte. Visitas programadas, relatório para o síndico e plantão 24h.',
    icon: 'calendar',
    intro: [
      'A maioria das bombas para por falta de manutenção: rolamento gasto, selo vazando ou boia travada que ninguém viu a tempo. Com visitas programadas, esses problemas são resolvidos antes de o prédio ficar sem água.',
      'Fazemos a manutenção preventiva das bombas de recalque, drenagem, piscina e poço do condomínio e entregamos ao síndico um relatório de cada visita.',
    ],
    sinais: [
      'Bombas que nunca passaram por revisão',
      'Paradas frequentes e chamados de emergência',
      'Conta de energia alta na casa de bombas',
      'Necessidade de comprovar a manutenção para a assembleia',
    ],
    comoFazemos: [
      'Vistoria inicial de todas as bombas do condomínio',
      'Plano de visitas mensais ou trimestrais',
      'Checklist técnico com medições a cada visita',
      'Relatório com fotos para o síndico',
    ],
    faq: [
      {
        q: 'Qual a frequência ideal de manutenção?',
        a: 'Para bombas de recalque de prédios, o mais comum é visita mensal ou trimestral, conforme o tamanho do condomínio e a idade das bombas.',
      },
      {
        q: 'Atendem condomínios fora de BH?',
        a: 'Sim, atendemos condomínios em Belo Horizonte e na região metropolitana, como Nova Lima, Contagem e Betim.',
      },
    ],
  },
  {
    slug: 'conserto-de-bomba-de-poco',
    nome: 'Conserto de bomba de poço',
    keyword: 'Conserto de bomba submersa de poço em BH',
    resumo: 'Retirada, conserto e reinstalação de bomba submersa de poço artesiano.',
    metaDescription:
      'Conserto de bomba submersa de poço artesiano em BH e região. Retirada da bomba, diagnóstico, conserto ou troca e reinstalação.',
    icon: 'well',
    intro: [
      'Bomba de poço que parou exige retirada cuidadosa de dentro do poço, com a tubulação e o cabo. Temos equipe e equipamento para fazer a retirada e a reinstalação com segurança.',
      'Depois do diagnóstico, indicamos se a bomba tem conserto ou se é melhor trocar, e revisamos o quadro de comando para evitar que o problema se repita.',
    ],
    sinais: [
      'O poço não manda água para a caixa',
      'Água saindo com areia ou barro',
      'Disjuntor desarmando ao ligar a bomba',
      'Vazão menor do que antes',
    ],
    comoFazemos: [
      'Testamos a parte elétrica e o quadro na superfície',
      'Retiramos a bomba do poço',
      'Consertamos ou trocamos a bomba e o cabo se necessário',
      'Reinstalamos e testamos a vazão',
    ],
    faq: [
      {
        q: 'Quanto tempo leva para tirar a bomba do poço?',
        a: 'Depende da profundidade e do tipo de tubulação. Na maioria dos poços residenciais, a retirada é feita no mesmo dia.',
      },
    ],
  },
];

export function getServico(slug: string) {
  return servicos.find((s) => s.slug === slug);
}
