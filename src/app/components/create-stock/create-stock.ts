import { CommonModule, JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Stock } from '../../models/stock';
import { StockService } from '../../services/stock-service';

let counter = 1;

@Component({
  selector: 'app-create-stock',
  imports: [ReactiveFormsModule, JsonPipe, CommonModule],
  templateUrl: './create-stock.html',
  styleUrl: './create-stock.css'
})
export class CreateStock {
  public stockForm!: FormGroup;
  exchanges = ['HOSE', 'HNX', 'UPCOM', 'NASDAQ', 'NYSE'];

  constructor(private fb: FormBuilder, private stockService: StockService) {
    this.createForm();
  }

  createForm() {
    this.stockForm = this.fb.group({
      name: [null, Validators.required],
      code: [null, [Validators.required, Validators.minLength(2)]],
      price: [null, [Validators.required, Validators.min(0)]],
      exchange: [null, Validators.required]
    })
  }

  onSubmit() {
    if (this.stockForm.valid) {
      const stock = new Stock(
        this.name.value,
        this.code.value,
        this.price.value,
        this.price.value,
        this.exchange.value
      );
      this.stockService.createStock(stock).subscribe(success => {
        if (success) {
          alert('Stock created successfully!');
        } else {
          alert('Stock code already exists!');
        }
      });
      this.resetForm();
    }
  }

  get name() {
    return this.stockForm.get('name') as FormControl;
  }

  get code() {
    return this.stockForm.get('code') as FormControl;
  }

  get price() {
    return this.stockForm.get('price') as FormControl;
  }

  get exchange() {
    return this.stockForm.get('exchange') as FormControl;
  }

  resetForm() {
    this.stockForm.reset();
  }
}
