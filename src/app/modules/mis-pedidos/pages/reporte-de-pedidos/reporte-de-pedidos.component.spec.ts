import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporteDePedidosComponent } from './reporte-de-pedidos.component';

describe('ReporteDePedidosComponent', () => {
  let component: ReporteDePedidosComponent;
  let fixture: ComponentFixture<ReporteDePedidosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReporteDePedidosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReporteDePedidosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
