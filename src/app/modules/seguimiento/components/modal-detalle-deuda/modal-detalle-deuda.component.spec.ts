import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalDetalleDeudaComponent } from './modal-detalle-deuda.component';

describe('ModalDetalleDeudaComponent', () => {
  let component: ModalDetalleDeudaComponent;
  let fixture: ComponentFixture<ModalDetalleDeudaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalDetalleDeudaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalDetalleDeudaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
