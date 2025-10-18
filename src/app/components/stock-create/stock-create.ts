import { CommonModule, JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Stock } from '../../models/stock';
import { StockService } from '../../services/stock-service';

let counter = 1;

@Component({
  selector: 'app-stock-create',
  imports: [ReactiveFormsModule, JsonPipe, CommonModule],
  templateUrl: './stock-create.html',
  styleUrl: './stock-create.css'
})
export class StockCreate {
  public stockCreateForm!: FormGroup;
  exchanges = ['HOSE', 'HNX', 'UPCOM', 'NASDAQ', 'NYSE'];

  constructor(private fb: FormBuilder, private stockService: StockService) {
    this.createForm();
  }

  createForm() {
    this.stockCreateForm = this.fb.group({
      name: [null, Validators.required],
      code: [null, [Validators.required, Validators.minLength(2)]],
      price: [null, [Validators.required, Validators.min(0)]],
      exchange: [null, Validators.required]
    })
  }

  onSubmit() {
    if (this.stockCreateForm.valid) {
      const stock = {
        name: this.name.value,
        code: this.code.value,
        price: this.price.value,
        previousPrice: this.price.value,
        exchange: this.exchange.value,
        favorite: false
      } as Stock;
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
    return this.stockCreateForm.get('name') as FormControl;
  }

  get code() {
    return this.stockCreateForm.get('code') as FormControl;
  }

  get price() {
    return this.stockCreateForm.get('price') as FormControl;
  }

  get exchange() {
    return this.stockCreateForm.get('exchange') as FormControl;
  }

  resetForm() {
    this.stockCreateForm.reset();
  }
}
