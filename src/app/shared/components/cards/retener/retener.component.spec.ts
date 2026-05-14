import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RetenerComponent } from './retener.component';

describe('RetenerComponent', () => {
  let component: RetenerComponent;
  let fixture: ComponentFixture<RetenerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RetenerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RetenerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
