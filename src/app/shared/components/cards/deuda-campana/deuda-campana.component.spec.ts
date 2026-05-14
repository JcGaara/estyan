import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeudaCampanaComponent } from './deuda-campana.component';

describe('DeudaCampanaComponent', () => {
  let component: DeudaCampanaComponent;
  let fixture: ComponentFixture<DeudaCampanaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeudaCampanaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeudaCampanaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
