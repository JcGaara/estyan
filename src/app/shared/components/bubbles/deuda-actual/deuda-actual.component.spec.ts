import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeudaActualComponent } from './deuda-actual.component';

describe('DeudaActualComponent', () => {
  let component: DeudaActualComponent;
  let fixture: ComponentFixture<DeudaActualComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeudaActualComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeudaActualComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
