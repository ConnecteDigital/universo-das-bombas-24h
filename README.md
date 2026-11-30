# Universo das Bombas · site

Site de venda, instalação e conserto de bombas d’água em Belo Horizonte, focado em pesquisa no Google (SEO local e Google Ads).
Feito com [Astro](https://astro.build): gera páginas estáticas, rápidas, publicadas na Vercel.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| WhatsApp/telefone, nome, ID do Google Tag Manager | `src/data/site.ts` |
| Domínio do site | `src/data/dominio.mjs` e `public/robots.txt` |
| Bombas à venda (textos, especificações, FAQ) | `src/data/produtos.ts` |
| Serviços (textos, FAQ, SEO) | `src/data/servicos.ts` |
| Bairros e cidades atendidas | `src/data/bairros.ts` |
| Fotos de antes e depois | `src/assets/obras/` + `src/data/obras.ts` |
| Fotos de produtos e serviços | `fotos/<slug>/` (ver `fotos/README.md`) |
| Posts de dicas | `src/content/blog/*.md` |
| Cores e visual | `src/styles/global.css` |

## Páginas geradas

- `/bombas/<slug>/`: uma por tipo de bomba à venda
- `/servicos/<slug>/`: uma por serviço
- `/bombas-em-<slug>/`: uma por bairro ou cidade atendida
- `/condominios/`: página para síndicos e empresas
- `/blog/<arquivo>/`: dicas
- O sitemap é gerado automaticamente.

## Rastreamento

Preencha `gtmId` em `src/data/site.ts`. No GTM, as conversões são os cliques em links `api.whatsapp.com` e `tel:`.
