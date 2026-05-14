import { DecimalPipe } from '@angular/common';
import { Component, ElementRef, Input, OnInit,HostListener, signal, inject, input, computed } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { ModalDetalleDeudaComponent } from 'src/app/modules/seguimiento/components/modal-detalle-deuda/modal-detalle-deuda.component';
import { ModalInteresesComponent } from 'src/app/modules/seguimiento/components/modal-intereses/modal-intereses.component';

import { SeguimientoService } from 'src/app/modules/seguimiento/services/seguimiento.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { ApplicationCodes, COMPONENTS_MAYA_MICAMPANIA, StorageKeys } from 'src/app/shared/utils/Constantes';
import { DateHandling } from 'src/app/shared/utils/date-handling';

@Component({
    selector: 'app-deuda-actual',
    templateUrl: './deuda-actual.component.html',
    styleUrls: ['./deuda-actual.component.scss'],
    standalone: false
})
export class DeudaActualComponent implements OnInit {
  @Input() cantidadActivas: string = '1';
  @Input() periodoInactivo: string = 'C4 2023';
  @Input() rank: number = 0;
  @Input() consultantCode: number = 0;

  inIsUrlCamp = input<boolean>(false);
  inDebtsPay = input<any>({});
 
  flagCardsHome : Boolean = false;
  isAssistant: Boolean = false;
  isUserCNS: Boolean = false;
  countryCodesNotAllowedEfectuarPago = ['pe','bo','ec'];
  screenWidth: number;

  public tagComponent : string = "";
  //public urlredirect : string = "";
  public nameComponent : string = "";
  showBadge = signal(false);
utils = inject(CommonUtils);
  constructor(public detalleService: DetalleService,
    public dataLayerService: DataLayerService,
    public seguimientoService: SeguimientoService,
    public homeService: HomeService,
    public decimalPipe: DecimalPipe,
    public authService: AuthService,
    public router: Router,
    private modalService: NgbModal,
    private parametersService: ParametersService,
    public appConfig: AppConfig,
    public element: ElementRef,
    public profileService:ProfileService
  ) {
         this.screenWidth = window.innerWidth;
    this.nameComponent= element.nativeElement.tagName;
     /*
      const parameters: any = this.parametersService.parameters || [];
      const nameComponent : any = element.nativeElement.tagName;
      let item = parameters.filter((param: any) => param.group == StorageKeys.CONF_COMPONENT_REPORT && param.key==nameComponent.toUpperCase())[0];

      if(item){
        this.urlredirect = item.valueString;
        // this.tagComponent = item.valueString2;
      }
      */
      this.tagComponent = COMPONENTS_MAYA_MICAMPANIA.APP_INDICE_MOROSIDAD;
  }
  ngOnInit(): void {
    this.isAssistant = this.authService.isAssistant;
    this.isUserCNS = (this.rank == 10 ? true : false);
    //this.flagCardsHome  = (this.rank >= 30 ? false : true)
  }

  totalDebt = computed(() => this.inDebtsPay()?.personal?.totalDebt || 0);
  showBtnPagar = computed(() => this.totalDebt() > 0);
  personalDebt = computed<any[]>(() => this.inDebtsPay()?.personal?.debts || []);
  personalVencidas = computed(() => this.personalDebt().filter(x => x.debtEnd < 0 && !x.flgCancelDebt));

 async getDebts(item: any) {
    const auxCode = this.inIsUrlCamp() ? undefined : this.consultantCode;
    this.detalleService.debtsDetail = {} as any;
    let jsonDebtsPaymentsData = await this.detalleService.getDebtsDetailFromLocalStorage(item.personalDebtCode);
    if (/*res.lastUpdateChange ||*/ jsonDebtsPaymentsData == '{}') {
      this.detalleService.getDebtsDetailFromBackend(item.personalDebtCode, auxCode);
    }
  }

  get hasDebts() {
    if (this.detalleService.debts && this.detalleService.debts?.debts?.length) {
      return true
    }
    return false
  }

get getData() {
  return this.detalleService?.debtsPayments?.personal as any;
}
  get showSeccionDeudas(){
    const rankUserLogin = parseInt(this.profileService.userDataStorage.rank);
    let isPage = ["mi-campanha-actual"].filter(x=>window.location.href.includes(x))?.length>0
    return (isPage && rankUserLogin > 30) ? true : false
  }

  get numberFormatCampaign(){
    return this.homeService.campaign.replace(/^C0/i,'C');
  }

  eventClickVerDeudoras() {
    this.dataLayerService.logEvent("event_click_ver_consultoras_deudas", "Ver_consultoras_deudas", "/mi-campanha-actual");
    this.dataLayerService.logEventPage("content_view", "/mi-campanha-actual/deudas", "Mi Campaña Actual | Deudas");
    this.router.navigate(["/inicio/deudas"])
  }

  eventClickAccordionDeudaGrupal() {

    let contentPage:any= this.dataLayerService.logEventBubbleContentPage(this.detalleService.from,this.detalleService.cardName,this.detalleService.name )
    this.dataLayerService.logEventBubble("event_click_pestanas","Grupal_deuda_actual",contentPage,this.detalleService.codigo,this.detalleService.name)
  }

  eventClickAccordionDeuda() {
    this.dataLayerService.logEvent("event_click_desplegable", "Deuda_actual", "/mi-campanha-actual");
  }

  eventClickConsultarDeuda() {
    this.dataLayerService.logEvent("event_click_consultar_dueda", "Consultar_deuda", "/mi-campanha-actual");
  }

  eventClickEfectuarPago() {
    this.dataLayerService.logEvent("event_click_efectuar_pago", "Efectuar_pago", "/mi-campanha-actual");
  }
  
