import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalConfirmDataMetaComponent } from './modal-confirm-data-meta.component';

describe('ModalConfirmDataMetaComponent', () => {
  let component: ModalConfirmDataMetaComponent;
  let fixture: ComponentFixture<ModalConfirmDataMetaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalConfirmDataMetaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalConfirmDataMetaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
