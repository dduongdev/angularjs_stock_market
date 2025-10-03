import { Component, ViewChild } from '@angular/core';
import { Stock } from '../../models/stock';
import { StockItem } from '../stock-item/stock-item';
import { CommonModule } from '@angular/common';
import { CreateStock } from '../create-stock/create-stock';

@Component({
  selector: 'app-stock-list',
  imports: [StockItem, CreateStock, CommonModule],
  templateUrl: './stock-list.html',
  styleUrl: './stock-list.css'
})
export class StockList {

  stocks: Stock[] = [
    new Stock('Vinamilk', 'VNM', 80000, 78000),
    new Stock('FPT Corporation', 'FPT', 125000, 122000),
    new Stock('Vietcombank', 'VCB', 92000, 93000),
    new Stock('Hoa Phat Group', 'HPG', 27000, 26000),
    new Stock('Masangroup', 'MSN', 85000, 85000)
  ];

  onCreate(stock: Stock) {
    this.stocks.push(stock);
  }
}
