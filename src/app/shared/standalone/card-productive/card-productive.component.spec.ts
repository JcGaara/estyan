import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardProductiveComponent } from './card-productive.component';

describe('CardProductiveComponent', () => {
  let component: CardProductiveComponent;
  let fixture: ComponentFixture<CardProductiveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardProductiveComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardProductiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