  eventClickAccordionDeudaPersonal() {
    let contentPage:any= this.dataLayerService.logEventBubbleContentPage(this.detalleService.from,this.detalleService.cardName,this.detalleService.name )
    this.dataLayerService.logEventBubble("event_click_pestanas","Personal_deuda_actual",contentPage,this.detalleService.codigo,this.detalleService.name)
  }

  get totalDebtFormatted() {
    const personalDebt = this.detalleService.debtsPayments?.personal?.totalDebt ?? 0;
    const groupDebt = this.detalleService.debtsPayments?.grupal?.totalDebtGp ?? 0;
    const amount = this.isUserCNS ? personalDebt : personalDebt + groupDebt;
    const formattedAmount = amount ? `${ this.getValidateCurrentSymbol(this.detalleService.debtsPayments?.personal?.currencySymbol ?? "")} ${this.decimalPipe.transform(amount, '1.2-2', DateHandling.getLocaleID())}` : '';
    return formattedAmount;
  }


  get personaltotalDebtFormatted(): string {
    return `${this.getValidateCurrentSymbol(this.detalleService.debtsPayments?.personal?.currencySymbol ?? '')} ${this.decimalPipe.transform((this.detalleService.debtsPayments?.personal?.totalDebt ?? 0), '1.2-2', DateHandling.getLocaleID())}`;
  }


  get totalDebtGpFormatted(): string {
    return `${this.getValidateCurrentSymbol(this.detalleService.debtsPayments?.grupal?.currencySymbol ?? '')} ${this.decimalPipe.transform((this.detalleService.debtsPayments?.grupal?.totalDebtGp ?? 0), '1.2-2', DateHandling.getLocaleID())}`;
  }

  get currencySymbol(): string {
    return `${this.getValidateCurrentSymbol(this.detalleService.debts?.currencySymbol ?? '')}`
  }

  get capitalGpFormatted() : string {
    return `${this.getValidateCurrentSymbol(this.detalleService.debtsPayments?.grupal?.currencySymbol ?? '')} ${this.decimalPipe.transform((this.detalleService.debtsPayments?.grupal?.capitalGp ?? 0), '1.2-2', DateHandling.getLocaleID())}`;
  }

  get interestExpensesGpFormatted() : string {
    return `${this.getValidateCurrentSymbol(this.detalleService.debtsPayments?.grupal?.currencySymbol ?? '')} ${this.decimalPipe.transform((this.detalleService.debtsPayments?.grupal?.interestExpensesGp ?? 0), '1.2-2', DateHandling.getLocaleID())}`;
  }

  open(){
    let contentPage:any= this.dataLayerService.logEventBubbleContentPage(this.detalleService.from,this.detalleService.cardName,this.detalleService.name )
    let flagCampaign= this.detalleService.selectedCampaign.flagCampaign 
    this.dataLayerService.logEventBubble("event_click_desplegable","Deuda_actual",contentPage,this.detalleService.codigo,this.detalleService.name,flagCampaign)
   }
  toggle(val: boolean) {
    this.showBadge.set(!val);
  }
   openModalInteres($event: Event) {
    $event.stopPropagation(); // 🔑 evita toggle
    $event.preventDefault(); // opcional pero recomendado
    this.dataLayerService.logEventPage("content_view", "/seguimiento/como-calculo-el-interes", "Campaña Actual "+this.detalleService.name+" | Cómo calculo el interés");
    this.modalService.open(ModalInteresesComponent, { centered: true });
  }

  openModalDetalleDeuda($event:Event, item:any){
    $event.preventDefault();
    this.detalleService.clearDebtsDetail()
    const modalRef = this.modalService.open(ModalDetalleDeudaComponent, { centered: true });
    modalRef.componentInstance.item = item;
    modalRef.componentInstance.consultantCode = this.consultantCode;
  }

  isAndinoCountries() : boolean{
    return this.authService.isAndinoCountry();
  }

  openSatelite(){
    if(this.authService.isStaff())
      return;
    let link = document.createElement('a');
    let url = `/#/external/${ApplicationCodes.PagoSeguro}`;
    CommonUtils.handleClickRedirect(link, url);
  }

  getUrlPagoSeguro(): void{
    let url_pay;
    if(this.authService.isStaff())
      return;

    if(this.authService.getCountryCode() === 'gt'){
      url_pay = this.parametersService.parameters?.find((x:any) => x.group == StorageKeys.CONF_CAMPAIGN_CURRENT_PAY 
      && x.key == ApplicationCodes.PagoEfectivoPDF)?.valueString;
    }else{
      url_pay =  this.parametersService.parameters?.find((x:any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES 
      && x.key == ApplicationCodes.PagoSeguro)?.valueString
    }
    
    window.open(url_pay, '_blank');
  }

  get getUrlDeuda(){

    return this.parametersService.parameters?.find((x:any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES 
      && x.key == ApplicationCodes.RptDeudas)?.valueString
  }

  get showPagoSeguro(){
    return !this.isAssistant 
      && !this.countryCodesNotAllowedEfectuarPago.includes(this.authService.getCountryCode())
  }

  public amountFormat(currencySymbol: string,amount: number) {
    return `${this.getValidateCurrentSymbol(currencySymbol)} ${this.decimalPipe.transform((amount?? 0), '1.2-2', DateHandling.getLocaleID())}`;
  }

  getDebtEndMessage(item: any): string {
    return this.detalleService.getDaysMessage(item.debtEnd);
  }

  getDiffDebtEnd(item: any): number {
    return this.detalleService.getDays(item.debtEnd);
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }


  getValidateCurrentSymbol(currentSymbol:string){
    return CommonUtils.validateCurrencySymbol(currentSymbol,this.authService.getCountryCode());
  }

}
