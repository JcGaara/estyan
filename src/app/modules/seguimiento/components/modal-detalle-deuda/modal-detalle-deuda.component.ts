import { Component, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Subject, Subscription } from 'rxjs';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { DecimalPipe } from '@angular/common';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { DateHandling } from 'src/app/shared/utils/date-handling';
import { PersonalDetalle } from 'src/app/shared/models/deuda-pago-response';
import { DeudaDetalleResponse } from 'src/app/shared/models/deuda-detalle-response';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { AuthService } from 'src/app/modules/auth/auth.service';

@Component({
    selector: 'app-modal-detalle-deuda',
    templateUrl: './modal-detalle-deuda.component.html',
    styleUrls: ['./modal-detalle-deuda.component.scss'],
    standalone: false
})
export class ModalDetalleDeudaComponent {

  @Input() item: PersonalDetalle | undefined;
  @Input() consultantCode: number | undefined;
  code:any;

  private lastUpdateSubscription: Subscription | undefined;
  private unsubscribe$ = new Subject<void>();

  constructor(public activeModal: NgbActiveModal, public detalleService:DetalleService,public lastUpdateService: LastUpdateService,public decimalPipe: DecimalPipe,
    public authService: AuthService
  ) {}

  async ngOnInit() {
      this.detalleService.debtsDetail = {} as DeudaDetalleResponse;
      let jsonDebtsPaymentsData = await this.detalleService.getDebtsDetailFromLocalStorage(this.item?.personalDebtCode);
      if (/*res.lastUpdateChange ||*/ jsonDebtsPaymentsData == "{}") {
        this.detalleService.getDebtsDetailFromBackend(this.item?.personalDebtCode, this.consultantCode)
      }
  }

  public amountFormat(currencySymbol: string,amount: number) {
   
    return `${this.getValidateCurrentSymbol(currencySymbol)} ${this.decimalPipe.transform((amount ?? 0 ), '1.2-2', DateHandling.getLocaleID())}`;
   
    
   
  }


  closeModal($event:Event): void {
    $event.preventDefault();
    console.log("close modal")
    this.detalleService.clearDebtsDetail()
    this.activeModal.dismiss();
  }

  

  ngOnDestroy(): void {
    this.lastUpdateSubscription?.unsubscribe();
    this.unsubscribe$.next();
    // Completar el Subject para liberar recursos
    this.unsubscribe$.complete();

  }

  transformSalesOrderCampaign(campaignValue: string): string {
    if (!campaignValue || campaignValue.length < 8) return '';
  
    const monthRaw = campaignValue.slice(4, 6);         // '11'
    const weekRaw = campaignValue.slice(6, 8);       // '04'
    const week = parseInt(weekRaw, 10).toString();   // '4'
    const month = parseInt(monthRaw, 10).toString();   // '4'
  
    return `C${month}S${week}`;                      // 'C11S4'
  }

    getValidateCurrentSymbol(currentSymbol:string){
    return CommonUtils.validateCurrencySymbol(currentSymbol,this.authService.getCountryCode());
  }
}
