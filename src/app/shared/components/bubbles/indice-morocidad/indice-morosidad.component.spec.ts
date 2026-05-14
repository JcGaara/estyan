import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndiceMorosidadComponent } from './indice-morosidad.component';

describe('IndiceMorosidadComponent', () => {
  let component: IndiceMorosidadComponent;
  let fixture: ComponentFixture<IndiceMorosidadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IndiceMorosidadComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndiceMorosidadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
