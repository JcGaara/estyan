import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeudaPorVencerComponent } from './deuda-por-vencer.component';

describe('DeudaPorVencerComponent', () => {
  let component: DeudaPorVencerComponent;
  let fixture: ComponentFixture<DeudaPorVencerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeudaPorVencerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeudaPorVencerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
