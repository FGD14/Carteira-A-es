# 📈 Carteira de Ações - TP3

**TESP em Desenvolvimento WEB e Multimédia | Programação WEB II | 2025/26**

Aplicação de monitorização de carteira de ações com Angular, Node.js/Express e MongoDB.

---

## 🏗️ Arquitetura

```
portfolio-acoes/
├── backend/               # Node.js + Express + MongoDB
│   └── src/
│       ├── config/        # Conexão MongoDB
│       ├── models/        # Modelo Mongoose (Acao)
│       ├── controllers/   # Lógica de negócio
│       ├── routes/        # Rotas Express
│       ├── services/      # Serviço de cotações (API)
│       └── server.js      # Servidor principal
├── frontend/              # Angular 17 (Standalone)
│   └── src/app/
│       ├── components/    # PortfolioTableComponent
│       ├── services/      # PortfolioService (HTTP)
│       └── models/        # Interfaces TypeScript
├── carteira-exemplo.json  # Ficheiro JSON de exemplo para importar
└── README.md
```

---

## ⚙️ Pré-requisitos

- Node.js >= 18
- MongoDB (local ou MongoDB Atlas)
- Angular CLI: `npm install -g @angular/cli`

---

## 🚀 Instalação e Execução

### 1. Backend

```bash
cd backend
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Editar .env com as suas chaves de API e URI do MongoDB
```

**Ficheiro `.env`:**
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/portfolio_acoes
FINNHUB_API_KEY=sua_chave_aqui       # https://finnhub.io (gratuito)
ALPHA_VANTAGE_API_KEY=sua_chave_aqui # https://www.alphavantage.co (gratuito)
```

> **Nota:** Se não configurar uma API key, o sistema usa cotações simuladas para demonstração.

```bash
# Iniciar backend
npm start
# ou em modo desenvolvimento
npm run dev
```

O servidor fica disponível em: `http://localhost:3000`

### 2. Frontend

```bash
cd frontend
npm install
ng serve
```

A aplicação fica disponível em: `http://localhost:4200`

---

## 🔌 API REST - Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/acoes` | Listar carteira + cotações do dia |
| GET | `/api/acoes/:id` | Obter ação pelo ID |
| POST | `/api/acoes` | Adicionar nova ação |
| POST | `/api/acoes/import` | Importar ações de JSON |
| PUT | `/api/acoes/:id` | Atualizar ação |
| DELETE | `/api/acoes/:id` | Eliminar ação |
| GET | `/api/cotacao/:ticker` | Cotação de um ticker |
| GET | `/api/health` | Estado do servidor |

### Exemplo - Adicionar Ação (POST `/api/acoes`):
```json
{
  "ticker": "MSFT",
  "empresa": "Microsoft",
  "dataCompra": "2026-03-01",
  "quantidade": 20,
  "precoCompra": 320.00,
  "mercado": "NASDAQ"
}
```

### Exemplo - Importar JSON (POST `/api/acoes/import`):
```json
{
  "limparAntes": false,
  "acoes": [ ... ]
}
```

---

## 📊 Funcionalidades

- ✅ Tabela de carteira com cálculo automático de totais (linha a linha e global)
- ✅ Cotações em tempo real via API (Finnhub / Alpha Vantage)
- ✅ Variação colorida: 🟢 verde (positivo), 🔴 vermelho (negativo), ⚫ preto (nulo)
- ✅ Importar carteira a partir de ficheiro JSON
- ✅ Adicionar, editar e eliminar ações
- ✅ Persistência em MongoDB
- ✅ Auto-refresh das cotações a cada 60 segundos
- ✅ Design dark responsivo (estilo Bloomberg/trading)

---

## 🌐 APIs de Cotações Sugeridas

| API | Plano Gratuito | URL |
|-----|---------------|-----|
| Finnhub | 60 req/min | https://finnhub.io |
| Alpha Vantage | 25 req/dia | https://www.alphavantage.co |
| Marketstack | 100 req/mês | https://marketstack.com |

---

## 📁 Importar Carteira Exemplo

Use o ficheiro `carteira-exemplo.json` na raiz do projeto para testar a importação.

---

## 👥 Grupo de Trabalho

*(Preencher com os nomes dos elementos do grupo)*

---

**TP3 - Programação WEB II | 2025/26 | IPCA**
