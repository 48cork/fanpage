# Guia de Instalação - FanPage Fullstack

## 📋 Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

## 🚀 Instalação Rápida

1. **Instalar dependências:**
```bash
npm install
```

2. **Executar em desenvolvimento:**
```bash
npm run dev
```

Isso iniciará:
- Frontend na porta **3000** (http://localhost:3000)
- Backend na porta **3001** (http://localhost:3001)

## 📁 Estrutura Criada

```
FanPage/
├── src/                    # Frontend React
│   ├── components/        # Componentes React
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Gallery.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── lib/               # Utilitários
│   │   ├── i18n.ts       # Sistema de tradução
│   │   ├── api.ts        # Cliente API
│   │   └── utils.ts      # Funções utilitárias
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── server/                # Backend Express
│   ├── db/               # Database
│   │   ├── schema.ts     # Schema Drizzle
│   │   └── index.ts      # Configuração DB
│   ├── routes/           # Rotas API
│   │   └── contact.ts
│   └── index.ts          # Servidor Express
├── shared/                # Código compartilhado
│   └── schemas.ts        # Schemas Zod
├── 394.jpg               # Imagem principal
└── package.json
```

## 🎯 Funcionalidades

✅ **Frontend React + Vite**
- Componentes modulares e reutilizáveis
- Tailwind CSS para estilização
- Sistema de tradução bilíngue (PT/EN)
- Design responsivo

✅ **Backend Node.js + Express**
- API RESTful
- Validação com Zod
- Banco de dados SQLite com Drizzle ORM
- TypeScript para type-safety

✅ **Features**
- Formulário de contato funcional
- Galeria de fotos com modal
- Navegação suave entre seções
- Menu mobile responsivo
- Troca de idioma em tempo real

## 🔧 Scripts Disponíveis

- `npm run dev` - Executa frontend e backend simultaneamente
- `npm run dev:frontend` - Apenas frontend
- `npm run dev:backend` - Apenas backend
- `npm run build` - Build de produção
- `npm run build:frontend` - Build apenas do frontend
- `npm run build:backend` - Build apenas do backend

## 📝 Notas

- O banco de dados SQLite será criado automaticamente na primeira execução
- As traduções são salvas no localStorage do navegador
- A imagem `394.jpg` é usada como elemento central em todas as seções

## 🌐 URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/api/health
