import { CommonModule } from '@angular/common';
import { Component, inject, signal, OnInit, computed } from '@angular/core';
import { Router } from '@angular/router';
import { BackService } from 'src/app/shared/services/back.service';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { BadgeComponent } from 'src/app/shared/standalone/badge/badge.component';
import { ButtonRoundComponent } from 'src/app/shared/standalone/button-round/button-round.component';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { DebtsComponent } from 'src/app/shared/standalone/debts/debts.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ModalInteresesComponent } from 'src/app/modules/seguimiento/components/modal-intereses/modal-intereses.component';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { ApplicationCodes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { ScreenService } from 'src/app/shared/services/iu';

@Component({
  selector: 'app-listado-deudas',
  imports: [CommonModule, BadgeComponent, ButtonRoundComponent, DebtsComponent],
  standalone: true,
  templateUrl: './listado-deudas.component.html',
  styleUrl: './listado-deudas.component.scss',
})
export class ListadoDeudasComponent implements OnInit {
  utils = inject(CommonUtils);
  router = inject(Router);
  modalService = inject(NgbModal);
  backService = inject(BackService);
  detalleService = inject(DetalleService);
  dataLayerService = inject(DataLayerService);
  authService = inject(AuthService);
  parametersService = inject(ParametersService);
  public readonly screenService = inject(ScreenService);

  getData = signal<any>({});
  numberDebts = signal<number>(0);

  constructor() {
    if (this.router.currentNavigation()?.extras) {
      this.getData.set(this.router.currentNavigation()?.extras.state as any);
    } else {
      this.onBack();
    }
  }

  ngOnInit(): void {
    this.dataLayerService.logEventModal(
      'content_view',
      '/mi-campanha-actual/mi-deuda',
      this.detalleService.detail.code,
      this.authService.getCountryCode(),
      this.detalleService.detail.directorTitle,
    );
  }

  totalDebt = computed(() => this.getData()?.totalDebt || 0);
  showBtnPagar = computed(() => this.totalDebt() > 0);
  showReport = computed<boolean>(() => !!this.getData()?.showReport);
  personalDebt = computed<any[]>(() => this.getData()?.debts || []);
  personalVencidas = computed(() => this.personalDebt().filter(x => x.debtEnd < 0 && !x.flgCancelDebt));

  onBack() {
    this.backService.back();
  }
  async getDebts(item: any) {
    this.detalleService.debtsDetail = {} as any;
    let jsonDebtsPaymentsData =
      await this.detalleService.getDebtsDetailFromLocalStorage(
        item.personalDebtCode,
      );
    if (/*res.lastUpdateChange ||*/ jsonDebtsPaymentsData == '{}') {
      this.detalleService.getDebtsDetailFromBackend(
        item.personalDebtCode,
        this.getData().consultantCode,
      );
    }
  }
  openModalInteres($event: Event) {
    $event.preventDefault();
    this.dataLayerService.logEventPage(
      'content_view',
      '/seguimiento/como-calculo-el-interes',
      'Campaña Actual ' +
      this.detalleService.name +
      ' | Cómo calculo el interés',
    );
    this.modalService.open(ModalInteresesComponent, { centered: true });
  }

  validatePay() {
    if (this.authService.isStaff()) return;

    this.dataLayerService.logEventModal(
      'event_click_pagar_deuda',
      '/mi-campanha-actual/mi-deuda',
      this.detalleService.detail.code,
      this.authService.getCountryCode(),
      this.detalleService.detail.directorTitle,
    );

    if (this.authService.isAndinoCountry()) this.openSatelite();
    else this.getUrlPagoSeguro();
  }

  openSatelite() {
    if (this.authService.isStaff()) return;
    let link = document.createElement('a');
    let url = `/#/external/${ApplicationCodes.PagoSeguro}`;
    CommonUtils.handleClickRedirect(link, url);
  }

  getUrlPagoSeguro(): void {
    if (this.authService.isStaff()) return;
    let url_pay;

    if (this.authService.getCountryCode() === 'gt') {
      url_pay = this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.CONF_CAMPAIGN_CURRENT_PAY
        && x.key == ApplicationCodes.PagoEfectivoPDF)?.valueString;
    } else {
      url_pay = this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES
        && x.key == ApplicationCodes.PagoSeguro)?.valueString
    }
    window.open(url_pay, '_blank');
  }
}
