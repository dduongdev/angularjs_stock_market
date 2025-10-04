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
      new Stock('Apple Inc.', 'AAPL', 145000, 140000, 'NASDAQ'),
      new Stock('Microsoft Corp.', 'MSFT', 250000, 245000, 'NASDAQ'),
      new Stock('Tesla Inc.', 'TSLA', 650000, 640000, 'NASDAQ'),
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
  
  toggleFavorite(stock: Stock): Observable<Stock | undefined> {
    let foundStock = this.stocks.find(each => each.code === stock.code);
    if (foundStock) {
      foundStock.favorite = !foundStock.favorite;
    }
    return of(foundStock);
  }

  findStockByCode(code: string): Observable<Stock | undefined> {
    let foundStock = this.stocks.find(each => each.code === code);
    return of(foundStock);
  }

  findStocksByName(name: string): Observable<Stock[]> {
    let foundStocks = this.stocks.filter(each => each.name.toLowerCase().includes(name.toLowerCase()));
    return of(foundStocks);
  }

  findStocksByCode(code: string): Observable<Stock[]> {
    let foundStocks = this.stocks.filter(each => each.code.toLowerCase().includes(code.toLowerCase()));
    return of(foundStocks);
  }

  updateStock(stock: Stock): Observable<boolean> {
    let foundStock = this.stocks.find(each => each.code === stock.code);
    if (foundStock) {
      foundStock.name = stock.name;
      foundStock.price = stock.price;
      foundStock.previousPrice = stock.previousPrice;
      foundStock.exchange = stock.exchange;
      return of(true);
    }
    return of(false);
  }

  deleteStock(code: string): Observable<boolean> {
    let index = this.stocks.findIndex(each => each.code === code);
    if (index !== -1) {
      this.stocks.splice(index, 1);
      return of(true);
    }
    return of(false);
  }
}
