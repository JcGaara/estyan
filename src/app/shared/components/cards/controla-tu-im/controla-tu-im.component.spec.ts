import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ControlaTuIMComponent } from './controla-tu-im.component';

describe('ControlaTuIMComponent', () => {
  let component: ControlaTuIMComponent;
  let fixture: ComponentFixture<ControlaTuIMComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ControlaTuIMComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ControlaTuIMComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
