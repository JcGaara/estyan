import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BubbleGroupTemplateComponent } from './bubble-group-template.component';

describe('BubbleGroupTemplateComponent', () => {
  let component: BubbleGroupTemplateComponent;
  let fixture: ComponentFixture<BubbleGroupTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BubbleGroupTemplateComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BubbleGroupTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
