# STEPZONE 👟

Loja virtual de tênis construída com Next.js 15, Tailwind CSS v4 e TypeScript.

![StepZone](https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&h=400&fit=crop&crop=center)

## 🚀 Tecnologias

- **Next.js 15** — Framework React com roteamento por pastas
- **React 19** — Biblioteca de interface
- **TypeScript** — Tipagem estática
- **Tailwind CSS v4** — Estilização por classes utilitárias
- **Context API** — Gerenciamento de estado global do carrinho

## 📦 Funcionalidades

- 🏠 **Home** — Hero animado, produtos em destaque e seção de vantagens
- 🛍️ **Catálogo** — Listagem com filtros por categoria e busca em tempo real
- 👟 **Detalhe do produto** — Foto, descrição, seleção de tamanho
- 🛒 **Carrinho** — Drawer lateral com persistência via localStorage
- 💳 **Checkout** — Formulário em 3 etapas (dados, pagamento, confirmação)
- 🔐 **Login/Cadastro** — Autenticação com alternância entre modos

## 🗂️ Estrutura do Projeto
src/
├── app/
│   ├── page.tsx          # Home
│   ├── layout.tsx        # Layout global
│   ├── product/
│   │   ├── page.tsx      # Catálogo
│   │   └── [id]/
│   │       └── page.tsx  # Detalhe do produto
│   ├── checkout/
│   │   └── page.tsx      # Checkout
│   └── login/
│       └── page.tsx      # Login/Cadastro
├── components/
│   ├── Header.tsx        # Cabeçalho com carrinho
│   ├── Footer.tsx        # Rodapé
│   ├── Hero.tsx          # Seção principal da home
│   ├── FeaturedProducts.tsx
│   └── CTA.tsx
├── context/
│   └── CartContext.tsx   # Estado global do carrinho
└── data/
└── products.ts       # Dados centralizados dos produtos

## ⚙️ Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/thiagorefatorandogit/-stepzone.git

# Entre na pasta
cd -stepzone

# Instale as dependências
npm install

# Rode o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:3000` no navegador.

## 📚 Conceitos aprendidos

- Roteamento por pastas no Next.js
- Rotas dinâmicas com `[id]`
- Componentes Client vs Server
- Context API para estado global
- Persistência com localStorage
- Tailwind CSS v4 com `@import "tailwindcss"`
- Otimização de imagens com `next/image`
- TypeScript com tipos customizados

## 🎨 Layout

O projeto utiliza um design dark premium com:
- Paleta de cores: preto `#0A0A0F` + gradiente pink/laranja `#FF2D6B → #FF6B2B`
- Tipografia bold e impactante
- Animações suaves com Tailwind
- Layout responsivo mobile-first

---

Desenvolvido por [Thiago](https://github.com/thiagorefatorandogit) 🚀

