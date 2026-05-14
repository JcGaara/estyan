import { Component, ElementRef, HostListener, OnInit } from '@angular/core';
import { SeguimientoService } from '../../services/seguimiento.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { TranslateService } from '@ngx-translate/core';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { BackService } from 'src/app/shared/services/back.service';
import { IncorporaYGanaService } from '../../services/incorpora-y-gana.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { NgbModal, NgbNavChangeEvent } from '@ng-bootstrap/ng-bootstrap';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';

@Component({
    selector: 'app-incorpora-y-gana-boletin',
    templateUrl: './incorpora-y-gana-boletin.component.html',
    styleUrls: ['./incorpora-y-gana-boletin.component.scss'],
    standalone: false
})

export class IncorporaYGanaBoletinComponent  implements OnInit{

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
    public profileService: ProfileService,
    private modalService: NgbModal,
    private elRef: ElementRef,
    public parametersService: ParametersService
  ) {}

  async ngOnInit() {
    console.log('incorpora y gana boletin - ngOnInit');
    this.homeService.step = 0;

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

  openModalWhenPaid(content: any, $event: Event) {
    $event.preventDefault()
    this.dataLayerService.logEventPage("content_view", "/mi-campanha-actual/seguimiento_de_incorpora_y_gana/Ganaste/Conoce_cuando_te_pagaran", "Seguimiento "+this.profileService.userData.Name+" | Seguimiento Incorpora y Gana | Ganaste | Conoce cuándo te pagarán")
    this.modalService.open(content, { centered: true });
  }

  openModalPaymentMethods(content: any, $event: Event) {
    $event.preventDefault()
    this.dataLayerService.logEventPage("content_view", "/mi-campanha-actual/seguimiento_de_incorpora_y_gana/Ambas_pagan_pedidos/medios_de_pago", "Seguimiento "+this.profileService.userData.Name+" | Seguimiento Incorpora y Gana | Ambas pagan Pedidos | Medios de Pago")
    this.modalService.open(content, { centered: true });
  }

  ngOnDestroy() {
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
      currencySymbol: ''
    }

    if(parameters.length==0){
      return parametersObject;
    }

    parametersObject.Earnings_MAX_IG = parameters.find((param: any) => param.key === 'Earnings_MAX_IG').value;
    parametersObject.PublicSalesTargetPPED = parameters.find((param: any) => param.key === 'PublicSalesTargetPPED').value;
    parametersObject.EarningsPPED = parameters.find((param: any) => param.key === 'EarningsPPED').value;
    parametersObject.EarningsRET2 = parameters.find((param: any) => param.key === 'EarningsRET2').value;
    parametersObject.EarningsRET3 = parameters.find((param: any) => param.key === 'EarningsRET3').value;

    parametersObject.countryCode = this.authService.getCountryCode();
    parametersObject.year = this.homeService.getCampaignYear();
    parametersObject.campaign = this.homeService.getCampaign().padStart(2, '0');
    parametersObject.currencySymbol = parameters.find((param: any) => param.key === 'CurrencySymbol').valueString;
  
    return parametersObject;
  }

  onNavChange(changeEvent: NgbNavChangeEvent) {
     
     this.elRef.nativeElement.querySelector("#"+changeEvent.nextId).parentElement.classList.add("is-complete");
     let index =Array.prototype.indexOf.call(this.elRef.nativeElement.querySelector("#"+changeEvent.nextId).parentElement.parentElement.childNodes, this.elRef.nativeElement.querySelector("#"+changeEvent.nextId).parentElement);
     this.elRef.nativeElement.querySelector("#"+changeEvent.nextId).parentElement.parentElement.querySelector(".bar").style.width= (index*20)+"%";
     this.elRef.nativeElement.querySelector("#"+changeEvent.nextId).parentElement.parentElement.querySelector(".bar").style.transition ="all 0.5s ease-out";
     let  allNavItems=this.elRef.nativeElement.querySelector("#"+changeEvent.nextId).parentElement.parentElement.querySelectorAll(".nav-item");

     for (var i = 0; i < index; i++) {
      allNavItems[i].classList.add("is-complete");
      
    }
     
     for (var i = index + 1; i < 5; i++) {
      allNavItems[i].classList.remove("is-complete")
     }

     this.setDataLayer(index);
  }

    setDataLayer(currentIndex: number) {
      let labelDataLayer = '';
      let labelDataLayerContentPage = '';
      switch(currentIndex+1){
        case 1:
          labelDataLayer = "Incorporas";
          labelDataLayerContentPage = "Incorporas";
          break;
        case 2:
          labelDataLayer = "Ambas pasan pedido";
          labelDataLayerContentPage = "Ambas_pasan_pedido";
          break;
        case 3:
          labelDataLayer = "Ambas pagan su pedido";
          labelDataLayerContentPage = "Ambas_pagan_su_pedido";
          break;
        case 4:
          labelDataLayer = "Ganaste";
          labelDataLayerContentPage = "Ganaste";
          break;
        case 5:
          labelDataLayer = "Retenla y gana";
          labelDataLayerContentPage = "Retenla_y_gana";
          break;
        default:
          labelDataLayer = "Incorporas";
          labelDataLayerContentPage = "Incorporas";
          break;
      }

     this.dataLayerService.logEvent("event_click_boletin_stepper", "Campaña Actual | Campaña Actual Incorpora y Gana | " + labelDataLayer, "/mi-campanha-actual/seguimiento_de_incorpora_y_gana/"+labelDataLayerContentPage);
     this.dataLayerService.logEventPage("content_view", "/mi-campanha-actual/seguimiento_de_incorpora_y_gana/"+labelDataLayerContentPage, "Campaña Actual "+this.profileService.userData.Name+" | Campaña Actual Incorpora y Gana | "+labelDataLayer);	
	}

  onBack() {
    this.backService.back();
  }


}
