import { Injectable } from '@angular/core';
import { Stock } from '../models/stock';
import { Observable, BehaviorSubject, of, throwError } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';
import { StockServiceHttp } from './stock-service-http';

@Injectable({
  providedIn: 'root'
})
export class StockService {
  private stocksSubject = new BehaviorSubject<Stock[]>([]);
  public stocks$ = this.stocksSubject.asObservable();

  constructor(private stockServiceHttp: StockServiceHttp) {
    this.loadInitialData();
  }

  private loadInitialData() {
    this.stockServiceHttp.getStocks().pipe(
      catchError(err => {
        console.error('Lỗi khi tải danh sách stock', err);
        return of([]);
      }),
      tap(stocks => this.stocksSubject.next(stocks))
    ).subscribe();
  }

  private get stocks(): Stock[] {
    return this.stocksSubject.getValue();
  }

  getStocks(): Observable<Stock[]> {
    return this.stocks$;
  }

  createStock(stock: Stock): Observable<Stock> {
    return this.stockServiceHttp.createStock(stock).pipe(
      tap(newStock => {
        const currentStocks = this.stocks;
        this.stocksSubject.next([...currentStocks, newStock]);
      }),
      catchError(this.handleError)
    );
  }

  toggleFavorite(stock: Stock): Observable<Stock> {
    return this.stockServiceHttp.toggleFavorite(stock.id).pipe(
      map(() => {
        const updatedStock = { ...stock, favorite: !stock.favorite };
        const newStocks = this.stocks.map(s => s.id === stock.id ? updatedStock : s);
        this.stocksSubject.next(newStocks);
        return updatedStock;
      }),
      catchError(this.handleError)
    );
  }

  updateStock(stock: Stock): Observable<Stock> {
    return this.stockServiceHttp.updateStock(stock).pipe(
      tap(updatedStock => {
        const newStocks = this.stocks.map(s => s.id === updatedStock.id ? updatedStock : s);
        this.stocksSubject.next(newStocks);
      }),
      catchError(this.handleError)
    );
  }

  deleteStock(id: number): Observable<boolean> {
    return this.stockServiceHttp.deleteStock(id).pipe(
      tap(deleted => {
        if (deleted) {
          const newStocks = this.stocks.filter(s => s.id !== id);
          this.stocksSubject.next(newStocks);
        }
      }),
      catchError(this.handleError)
    );
  }

  findStockByCode(code: string): Observable<Stock | undefined> {
    return this.stocks$.pipe(
      map(stocks => stocks.find(s => s.code === code))
    );
  }

  findStocksByNameFragment(name: string): Observable<Stock[]> {
    return this.stocks$.pipe(
      map(stocks => stocks.filter(s => s.name.toLowerCase().includes(name.toLowerCase())))
    );
  }

  findStocksByCodeFragment(code: string): Observable<Stock[]> {
    return this.stocks$.pipe(
      map(stocks => stocks.filter(s => s.code.toLowerCase().includes(code.toLowerCase())))
    );
  }

  private handleError(error: any): Observable<never> {
    console.error('Đã xảy ra lỗi', error);
    return throwError(() => new Error('Có lỗi xảy ra, vui lòng thử lại sau.'));
  }
}