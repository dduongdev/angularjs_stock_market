import { Component, Input, OnInit } from '@angular/core';
import { Stock } from '../../models/stock';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { StockService } from '../../services/stock-service';
import { FormsModule } from '@angular/forms';
import { StockUpdate } from '../stock-update/stock-update';
import { StockDetails } from '../stock-details/stock-details';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { forkJoin, take } from 'rxjs';

@Component({
  selector: 'app-stock-table',
  imports: [StockUpdate, StockDetails, CurrencyPipe, CommonModule, FormsModule],
  templateUrl: './stock-table.html',
  styleUrl: './stock-table.css'
})
export class StockTable implements OnInit {
  stocks!: Stock[];
  searchParam: string = '';

  constructor(private stockService: StockService, private sanitizer: DomSanitizer) { }

  ngOnInit(): void {
    this.stockService.getStocks().subscribe(stocks => this.stocks = stocks);
  }

  onTooggleFavorite(stock: Stock) {
    this.stockService.toggleFavorite(stock);
  }

  onUpdate(stock: Stock) {
    this.stockService.updateStock(stock).subscribe(success => {
      if (success) {
        alert('Update stock successfully!');
      } else {
        alert('Cannot update stock!');
      }
    });
  }

  onDelete(stock: Stock) {
    this.stockService.deleteStock(stock.id).subscribe(success => {
      if (success) {
        this.stocks = this.stocks.filter(each => each.code !== stock.code);
        alert('Delete stock successfully!');
      } else {
        alert('Cannot delete stock!');
      }
    });
  }

  onSearch() {
    forkJoin([
      this.stockService.findStocksByNameFragment(this.searchParam).pipe(take(1)),
      this.stockService.findStocksByCodeFragment(this.searchParam).pipe(take(1))
    ]).subscribe(([byName, byCode]) => {
      const findResults = [...byName, ...byCode];

      this.stocks = findResults.filter(
        (stock, index, self) =>
          index === self.findIndex(s => s.code === stock.code)
      );
    });
  }


  highlightText(text: string, search: string): SafeHtml {
    if (!search) return text;
    const re = new RegExp(`(${search})`, 'gi');
    const highlighted = text.replace(re, `<span style="background-color: yellow; color: black;">$1</span>`);
    return this.sanitizer.bypassSecurityTrustHtml(highlighted);
  }

  onClearSearch() {
    this.searchParam = '';
    this.stockService.getStocks().subscribe(stocks => this.stocks = stocks);
  }

  editSelectedStock: Stock | null = null;

  onEdit(stock: Stock) {
    this.editSelectedStock = JSON.parse(JSON.stringify(stock));
  }

  onStockUpdated(updated: Stock) {
    this.stockService.updateStock(updated).subscribe(success => {
      if (success) {
        alert('Stock updated successfully!');
      } else {
        alert('Failed to update stock.');
      }
      this.editSelectedStock = null;
    });
  }

  cancelEdit() {
    this.editSelectedStock = null;
  }

  detailsSelectedStock: Stock | null = null;

  onStockDetails(stock: Stock) {
    this.detailsSelectedStock = stock;
  }

  cancelDetails() {
    this.detailsSelectedStock = null;
  }
}
