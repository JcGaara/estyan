import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreguntasFrecuentesContentCorpComponent } from './preguntas-frecuentes-content-corp.component';

describe('PreguntasFrecuentesContentCorpComponent', () => {
  let component: PreguntasFrecuentesContentCorpComponent;
  let fixture: ComponentFixture<PreguntasFrecuentesContentCorpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PreguntasFrecuentesContentCorpComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreguntasFrecuentesContentCorpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
