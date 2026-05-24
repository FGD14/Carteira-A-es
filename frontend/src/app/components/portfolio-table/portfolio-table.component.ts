import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../services/portfolio.service';
import { AcaoComCotacao, Totais, Acao } from '../../models/acao.model';
import { interval, Subscription } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-portfolio-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './portfolio-table.component.html',
  styleUrls: ['./portfolio-table.component.scss']
})
export class PortfolioTableComponent implements OnInit, OnDestroy {
  acoes: AcaoComCotacao[] = [];
  totais: Totais = { totalAquisicao: 0, totalAtual: 0, variacaoTotal: 0 };
  carregando = true;
  erro: string | null = null;
  mostrarFormulario = false;
  modoEdicao: AcaoComCotacao | null = null;
  ultimaAtualizacao: Date | null = null;
  private refreshSub?: Subscription;

  // Formulário nova ação
  novaAcao: Acao = {
    ticker: '',
    empresa: '',
    dataCompra: '',
    quantidade: 1,
    precoCompra: 0,
    mercado: 'NASDAQ'
  };

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit(): void {
    this.carregarPortfolio();
    // Auto-refresh a cada 60 segundos
    this.refreshSub = interval(60000).pipe(
      switchMap(() => this.portfolioService.getPortfolio())
    ).subscribe({
      next: (res) => {
        this.acoes = res.acoes;
        this.totais = res.totais;
        this.ultimaAtualizacao = new Date();
      }
    });
  }

  ngOnDestroy(): void {
    this.refreshSub?.unsubscribe();
  }

  carregarPortfolio(): void {
    this.carregando = true;
    this.erro = null;
    this.portfolioService.getPortfolio().subscribe({
      next: (res) => {
        this.acoes = res.acoes;
        this.totais = res.totais;
        this.carregando = false;
        this.ultimaAtualizacao = new Date();
      },
      error: (err) => {
        this.erro = 'Erro ao carregar carteira. Verifique se o servidor está ativo.';
        this.carregando = false;
        console.error(err);
      }
    });
  }

  getVariacaoClass(variacao: number): string {
    if (variacao > 0) return 'positivo';
    if (variacao < 0) return 'negativo';
    return 'neutro';
  }

  getVariacaoSinal(variacao: number): string {
    return variacao > 0 ? '+' : '';
  }

  editarAcao(acao: AcaoComCotacao): void {
    this.modoEdicao = { ...acao };
    this.novaAcao = {
      ticker: acao.ticker,
      empresa: acao.empresa,
      dataCompra: new Date(acao.dataCompra).toISOString().split('T')[0],
      quantidade: acao.quantidade,
      precoCompra: acao.precoCompra,
      mercado: acao.mercado || 'NASDAQ'
    };
    this.mostrarFormulario = true;
  }

  eliminarAcao(id: string): void {
    if (!confirm('Tem a certeza que pretende eliminar esta ação?')) return;
    this.portfolioService.deleteAcao(id).subscribe({
      next: () => this.carregarPortfolio(),
      error: (err) => alert('Erro ao eliminar ação: ' + err.message)
    });
  }

  guardarAcao(): void {
    if (this.modoEdicao?._id) {
      this.portfolioService.updateAcao(this.modoEdicao._id, this.novaAcao).subscribe({
        next: () => { this.fecharFormulario(); this.carregarPortfolio(); },
        error: (err) => alert('Erro ao atualizar: ' + err.message)
      });
    } else {
      this.portfolioService.createAcao(this.novaAcao).subscribe({
        next: () => { this.fecharFormulario(); this.carregarPortfolio(); },
        error: (err) => alert('Erro ao criar ação: ' + err.message)
      });
    }
  }

  fecharFormulario(): void {
    this.mostrarFormulario = false;
    this.modoEdicao = null;
    this.novaAcao = { ticker: '', empresa: '', dataCompra: '', quantidade: 1, precoCompra: 0, mercado: 'NASDAQ' };
  }

  importarJSON(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const dados = JSON.parse(e.target?.result as string);
        const acoes = Array.isArray(dados) ? dados : dados.acoes || [];
        const limpar = confirm('Pretende limpar a carteira atual antes de importar?');
        this.portfolioService.importAcoes(acoes, limpar).subscribe({
          next: (res) => { alert(res.message); this.carregarPortfolio(); },
          error: (err) => alert('Erro na importação: ' + err.message)
        });
      } catch {
        alert('Ficheiro JSON inválido.');
      }
    };
    reader.readAsText(file);
    input.value = '';
  }
}
