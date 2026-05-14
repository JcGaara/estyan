import { CommonModule, DecimalPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { StorageKeys } from 'src/app/shared/utils/Constantes';

@Component({
    selector: 'app-ganancia-resumen',
    imports: [CommonModule, NgxTranslateModule],
    templateUrl: './ganancia-resumen.component.html',
    styleUrls: ['./ganancia-resumen.component.scss'],
    standalone: true
})
export class GananciaResumenComponent {

  @Input() rank: number = 0;
  @Input() statusRank: number = 0;
  @Input() campaign: string = '';
  @Input() showDetails: boolean = true;

  constructor(
    private decimalPipe: DecimalPipe,
    public dataLayerService: DataLayerService,
    public detalleService: DetalleService,
    public authService: AuthService,
  ) { }

  //isUserDirSenior :boolean = false;
  //isUserDir :boolean = false;
  //isCEMS: boolean = false;
  //isCEM :boolean = false;
  //isASP: boolean = false;
  //isStatusCEMS :boolean = false;
  //isStatusASP: boolean = false;
  showSeguimiento: boolean = false;
  showIndiceMorosidad: boolean = false;
  toggleProfit = false;

  public _currentCampain : string ="";

  ngOnInit(): void {
    //this.getProfileData();
  }

  get currencySymbol () {
    return this.detalleService?.detail?.currencySymbol;
  };

  get profit() {
    return this.detalleService?.detail?.profit;
  }

  get profitFormatted() {
    return this.formatAmount(this.profit);
  }

  get discountScalePercentFormatted() {
    return this.detalleService?.detail?.discountScale !== null ? `${this.detalleService?.detail?.discountScale}%` : '';
  }

  get profitDiscountScale() {
    return this.detalleService?.detail?.profitDiscountScale ?? 0;
  }

  get profitDiscountScaleFormatted() {
    return this.formatAmount(this.profitDiscountScale);
  }

  get profitJoinEarn() {
    return this.detalleService?.detail?.profitJoinEarn ?? 0;
  }

  get profitJoinEarnFormatted() {
    return this.formatAmount(this.profitJoinEarn);
  }

  get profitPersonalGroup() {
    return this.detalleService?.detail?.profitPersonalGroup ?? 0;
  }

  get profitPersonalGroupFormatted() {
    return this.formatAmount(this.profitPersonalGroup);
  }

  get profitGrowByGrowing() {
    return this.detalleService?.detail?.profitGrowByGrowing ?? 0;
  }

  get profitGrowByGrowingFormatted() {
    return this.formatAmount(this.profitGrowByGrowing);
  }

  get profitTrainAsDir() {
    return this.detalleService?.detail?.profitTrainAsDir ?? 0;
  }

  get profitTrainAsDirFormatted() {
    return this.formatAmount(this.profitTrainAsDir);
  }

  get projectedCampaign() {
    return 'C' + (this.detalleService?.detail?.projectedCampaign != null ? this.detalleService.detail.projectedCampaign.toString().substr(4,2) : '');
  }
  
  get profitProjectedCampaign() {
    return this.detalleService?.detail?.profitProjectedCampaign ?? 0;
  }

  get profitProjectedCampaignFormatted() {
    return this.formatAmount(this.profitProjectedCampaign);
  }

  get profitLastCampaign() {
    return this.detalleService?.detail?.profitLastCampaign ?? 0;
  }

  get profitLastCampaignFormatted() {
    return this.formatAmount(this.profitLastCampaign);
  }


  get currentCampaign() {
    return this.campaign;
    // return `C${this.grupoVentaPersonal.campaign.toString().substring(this.grupoVentaPersonal.campaign.toString().length - 2, this.grupoVentaPersonal.campaign.toString().length)}`;
  }

  get lastCampaign() {
    return 'C' + parseInt(this.detalleService?.detail?.lastCampaign.toString().substr(4,2)).toString();
  }

  showProfitAlert() {

    this.detalleService.selectedCampaign
    return (this.profit < this.profitLastCampaign) && this.isUserDir && this.detalleService.selectedCampaign.flagCampaign=="current";
  }

  showGrowByGrowing() {
    return this.detalleService.detail.profitGrowByGrowing != null;
  }

  showTrainAsDir() {
    return this.detalleService.detail.profitTrainAsDir != null;
  }

  showProjectedInfo() {
    return  this.showDetails && 
            (this.isStatusCEMS || this.isStatusASP) &&
            this.detalleService.detail.profitProjectedCampaign != null && 
            this.detalleService.detail.profitProjectedCampaign != 0;
  }
  
  /*
  getProfileData() {
    this.isCEM = (this.rank == 30 ? true: false);
    this.isCEMS = (this.rank == 40 ? true: false);
    this.isASP = (this.rank == 60 ? true: false);
    this.isUserDir = (this.rank >= 70 ? true : false);
    this.isUserDirSenior = (this.rank > 70 ? true : false);

    this.isStatusCEMS = (this.statusRank == 40 ? true: false);
    this.isStatusASP = (this.statusRank == 60 ? true: false);
  }
  */

  get isCEM(){
    return this.rank == 30 ? true: false
  }

  get isCEMS(){
    return this.rank == 40 ? true: false
  }

  get isASP(){
    return this.rank == 60 ? true: false
  }

  get isUserDir(){
    return this.rank >= 70 ? true : false
  }

  get isUserDirSenior(){
    return this.rank > 70 ? true : false
  }

  get isStatusCEMS(){
    return this.statusRank == 40 ? true: false
  }

  get isStatusASP(){
    return this.statusRank == 60 ? true: false
  }


  showProfit() {
    let contentPage:any= this.dataLayerService.logEventBubbleContentPage(this.detalleService.from,this.detalleService.cardName,this.detalleService.name )
    this.dataLayerService.logEventBubble("event_click_mostrar_ganancia","Mostrar_ganancia",contentPage,this.detalleService.codigo,this.detalleService.name)
    this.toggleProfit = !this.toggleProfit;
  }

  getLocaleID() {
    const countryCode = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || "";
    return 'es-' + countryCode.toUpperCase();
  }

  private formatAmount(number: number, format: string = '1.2-2'){
    if(this.toggleProfit && this.detalleService?.detail?.profit!=null){
      return `${this.detalleService?.detail?.currencySymbol} ${this.decimalPipe?.transform(number, '1.2-2', this.getLocaleID())}`;
    }else{
      return `${this.detalleService?.detail?.currencySymbol} -----`;
    }
  }

  get flagCurrentCampain(){

    if(this._currentCampain==""){
      this._currentCampain = this.campaign;
      return true;
    }else{
      if(this._currentCampain==this.campaign){
        return true;
      }else{
        return false;
      }
    }
  }

  getValidateCurrentSymbol(currentSymbol:string){
    return CommonUtils.validateCurrencySymbol(currentSymbol,this.authService.getCountryCode());
  }
}
