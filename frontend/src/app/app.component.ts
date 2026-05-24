import { Component } from '@angular/core';
import { PortfolioTableComponent } from './components/portfolio-table/portfolio-table.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PortfolioTableComponent],
  template: `<app-portfolio-table></app-portfolio-table>`,
  styles: [`
    :host { display: block; }
  `]
})
export class AppComponent {}
