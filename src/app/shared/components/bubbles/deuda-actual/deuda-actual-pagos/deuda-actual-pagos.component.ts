import { DecimalPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import dayjs from 'dayjs';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { SeguimientoService } from 'src/app/modules/seguimiento/services/seguimiento.service';
import { Debt } from 'src/app/shared/models/deudas-response';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { DateHandling } from 'src/app/shared/utils/date-handling';

@Component({
    selector: 'app-deuda-actual-pagos',
    templateUrl: './deuda-actual-pagos.component.html',
    styleUrls: ['./deuda-actual-pagos.component.scss'],
    standalone: false
})
export class DeudaActualPagosComponent {
  @Input() debt?: Debt = {} as Debt | undefined;
  @Input() image: string = '';

  public list: any[] = [];

  constructor(public detalleService: DetalleService,
    public dataLayerService: DataLayerService,
    public seguimientoService: SeguimientoService,
    private translateService: TranslateService,
    public homeService: HomeService,
    public decimalPipe: DecimalPipe,
    public authService: AuthService,
    public router: Router) {
  }

  get title() {
    let titleResult: string = '';
    this.translateService.get('seguimiento.DeudaGPTotal.deudaPersonalCampanha', {
      campanha: this.detalleService.getDebtStartPeriodFormatted(this.debt?.debtStartPeriod ?? 0)
    }).subscribe((res) => {
      titleResult = res;
    })

    return titleResult;
  }

  get value() {
    return `${this.getValidateCurrentSymbol(this.detalleService.debts.currencySymbol)} ${this.decimalPipe.transform((this.debt?.personalDebt ?? 0), '1.2-2', DateHandling.getLocaleID())}`;
  }

  get originalAmount() {
    let titleResult: string = '';
    this.translateService.get('seguimiento.DeudaGPTotal.MontoOriginal', {
      originalAmount: `${this.getValidateCurrentSymbol(this.detalleService.debts.currencySymbol)} ${this.decimalPipe.transform((this.debt?.originalAmount?? 0), '1.2-2', DateHandling.getLocaleID())}`
    }).subscribe((res) => {
      titleResult = res;
    })

    return titleResult;
  }

  get description() {
    return this.detalleService.getDays(this.debt?.debtEnd ?? '');
  }

  get personalCapitalFormatted() {
    return `${this.getValidateCurrentSymbol(this.detalleService.debts.currencySymbol)} ${this.decimalPipe.transform((this.debt?.personalCapital ?? 0), '1.2-2', DateHandling.getLocaleID())}`;
  }

  get personalInterestExpensesFormatted() {
    return `${this.getValidateCurrentSymbol(this.detalleService.debts.currencySymbol)} ${this.decimalPipe.transform((this.debt?.personalInterestExpenses ?? 0), '1.2-2', DateHandling.getLocaleID())}`;
  }

  public getPaymentFormatted(totalPayment: number) {
    return `${this.getValidateCurrentSymbol(this.detalleService.debts.currencySymbol)} ${this.decimalPipe.transform((totalPayment ?? 0), '1.2-2', DateHandling.getLocaleID())}`;
  }

  public getTotalPaymentAmountFormatted(paymentAmount: number) {
    return `${this.getValidateCurrentSymbol(this.detalleService.debts.currencySymbol)} ${this.decimalPipe.transform((paymentAmount ?? 0), '1.2-2', DateHandling.getLocaleID())}`;
  }

  public getCampaignFormatted(campaign: number) {
    if (!campaign){
      return '';
    }

    let c = `C${campaign.toString().substring(campaign.toString().length - 4, campaign.toString().length - 2)}`;
    let s = `S${campaign.toString().substring(campaign.toString().length - 2, campaign.toString().length)}`
    return `${c}${s}`;
  }

  public getDueDateFormatted(expiration: any) {
    let momentDate = dayjs(expiration);
    return momentDate.format("DD/MM/YYYY");
  }

    getValidateCurrentSymbol(currentSymbol:string){
      return CommonUtils.validateCurrencySymbol(currentSymbol,this.authService.getCountryCode());
    }
}
