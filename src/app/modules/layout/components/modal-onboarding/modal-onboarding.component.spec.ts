import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalOnboardingComponent } from './modal-onboarding.component';

describe('ModalOnboardingComponent', () => {
  let component: ModalOnboardingComponent;
  let fixture: ComponentFixture<ModalOnboardingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalOnboardingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalOnboardingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

