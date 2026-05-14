import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewPhonesComponent } from './view-phones.component';

describe('ViewPhonesComponent', () => {
  let component: ViewPhonesComponent;
  let fixture: ComponentFixture<ViewPhonesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewPhonesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewPhonesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
