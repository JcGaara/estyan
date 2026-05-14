import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from 'src/app/modules/auth/auth.service';


@Component({
    selector: 'app-modal-intereses',
    templateUrl: './modal-intereses.component.html',
    styleUrls: ['./modal-intereses.component.scss'],
    standalone: false
})
export class ModalInteresesComponent {
  cargos: any[] = [];
  constructor(public activeModal: NgbActiveModal, public authService:AuthService,
              private translate: TranslateService
  ) {
  }

  ngOnInit(){
    this.translateCargos();
  }

  closeModal($event:Event): void {
    $event.preventDefault();
    this.activeModal.dismiss();
  }

  getCountryCode(){
   return  this.authService.getCountryCode().toUpperCase()
  }

  translateCargos() {
    this.translate.get('sanciones.sancionesModal.cargos').subscribe((translatedCargos) => {
      this.cargos = translatedCargos;
    })
  }  
}  