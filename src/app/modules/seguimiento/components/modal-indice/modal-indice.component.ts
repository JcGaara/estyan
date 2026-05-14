import { Component, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';

@Component({
    selector: 'app-modal-indice',
    templateUrl: './modal-indice.component.html',
    styleUrls: ['./modal-indice.component.scss'],
    standalone: false
})
export class ModalIndiceComponent {

  @Input() data: any;

  constructor(public activeModal: NgbActiveModal, public authService: AuthService) { }

  closeModal($event: Event): void {
    $event.preventDefault();
    this.activeModal.dismiss();
  }

  getLocaleID() {
    const countryCode = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || "";
    return 'es-' + countryCode.toUpperCase();
  }

  get currentNumberFormat(){
    let format = '1.1-1'
    if(this.authService.getCountryCode().toLowerCase() === 'gt'){
      format = '1.2-2';
    }
    return format;
  }
}
