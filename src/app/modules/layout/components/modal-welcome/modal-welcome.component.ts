import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';

@Component({
    selector: 'app-modal-welcome',
    templateUrl: './modal-welcome.component.html',
    styleUrls: ['./modal-welcome.component.scss'],
    standalone: false
})
export class ModalWelcomeComponent {
  
  constructor(public activeModal: NgbActiveModal,public dataLayerService:DataLayerService){}

  closeModal($event: Event): void {
    $event.preventDefault();
    this.dataLayerService.logEvent("event_click_omitir", "pop_up_bienvenidos", "/inicio");
    this.activeModal.dismiss("close");
  }

  acceptModal($event: Event): void {
    $event.preventDefault();
    this.dataLayerService.logEvent("event_click_seguir", "pop_up_bienvenidos", "/inicio");

    this.activeModal.close("next");
  }
  
}
