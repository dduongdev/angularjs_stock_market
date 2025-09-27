import { Component, Input, OnInit } from '@angular/core';
import { Stock } from '../../models/stock';

@Component({
  selector: 'app-stock-item',
  imports: [],
  templateUrl: './stock-item.html',
  styleUrl: './stock-item.css'
})
export class StockItem {
  @Input() stock!: Stock;

  constructor() {}

  toggleFavorite(event: any) {
    console.log('We are toggling the favorite state for this stock.', event);
    this.stock.favorite = !this.stock.favorite;
  }
}
