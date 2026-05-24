export interface Acao {
  _id?: string;
  ticker: string;
  empresa: string;
  dataCompra: string | Date;
  quantidade: number;
  precoCompra: number;
  mercado?: string;
}

export interface AcaoComCotacao extends Acao {
  totalCompra: number;
  cotacaoAtual: number;
  totalAtual: number;
  variacao: number;
  fonte?: string;
}

export interface Totais {
  totalAquisicao: number;
  totalAtual: number;
  variacaoTotal: number;
}

export interface PortfolioResponse {
  acoes: AcaoComCotacao[];
  totais: Totais;
}
