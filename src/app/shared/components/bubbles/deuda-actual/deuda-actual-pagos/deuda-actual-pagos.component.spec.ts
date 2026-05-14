import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeudaActualPagosComponent } from './deuda-actual-pagos.component';

describe('DeudaActualPagosComponent', () => {
  let component: DeudaActualPagosComponent;
  let fixture: ComponentFixture<DeudaActualPagosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeudaActualPagosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeudaActualPagosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
