import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AwardsCampaingComponent } from './awards-campaing.component';

describe('AwardsCampaingComponent', () => {
  let component: AwardsCampaingComponent;
  let fixture: ComponentFixture<AwardsCampaingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AwardsCampaingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AwardsCampaingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
