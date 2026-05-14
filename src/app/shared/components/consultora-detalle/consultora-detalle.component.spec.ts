import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultoraDetalleComponent } from './consultora-detalle.component';

describe('ConsultoraDetalleComponent', () => {
  let component: ConsultoraDetalleComponent;
  let fixture: ComponentFixture<ConsultoraDetalleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConsultoraDetalleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsultoraDetalleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
