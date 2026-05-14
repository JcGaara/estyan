import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';

@Component({
    selector: 'app-modal-logout',
    templateUrl: './modal-logout.component.html',
    styleUrls: ['./modal-logout.component.scss'],
    standalone: false
})
export class ModalLogoutComponent {

constructor(public activeModal: NgbActiveModal,public dataLayerService:DataLayerService){}

closeModal($event: Event): void {
  $event.preventDefault();
  this.activeModal.dismiss("close");
}

acceptModal($event: Event): void {
  $event.preventDefault();
  this.dataLayerService.logEvent("event_click_menu", "Cerrar sesión", "/logout");
  this.activeModal.close("accept");
}

}
