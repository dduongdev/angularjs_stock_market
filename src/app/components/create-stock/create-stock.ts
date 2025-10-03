import { CommonModule, JsonPipe } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Stock } from '../../models/stock';

let counter = 1;

@Component({
  selector: 'app-create-stock',
  imports: [ReactiveFormsModule, JsonPipe, CommonModule],
  templateUrl: './create-stock.html',
  styleUrl: './create-stock.css'
})
export class CreateStock {
  @Output() createStockEvent = new EventEmitter<Stock>();

  public stockForm!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.createForm();
  }

  createForm() {
    this.stockForm = this.fb.group({
      name: [null, Validators.required],
      code: [null, [Validators.required, Validators.minLength(2)]],
      price: [0, [Validators.required, Validators.min(0)]]
    })
  }

  onSubmit() {
    if (this.stockForm.valid) {
      const stock = new Stock(
        this.name.value,
        this.code.value,
        this.price.value,
        this.price.value
      );
      this.createStockEvent.emit(stock);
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

  resetForm() {
    this.stockForm.reset();
  }
}
