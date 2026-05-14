import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardHeaderWhiteComponent } from './card-header-white.component';

describe('CardHeaderWhiteComponent', () => {
  let component: CardHeaderWhiteComponent;
  let fixture: ComponentFixture<CardHeaderWhiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardHeaderWhiteComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardHeaderWhiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
