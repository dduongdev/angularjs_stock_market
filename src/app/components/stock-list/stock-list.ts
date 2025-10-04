import { Component, OnInit, ViewChild } from '@angular/core';
import { Stock } from '../../models/stock';
import { StockItem } from '../stock-item/stock-item';
import { CommonModule } from '@angular/common';
import { CreateStock } from '../create-stock/create-stock';
import { StockService } from '../../services/stock-service';

@Component({
  selector: 'app-stock-list',
  imports: [StockItem, CreateStock, CommonModule],
  templateUrl: './stock-list.html',
  styleUrl: './stock-list.css'
})
export class StockList implements OnInit {

  public stocks!: Stock[];

  constructor(private stockService: StockService) {}

  ngOnInit(): void {
    this.stocks = this.stockService.getStocks();
  }

  onCreate(stock: Stock) {
    this.stocks.push(stock);
  }
}
