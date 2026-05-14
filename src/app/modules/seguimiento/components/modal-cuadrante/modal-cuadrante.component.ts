import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'app-modal-cuadrante',
    templateUrl: './modal-cuadrante.component.html',
    styleUrls: ['./modal-cuadrante.component.scss'],
    standalone: false
})
export class ModalCuadranteComponent {

  constructor(public activeModal: NgbActiveModal) {}

  closeModal($event:Event): void {
    $event.preventDefault();
    this.activeModal.dismiss();
  }
}
