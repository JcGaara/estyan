import {  Component,  computed,  ElementRef,  inject,  input,  Input,  signal,  SimpleChanges} from '@angular/core';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import {  COMPONENTS_MAYA_MICAMPANIA,  ParametersKeys,  StorageKeys} from 'src/app/shared/utils/Constantes';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { Router } from '@angular/router';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { AppConfig } from 'src/app/app.config';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { ModalIsImComponent } from 'src/app/modules/seguimiento/components/modal-is-im/modal-is-im.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { HomeService } from 'src/app/modules/home/home.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ICampaingKey } from 'src/app/shared/models/ui';
import { GoReportComponent } from '@components/go-report/go-report.component';
import { BubbleGroupTemplateComponent } from 'src/app/shared/templates/bubble-group-template/bubble-group-template.component';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { BadgeComponent } from 'src/app/shared/standalone/badge/badge.component';
import { DecimalPipe, NgClass } from '@angular/common';
import { IconComponent } from 'src/app/shared/standalone/icon/icon.component';
import { NotificationComponent } from 'src/app/shared/standalone/notification/notification.component';

@Component({
  selector: 'app-indice-morosidad',
  imports: [BubbleGroupTemplateComponent, NgxTranslateModule, GoReportComponent, BadgeComponent, NgClass, DecimalPipe, IconComponent, NotificationComponent],
  templateUrl: './indice-morosidad.component.html',
  styleUrls: ['./indice-morosidad.component.scss'],
  standalone: true,
})
export class IndiceMorosidadComponent {
  @Input() im = 0.0;
  @Input() campaign: any;

  inRankCamp = input<number>(0);
  inSelectedCamp = input<ICampaingKey>({} as ICampaingKey);
  week = input<string>('');
  cards = input<any>({});
  rank = input<number>(0);
  projectionCamp = input<any>({});
  inDetail = input<any>({});
  inDebtsPay = input<any>({});

  inOnShowReport = signal<boolean>(true);
  showBadge = signal(false);
  maxImSano: number = 0;
  minImContralado: number = 0;
  maxImControlado: number = 0;
  minImAlto: number = 0;
  maxImAlto: number = 0;
  minImNoCobro: number = 0;
  // maxImNoCobro: number = 0;
  rangeColor: string = 'grey';
  imLabel: string = '';
  imBadge: string = '';
  imPercentage: number = 0;
  showImAlert = false;

  tagComponent: string = COMPONENTS_MAYA_MICAMPANIA.APP_INDICE_MOROSIDAD;
  utils = inject(CommonUtils);
  router = inject(Router);
  private modalService = inject(NgbModal);
  homeService = inject(HomeService);
  authService = inject(AuthService);

  originComponentIm = signal(ParametersKeys.CONF_COMPONENT_REPORT_APP_IM);
  originComponentDeuda2 = signal(ParametersKeys.CONF_COMPONENT_REPORT_APP_DEUDA_ACTUAL_02);

  constructor(
    public detalleService: DetalleService,
    public personalGroupService: GrupoPersonalService,
    public dataLayerService: DataLayerService,
    public profileService: ProfileService,
    public parametersService: ParametersService,
    public appConfig: AppConfig,
    public element: ElementRef,
  ) {}

  isCurrentCamp = computed(() => this.inSelectedCamp().flagCampaign === 'current');
  isUserDir = computed(() => this.inRankCamp() >= StorageKeys.RANK_DIR_JNR);
  showReport = computed(() => this.isUserDir() && this.isCurrentCamp() && this.inOnShowReport());

  personalDebt = computed<any[]>(() => this.inDebtsPay()?.personal?.debts || []);
  personalVencidas = computed(() => this.personalDebt().filter(x => x.debtEnd < 0 && !x.flgCancelDebt));

  get totalDebtFormatted() {
    const personalDebt = this.detalleService.debtsPayments?.personal?.totalDebt ?? 0;
    return personalDebt;
  }

  get totalDebtGpFormatted() {
    return this.detalleService.debtsPayments?.grupal?.totalDebtGp ?? 0;
  }

  getMinimumToPayForHealthyIM = computed(() => this.inDetail()?.minimumToPayForHealthyIM || 0);

  getMinimumToPayForControlledIM = computed(() => this.inDetail()?.minimumToPayForControlledIM || 0);

  ngOnChanges(changes: SimpleChanges) {
    this.setDataInidice();
  }

  openModalIndice($event: Event) {
    $event.preventDefault();
    let contentPage: any = this.dataLayerService.logEventBubbleContentPage(
      this.detalleService?.from,
      this.detalleService?.cardName,
      this.detalleService?.name,
    );
    this.dataLayerService.logEventBubble(
      'event_click_ventana_calculo_IM',
      'Ventana_como_calculo_im',
      contentPage,
      this.detalleService?.codigo,
      this.detalleService?.name,
    );
    // this.dataLayerService.logEvent("event_click_ventana_calculo_IM", "Ventana_como_calculo_im", "/mi-campanha-actual");
    this.router.navigate(['/consultoras/calculo-im']);
  }

