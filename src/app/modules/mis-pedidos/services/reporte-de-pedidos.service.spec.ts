import { TestBed } from '@angular/core/testing';

import { ReporteDePedidosService } from './reporte-de-pedidos.service';

describe('ReporteDePedidosService', () => {
  let service: ReporteDePedidosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReporteDePedidosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
