
# 📋 Sistema de Ordem de Serviço (OS)

Este projeto consiste em um **protótipo completo para criação e manutenção de Ordens de Serviço (OS)**,
desenvolvido como **desafio técnico**, contemplando autenticação, checklist de atividades, upload de fotos
e execução via Docker.

---

## 🚀 Tecnologias Utilizadas

### Backend
- Node.js 18 LTS
- TypeScript
- Express
- Prisma ORM
- PostgreSQL
- JWT
- Multer
- Docker

### Frontend
- React 18
- TypeScript
- Vite
- React Router DOM
- Context API
- Axios
- Docker

---

## 🧱 Arquitetura e Padrões
- Clean Architecture
- Repository Pattern
- Service Layer
- Separação de responsabilidades
- Código escalável e desacoplado

---

## 🔐 Funcionalidades
- Autenticação com JWT
- Criação de Ordem de Serviço
- Checklist de atividades
- Upload de foto
- Proteção de rotas
- Execução unificada via Docker

---

## 🐳 Execução com Docker

```bash
docker-compose up --build
docker-compose exec backend npm run db:seed
```

Frontend: http://localhost:3000  
Backend: http://localhost:3333

---

## ▶️ Execução Manual

### Backend
```bash
cd backend
npm install
npx prisma migrate dev
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## 👨‍💻 Autor
Michel Vander
