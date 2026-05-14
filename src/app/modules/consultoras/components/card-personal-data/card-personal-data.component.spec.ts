import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardPersonalDataComponent } from './card-personal-data.component';

describe('CardPersonalDataComponent', () => {
  let component: CardPersonalDataComponent;
  let fixture: ComponentFixture<CardPersonalDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardPersonalDataComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardPersonalDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
