import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreguntasFrecuentesContentBoComponent } from './preguntas-frecuentes-content-bo.component';

describe('PreguntasFrecuentesContentBoComponent', () => {
  let component: PreguntasFrecuentesContentBoComponent;
  let fixture: ComponentFixture<PreguntasFrecuentesContentBoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PreguntasFrecuentesContentBoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreguntasFrecuentesContentBoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
