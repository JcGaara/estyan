import { DecimalPipe } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { StorageKeys } from 'src/app/shared/utils/Constantes';

@Component({
    selector: 'app-modal-mrm',
    templateUrl: './modal-mrm.component.html',
    styleUrls: ['./modal-mrm.component.scss'],
    standalone: false
})
export class ModalMrmComponent implements OnInit {
  constructor(
    public activeModal: NgbActiveModal, 
    public decimalPipe: DecimalPipe, 
    public personalGroupService: GrupoPersonalService,
    public authService: AuthService) {}
    
  @Input() data: any;

  ngOnInit(): void {
    console.log(this.data);
  }


  isUserDir(): boolean {
    if(!this.data) return true;
    return this.data.rank >= 70;
  }
  

  closeModal($event:Event): void {
    $event.preventDefault();
    this.activeModal.dismiss();
  }

  get mrmAmountFormatted(): string {
    return `${this.data.currencySymbol} ${this.decimalPipe.transform(Math.abs(this.data.mrmAmount), '1.2-2', this.getLocaleID())}`;
  }

  get growthGoalFormatted() : string {
    return `${this.data.currencySymbol} ${this.decimalPipe.transform(Math.abs(this.data.growthGoal), '1.2-2', this.getLocaleID())}`;
  }

  private getLocaleID() {
    const countryCode = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || "";
    return 'es-' + countryCode.toUpperCase();
  }


  getValidateCurrentSymbol(currentSymbol:string){
    return CommonUtils.validateCurrencySymbol(currentSymbol,this.authService.getCountryCode());
  }

}
