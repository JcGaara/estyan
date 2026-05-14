import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonAnimateComponent } from './button-animate.component';

describe('ButtonAnimateComponent', () => {
  let component: ButtonAnimateComponent;
  let fixture: ComponentFixture<ButtonAnimateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonAnimateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonAnimateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
