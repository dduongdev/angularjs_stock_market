import { Component, OnInit } from '@angular/core';
import { Stock } from '../../models/stock';

@Component({
  selector: 'app-stock-item',
  imports: [],
  templateUrl: './stock-item.html',
  styleUrl: './stock-item.css'
})
export class StockItem implements OnInit {
  public stock!: Stock;

  constructor() {}

  ngOnInit(): void {
    this.stock = new Stock('Test Stock Company', 'TSC', 85, 80);
  }

  toggleFavorite(event: any) {
    console.log('We are toggling the favorite state for this stock.', event);
    this.stock.favorite = !this.stock.favorite;
  }
}
