import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './components/login/login';
import { StockItem } from './components/stock-item/stock-item';
import { CreateStock } from './components/create-stock/create-stock';

@Component({
  selector: 'app-root',
  imports: [StockItem, CreateStock],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('stock-market');
}
