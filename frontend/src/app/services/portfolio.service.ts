import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Acao, PortfolioResponse } from '../models/acao.model';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getPortfolio(): Observable<PortfolioResponse> {
    return this.http.get<PortfolioResponse>(`${this.apiUrl}/acoes`);
  }

  getAcao(id: string): Observable<Acao> {
    return this.http.get<Acao>(`${this.apiUrl}/acoes/${id}`);
  }

  createAcao(acao: Acao): Observable<Acao> {
    return this.http.post<Acao>(`${this.apiUrl}/acoes`, acao);
  }

  updateAcao(id: string, acao: Partial<Acao>): Observable<Acao> {
    return this.http.put<Acao>(`${this.apiUrl}/acoes/${id}`, acao);
  }

  deleteAcao(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/acoes/${id}`);
  }

  importAcoes(acoes: Acao[], limparAntes = false): Observable<any> {
    return this.http.post(`${this.apiUrl}/acoes/import`, { acoes, limparAntes });
  }
}
