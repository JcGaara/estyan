import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GananciaResumenComponent } from './ganancia-resumen.component';

describe('GananciaResumenComponent', () => {
  let component: GananciaResumenComponent;
  let fixture: ComponentFixture<GananciaResumenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GananciaResumenComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GananciaResumenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
