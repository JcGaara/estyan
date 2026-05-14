import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalIsImComponent } from './modal-is-im.component';

describe('ModalIsImComponent', () => {
  let component: ModalIsImComponent;
  let fixture: ComponentFixture<ModalIsImComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalIsImComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalIsImComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
