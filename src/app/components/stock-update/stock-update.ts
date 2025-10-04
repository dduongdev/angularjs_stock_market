import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Stock } from '../../models/stock';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stock-update',
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './stock-update.html',
  styleUrls: [
    './stock-update.css',
    '../../dialog.css'
  ]
})
export class StockUpdate implements OnInit {
  @Input() stock!: Stock;
  @Output() updateStockEvent = new EventEmitter<Stock>();
  @Output() closeDialogEvent = new EventEmitter<void>();

  stockUpdateForm!: FormGroup;
  exchanges = ['HOSE', 'HNX', 'UPCOM', 'NASDAQ', 'NYSE'];

  ngOnInit(): void {
    this.stockUpdateForm = new FormGroup({
      name: new FormControl(this.stock.name, [Validators.required]),
      price: new FormControl(this.stock.price, [Validators.required, Validators.min(0)]),
      exchange: new FormControl(this.stock.exchange, [Validators.required])
    })
  }
  
  onSubmit() {
    if (this.stockUpdateForm.valid) {
      const updatedStock = {
        ...this.stock,
        ...this.stockUpdateForm.value
      };
      this.updateStockEvent.emit(updatedStock);
      this.closeDialogEvent.emit();
    }
  }

  onCancel() {
    this.closeDialogEvent.emit();
  }
}
