import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreguntasFrecuentesContentPeComponent } from './preguntas-frecuentes-content-pe.component';

describe('PreguntasFrecuentesContentPeComponent', () => {
  let component: PreguntasFrecuentesContentPeComponent;
  let fixture: ComponentFixture<PreguntasFrecuentesContentPeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PreguntasFrecuentesContentPeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreguntasFrecuentesContentPeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
