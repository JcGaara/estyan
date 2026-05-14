import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalleConsultorasComponent } from './detalle-consultoras.component';

describe('DetalleConsultorasComponent', () => {
  let component: DetalleConsultorasComponent;
  let fixture: ComponentFixture<DetalleConsultorasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DetalleConsultorasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetalleConsultorasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
