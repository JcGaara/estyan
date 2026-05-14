import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'app-modal-meta',
    templateUrl: './modal-meta.component.html',
    styleUrls: ['./modal-meta.component.scss'],
    standalone: false
})
export class ModalMetaComponent {

  constructor(public activeModal: NgbActiveModal) {}

  closeModal(): void {
    this.activeModal.dismiss();
  }
}
