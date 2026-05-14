import { AfterViewInit, Component, ElementRef, HostListener, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { HiddeLoaderService } from 'src/app/shared/services/hidde-loader-banner';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { ApplicationCodes, BANNER_TYPES, statusTracker, StorageKeys } from 'src/app/shared/utils/Constantes';
import { HomeService } from '../../home.service';
import { Subject, Subscription,  } from 'rxjs';

import { ParametersService } from 'src/app/shared/services/parameters.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { BannerCarouseCompleteService } from 'src/app/shared/services/banner-carousel-complete.service';
import { Router } from '@angular/router';
import { ConstantesDataLayer } from 'src/app/shared/utils/ConstantesDataLayer';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';

@Component({
    selector: 'app-anuncios',
    templateUrl: './anuncios.component.html',
    styleUrls: ['./anuncios.component.scss'],
    standalone: false
})
export class AnunciosComponent implements OnInit, OnDestroy,AfterViewInit {
  @ViewChild('wrapCarrouselAnuncios', { static: false }) wrapCarrouselRef!: ElementRef;
  private lastUpdateSubscription: Subscription | undefined;
  private unsubscribe$ = new Subject<void>();
  isDesktop = false;
  @Input() completeIsBanner: boolean = false;
  @Input() withTracking: boolean = false;
  @Input() showByRank: boolean = false;
  
  options: OwlOptions={};

  optionsDesktop: OwlOptions = {}
  carrouselWidth: any;

  
  constructor(public homeService: HomeService,
    public lastUpdateService: LastUpdateService,
    public appConfig: AppConfig,
    public translate: TranslateService,
    public personalGroupService: GrupoPersonalService,
    public authService: AuthService,  
    public hiddeLoaderService:HiddeLoaderService,
    public parametersService: ParametersService,
    public profileService: ProfileService,
    private bannerCarouseCompleteService: BannerCarouseCompleteService,
    private route: Router,
    private dataLayerService:DataLayerService

  ) {
  }

    ngOnInit() {
      this.checkScreenSize();
      this.homeService.winningStartBannerComplete = false;

     

      this.bannerCarouseCompleteService.sharedVariable$.subscribe(({ BANNER_TYPES_SECTION, IS_COMPLETE }) => {
        if (BANNER_TYPES_SECTION == BANNER_TYPES.BANNER) {
          this.obtenerParametrosBannerCarousel();
          this.calculateCarrouselWidth();
        }
/*
        if (BANNER_TYPES_SECTION == BANNER_TYPES.WINNINGSTART) {
          this.obtenerParametrosBannerCarousel();
        }
*/
      });
  }

  ngAfterViewInit() {

    this.options.loop =false;
    // Calcular el ancho del carrusel después de que la vista se haya inicializado
    this.calculateCarrouselWidth();
    
    // También calcular el ancho cuando la ventana cambie de tamaño
    window.addEventListener('resize', () => {
      this.calculateCarrouselWidth();
    });
  }

  private calculateCarrouselWidth() {
    if (this.wrapCarrouselRef && this.wrapCarrouselRef.nativeElement) {
      const element = this.wrapCarrouselRef.nativeElement;
      this.carrouselWidth = element.offsetWidth;
      
      // Calcular si el loop debe estar activo
      this.calculateLoopOption();
      
      console.log('Ancho del carrusel material-campanhal:', this.carrouselWidth + 'px');
    }
  }

  private calculateLoopOption() {
    if (this.homeService.carouselBanner && this.homeService.carouselBanner.length > 0) {
      const itemWidth = 300; // Ancho de cada item
      const margin = 16; // Margen entre items
      const totalItemsWidth = (itemWidth + margin) * this.homeService.carouselBanner.length;
      
      // Si el ancho total de los items es menor o igual al ancho del contenedor, no necesitamos loop
      const shouldLoop = totalItemsWidth > this.carrouselWidth;
      
      // Actualizar las opciones del carrusel
      this.options = {
        ...this.options,
        loop: shouldLoop,
        autoplay: shouldLoop
      };
      
     
    }
  }

  ngOnDestroy(): void {
    if (this.lastUpdateSubscription) {
      this.lastUpdateSubscription.unsubscribe();
      this.unsubscribe$.next();
      // Completar el Subject para liberar recursos
      this.unsubscribe$.complete();
    }
  }

  async obtenerParametrosBannerCarousel() {

    this.setInitializeOptions();
    if (this.parametersService.parameters.length==0) {
      await this.parametersService.loadDataParameters();
    }  
     
     
    if (this.parametersService.parameters && this.parametersService.parameters.length && this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER_CAROUSEL).length > 0) {

     
      this.setIntializeOptionsDesktop();
      const parameter_carousel_loop = this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER_CAROUSEL && x.key == 'LOOP')?.valueBoolean;
      const parameter_carousel_autoplay = this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER_CAROUSEL && x.key == 'AUTOPLAY')?.valueBoolean;
      const parameter_carousel_autoplay_timeout = this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER_CAROUSEL && x.key == 'AUTOPLAY')?.value;

      //this.options.loop = parameter_carousel_loop;
      //this.options.autoplay = parameter_carousel_autoplay;
      //this.options.autoplayTimeout = parameter_carousel_autoplay_timeout;

      const size_carrousel=this.homeService.carouselBanner.length+this.homeService.fillBannerList.length;
      this.optionsDesktop.loop=false
      this.optionsDesktop.autoplay=false
      this.optionsDesktop.autoplayTimeout=0
      if(size_carrousel>4){
        this.optionsDesktop.loop = parameter_carousel_loop;
        this.optionsDesktop.autoplay = parameter_carousel_autoplay;
        this.optionsDesktop.autoplayTimeout = parameter_carousel_autoplay_timeout;
      }
    }
  }

  public get isMobile(){
    return StorageKeys.detectMob();
  }

  public getUrlImagen(slideItem: any):string{
    let url = '';
    if(this.isMobile){ // Si es móvil
      url = slideItem.imagen ?? slideItem.imagenDesktop;
    }else{ // Si es desktop
      url = slideItem.imagenDesktop ?? slideItem.imagen;
    }
    return url;
  }

