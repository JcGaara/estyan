import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkeletonCampaingComponent } from './skeleton-campaing.component';

describe('SkeletonCampaingComponent', () => {
  let component: SkeletonCampaingComponent;
  let fixture: ComponentFixture<SkeletonCampaingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkeletonCampaingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkeletonCampaingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
