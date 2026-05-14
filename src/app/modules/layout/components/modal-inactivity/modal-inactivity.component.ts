import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';

@Component({
    selector: 'app-modal-inactivity',
    templateUrl: './modal-inactivity.component.html',
    styleUrls: ['./modal-inactivity.component.scss'],
    standalone: false
})
export class ModalInactivityComponent {
  
  constructor(public activeModal: NgbActiveModal,
              public dataLayerService:DataLayerService){}

  acceptModal($event: Event): void {
    $event.preventDefault();
    this.activeModal.close("accept");
  }  
}
