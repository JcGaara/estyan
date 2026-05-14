import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardSingleValueComponent } from './card-single-value.component';

describe('CardSingleValueComponent', () => {
  let component: CardSingleValueComponent;
  let fixture: ComponentFixture<CardSingleValueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardSingleValueComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardSingleValueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
