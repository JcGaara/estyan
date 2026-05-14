import { Component, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { PerfilService } from '../../services/perfil.service';
@Component({
    selector: 'app-modal-confirmar-pase-pedidos',
    templateUrl: './modal-confirmar-pase-pedidos.component.html',
    styleUrls: ['./modal-confirmar-pase-pedidos.component.scss'],
    standalone: false
})
export class ModalConfirmarPasePedidosComponent {
  saving = false
  @Input() directorOnBehalf:any;
  constructor(public activeModal: NgbActiveModal,public perfilService:PerfilService) {}

  closeModal($event:Event): void {
    $event.preventDefault();
    this.activeModal.dismiss("cancelar");
  }

  aceptarModal($event:Event):void{
    $event.preventDefault();
    this.activeModal.close('aceptar')
  }
}
