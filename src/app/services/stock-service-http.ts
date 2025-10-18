import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Stock } from '../models/stock';

@Injectable({
  providedIn: 'root'
})
export class StockServiceHttp {
  private readonly API_URL = 'http://localhost:3000';
  private httpOptions = {
    headers: { 'Content-Type': 'application/json' }
  }

  constructor(private http: HttpClient) { }

  getStocks(): Observable<Stock[]> {
    return this.http.get<Stock[]>(`${this.API_URL}/stocks`, this.httpOptions);
  }

  createStock(stock: Stock): Observable<Stock> {
    return this.http.post<Stock>(`${this.API_URL}/stocks`, stock, this.httpOptions);
  }

  updateStock(stock: Stock): Observable<Stock> {
    return this.http.put<Stock>(`${this.API_URL}/stocks/${stock.id}`, stock, this.httpOptions);
  }

  deleteStock(stockId: number): Observable<{}> {
    return this.http.delete<{}>(`${this.API_URL}/stocks/${stockId}`, this.httpOptions);
  }
}