import { Component, signal } from '@angular/core';
import { StockList } from './components/stock-list/stock-list';
import { StockTable } from './components/stock-table/stock-table';
import { StockCreate } from './components/stock-create/stock-create';

@Component({
  selector: 'app-root',
  imports: [StockTable, StockCreate],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('stock-market');
}
