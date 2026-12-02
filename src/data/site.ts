// Dados centrais da empresa. Altere aqui e o site inteiro é atualizado.
import { SITE_URL } from './dominio.mjs';

// WhatsApp e telefone da empresa. Formato: 55 + DDD + número, só dígitos.
const PHONE_DIGITS = '5531999831021';

export const site = {
  name: 'Universo das Bombas',
  url: SITE_URL,
  city: 'Belo Horizonte',
  cityShort: 'BH',
  state: 'MG',
  phoneDigits: PHONE_DIGITS,
  // Exibição: (31) 90000-0000
  phoneDisplay: `(${PHONE_DIGITS.slice(2, 4)}) ${PHONE_DIGITS.slice(4, 9)}-${PHONE_DIGITS.slice(9)}`,
  tel: `tel:+${PHONE_DIGITS}`,
  // Telefone fixo da loja (aparece na fachada)
  fixoDisplay: '(31) 3272-3865',
  fixoTel: 'tel:+553132723865',
  // Marcas que aparecem como "revendedor autorizado" na fachada
  marcasAutorizadas: ['Schneider', 'Dancor'],
  description:
    'Venda, instalação e conserto de bombas d’água em Belo Horizonte e região. Bombas para caixa d’água, prédios, poço e piscina, rebobinamento de motor e plantão 24 horas.',
};

export const DEFAULT_WHATSAPP_MESSAGE = 'Olá! Vim pelo site da Universo das Bombas e gostaria de atendimento.';

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://api.whatsapp.com/send?phone=${site.phoneDigits}&text=${encodeURIComponent(message)}`;
}

// Google Tag Manager. Deixe vazio até o cliente mandar o ID (GTM-XXXXXXX).
// Conversões a configurar no GTM: clique em links api.whatsapp.com e em links tel:.
export const gtmId = '';

// Loja online do cliente (site de vendas). O botão "Quero comprar uma bomba" leva para cá.
export const lojaUrl = 'https://universodasbombas.com.br/';