setInitializeOptions(): void {
  this.options = {
      loop: false,
      mouseDrag: true,
      touchDrag: true,
      pullDrag: false,
      nav: true,
      autoWidth: true,
      dotsData: false,
      dots: true,
      navSpeed: 700,
      margin: 16,
      autoHeight: false,
      autoplay: false,
      navText: ['<i class="icon-arrow-left">', '<i class="icon-arrow-right">'],
      responsive: {
        0: {
          items: 1
        },
        400: {
          items: 1
        },
        740: {
          items: 1
        },
        940: {
          items:4
        }
      }
    }
  }

  setIntializeOptionsDesktop(): void {

    this.optionsDesktop = {
      loop: false,
      mouseDrag: true,
      touchDrag: true,
      pullDrag: false,
      nav: false,
      autoWidth: true,
      dotsData: true,
      dots: true,
      navSpeed: 700,
      margin: 16,
      autoHeight: false,
      autoplay: true,
      responsive: {
        0: {
          items: 1
        },
        400: {
          items: 1
        },
        740: {
          items: 1
        },
        940: {
          items:4
        }
      },
   
    }
  

  }
  @HostListener('window:resize', ['$event'])
  onResize(): void {
    this.checkScreenSize(); // Recalcula la variable al redimensionar
  }

  checkScreenSize(): void {
    console.log("window.innerWidth",window.innerWidth);
    this.isDesktop = window.innerWidth >= 1024; // Calcula el estado
  }
  openDetailTracker(orderTracker:any){
    if(!this.authService.isAndinoCountry() && (this.authService.isAssistant || this.authService.isStaff()))
      return;
    this.dataLayerService.logEvent("event_click_anuncios","Pedido " + orderTracker.orderType, "/inicio");
    if(!this.authService.isAndinoCountry()){
      let url = new URL(this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES && x.key == ApplicationCodes.ReporetePedidoIndividual)?.valueString);     
      //url.search = '';
      //url.pathname += `/${orderTracker.orderCode}`;
      window.location.href = url.toString();
    }
    else{
      this.route.navigateByUrl('/mis-pedidos/reporte-de-pedidos#' + orderTracker.orderCode);
    }
  }
  openResume(){
    if(!this.authService.isAndinoCountry() && (this.authService.isAssistant || this.authService.isStaff()))
      return;

    this.dataLayerService.logEvent("event_click_anuncios","Resumen Pedido", "/inicio");

    if(!this.authService.isAndinoCountry()){
      const url:string = this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES && x.key == ApplicationCodes.ReporetePedidos)?.valueString;
      window.location.href = url;
    }
    else{
      this.route.navigateByUrl('/mis-pedidos/reporte-de-pedidos');
    }
  }

  productURL(data: any) {

    const countryCode = this.authService.getCountryCode();
    const year = this.homeService?.getCampaignYear() || '';
    const campaign = this.homeService?.getCampaign()?.padStart(2, '0') || '';

    return this.homeService.getImageProductLink(countryCode, year, campaign, data);
  }
  reemplazarImagen(event: any) { 
    event.target.src = '../../../../../assets/v3/images/no-imagen.svg'; 
  }
  productMessage(award:boolean, campaign:string){
    if(award){
      return this.translate.instant("home.inicioGanador.winningMessage");
    }
    else{
      var message = this.translate.instant("home.inicioGanador.winningNextMessage");
      return message.replace('{{campana}}', campaign ? parseInt(campaign.substring(4,6)).toString() : '');
    }
  }
  
  get getPathWinningStart() {
    return this.route.navigate([ConstantesDataLayer.URL_INICIO_GANADOR_INFORMATIVO])
  }

  openDetail(slide:any){
    this.dataLayerService.logEvent("event_click_anuncios","Yanbal al día", "/inicio");
  }

  pasoTracker(index: number, statusItem: string): Boolean {    
    if(this.authService.isAndinoCountry()){
      switch(statusItem){
        case statusTracker.ANDINOS[0]:
          return (index > 1 ? false : true);
        case statusTracker.ANDINOS[1]:
          return (index > 2 ? false : true);
        case statusTracker.ANDINOS[2]:
          return (index > 3 ? false : true);
        case statusTracker.ANDINOS[3]:
          return true;
        default:
          return false;
      }
    }
    else{
      switch(statusItem){
        case statusTracker.TEC[0]:
          return (index > 1 ? false : true);
        case statusTracker.TEC[1]:
          return (index > 2 ? false : true);
        case statusTracker.TEC[2]:
          return (index > 3 ? false : true);
        case statusTracker.TEC[3]:
          return (index > 4 ? false : true);
        case statusTracker.TEC[4]:
          return true;
        default:
          return false;
      }
    }
  }

  isOrderPersonal(orderType:string){
    if(this.authService.isAndinoCountry()){
      if(orderType?.toUpperCase() == "NORMAL" || orderType?.toUpperCase() == "EMPLEADOS")
        return true;
      return false;
    }
    else{
      if(orderType?.toUpperCase() == "PERSONAL")
        return true;
      return false;
    }
  }
} 