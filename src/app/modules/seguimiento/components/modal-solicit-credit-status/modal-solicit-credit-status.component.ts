import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ApplicationCodes } from 'src/app/shared/utils/Constantes';
import { SeguimientoService } from '../../services/seguimiento.service';

@Component({
    selector: 'app-modal-solicit-credit-status',
    templateUrl: './modal-solicit-credit-status.component.html',
    styleUrls: ['./modal-solicit-credit-status.component.scss'],
    standalone: false
})
export class ModalSolicitCreditStatusComponent {

  public Dream = "0"
  public dreamKey = "0"
  public dreamDescription = ""
  public dreamList: any = []

  saving = false;
  savingDisable = true;

  constructor(
    public activeModal: NgbActiveModal, public seguimientoService: SeguimientoService, public personalGroupService: GrupoPersonalService,
    public dataLayerService: DataLayerService,
    public auth:AuthService
  ) {

  }

  closeModal($event: Event): void {
    $event.preventDefault();
    this.activeModal.dismiss();
  }

  submit(dreamForm: any) {


  }

  onRadioChange(event: any) {
  }


  openSatelite() {

    let link = document.createElement('a');
    let url = `/#/external/${ApplicationCodes.SolcitarCredito}`;
    CommonUtils.handleClickRedirect(link, url);
    this.activeModal.dismiss();
  }
}
