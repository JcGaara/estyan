import { TestBed } from '@angular/core/testing';

import { FenixDetalleService } from './fenix-detalle.service';

describe('FenixDetalleService', () => {
  let service: FenixDetalleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FenixDetalleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
