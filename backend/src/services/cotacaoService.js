const axios = require('axios');

/**
 * Obtém a cotação do dia para um ticker.
 * Usa Finnhub por padrão; fallback para Alpha Vantage.
 * Se nenhuma API key estiver configurada, retorna dados simulados.
 */
const getCotacao = async (ticker) => {
  // --- Finnhub ---
  if (process.env.FINNHUB_API_KEY && process.env.FINNHUB_API_KEY !== 'YOUR_FINNHUB_KEY_HERE') {
    try {
      const url = `https://finnhub.io/api/v1/quote?symbol=${ticker}&token=${process.env.FINNHUB_API_KEY}`;
      const { data } = await axios.get(url, { timeout: 5000 });
      if (data && data.c && data.c > 0) {
        const precoAtual = data.c;
        const precoPrevio = data.pc || precoAtual;
        const variacao = precoPrevio > 0 ? ((precoAtual - precoPrevio) / precoPrevio) * 100 : 0;
        return {
          ticker,
          precoAtual: parseFloat(precoAtual.toFixed(2)),
          variacao: parseFloat(variacao.toFixed(2)),
          fonte: 'Finnhub'
        };
      }
    } catch (err) {
      console.warn(`Finnhub falhou para ${ticker}: ${err.message}`);
    }
  }

  // --- Alpha Vantage ---
  if (process.env.ALPHA_VANTAGE_API_KEY && process.env.ALPHA_VANTAGE_API_KEY !== 'YOUR_API_KEY_HERE') {
    try {
      const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${ticker}&apikey=${process.env.ALPHA_VANTAGE_API_KEY}`;
      const { data } = await axios.get(url, { timeout: 5000 });
      const quote = data['Global Quote'];
      if (quote && quote['05. price']) {
        const precoAtual = parseFloat(quote['05. price']);
        const variacao = parseFloat(quote['10. change percent'].replace('%', ''));
        return {
          ticker,
          precoAtual: parseFloat(precoAtual.toFixed(2)),
          variacao: parseFloat(variacao.toFixed(2)),
          fonte: 'AlphaVantage'
        };
      }
    } catch (err) {
      console.warn(`AlphaVantage falhou para ${ticker}: ${err.message}`);
    }
  }

  // --- Dados simulados (quando sem API key) ---
  console.warn(`⚠️  Sem API key configurada. A usar dados simulados para ${ticker}.`);
  const precos = {
    MSFT: { preco: 330.00, variacao: 3.10 },
    TSLA: { preco: 224.00, variacao: 1.81 },
    AAPL: { preco: 189.50, variacao: 0.75 },
    GOOGL: { preco: 175.20, variacao: -0.45 },
    AMZN: { preco: 196.80, variacao: 1.20 },
  };
  const mock = precos[ticker] || { preco: 100.00, variacao: 0.00 };
  return {
    ticker,
    precoAtual: mock.preco,
    variacao: mock.variacao,
    fonte: 'Simulado'
  };
};

module.exports = { getCotacao };
