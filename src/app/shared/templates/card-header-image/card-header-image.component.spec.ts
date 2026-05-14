import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardHeaderImageComponent } from './card-header-image.component';

describe('CardHeaderImageComponent', () => {
  let component: CardHeaderImageComponent;
  let fixture: ComponentFixture<CardHeaderImageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardHeaderImageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardHeaderImageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
