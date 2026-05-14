import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DreamparMobileComponent } from './dreampar-mobile.component';

describe('DreamparMobileComponent', () => {
  let component: DreamparMobileComponent;
  let fixture: ComponentFixture<DreamparMobileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DreamparMobileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DreamparMobileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
