import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncorporaYGanaBoletinMediosPagoComponent } from './incorpora-y-gana-boletin-medios-pago.component';

describe('IncorporaYGanaMediosPagoComponent', () => {
  let component: IncorporaYGanaBoletinMediosPagoComponent;
  let fixture: ComponentFixture<IncorporaYGanaBoletinMediosPagoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IncorporaYGanaBoletinMediosPagoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IncorporaYGanaBoletinMediosPagoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
