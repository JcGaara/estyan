import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreguntasFrecuentesContentEcComponent } from './preguntas-frecuentes-content-ec.component';

describe('PreguntasFrecuentesContentEcComponent', () => {
  let component: PreguntasFrecuentesContentEcComponent;
  let fixture: ComponentFixture<PreguntasFrecuentesContentEcComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PreguntasFrecuentesContentEcComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreguntasFrecuentesContentEcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
