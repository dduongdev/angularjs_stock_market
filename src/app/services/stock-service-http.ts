import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Stock } from '../models/stock';

@Injectable({
  providedIn: 'root'
})
export class StockServiceHttp {
  constructor(private http: HttpClient) { }

  getStocks(): Observable<Stock[]> {
    return this.http.get<Stock[]>('api/stocks');
  }

  createStock(stock: Stock): Observable<Stock> {
    return this.http.post<Stock>('api/stocks/create', stock);
  }

  toggleFavorite(stockId: number): Observable<boolean> {
    return this.http.post<boolean>(`api/stocks/toggle-favorite/${stockId}`, {});
  }

  updateStock(stock: Stock): Observable<Stock> {
    return this.http.put<Stock>('api/stocks/update', stock);
  }

  deleteStock(stockId: number): Observable<boolean> {
    return this.http.delete<boolean>(`api/stocks/delete/${stockId}`);
  }
}
