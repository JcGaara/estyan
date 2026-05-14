import { DecimalPipe } from '@angular/common';
import { Component, ElementRef, Input, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ModalMrmComponent } from 'src/app/modules/seguimiento/components/modal-mrm/modal-mrm.component';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { COMPONENTS_MAYA_MICAMPANIA, StorageKeys } from 'src/app/shared/utils/Constantes';

@Component({
    selector: 'app-venta-grupo-personal',
    templateUrl: './venta-grupo-personal.component.html',
    styleUrls: ['./venta-grupo-personal.component.scss'],
    standalone: false
})
export class VentaGrupoPersonalComponent implements OnInit {
  @Input() rank: number = 0;
  @Input() mrm: number = 0;
  @Input() campaign: string = '';
  @Input() flagCampaign: string = 'current';

  isBarSelected: boolean = false;
  barNameSalected: string = '';

  barSelected: string = '';
  public tagComponent : string = "";
  public urlredirect : string = "";

  constructor(
    private decimalPipe: DecimalPipe,
    public dataLayerService: DataLayerService,
    private modalService: NgbModal,
    public detalleService: DetalleService,
    public parametersService: ParametersService,
    public appConfig: AppConfig,
    public element: ElementRef,
    public authService: AuthService,
  ) {
      const parameters: any = this.parametersService?.parameters || [];
      const nameComponent : any = element.nativeElement.tagName;
      let item = parameters.filter((param: any) => param.group == StorageKeys.CONF_COMPONENT_REPORT && param.key==nameComponent.toUpperCase())[0];
      if(item){
        this.urlredirect = item.valueString;
        // this.tagComponent = item.valueString2;
      }
      this.tagComponent = COMPONENTS_MAYA_MICAMPANIA.APP_VENTA_GRUPO_PERSONAL;
   }

  ngOnInit(): void {
    this.getProfileData();

  }

  get growthGoalPercentage() {
    return !this.isUserCNS ? this.detalleService?.detail?.growthGoalPercentage : this.ganaMasLevel?.value;
  }

  getProfileData() {
    
   
    
  }

  get showIndiceMorosidad() 
  {  return (this.rank <= 30 ? false : true)

}

  get isUserDirSenior (){
      return this.rank > 70 ? true : false
  }


  get showSeguimiento() { return  (this.rank >= 30 && this.rank <= 60 ? true : false);}
  get isUserCNS() { return  (this.rank == 10 ? true : false); }
  get isUserDir() { return (this.rank >= 70 ? true : false);}


  get title(): string {
    return 'home.bubbles.personalGroupSales.title.0';
  }

  get subTitle(): string {
    return !this.isUserCNS ? 'home.bubbles.personalGroupSales.personalSaleLabel' : 'home.bubbles.personalGroupSales.personalPublicSaleLabel';
  }

  private formatAmount(number: number, format: string = '1.2-2'){
    return `${this.detalleService?.detail?.currencySymbol} ${this.decimalPipe?.transform(number, '1.2-2', this.getLocaleID())||"" }`;
  }

  get labelGoal(): string {
    return this.isUserCNS ? 'home.bubbles.personalGroupSales.growGoalGanaMasLabel' : 'home.bubbles.personalGroupSales.totalCreditLabel';
  }

  get growthGoalBar(): number {
    return this.isUserCNS ? this.ganaMasLevel?.value : this.detalleService.detail?.growthGoal;
  }

  get ganaMasLevel(): any {
    let ganaMasGoal = this.parametersService.parameters.filter((x: { group: string }) => x.group == 'GANAMAS');
    let ganaMasN1 = ganaMasGoal.findIndex((x: { key: string }) => x.key == 'N1');

    let ganaMasNextLevel = ganaMasGoal.filter((x: { value: number }) => x.value < this.personalSale).length ;
    ganaMasNextLevel = ganaMasNextLevel >= ganaMasGoal.length ? ganaMasGoal.length - 1 : ganaMasNextLevel;
    let ganaMasLevel = ganaMasGoal.findIndex((x: { value: number }) => x.value < this.personalSale) == -1 ? ganaMasN1 : ganaMasNextLevel;
    let ganaMas = ganaMasGoal[ganaMasLevel];

    if (!ganaMas) {
        return { key: '', value: null }; // Default object when ganaMas is not found
    }

    return ganaMas;
  }

  get ganaMasLevelAmountFormatted(): string {
    return this.formatAmount(this.ganaMasLevel?.value);
  }

  get personalSale() {
    return this.detalleService?.detail?.pv;
  }

  get personalSaleFormatted() {
    return this.formatAmount(this.personalSale);
  }


  get getTotalAmount() {

    return Math.max(
    this.personalSale, 
    this.growthGoalBar, 
    this.netSalesGp);
  }


  get salesAmount() {

    let salesAmount = 0;
    if (this.isUserDirSenior) {
  
      salesAmount = this.detalleService?.detail?.familySaleCamp > 0 ? this.detalleService?.detail?.familySaleCamp : (this.detalleService?.detail?.gv > 0 ? this.detalleService?.detail?.gv : this.personalSale);

      if( this.detalleService?.detail?.familySaleCamp > 0 && this.detalleService?.detail?.gv>0 &&  this.detalleService?.detail?.gv>=this.detalleService?.detail?.familySaleCamp ){
        salesAmount = this.detalleService?.detail?.gv;
      }
    
    } else if (this.isUserCNS) {
      salesAmount = this.personalSale;
    } else {
      salesAmount = this.detalleService?.detail?.gv;
    }
    return salesAmount;
  }

  get saleAmountFormatted(): string {
    return this.formatAmount(this.salesAmount);
  }

  get saleGroupAmountFormatted(): string {
    return this.formatAmount(this.detalleService?.detail?.gv);
  }

