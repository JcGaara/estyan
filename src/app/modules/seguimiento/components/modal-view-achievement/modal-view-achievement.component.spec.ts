import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalViewAchievementComponent } from './modal-view-achievement.component';

describe('ModalViewAchievementComponent', () => {
  let component: ModalViewAchievementComponent;
  let fixture: ComponentFixture<ModalViewAchievementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalViewAchievementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalViewAchievementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
