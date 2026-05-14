import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalDreamParComponent } from './modal-dream-par.component';

describe('ModalDreamParComponent', () => {
  let component: ModalDreamParComponent;
  let fixture: ComponentFixture<ModalDreamParComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalDreamParComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalDreamParComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
