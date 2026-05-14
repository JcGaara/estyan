import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { Subject, Subscription, takeUntil } from 'rxjs';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { BackService } from 'src/app/shared/services/back.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { HomeService } from '../../home.service';

@Component({
    selector: 'app-inicio-ganador-informativo',
    templateUrl: './inicio-ganador-informativo.component.html',
    styleUrls: ['./inicio-ganador-informativo.component.scss'],
    standalone: false
})
export class InicioGanadorInformativoComponent {
  isStickyActive = false;
  private lastUpdateSubscription: Subscription | undefined;

  descripcionVentaInicioGanadorInformativo:any;
  currencySymbol = "";
  minimunAmountSales= 0;
  textoRegalo1 = "";
  textoRegalo2 = "";
  textoRegalo3 = "";

  valorizado = "";

  apiData: any = [];

  navTextArray: string[] = [
    "<h6 class='s-16 m-0'> <img loading='lazy' class='pe-3' src='../../../../../assets/v2/icons/icon-chevron-left.svg'> Anterior</h5>",
    "<h6 class='s-16 m-0'>Siguiente  <img loading='lazy' class='ps-3' src='../../../../../assets/v2/icons/chevron-right.svg'></h5>"
  ]

  customOptions: OwlOptions = {
    loop: false,
    autoplay: false,
    center: true,
    dots: false,
    autoHeight: false,
    autoWidth: false,
    nav: true,
    navText: this.navTextArray,
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 1,
      },
      1000: {
        items: 1,
      }
    },

  }
  private unsubscribe$ = new Subject<void>();
  private routerSubscription: Subscription | undefined;
  constructor(
    public homeService: HomeService,
    public personalGroupService: GrupoPersonalService,
    private authService: AuthService,
    public translate: TranslateService,
    public lastUpdateService: LastUpdateService,
    public backService: BackService,
    private router: Router,
    private dataLayerService: DataLayerService,
    public parametersService: ParametersService
    
  ) {

    this.backService.showBack = true;
 
  }

  async ngOnInit(){

    if(!this.routerSubscription){
      this.routerSubscription = this.router.events.subscribe((event: any) => {
        this.dataLayerService.logEventPage("content_view", this.router.url, "Inicio | Inicio Ganador | Informativo");
      });
      }


    this.descripcionVentaInicioGanadorInformativo = StorageKeys.PARAMETER_VENTA_INICIO_GANADOR_INFORMATIVO;
    this.translate.get(StorageKeys.PARAMETER_VALORIZADO_INICIO_GANADOR_INFORMATIVO, {currencySymbol:this.currencySymbol})

    .subscribe((res: string) => {
      this.valorizado = res
    });    

    this.translate.get(StorageKeys.PARAMETER_VENTA_INICIO_GANADOR_INFORMATIVO_REGALO1)
  
      .subscribe((res: string) => {
        this.textoRegalo1 = res
      });

    this.translate.get(StorageKeys.PARAMETER_VENTA_INICIO_GANADOR_INFORMATIVO_REGALO2)
  
      .subscribe((res: string) => {
        this.textoRegalo2 = res
      });

    this.translate.get(StorageKeys.PARAMETER_VENTA_INICIO_GANADOR_INFORMATIVO_REGALO3)
    
      .subscribe((res: string) => {
        this.textoRegalo3 = res
      });    
      
    this.initData();
    this.lastUpdateSubscription = this.lastUpdateService.ObserveLastUpdate().pipe(takeUntil(this.unsubscribe$)).subscribe((res) => {
      
      //if (res.origin == StorageKeys.PAGE_HOME) {
        let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.INICIO_GANADOR_DATA) || "{}";
        if (res.lastUpdateChange || jsonData === "{}") {
          this.homeService.getDataInicioGanadorProductBackEnd();
        } else {
          this.homeService.getDataInicioGanadorProductLocalStorage();
        }
     
    });      
   
  }

  ngOnDestroy(): void {

    
    if (this.lastUpdateSubscription) {

      this.lastUpdateSubscription.unsubscribe();

      this.unsubscribe$.next();
      // Completar el Subject para liberar recursos
      this.unsubscribe$.complete();

    }

    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  get getDataHome(){
    return this.apiData = this.homeService.dataWinningStartProduct
    
  }

  initData() {
    this.homeService.dataWinningStartProduct=[];
   }

  get GetCurrencySymbol() {

    const parameters: any = this.parametersService.parameters || [];
    if (parameters && parameters.find((param: any) => param.key === 'CurrencySymbol')) {
      return parameters.find((param: any) => param.key === 'CurrencySymbol').valueString;
    }
    return ""
  }

  get getMinimunAmountSales() {

    const parameters: any = this.parametersService.parameters || [];
    let group: any;
    let ganamasObject: any;
    if(parameters){
      group = parameters.filter((param: any) => param.group === 'GANAMAS');
      ganamasObject = group?.find((param: any) => param.key === 'N1');
      if (ganamasObject) {
        return ganamasObject.value;
      }
    }
    return 0
  }

  getCampaniaLiteral(campania : number) {
    switch (campania){
      case 1:
        return "1ra Campaña";
      case 2:
        return "2da Campaña";
      default:
        return "3ra Campaña";
    }
  }

  getOrderNumberLiteral(campaign: number){
    switch (campaign){
      case 1:
        return "primer";
      case 2:
        return "segundo";
      default:
        return "tercer";
    }
  }

  getTextoRegalo(campania : number){
    switch (campania){
      case 1:
        return this.textoRegalo1;
      case 2:
        return this.textoRegalo2;
      default:
        return this.textoRegalo3;
    }
  }

  productURL(data: any) {

    const countryCode = this.authService.getCountryCode();
    this.homeService.getCurrentCampaignFromLocalStorage();

    const year = this.homeService.currentcampaign?.year.toString() || '';
    const campaign = this.homeService.currentcampaign?.campaign.toString().padStart(2, '0') || '';

    return this.homeService.getImageProductLink(countryCode, year, campaign, data);
  }

  reemplazarImagen(event: any) {     event.target.src = '../../../../../assets/v3/images/no-imagen.svg';   }

  onBack() {
    this.backService.back();
  }

}
