import { Injectable } from '@angular/core';
import { Stock } from '../models/stock';

@Injectable({
  providedIn: 'root'
})
export class StockService {
  private stocks!: Stock[];

  constructor() {
    this.stocks = [
      new Stock('Vinamilk', 'VNM', 80000, 78000, 'HOSE'),
      new Stock('FPT Corporation', 'FPT', 125000, 122000, 'NASDAQ'),
      new Stock('Vietcombank', 'VCB', 92000, 93000, 'NASDAQ'),
    ]
  }

  getStocks(): Stock[] {
    return this.stocks;
  }

  createStock(stock: Stock) {
    let foundStock = this.stocks.find(each => each.code === stock.code);
    if (foundStock) {
      return false;
    }
    this.stocks.push(stock);
    return true;
  }
  
  toogleFavorite(stock: Stock) {
    let foundStock = this.stocks.find(each => each.code === stock.code);
    if (foundStock) {
      foundStock.favorite = !foundStock.favorite;
    }
  }
}
