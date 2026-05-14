import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FenixDetalleConsultorasComponent } from './fenix-detalle-consultoras.component';

describe('FenixDetalleConsultorasComponent', () => {
  let component: FenixDetalleConsultorasComponent;
  let fixture: ComponentFixture<FenixDetalleConsultorasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FenixDetalleConsultorasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FenixDetalleConsultorasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
