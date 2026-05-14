import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreguntasFrecuentesContentCoComponent } from './preguntas-frecuentes-content-co.component';

describe('PreguntasFrecuentesContentCoComponent', () => {
  let component: PreguntasFrecuentesContentCoComponent;
  let fixture: ComponentFixture<PreguntasFrecuentesContentCoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PreguntasFrecuentesContentCoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreguntasFrecuentesContentCoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
