# Ouro Fino Afiacao

Atue como um Especialista em Web Design, UX/UI e Copywriting focado em conversão para negócios locais. Crie uma Landing Page institucional modelo para uma oficina de afiação para manicures, pedicures e podólogos.

### DIRETRIZES GERAIS E IDENTIDADE VISUAL
- **Objetivo Principal:** Direcionar o visitante para a ficha do Google (rotas/GPS) ou para o WhatsApp da oficina, visando levar os instrumentos ao atendimento presencial.
- **Identidade Visual (10+ anos da marca):** 
  - Fundo principal: Preto ou variação próxima (ex.: #0A0A0C / #111114), com variações sutis entre seções para dar profundidade sem perder a identidade.
  - Cor primária: Dourado ou variação próxima (ex.: #D4AF37 / #E5C158), usada em destaques, bordas, títulos/detalhes selecionados e botões principais, sempre garantindo alto contraste e boa legibilidade.
  - Botões de ação: Padronize os dois CTAs principais (Ficha do Google / Rota GPS e WhatsApp) com rótulos claros e hierarquia visual consistente.
- **Largura e Container:** Em seções indicadas como ocupando até 75% da tela em desktop, use um container centralizado limitando a largura a cerca de 75% da viewport (com limite máximo confortável em telas muito grandes, ex.: max-w-[75vw] ou max-w-6xl bem centralizado) e distribua as colunas internas proporcionalmente.
- **Carrosséis no Mobile:** Onde houver carrossel/slider no mobile, inclua transição automática a cada 5 segundos, indicadores visuais claros de que é um carrossel (dots/paginação) e pausa temporária quando o usuário interagir/tocar, permitindo que todos os itens sejam percebidos e lidos.

---

### ESTRUTURA DAS SEÇÕES (DESKTOP E MOBILE)

**1. Header**
- Menu de navegação (`<nav>`) centralizado com links clicáveis para as seções da página.
- À direita, dois botões em destaque: o primeiro para a ficha do Google (rota GPS) e o segundo para o WhatsApp.

**2. Seção 1 — Hero**
- **Desktop:** Ocupando até 75% da tela (container centralizado), com duas colunas:
  - **Esquerda:** Imagem de capa da oficina/serviço.
  - **Direita:**
    - `h3` em uma linha com frase de efeito ligada aos benefícios do serviço.
    - `h1` em uma ou duas linhas abaixo do `h3`, trazendo a super-promessa do serviço.
    - `h2` em até 3 linhas abaixo do `h1`, explicando melhor a super-promessa.
    - Logo abaixo do `h2`, na mesma linha: botão para WhatsApp à esquerda e botão para a ficha do Google (rota GPS) à direita.
    - Na linha abaixo dos botões: três bullet-points/cards alinhados com diferenciais-modelo (ex.: "Atendimento especializado", "Afiador credenciado", "Afiando desde 2005").
- **Mobile:**
  - Imagem à esquerda oculta.
  - `h3`, `h1`, `h2` e os dois botões seguem a mesma ordem do desktop.
  - Os três bullet-points/cards viram um carrossel com swipe automático a cada 5 segundos e indicadores visuais.

**3. Seção 2 — Comparativo (Alicate sem afiação vs. Novo vs. Afiado pelo afiador)**
- Comparativo entre: (1) alicate usado/sem afiação, (2) alicate novo e (3) alicate afiado pelo afiador.
- **Desktop:** Três torres/cards lado a lado. A torre "Afiado pelo afiador" tem destaque visual e a torre inteira é clicável para a ficha do Google, contendo também um botão/CTA visível dentro dela.
- **Mobile:** Carrossel/slider com swipe automático a cada 5 segundos. Nessa visualização mobile, apenas o botão/CTA interno da torre de destaque é clicável (evitando cliques acidentais durante o deslize do carrossel).

**4. Seção 3 — Etapas da Afiação**
- **Desktop:** Timeline expondo todas as etapas de uma afiação (ex.: avaliação, alinhamento, afiação, acabamento, teste de corte — em formato de texto-modelo editável).
- **Mobile:** Carrossel/slider com swipe automático a cada 5 segundos contendo as mesmas etapas do desktop.

**5. Seção 4 — Sobre o Afiador**
- **Desktop:** Ocupando até 75% da seção. Coluna com foto do afiador ou da oficina (com efeito visual simples de destaque) e um balão/badge apontando "Desde 2005"; na coluna de texto ao lado, `h2` apresentando o afiador, até 3 parágrafos sobre história, propósito e autoridade, abaixo um `h4` com frase marcante dita pelo afiador, e os dois botões da hero (ficha do Google à esquerda e WhatsApp à direita). Logo abaixo, galeria de certificações onde cada card é clicável e amplia a imagem (ex.: modal/lightbox).
- **Mobile:** Foto reduzida a uma miniatura sem cortes ao lado do `h2`; parágrafos posicionados abaixo da imagem e do `h2`; galeria de certificações em carrossel/slider com swipe automático a cada 5 segundos (mantendo o clique para ampliar). Demais elementos seguem a ordem proposta.

**6. Seção 5 — Cards de Benefícios**
- Cards com título e descrição sobre benefícios de afiar as ferramentas com o especialista (ex.: controle de qualidade, saúde da profissional, vida útil prolongada, precisão no corte).
- **Desktop:** Cards estáticos.
- **Mobile:** Carrossel/slider com swipe automático a cada 5 segundos.

**7. Seção 6 — FAQ**
- Perguntas frequentes em formato accordion tanto no desktop quanto no mobile (com textos-modelo prontos para adaptação).

**8. Seção 7 — Footer**
- **Desktop:** Ocupando até 75% da largura horizontal da tela, dividido em colunas:
  - **Coluna 1:** Logo + título da oficina na primeira linha; mini-resumo em poucos caracteres abaixo; botão principal para a ficha do Google (rota) ao lado do botão principal para o WhatsApp; abaixo, botões/ícones para YouTube, Instagram e TikTok.
  - **Coluna 2:** Título "Localização" na primeira linha; endereço completo (rua, número, bairro, cidade, estado, CEP) na linha/espaço abaixo; horário de funcionamento no espaço final.
  - **Coluna 3:** Integração com Google Maps (mapa incorporado + link direto para o Google Maps / ficha do GBP da empresa).
- **Mobile:** Colunas empilhadas, ocultando a coluna/bloco de texto "Localização" e reduzindo o tamanho do mapa incorporado (mantendo o acesso direto ao mapa/ficha do Google).

### OBSERVAÇÕES DE IMPLEMENTAÇÃO
- Use placeholders realistas e comentários no código marcando onde personalizar textos, imagens, links do WhatsApp/Google e o embed do mapa na contratação.
- Garanta responsividade limpa e funcionamento fluido dos carrosséis (5s), accordions e ampliação das certificações.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://ouro-fino-afiacao.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d0c96d4e-2af2-4b3c-a21b-889d668a1524).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
