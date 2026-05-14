import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SinPrimerPedidoComponent } from './sin-primer-pedido.component';

describe('SinPrimerPedidoComponent', () => {
  let component: SinPrimerPedidoComponent;
  let fixture: ComponentFixture<SinPrimerPedidoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SinPrimerPedidoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SinPrimerPedidoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
