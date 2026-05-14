import { Component, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';

@Component({
    selector: 'app-modal-recomendante',
    templateUrl: './modal-recomendante.component.html',
    styleUrls: ['./modal-recomendante.component.scss'],
    standalone: false
})
export class ModalRecomendanteComponent {
  @Input() titulo: string = "";
  @Input() descripcion: string = "";
  @Input() detalle: string = "";
  
  constructor(public activeModal: NgbActiveModal,
              public dataLayerService:DataLayerService,
              public translate: TranslateService){}

  acceptModal($event: Event): void {
    $event.preventDefault();
    this.activeModal.close("accept");
  }  

  closeModal($event:Event): void {
    $event.preventDefault();
    this.activeModal.dismiss();
  }

}
