import { CommonModule, JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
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
  private stock!: Stock;
  public stockForm!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.createForm();
    this.stock = new Stock('Test' + counter++, 'TST', 20, 10);
  }

  createForm() {
    this.stockForm = this.fb.group({
      name: [null, Validators.required],
      code: [null, [Validators.required, Validators.minLength(2)]],
      price: [0, [Validators.required, Validators.min(0)]]
    })
  }

  onSubmit() {
    console.log(this.stockForm.value);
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

  // Bắt thuộc đủ field, nếu thiếu sẽ báo lỗi.
  loadStockFromServer() {
    this.stock = new Stock('Test ' + counter++, 'TST', 20, 10);
    const {previousPrice, favorite, ...stockFormModel} = this.stock;
    this.stockForm.setValue(stockFormModel);
  }

  // Không bắt buộc đủ field, chỉ cần truyền những field muốn update. Không báo lỗi khi thiếu field.
  patchStockForm() {
    this.stock = new Stock(`Test ${counter++}`, 'TST', 20, 10);
    this.stockForm.patchValue(this.stock);
  }

  resetForm() {
    this.stockForm.reset();
  }
}
