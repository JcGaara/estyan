import { Component, computed, ElementRef, inject, input, OnInit, signal } from '@angular/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { ApplicationCodes, COMPONENTS_MAYA_MICAMPANIA, StorageKeys } from 'src/app/shared/utils/Constantes';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { BubbleGroupTemplateComponent } from 'src/app/shared/templates/bubble-group-template/bubble-group-template.component';
import { BadgeComponent } from 'src/app/shared/standalone/badge/badge.component';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { NotificationComponent } from 'src/app/shared/standalone/notification/notification.component';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { IconComponent } from 'src/app/shared/standalone/icon/icon.component';
import { ICampaingKey } from 'src/app/shared/models/ui';
import { ButtonRoundComponent } from 'src/app/shared/standalone/button-round/button-round.component';
import { STATUS_ID_CREDIT } from 'src/app/shared/models/api';
import { ProfileService } from 'src/app/modules/layout/profile.service';

@Component({
  selector: 'app-credito',
  imports: [NgbTooltipModule, BubbleGroupTemplateComponent, BadgeComponent, NgxTranslateModule, NotificationComponent, IconComponent, ButtonRoundComponent],
  templateUrl: './credito.component.html',
  styleUrls: ['./credito.component.scss'],
  standalone: true
})
export class CreditoComponent implements OnInit {
  public readonly utils = inject(CommonUtils);
  public readonly dataLayerService = inject(DataLayerService);
  public readonly detalleService = inject(DetalleService);
  public readonly authService = inject(AuthService);
  public readonly profileService = inject(ProfileService);
  public readonly parametersService = inject(ParametersService);
  inData = input<any>({} as any);
  inIsViewCamp = input<boolean>(false);
  inCurrencySimbol = input<string>("");
  inSelectedCamp = input<ICampaingKey>({} as ICampaingKey);
  inRankCamp = input<number>(0);
  isCantRequestCreditFortTG = input<boolean>(false);

  showBadgeHead = signal(false);

  pages = ['mi-campanha-actual',
    'grupo-personal/detalle',
    'inicio/reactivar/detalle',
    'inicio/deudas/detalle',
    'inicio/retener/detalle',
    'inicio/inicio-ganador/detalle',
    'inicio/sin-primer-pedido/detalle',
    'inicio/activas/detalle',
    'inicio/fenix/detalle']

  isShowRequestCreditOnBeHalf = false;

  public tagComponent: string = "";
  public urlredirect: string = "";

  constructor(public element: ElementRef) {
    const parameters: any = this.parametersService?.parameters || [];
    const nameComponent: any = element.nativeElement.tagName;
    let item = parameters.filter((param: any) => param.group == StorageKeys.CONF_COMPONENT_REPORT && param.key == nameComponent.toUpperCase())[0];
    if (item) {
      this.urlredirect = item.valueString;
      // this.tagComponent = item.valueString2;
    }
    this.tagComponent = COMPONENTS_MAYA_MICAMPANIA.APP_CREDITO;
  }

  ngOnInit(): void {
    if(this.authService.isAndinoCountry() && StorageKeys.SHOW_REQUEST_CREDIT_FOR_ANDINOS_ONBEHALF == false){
      this.isShowRequestCreditOnBeHalf =window.location.href.includes("mi-campanha-actual");
    }
    else if(this.authService.isAndinoCountry() && StorageKeys.SHOW_REQUEST_CREDIT_FOR_ANDINOS_ONBEHALF){
      //Se desactivo para andinos a requerimiento del pbi #41583
      //this.isShowRequestCreditOnBeHalf = false;
      this.isShowRequestCreditOnBeHalf = ["mi-campanha-actual"].filter(x=>window.location.href.includes(x))?.length>0
    }else{
      this.isShowRequestCreditOnBeHalf = this.pages.filter(x=>window.location.href.includes(x))?.length>0;
    }
    //this.getProfileData();
    //this.isSeguimientoPage = window.location.href.includes("mi-campanha-actual");
    //Se desactivo para andinos y TEC a requerimiento del pbi #41676
    //this.isShowRequestCredit = ["mi-campanha-actual"].filter(x=>window.location.href.includes(x))?.length>0
    //this.isShowRequestCreditOnBeHalf = ["mi-campanha-actual"].filter(x=>window.location.href.includes(x))?.length>0
  }

  //Viene this.inData().code vacio o null cuando es una recien incorporada
  isUserLoginDir = computed(() => (this.inData().code==null) || (this.inData().code=='') || (this.authService.getUserCode() == this.inData().code) || (Number(this.profileService.userDataStorage.rank) >= StorageKeys.RANK_DIR_JNR));
  statusCreditId = computed(() => this.inData()?.creditStatus ? this.inData().creditStatus?.toLowerCase() : STATUS_ID_CREDIT.NO_SOLICITADO);
  statusCreditUi = computed(() => this.inData()?.creditStatus || "No solicitado");
  isCurrentCamp = computed(() => this.inSelectedCamp().flagCampaign === 'current');
  isUserDir = computed(() => this.inRankCamp() >= StorageKeys.RANK_DIR_JNR);
  isStaff = computed(() => this.authService.isStaff());
  isAndinoCountries = computed(() => this.authService.isAndinoCountry());

