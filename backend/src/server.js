const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

const acoesRoutes = require('./routes/acoes');
const cotacoesRoutes = require('./routes/cotacoes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

// Conectar à base de dados
connectDB();

// Rotas
app.use('/api/acoes', acoesRoutes);
app.use('/api/cotacao', cotacoesRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor a correr em http://localhost:${PORT}`);
  console.log(`📊 API disponível em http://localhost:${PORT}/api/acoes`);
});

module.exports = app;
