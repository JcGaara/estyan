import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivasGrupoPersonalComponent } from './activas-grupo-personal.component';

describe('InactivasComponent', () => {
  let component: ActivasGrupoPersonalComponent;
  let fixture: ComponentFixture<ActivasGrupoPersonalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ActivasGrupoPersonalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActivasGrupoPersonalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
