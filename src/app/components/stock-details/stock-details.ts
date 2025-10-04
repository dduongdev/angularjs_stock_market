import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Stock } from '../../models/stock';

@Component({
  selector: 'app-stock-details',
  imports: [],
  templateUrl: './stock-details.html',
  styleUrls: [
    './stock-details.css',
    '../../dialog.css'
  ]
})
export class StockDetails {
  @Input() stock!: Stock;
  @Output() closeDialogEvent = new EventEmitter<void>();

  closeDialog() {
    this.closeDialogEvent.emit();
  }
}
