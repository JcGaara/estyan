import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalMrmComponent } from './modal-mrm.component';

describe('ModalMrmComponent', () => {
  let component: ModalMrmComponent;
  let fixture: ComponentFixture<ModalMrmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalMrmComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalMrmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
