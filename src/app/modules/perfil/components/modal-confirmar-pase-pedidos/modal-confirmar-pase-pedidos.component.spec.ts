import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalConfirmarPasePedidosComponent } from './modal-confirmar-pase-pedidos.component';

describe('ModalConfirmarPasePedidosComponent', () => {
  let component: ModalConfirmarPasePedidosComponent;
  let fixture: ComponentFixture<ModalConfirmarPasePedidosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalConfirmarPasePedidosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalConfirmarPasePedidosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
