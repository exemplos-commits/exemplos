# 🎪 Era Uma Vez — Casa de Festas

Site institucional completo, moderno e responsivo para uma casa de festas infantil.
Construído em **HTML5, CSS3 e JavaScript puro (ES6+)**, sem frameworks e sem
dependências de build. É só abrir no navegador.

> 🧪 **Projeto de demonstração.** O nome da empresa, o endereço, os telefones, o
> e-mail e o mapa são **dados fictícios (exemplo)**, marcados com a etiqueta
> `exemplo` ao longo do site. Substitua-os pelas informações reais antes de
> publicar (veja "Personalização rápida" abaixo).

> **Conceito visual:** um livro de contos. Cada festa começa com um _"era uma vez"_.
> Céu estrelado em tom ameixa para a sofisticação, coral e dourado para a alegria,
> molduras em arco e estrelinhas douradas como assinatura da marca.

---

## 🚀 Como usar

1. Abra a pasta no **VS Code**.
2. Para ver o site, use a extensão **Live Server** (recomendado) ou abra o
   `index.html` diretamente no navegador.

> ⚠️ **Importante:** o JavaScript usa **ES Modules** (`<script type="module">`).
> Por segurança, os navegadores bloqueiam módulos abertos via `file://`.
> Sirva o projeto por um servidor local. Opções rápidas:
> ```bash
> # Python
> python3 -m http.server 8000
> # ou Node
> npx serve .
> ```
> Depois acesse `http://localhost:8000`.

---

## 📁 Estrutura de pastas

```
/
├── index.html                 # Home
├── sobre.html                 # Sobre / história / equipe
├── servicos.html              # Serviços e pacotes
├── galeria.html               # Galeria com filtros + lightbox
├── orcamento.html             # Formulário de orçamento
├── contato.html               # Contato + mapa
├── faq.html                   # Perguntas frequentes
├── obrigado.html              # Página pós-envio do formulário
├── 404.html                   # Página de erro personalizada
├── politica-de-privacidade.html
├── termos-de-uso.html
├── robots.txt
├── sitemap.xml
├── manifest.json              # PWA
├── favicon.ico / favicon.svg
├── README.md
└── assets/
    ├── css/
    │   ├── variables.css      # Tokens (cores, tipografia, espaçamento)
    │   ├── reset.css          # Normalização
    │   ├── style.css          # Layout, header, hero, rodapé
    │   ├── components.css      # Botões, cards, forms, FAQ, galeria…
    │   ├── animations.css      # Keyframes e scroll reveal
    │   ├── pages.css          # Estilos específicos de páginas
    │   └── responsive.css     # Breakpoints (mobile → 4K)
    ├── js/
    │   ├── utils.js           # Funções auxiliares + dados de contato
    │   ├── theme.js           # Modo claro / escuro
    │   ├── menu.js            # Header sticky + menu mobile
    │   ├── animations.js       # Reveal, contadores, parallax, lazy, preloader
    │   ├── gallery.js         # Filtros, "carregar mais", lightbox
    │   ├── carousel.js         # Carrossel de depoimentos
    │   ├── faq.js             # Acordeão
    │   ├── form.js            # Validação, máscaras, antispam
    │   ├── cookies.js         # Banner LGPD
    │   └── main.js            # Ponto de entrada (importa tudo)
    ├── images/                # logo, banner, galeria, eventos, etc.
    └── fonts/                 # (reservado p/ auto-hospedar as fontes)
```

---

## ✨ Recursos incluídos

- **Design premium** com glassmorphism, gradientes, cantos arredondados e micro-animações.
- **Modo escuro** ("modo noite de festa") com memória de preferência.
- **Header transparente** que vira vidro fosco ao rolar.
- **Menu mobile** off-canvas acessível.
- **Contadores animados**, **scroll reveal**, **parallax leve** e **preloader**.
- **Galeria** com filtros por categoria, "carregar mais" e **lightbox** com teclado.
- **Carrossel de depoimentos** com autoplay, swipe e indicadores.
- **FAQ** em acordeão acessível.
- **Formulário de orçamento** com validação completa, máscaras, feedback em tempo
  real, sanitização e proteção antispam (honeypot + tempo mínimo).
- **Banner de cookies (LGPD)** com carregamento condicional de métricas.
- **Botões flutuantes** de WhatsApp, ligação e voltar ao topo.
- **SEO completo**: meta tags, Open Graph, Twitter Card, canonical, JSON-LD,
  `robots.txt` e `sitemap.xml`.
- **Acessibilidade**: navegação por teclado, foco visível, ARIA, `prefers-reduced-motion`.
- **Responsivo** de celular a TV 4K e monitores ultrawide.

---

## 🔧 Personalização rápida

| O quê | Onde |
|------|------|
| Cores e fontes | `assets/css/variables.css` |
| Telefone / WhatsApp / e-mail | `assets/js/utils.js` → objeto `CONTACT` |
| Textos e seções | arquivos `.html` correspondentes |
| Imagens | substitua os arquivos em `assets/images/` mantendo os nomes |
| Endereço do mapa | `contato.html` (parâmetro do iframe do Google Maps) |

### Imagens
As imagens atuais são **ilustrações SVG de placeholder** na identidade da marca,
para o site funcionar 100% offline. Basta substituí-las por fotos reais (mesmos
caminhos/nomes) para publicar.

### Fontes
As fontes (**Poppins**, **Nunito** e **Fraunces**) carregam via Google Fonts.
Para auto-hospedar, baixe os arquivos em `assets/fonts/` e troque o `<link>` do
`<head>` por `@font-face`.

---

## 🔌 Integrações futuras (já preparadas)

- **Envio do formulário:** em `assets/js/form.js` há o ponto marcado para plugar
  um backend (`fetch('/api/orcamento', …)`). Enquanto não houver, o envio é
  simulado e o usuário é levado à página de agradecimento, com atalho de WhatsApp
  já preenchido com os dados.
- **Google Analytics / Meta Pixel:** em `assets/js/cookies.js`, dentro de
  `loadAnalytics()`. Os scripts só são carregados **após o consentimento** do usuário.

---

## 📊 Performance & boas práticas

- CSS e JS organizados, modulares e comentados.
- `loading="lazy"` nas imagens e lazy-load com fallback via `IntersectionObserver`.
- `preconnect` para as fontes e SVGs leves.
- Sem bibliotecas externas.

Feito com ♥ e muita festa.
