const Acao = require('../models/Acao');
const { getCotacao } = require('../services/cotacaoService');

// GET /api/acoes - Listar todas as ações da carteira com cotações do dia
const getAcoes = async (req, res) => {
  try {
    const acoes = await Acao.find().sort({ dataCompra: 1 });

    // Buscar cotações em paralelo
    const cotacoesPromises = acoes.map(a => getCotacao(a.ticker));
    const cotacoes = await Promise.all(cotacoesPromises);

    let totalAquisicao = 0;
    let totalAtual = 0;

    const resultado = acoes.map((acao, idx) => {
      const cotacao = cotacoes[idx];
      const totalCompra = acao.quantidade * acao.precoCompra;
      const totalHoje = acao.quantidade * cotacao.precoAtual;

      totalAquisicao += totalCompra;
      totalAtual += totalHoje;

      // === CÁLCULO CORRIGIDO: Variação desde a data de compra ===
      const variacaoDesdeCompra = acao.precoCompra > 0 
        ? ((cotacao.precoAtual - acao.precoCompra) / acao.precoCompra) * 100 
        : 0;

      return {
        _id: acao._id,
        ticker: acao.ticker,
        empresa: acao.empresa,
        dataCompra: acao.dataCompra,
        quantidade: acao.quantidade,
        precoCompra: acao.precoCompra,
        mercado: acao.mercado,
        totalCompra: parseFloat(totalCompra.toFixed(2)),
        cotacaoAtual: cotacao.precoAtual,
        totalAtual: parseFloat(totalHoje.toFixed(2)),
        variacao: parseFloat(variacaoDesdeCompra.toFixed(2)),     // ← Variação desde compra
        fonte: cotacao.fonte
      };
    });

    const variacaoTotal = totalAquisicao > 0
      ? parseFloat((((totalAtual - totalAquisicao) / totalAquisicao) * 100).toFixed(2))
      : 0;

    res.json({
      acoes: resultado,
      totais: {
        totalAquisicao: parseFloat(totalAquisicao.toFixed(2)),
        totalAtual: parseFloat(totalAtual.toFixed(2)),
        variacaoTotal
      }
    });
  } catch (error) {
    console.error('Erro em getAcoes:', error);
    res.status(500).json({ message: 'Erro ao obter carteira', error: error.message });
  }
};

// GET /api/acoes/:id - Obter uma ação pelo ID
const getAcaoById = async (req, res) => {
  try {
    const acao = await Acao.findById(req.params.id);
    if (!acao) return res.status(404).json({ message: 'Ação não encontrada' });
    res.json(acao);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao obter ação', error: error.message });
  }
};

// POST /api/acoes - Adicionar uma ação
const createAcao = async (req, res) => {
  try {
    const { ticker, empresa, dataCompra, quantidade, precoCompra, mercado } = req.body;
    const novaAcao = new Acao({ ticker, empresa, dataCompra, quantidade, precoCompra, mercado });
    const acaoGuardada = await novaAcao.save();
    res.status(201).json(acaoGuardada);
  } catch (error) {
    res.status(400).json({ message: 'Erro ao criar ação', error: error.message });
  }
};

// POST /api/acoes/import - Importar carteira a partir de JSON
const importAcoes = async (req, res) => {
  try {
    const { acoes, limparAntes } = req.body;
    if (!Array.isArray(acoes) || acoes.length === 0) {
      return res.status(400).json({ message: 'Forneça um array de ações para importar' });
    }
    if (limparAntes) {
      await Acao.deleteMany({});
    }
    const inseridas = await Acao.insertMany(acoes);
    res.status(201).json({ message: `${inseridas.length} ação(ões) importada(s) com sucesso`, acoes: inseridas });
  } catch (error) {
    res.status(400).json({ message: 'Erro ao importar ações', error: error.message });
  }
};

// PUT /api/acoes/:id - Atualizar uma ação
const updateAcao = async (req, res) => {
  try {
    const acao = await Acao.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!acao) return res.status(404).json({ message: 'Ação não encontrada' });
    res.json(acao);
  } catch (error) {
    res.status(400).json({ message: 'Erro ao atualizar ação', error: error.message });
  }
};

// DELETE /api/acoes/:id - Remover uma ação
const deleteAcao = async (req, res) => {
  try {
    const acao = await Acao.findByIdAndDelete(req.params.id);
    if (!acao) return res.status(404).json({ message: 'Ação não encontrada' });
    res.json({ message: 'Ação removida com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao remover ação', error: error.message });
  }
};

// GET /api/cotacao/:ticker - Obter cotação de um ticker
const getCotacaoTicker = async (req, res) => {
  try {
    const cotacao = await getCotacao(req.params.ticker.toUpperCase());
    res.json(cotacao);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao obter cotação', error: error.message });
  }
};

module.exports = { 
  getAcoes, 
  getAcaoById, 
  createAcao, 
  importAcoes, 
  updateAcao, 
  deleteAcao, 
  getCotacaoTicker 
};