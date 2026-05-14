import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalDownloadStructureComponent } from './modal-download-structure.component';

describe('ModalDownloadStructureComponent', () => {
  let component: ModalDownloadStructureComponent;
  let fixture: ComponentFixture<ModalDownloadStructureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalDownloadStructureComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalDownloadStructureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
