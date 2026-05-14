import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'app-modal-reporte-bplan-nodisponible',
    templateUrl: './modal-reporte-bplan-nodisponible.component.html',
    styleUrls: ['./modal-reporte-bplan-nodisponible.component.scss'],
    standalone: false
})
export class ModalReporteBplanNodisponibleComponent {

  constructor(public activeModal: NgbActiveModal) {}

  closeModal($event: Event): void {
    $event.preventDefault();
    this.activeModal.dismiss('close');
  }
}
