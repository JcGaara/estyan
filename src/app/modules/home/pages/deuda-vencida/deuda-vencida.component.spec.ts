import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeudaVencidaComponent } from './deuda-vencida.component';

describe('DeudaVencidaComponent', () => {
  let component: DeudaVencidaComponent;
  let fixture: ComponentFixture<DeudaVencidaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeudaVencidaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeudaVencidaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
