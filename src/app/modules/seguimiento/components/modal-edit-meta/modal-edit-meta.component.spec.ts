import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalEditMeta } from './modal-edit-meta.component';

describe('ModalEditMeta', () => {
  let component: ModalEditMeta;
  let fixture: ComponentFixture<ModalEditMeta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalEditMeta ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalEditMeta);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
