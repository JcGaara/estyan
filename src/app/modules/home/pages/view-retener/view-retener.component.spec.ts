import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewRetenerComponent } from './view-retener.component';

describe('RetenerComponent', () => {
  let component: ViewRetenerComponent;
  let fixture: ComponentFixture<ViewRetenerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewRetenerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewRetenerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
