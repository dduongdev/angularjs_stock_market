import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './components/login/login';
import { StockItem } from './components/stock-item/stock-item';
import { CreateStock } from './components/create-stock/create-stock';
import { StockList } from './components/stock-list/stock-list';

@Component({
  selector: 'app-root',
  imports: [StockList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('stock-market');
}
