import { TestBed } from '@angular/core/testing';

import { StockServiceHttp } from './stock-service-http';

describe('StockServiceHttp', () => {
  let service: StockServiceHttp;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StockServiceHttp);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
