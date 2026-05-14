import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VentaGrupoPersonalComponent } from './venta-grupo-personal.component';

describe('VentaGrupoPersonalComponent', () => {
  let component: VentaGrupoPersonalComponent;
  let fixture: ComponentFixture<VentaGrupoPersonalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VentaGrupoPersonalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VentaGrupoPersonalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