  setDataInidice() {
    this.imPercentage = this.im * 100;
    //const prefijoParameter = this.profileService.userData.Rank >= 70 ? 'IM_DIR': 'IM';
    const prefijoParameter = 'IM_DIR'; //Se desactivo el parametro de CEM puesto q no viene datos de ODS

    let im1 = this.parametersService?.parameters?.find(
      (param: any) => param?.key === prefijoParameter + '_RANGE_1',
    );
    let im2 = this.parametersService?.parameters?.find(
      (param: any) => param?.key === prefijoParameter + '_RANGE_2',
    );
    let im3 = this.parametersService?.parameters?.find(
      (param: any) => param?.key === prefijoParameter + '_RANGE_3',
    );
    let im4 = this.parametersService?.parameters?.find(
      (param: any) => param?.key === prefijoParameter + '_RANGE_4',
    );

    if (im1) {
      this.maxImSano = im1.valueString.split('-')[1] ? Number(im1.valueString.split('-')[1]) : 0;
    }

    if (im2) {
      this.minImContralado = im2.valueString.split('-')[0] ? im2.valueString.split('-')[0] : 0;
      this.maxImControlado = im2.valueString.split('-')[1] ? im2.valueString.split('-')[1] : 0;
    }

    if (im3) {
      this.minImAlto = im3.valueString.split('-')[0] ? im3.valueString.split('-')[0] : 0;
      this.maxImAlto = im3.valueString.split('-')[1] ? im3.valueString.split('-')[1] : 0;
    }

    if (im4) {
      this.minImNoCobro = im4.valueString.split('-')[0] ? im4.valueString.split('-')[0] : 0;
      // this.maxImNoCobro = im4.valueString.split('-')[1] ? im4.valueString.split('-')[1] : 0;
    }

    if (this.maxImSano != 0 && this.im * 100 < this.maxImSano) {
      this.rangeColor = 'green';
      this.imLabel = 'saludable';
      this.imBadge = 'success';
    } else if (
      this.minImContralado != 0 &&
      this.maxImControlado != 0 &&
      this.im * 100 >= this.minImContralado &&
      this.im * 100 <= this.maxImControlado
    ) {
      this.showImAlert = false;
      this.rangeColor = 'black';
      this.imLabel = '';
      this.imBadge = '';
    } else if (
      this.minImAlto != 0 &&
      this.maxImAlto != 0 &&
      this.im * 100 >= this.minImAlto &&
      this.im * 100 <= this.maxImAlto
    ) {
      this.showImAlert = false;
      this.rangeColor = 'yellow';
      this.imLabel = 'riesgoso';
      this.imBadge = 'warning';
    } else if (
      this.minImNoCobro != 0 &&
      this.im * 100 > this.minImNoCobro
    ) {
      this.showImAlert = true;
      this.rangeColor = 'red';
      this.imLabel = 'noCobro';
      this.imBadge = 'danger';
    } else {
      this.showImAlert = false;
      this.rangeColor = 'gray';
      this.imLabel = 'saludable';
      this.imBadge = 'success';
    }
  }

  getLocaleID() {
    const countryCode =
      LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || '';
    return (
      'es-' + (countryCode.toUpperCase() ? countryCode.toUpperCase() : 'EC')
    );
  }
  viewDebts() {
    this.dataLayerService.logEventELEMENT(
      'event_click_card_deuda',
      'Mi deuda',
      '/mi-campanha-actual/',
      this.detalleService.detail.code,
      this.authService.getCountryCode(),
      this.detalleService.detail.directorTitle,
    );
    this.router.navigate(['/mi-campanha-actual/listado-deuda'], { state: { ...this.detalleService?.debtsPayments?.personal, ...{ consultantCode: this.inDetail()?.code, showReport: this.showReport() } } });
  }
  eventClickVerDeudoras() {
    this.dataLayerService.logEvent(
      'event_click_ver_consultoras_deudas',
      'Ver_consultoras_deudas',
      '/mi-campanha-actual',
    );
    this.dataLayerService.logEventPage(
      'content_view',
      '/mi-campanha-actual/deudas',
      'Mi Campaña Actual | Deudas',
    );
    this.router.navigate(['/inicio/deudas']);
  }

  open() {
    let contentPage: any = this.dataLayerService.logEventBubbleContentPage(
      this.detalleService?.from,
      this.detalleService?.cardName,
      this.detalleService?.name,
    );
    let flagCampaign = this.detalleService?.selectedCampaign?.flagCampaign;
    this.dataLayerService.logEventBubble(
      'event_click_desplegable',
      'Indice_de_morosidad',
      contentPage,
      this.detalleService?.codigo,
      this.detalleService?.name,
      flagCampaign,
    );
  }
  toggle(val: boolean) {
    this.showBadge.set(!val);
  }
  datos = signal<any>({});
  OpenModalIsIM(event: any) {
    this.dataLayerService.logEventELEMENT(
      'event_click_card_deuda',
      event.target.innerText,
      '/mi-campanha-actual/',
      this.detalleService.detail.code,
      this.authService.getCountryCode(),
      this.detalleService.detail.directorTitle,
    );
    event.stopPropagation(); // 🔑 evita toggle
    event.preventDefault(); // opcional pero recomendado
    this.datos.set({
      ...{ campanings: this.campaign },
      ...{ detail: this.inDetail() },
    });
    // if (this.authService.isStaff()) return;

    const modalRef = this.modalService.open(ModalIsImComponent, {
      windowClass: 'modal-im',
      backdrop: true,
      keyboard: false,
      centered: true,
    });
    modalRef.componentInstance.dataRecibida = this.datos;
    modalRef.componentInstance.badgeTheme = this.imBadge;
    modalRef.componentInstance.inSales = this.detalleService?.detail?.gv;
  }

  getValidateCurrentSymbol(currentSymbol: string) {
    return CommonUtils.validateCurrencySymbol(currentSymbol, this.authService.getCountryCode());
  }

}
