import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalInteresesComponent } from './modal-intereses.component';

describe('ModalInteresesComponent', () => {
  let component: ModalInteresesComponent;
  let fixture: ComponentFixture<ModalInteresesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalInteresesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalInteresesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
