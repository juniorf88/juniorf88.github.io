# 💻 Portfólio Pessoal — Junior Ferreira.DEV

[![Website](https://img.shields.io/badge/Live-juniorferreira.dev.br-10b981?style=for-the-badge&logo=vercel&logoColor=white)](https://juniorferreira.dev.br)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-0f172a?style=for-the-badge&logo=github&logoColor=white)](https://github.com/juniorf88/juniorf88.github.io)

Repositório oficial do meu portfólio pessoal hospedado em **[juniorferreira.dev.br](https://juniorferreira.dev.br)**, desenvolvido com foco em performance, código limpo, design responsivo e micro-interações modernas.

---

## ✨ Funcionalidades

- **Tema Claro como Padrão + Dark Mode:** Inicia no tema claro (*Light Mode*) com alternância instantânea para o modo escuro, persistência via `localStorage` e prevenção de piscada no carregamento (*Anti-Flash*).
- **Identidade Visual & Favicon SVG:** Logo **`Junior Ferreira.DEV`** e ícone vetorial exclusivo (`JF.DEV`) embutido diretamente em SVG na aba do navegador.
- **Efeito Spotlight Interativo:** Cards com iluminação radial que acompanham o movimento do cursor.
- **Janela de Código Interativa:** Alternância dinâmica entre trechos em **TypeScript** (`developer.ts`) e **Swift** (`Profile.swift`).
- **Bento Grid (Sobre Mim):** Apresentação estruturada da formação acadêmica (ADS, MBA em Ciência de Dados & IA e Pós em BI & Big Data) e pilares de atuação.
- **Filtro Dinâmico de Tech Stack:** Filtragem instantânea por categorias (*Todos*, *Backend & Dados*, *Mobile & Web*, *DevOps & Tools*).
- **Navegação Inteligente:** Destaque automático da seção ativa na navbar (*ScrollSpy*), botão flutuante para voltar ao topo (*Back to Top*) e revelação progressiva dos elementos via `IntersectionObserver`.
- **Cópia Rápida de E-mail:** Botão de cópia com feedback visual (*Toast notification*).

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico** — Estruturação acessível, favicon SVG inline e otimização para SEO.
- **CSS3 Moderno** — Variáveis nativas (`Custom Properties`), CSS Grid, Flexbox, Glassmorphism e transições suaves.
- **JavaScript (ES6+)** — Manipulação de DOM modular e sem dependências externas.
- **Phosphor Icons** & **Google Fonts** (*Plus Jakarta Sans*, *Inter* e *JetBrains Mono*).

---

## 📂 Estrutura do Projeto

```text
juniorf88.github.io/
├── index.html      # Estrutura semântica, favicon SVG e conteúdo das seções
├── style.css       # Estilização, temas (light/dark), Bento Grid e responsividade
├── script.js       # Lógica de tema, filtros, spotlight, ScrollSpy, toast e back-to-top
├── CNAME           # Configuração do domínio personalizado (juniorferreira.dev.br)
└── README.md       # Documentação do repositório