  showBtnCredit = computed(() => {
    if (this.authService.isAndinoCountry()) {
      return this.isShowRequestCreditOnBeHalf && this.isUserLoginDir() && this.isCurrentCamp() && [STATUS_ID_CREDIT.CANCELADO, STATUS_ID_CREDIT.NO_SOLICITADO].includes(this.statusCreditId());
    } else {
      return this.isShowRequestCreditOnBeHalf && this.isUserLoginDir() && this.isCurrentCamp() && this.isCantRequestCreditFortTG();
    }
  });
  showCreditTotalDir = computed(() => this.isUserDir() && [STATUS_ID_CREDIT.APROBADO, STATUS_ID_CREDIT.CERRADO, STATUS_ID_CREDIT.RETENDIO].includes(this.statusCreditId()));
  showCreditTotalNoDir = computed(() => !this.isUserDir() && [STATUS_ID_CREDIT.APROBADO, STATUS_ID_CREDIT.CERRADO, STATUS_ID_CREDIT.RETENDIO].includes(this.statusCreditId()));
  showTooltip = computed(() => this.isCurrentCamp() && this.creditBalanceInFavor() && !this.isAndinoCountries());
  showUseCredit = computed(() => [STATUS_ID_CREDIT.APROBADO, STATUS_ID_CREDIT.CERRADO, STATUS_ID_CREDIT.RETENDIO].includes(this.statusCreditId()));
  showAvailableCredit = computed(() => this.statusCreditId() !== STATUS_ID_CREDIT.NO_SOLICITADO);

  textBadgeHead = computed(() => this.isUserDir() ? '' : this.statusCreditUi());
  totalCredit = computed(() => this.inData().totalCredit || 0);
  limitCredit = computed(() => this.inData().limitCredit || 0);
  creditAvaliable = computed(() => this.inData().availableBalance || 0);
  creditBalanceInFavor = computed(() => this.inData().creditBalanceInFavor || 0);
  creditUse = computed(() => {
    const creditUseTotal = this.limitCredit() - this.creditAvaliable();
    return creditUseTotal < 0 ? 0 : creditUseTotal;
  });
  creditUseFormatted = computed(() => {
    if (this.creditUse()) return this.utils.formatAmountSimbolDecimal(this.creditUse(), { simbol: this.inCurrencySimbol(), decimal: false });
    else return `${this.inCurrencySimbol()}0`;
  });
  creditAvaliableFormatted = computed(() => {
    if (this.statusCreditId() === STATUS_ID_CREDIT.CANCELADO) return `${this.inCurrencySimbol()}0`;
    if (this.statusCreditId() === STATUS_ID_CREDIT.RECHAZADO) return `-`;
    if (this.creditAvaliable()) return this.utils.formatAmountSimbolDecimal(this.creditAvaliable(), { simbol: this.inCurrencySimbol(), decimal: false });
    else return `${this.inCurrencySimbol()}0`;
  });
  totalCreditFormatted = computed(() => this.utils.formatAmountSimbolDecimal(this.totalCredit(), { simbol: this.inCurrencySimbol(), decimal: false }));
  creditBalanceInFavorFormatted = computed(() => this.utils.formatAmountSimbolDecimal(this.creditBalanceInFavor(), { simbol: this.inCurrencySimbol(), decimal: false }));
  totalCreditYanbalFormatted = computed(() => this.utils.formatAmountSimbolDecimal(this.limitCredit(), { simbol: this.inCurrencySimbol(), decimal: false }));

  valuesByStatusCredit = computed(() => {
    switch (this.statusCreditId()) {
      case STATUS_ID_CREDIT.APROBADO: return { alertText: "", alertTheme: "", alertIcon: "", badgeText: this.statusCreditUi(), badgeTheme: "success_border" }
      case STATUS_ID_CREDIT.CERRADO: return { alertText: "cerrado", alertTheme: "warning", alertIcon: "triangle", badgeText: this.statusCreditUi(), badgeTheme: "warning_border" }
      case STATUS_ID_CREDIT.RETENDIO: return { alertText: "retenido", alertTheme: "warning", alertIcon: "triangle", badgeText: this.statusCreditUi(), badgeTheme: "warning_border" }
      case STATUS_ID_CREDIT.CANCELADO: return { alertText: "cancelado", alertTheme: "danger", alertIcon: "circle_error", badgeText: this.statusCreditUi(), badgeTheme: "danger_border" }
      case STATUS_ID_CREDIT.RECHAZADO: return { alertText: "rechazado", alertTheme: "danger", alertIcon: "circle_error", badgeText: this.statusCreditUi(), badgeTheme: "danger_border" }
      case STATUS_ID_CREDIT.NO_SOLICITADO: return { alertText: "", alertTheme: "", alertIcon: "", badgeText: this.statusCreditUi(), badgeTheme: "info_border", }
      default: return { alertText: "", alertTheme: "", alertIcon: "", badgeText: "", badgeTheme: "", }
    }
  });

  toggle(val: boolean) {
    this.showBadgeHead.set(!val);
  }

  open() {
    let contentPage: any = this.dataLayerService.logEventBubbleContentPage(this.detalleService?.from, this.detalleService?.cardName, this.detalleService?.name)
    this.dataLayerService.logEventBubble("event_click_desplegable", "Credito_confianza", contentPage, this.detalleService?.codigo, this.detalleService?.name, this.inSelectedCamp().flagCampaign)
  }

  openSatelite() {
    if(this.isStaff()){
      return;
    }
    if (this.showBtnCredit() ) {
      let link = document.createElement('a');
      let url = `/#/external/${ApplicationCodes.SolcitarCredito}`
      if (this.pages.filter(x => window.location.href.includes(x))) {
        let codigoConsultant = this.detalleService?.codigo;
        if(codigoConsultant==null || codigoConsultant==''){
          codigoConsultant = this.authService.getUserCode();
        }
        url = url + `?consultantCode=${encodeURIComponent(codigoConsultant)}`;
      }

      
      CommonUtils.handleClickRedirect(link, url);
    }
  }
}