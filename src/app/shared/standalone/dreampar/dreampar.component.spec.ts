import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DreamparComponent } from './dreampar.component';

describe('DreamparComponent', () => {
  let component: DreamparComponent;
  let fixture: ComponentFixture<DreamparComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DreamparComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DreamparComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
