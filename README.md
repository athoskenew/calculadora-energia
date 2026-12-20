# Calculadora de Consumo de Energia Doméstica (kWh e R$)

Microproduto web gratuito, Mobile First e sem dependências externas criado pela Equipe Magnética.

## Recursos do MVP
- 16 presets de eletrodomésticos comuns no Brasil (ar-condicionado, chuveiro, geladeira, ventilador, air fryer, etc.).
- Cálculo instantâneo em kWh e R$ por dia, mês e ano com tarifa editável e seletor de Bandeira Tarifária ANEEL.
- Comparador de múltiplos aparelhos ("Lista da Casa") com percentual visual de cada item.
- Link compartilhável por query string (`?n=&w=&h=&d=&t=&b=`).
- SEO completo (`robots.txt`, `sitemap.xml`, Open Graph, JSON-LD `WebApplication` e `FAQPage`).

## Deploy
Arquivos estáticos publicados em `/var/www/calculadora-energia` via Nginx (`https://energia.191-252-92-53.sslip.io/`).
