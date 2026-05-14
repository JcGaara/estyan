import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalculoImComponent } from './calculo-im.component';

describe('CalculoImComponent', () => {
  let component: CalculoImComponent;
  let fixture: ComponentFixture<CalculoImComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CalculoImComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalculoImComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
