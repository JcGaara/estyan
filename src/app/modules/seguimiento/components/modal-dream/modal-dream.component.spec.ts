import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalDreamComponent } from './modal-dream.component';

describe('ModalDreamComponent', () => {
  let component: ModalDreamComponent;
  let fixture: ComponentFixture<ModalDreamComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalDreamComponent]
    });
    fixture = TestBed.createComponent(ModalDreamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
