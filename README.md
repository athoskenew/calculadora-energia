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

## Interface 2.0

Site estático, sem build: o que está no repositório é o que vai para `/var/www/calculadora-energia`.

- `cetrel/cetrel.js`: Cetrel Components 0.22.0, só os componentes usados aqui (botão, campos, data, segmentado, sanfona, diálogo, aviso, selo, progresso, ícone, tema). `cetrel/tokens.css` é a cópia dos tokens da mesma versão.
- `kit.css` e `kit.js`: visual e comportamento comuns às 11 ferramentas. São iguais em todos os repositórios; ao mudar um, copie para os outros. A cor da ferramenta vem de `<html data-kit="...">`.
- `app.js`: cálculo e ligação com a página.
- `visual.js`: figura que redesenha a cada resultado (evento `kit:calc`).
- `app.css`: só o que esta ferramenta tem de próprio.

Ao publicar uma mudança, troque o `?v=` dos arquivos no `<head>` para o navegador buscar a versão nova.
Um `ct-field` criado por `innerHTML` só aceita `.value` depois de entrar na página.
