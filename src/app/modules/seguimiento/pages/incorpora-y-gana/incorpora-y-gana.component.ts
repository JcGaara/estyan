import { Component, HostListener, OnInit } from '@angular/core';
import { SeguimientoService } from '../../services/seguimiento.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { TranslateService } from '@ngx-translate/core';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { Ganancia } from '../../interfaces/ganancia.interfaces';
import { BackService } from 'src/app/shared/services/back.service';
import { Subject, Subscription, takeUntil } from 'rxjs';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { IncorporaYGanaService } from '../../services/incorpora-y-gana.service';
import { Participante } from '../../interfaces/participante.interfaces';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';

@Component({
    selector: 'app-incorpora-y-gana',
    templateUrl: './incorpora-y-gana.component.html',
    styleUrls: ['./incorpora-y-gana.component.scss'],
    standalone: false
})

export class IncorporaYGanaComponent  implements OnInit{

  private lastUpdateSubscription: Subscription | undefined;

  public gananciasEmpty: Ganancia[] = [
    {
      nroCampana: '-',
      montoPedido: '-',
      diasAPagar: '-',
      recibes: '-',
    },
    {
      nroCampana: '-',
      montoPedido: '-',
      diasAPagar: '-',
      recibes: '-',
    },
    {
      nroCampana: '-',
      montoPedido: '-',
      diasAPagar: '-',
      recibes: '-',
    }
  ];

  private unsubscribe$ = new Subject<void>();
  constructor(
    public authService: AuthService,
    public seguimientoService: SeguimientoService,
    public dataLayerService: DataLayerService,
    public homeService: HomeService,
    public translate: TranslateService,
    public lastUpdateService: LastUpdateService,
    public incorporaYGanaService: IncorporaYGanaService,
    public personalGroupService: GrupoPersonalService,
    public backService: BackService,
    public parametersService: ParametersService
  ) {}

  async ngOnInit() {
  
    this.homeService.step = 0
    this.homeService.getHomeCampaign();
    this.incorporaYGanaService.clearParticipanteSelected();

    this.lastUpdateSubscription = this.lastUpdateService.ObserveLastUpdate().pipe(takeUntil(this.unsubscribe$)).subscribe((res) => {
    
        let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.GP_INCORPORA_Y_GANA_PARTICIPANTS_LIST) || "{}";
        if (res.lastUpdateChange || jsonData === "{}") {
          this.incorporaYGanaService.getListIncorporaYGanaBackend();
        } else {
          this.incorporaYGanaService.getDataIncorporaYGanaFromLocalStorageAndPopulate();
        }
     
    });

    this.backService.showBack = true;
  }

  isStickyActive = false;

  @HostListener('window:scroll', ['$event'])
  checkScroll() {
    const scrollTrigger = document.querySelector('.scroll-trigger');
    if (scrollTrigger) {
      const triggerPosition = scrollTrigger.getBoundingClientRect().top;
      this.isStickyActive = window.scrollY >= triggerPosition;
    }
  }

  ngOnDestroy() {
    if (this.lastUpdateSubscription) {
      this.lastUpdateSubscription.unsubscribe();
      this.unsubscribe$.next();
      // Completar el Subject para liberar recursos
      this.unsubscribe$.complete();
    }
  }

  selectItemParticipante(participante: Participante) {
    console.log("selectItemParticipante");
    this.dataLayerService.logEvent("event_click_participantes", participante.code, "/mi-campanha-actual/incorpora-y-gana");
    this.incorporaYGanaService.participanteSelected = participante;
  }

  get parameters() {
    const parameters: any = this.parametersService.parameters || [];

    let parametersObject = {
      Earnings_MAX_IG: '',
      PublicSalesTargetPPED: '',
      EarningsPPED: '',
      EarningsRET2: '',
      EarningsRET3: '',
      countryCode: '',
      year: '',
      campaign: '',
      ganamasN1: ''
    };

    if(parameters.length==0){
      return parametersObject;
    }
    
    parametersObject.Earnings_MAX_IG = parameters.find((param: any) => param.key === 'Earnings_MAX_IG').value;
    parametersObject.PublicSalesTargetPPED = parameters.find((param: any) => param.key === 'PublicSalesTargetPPED').value;
    parametersObject.EarningsPPED = parameters.find((param: any) => param.key === 'EarningsPPED').value;
    parametersObject.EarningsRET2 = parameters.find((param: any) => param.key === 'EarningsRET2').value;
    parametersObject.EarningsRET3 = parameters.find((param: any) => param.key === 'EarningsRET3').value;
    parametersObject.ganamasN1 = parameters.find((param: any) => param.key === 'N1').value;

    parametersObject.countryCode = this.authService.getCountryCode();
    parametersObject.year = this.homeService.getCampaignYear();
    parametersObject.campaign = this.homeService.getCampaign().padStart(2, '0');

    return parametersObject;
  }

  
  onBack() {
    this.backService.back();
  }

  mostrarMontoPagar() {
    
  }

  get paidCampaign() {
    let result = this.incorporaYGanaService.participanteSelected.paidCampaign;
    if(!result) return '';
    
    let week = result.substring(result.length - 2, result.length);
    let campaign = result.replace(week, '');
    console.log("campaign: " + campaign);
    console.log("week: " + week);
    
    return `${campaign} ${week}`;
  }

  getValidateCurrentSymbol(currentSymbol:string){
    if(currentSymbol !=""){
      return CommonUtils.validateCurrencySymbol(currentSymbol,this.authService.getCountryCode());
    }else{
      return currentSymbol;
    }

  }
  
}