  get growthGoalFormatted(): string {
    return this.formatAmount(this.detalleService?.detail?.growthGoal ?? 0);
  }

  get totalCreditFormated(): string {
    return this.formatAmount(this.detalleService?.detail?.totalCredit);
  }

  get saleTotalAmountNumber(): number {
    return this.personalSale + this.netSalesGp;
  }

  get saleTotalAmountFormatted(): string {
    return this.formatAmount(this.saleTotalAmountNumber);
  }

  get growGoalDiffNumber(): number {
    return !this.isUserCNS ? this.detalleService?.detail?.growthGoal - this.saleTotalAmountNumber : this.ganaMasLevel?.value - this.personalSale;
  }

  get growGoalPercent(): number {
    return this.detalleService?.detail?.mrmAmount - this.saleTotalAmountNumber;
  }

  get netSalesGp(): number {
    return this.salesAmount - this.personalSale;
  }

  get netSalesGpFormatted(): string {
    return this.formatAmount(this.netSalesGp);
  }

  get growGoalDiff(): string {
    return this.formatAmount(Math.abs(this.growGoalDiffNumber));
  }


  get consultantRolDef(): string {
    return this.rank >= 70 ? 'DIR' : 'NODIR';
  }

  get mrmPercent(): number {
    return this.mrm * 100;
  }

  get mrmAmount(): number {
    return (this.mrm * this.detalleService?.detail?.growthGoal) || 0;
  }

  get groupSale() {
    return this.detalleService?.detail?.gv;
  }

  get gvSale(): number {
    
    return this.detalleService?.detail?.gv
    
  }

  get gvSaleFormatted(): string {
    return this.formatAmount(this.gvSale);
  }


  get getLastCampaignFormatted() {
    return this.campaign;
    // return `C${this.grupoVentaPersonal.campaign.toString().substring(this.grupoVentaPersonal.campaign.toString().length - 2, this.grupoVentaPersonal.campaign.toString().length)}`;
  }

  get familiarSale(): number {
    return  this.detalleService?.detail?.familySaleCamp > this.detalleService?.detail?.gv  ? this.detalleService?.detail?.familySaleCamp : this.detalleService?.detail?.gv;
  }
  
  get familiarSaleFormatted(): string {
    return this.formatAmount(this.familiarSale);
  }

  getLocaleID() {
    const countryCode = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || "";
    return 'es-' + countryCode.toUpperCase();
  }

  openModalMRM($event: Event) {
    $event.preventDefault();
    //this.dataLayerService.logEvent("event_click_ventana_meta", "Ventana_que_es_meta", "/mi-campanha-actual");
    let contentPage: any = this.dataLayerService?.logEventBubbleContentPage(this.detalleService?.from, this.detalleService?.cardName, this.detalleService?.name)
    this.dataLayerService.logEventBubble("event_click_ventana_meta", "Ventana_que_es_meta", contentPage, this.detalleService?.codigo, this.detalleService?.name)

    contentPage = this.dataLayerService.logEventBubbleContentPage(this.detalleService?.from, this.detalleService?.cardName, this.detalleService?.name)
    this.dataLayerService.logEventBubblePage("content_view", "Como se define la Meta de Venta de Campaña", contentPage, this.detalleService?.codigo, this.detalleService?.name)
    // this.dataLayerService.logEventPage("content_view", "/mi-campanha-actual/como-se-define-la-meta-de-cada-campana", "Como se define la Meta de Venta de Campaña");
    let modalRef = this.modalService.open(ModalMrmComponent, { centered: true });
    modalRef.componentInstance.data = {
      isUserDir: this.isUserDir,
      rank: this.rank,
      mrm: this.mrm,//this.mrmPercent,
      mrmAmount: this.mrm, //this.mrmAmount,
      currencySymbol: this.detalleService?.detail?.currencySymbol,
      growthGoal: 5600,//this.detalleService.detail.growthGoal,
      nextStatus: 'ASP' // dummy
    }
  }

  open() {
    let contentPage: any = this.dataLayerService?.logEventBubbleContentPage(this.detalleService?.from, this.detalleService?.cardName, this.detalleService?.name)
    let flagCampaign= this.detalleService?.selectedCampaign?.flagCampaign 
    this.dataLayerService?.logEventBubble("event_click_desplegable", "Venta_Grupo_Personal", contentPage, this.detalleService?.codigo, this.detalleService?.name,flagCampaign)
  }

  onTooltipOpened($event:any){
     this.isBarSelected = true;
     this.barNameSalected = $event;
      console.log($event);
  }

  onTooltipHidden($event:any){
    this.isBarSelected = false;
  }


  openToolTip1(event: MouseEvent) {
    this.isBarSelected = true;
    this.barNameSalected = 'bar1';
    
  }

  openToolTip1Close(event: MouseEvent) {
    this.isBarSelected = false;
    this.barNameSalected = 'closeBar1';
  }

  openToolTip2(event: MouseEvent) {
    this.isBarSelected = true;
    this.barNameSalected = 'bar2';
  }

  openToolTip2Close(event: MouseEvent) {
    this.isBarSelected = false;
    this.barNameSalected = 'closeBar2';
  }

  openToolTip3(event: MouseEvent) {
    this.isBarSelected = true;
    this.barNameSalected = 'bar3';
  }

  openToolTip3Close(event: MouseEvent) {
    this.isBarSelected = false;
    this.barNameSalected = 'closeBar3';
  }



  public get isMobile(){
    return StorageKeys.detectMob();
  }


  getValidateCurrentSymbol(currentSymbol:string){
    return CommonUtils.validateCurrencySymbol(currentSymbol,this.authService.getCountryCode());
  }

}
