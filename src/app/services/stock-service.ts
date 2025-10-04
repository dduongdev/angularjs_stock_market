import { Injectable } from '@angular/core';
import { Stock } from '../models/stock';
import { Observable, of } from 'rxjs';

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

  getStocks(): Observable<Stock[]> {
    return of(this.stocks);
  }

  createStock(stock: Stock): Observable<boolean> {
    let foundStock = this.stocks.find(each => each.code === stock.code);
    if (foundStock) {
      return of(false);
    }
    this.stocks.push(stock);
    return of(true);
  }
  
  toogleFavorite(stock: Stock): Observable<Stock | undefined> {
    let foundStock = this.stocks.find(each => each.code === stock.code);
    if (foundStock) {
      foundStock.favorite = !foundStock.favorite;
    }
    return of(foundStock);
  }
}
