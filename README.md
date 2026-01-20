# FanPage - Fullstack Application

Uma fanpage moderna e responsiva construída com React + Vite, Tailwind CSS, Node.js + Express, TypeScript e Drizzle ORM.

## 🚀 Tecnologias

### Frontend
- **React 18** - Biblioteca UI
- **Vite** - Build tool rápida
- **Tailwind CSS** - Framework CSS utility-first
- **TypeScript** - Tipagem estática
- **Wouter** - Roteamento leve
- **Lucide React** - Ícones modernos

### Backend
- **Node.js + Express** - Servidor web
- **TypeScript** - Tipagem estática
- **Zod** - Validação de schemas
- **Drizzle ORM** - ORM moderno
- **Better SQLite3** - Banco de dados

### Features
- ✅ Design responsivo
- ✅ Modo escuro/claro (preparado)
- ✅ Bilíngue (Português/Inglês)
- ✅ Formulário de contato funcional
- ✅ API Type-Safe
- ✅ Validação com Zod
- ✅ Banco de dados SQLite

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento (frontend + backend)
npm run dev

# Ou executar separadamente:
npm run dev:frontend  # Frontend na porta 3000
npm run dev:backend   # Backend na porta 3001
```

## 🏗️ Estrutura do Projeto

```
fanpage-fullstack/
├── src/                    # Frontend React
│   ├── components/        # Componentes React
│   ├── lib/               # Utilitários e i18n
│   ├── App.tsx            # Componente principal
│   └── main.tsx           # Entry point
├── server/                # Backend Express
│   ├── db/                # Database schema e configuração
│   ├── routes/            # Rotas da API
│   └── index.ts           # Servidor Express
├── shared/                # Código compartilhado
│   └── schemas.ts         # Schemas Zod compartilhados
└── 394.jpg                # Imagem principal
```

## 🌐 Uso

1. **Frontend**: Acesse `http://localhost:3000`
2. **Backend API**: `http://localhost:3001/api`
3. **Health Check**: `http://localhost:3001/api/health`

## 📝 API Endpoints

### POST /api/contact
Envia um formulário de contato.

**Body:**
```json
{
  "name": "Nome",
  "email": "email@example.com",
  "subject": "Assunto",
  "message": "Mensagem"
}
```

### GET /api/contact
Lista todos os contatos salvos.

## 🎨 Personalização

- **Traduções**: Edite `src/lib/i18n.ts`
- **Estilos**: Modifique `tailwind.config.js` e `src/index.css`
- **Schema do Banco**: Edite `server/db/schema.ts`

## 📄 Licença

MIT
