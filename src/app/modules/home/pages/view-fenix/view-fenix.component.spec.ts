import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewFenixComponent } from './view-fenix.component';

describe('FenixComponent', () => {
  let component: ViewFenixComponent;
  let fixture: ComponentFixture<ViewFenixComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewFenixComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewFenixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
