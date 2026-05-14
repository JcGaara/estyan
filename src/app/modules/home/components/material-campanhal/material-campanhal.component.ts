import { Component, OnInit, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { GrupoPersonalService } from 'src/app/modules/grupo-personal/services/grupo-personal.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { ScrollChunksHomeService } from 'src/app/shared/services/scroll-chunks-home.service';
import { ApplicationCodes, HOME_APPLICATION_SCROLL, StorageKeys } from 'src/app/shared/utils/Constantes';
import { HiddeLoaderService } from 'src/app/shared/services/hidde-loader-banner';
import { HomeService } from '../../home.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { HttpUrls } from 'src/app/shared/utils/ConstantesHttp';
import { PremiosGanamasModalComponent } from '../premios-ganamas-modal/premios-ganamas-modal.component';
import { ModalReporteBplanNodisponibleComponent } from '../modal-reporte-bplan-nodisponible/modal-reporte-bplan-nodisponible.component';
import { ModalReporteBplanDisponibleComponent } from '../modal-reporte-bplan-disponible/modal-reporte-bplan-disponible.component';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { Subject, takeUntil } from 'rxjs';

@Component({
    selector: 'app-material-campanhal',
    templateUrl: './material-campanhal.component.html',
    styleUrls: ['./material-campanhal.component.scss'],
    standalone: false
})
export class MaterialCampanhalComponent implements OnInit, AfterViewInit, OnDestroy {

  @ViewChild('wrapCarrousel', { static: false }) wrapCarrouselRef!: ElementRef;
  private IS_SHOW = false;
  public carrouselWidth: number = 0;
  optionsMateriales: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    nav: true,
    autoWidth: true,
    dots: true,
    navSpeed: 700,
    margin: 8,
    autoHeight: false,
    navText: ['<i class="icon-arrow-left">', '<i class="icon-arrow-right">'],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 1
      },
      740: {
        items: 5
      },
      1400: {
        items: 5
      }
    },

  }

  materiales: any[] = [];
  public statusRanksCEM: number = 0;
  public statusRanksCEMS: number = 0;
  public urlVerTodo : string="";
  applicationCodes: any = ApplicationCodes
  urlRedirect : string = "";
  releaseCampaign = 202509;

  isBPlanDownloading = false;

  modalPremiosGanamas!: NgbModalRef;
  private unsubscribe$ = new Subject<void>();

  constructor(public homeService: HomeService,
    public lastUpdateService: LastUpdateService,
    public appConfig: AppConfig,
    public translate: TranslateService,
    public personalGroupService: GrupoPersonalService,
    public authService: AuthService,
    public dataLayerService: DataLayerService,
    public router: Router,
    private scrollChunksHomeService: ScrollChunksHomeService,
    public hiddeLoaderService: HiddeLoaderService,
    public parametersService: ParametersService,
    public profileService: ProfileService,
    private modalService: NgbModal
  ) {
 
  }

  getListaMateriales() {

    /*
    const parameters: any = this.parametersService.parameters || [];
    if (this.showGanaMas) {
      return parameters.filter((item: any) => item.group === 'CONF_MATERIAL' && item.valueBoolean === true) || [];
    } else {
      return parameters.filter((item: any) => item.group === 'CONF_MATERIAL' && item.valueBoolean === true).filter((x: any) => x.key != "CONF_MATERIAL_PREMIOS_GANAMAS") || [];
    }
    */
    const parameters: any = this.homeService.dataMaterials || [];

    if(parameters.length>0){
      const verTodoItem = parameters.find((x:any) => x.codigo && x.codigo.includes('VER_TODO'));
      if(verTodoItem && verTodoItem.urlAccionable){
        this.urlVerTodo = verTodoItem.urlAccionable;
      }
    }

    return parameters.filter((item: any) => item.codigo != 'VER_TODO') || [];
  }

  get GetLinkLeader() {
    const parameters: any = this.parametersService.parameters || [];
    if (parameters && parameters.find((param: any) => param.key === StorageKeys.PARAMETER_CONF_BANNER_CY)) {
        return parameters.find((param: any) => param.key === StorageKeys.PARAMETER_CONF_BANNER_CY).valueString;
    }
    return ""
}


get GetLinkIncorporate() {
  const parameters: any = this.parametersService.parameters || [];
  if (parameters && parameters.find((param: any) => param.key === StorageKeys.PARAMETER_CARD_INCORPORATE)) {
      return parameters.find((param: any) => param.key === StorageKeys.PARAMETER_CARD_INCORPORATE).valueString;
  }
  return ""
}
  async ngOnInit()  {
    this.homeService.material$.pipe(takeUntil(this.unsubscribe$)).subscribe(async (materialesData) => {
        if(materialesData){          
          let materiales = this.getListaMateriales();
          if (materiales && materiales.length > 0) {
            this.fillData(materiales);
          }
        }
      });

    this.lastUpdateService.ObserveLastUpdate().pipe(takeUntil(this.unsubscribe$)).subscribe(async (res) => {
    
      if (res.lastUpdateChange) {      
        this.homeService.getMaterialCampannaBackend();
      } else {
        this.homeService.getMaterialCampannaFromLocalStorageOrBackend();
      }
    });

    if (this.parametersService.parameters.length == 0) {
      await this.parametersService.loadDataParameters();
    }

    this.hiddeLoaderService.sharedVariable$.subscribe((is_loader_banner: boolean) => {
      if (!is_loader_banner) {
        this.IS_SHOW = true;
      } else {

        this.scrollChunksHomeService.sharedVariable$.subscribe(({ HOME_APPLICATION_SECTION, IS_SHOW }) => {
          if (HOME_APPLICATION_SECTION == HOME_APPLICATION_SCROLL.CAMPAIGN) {
            this.IS_SHOW = IS_SHOW;
          }
        })
      }

    })

  }

  ngAfterViewInit() {

    this.optionsMateriales.loop = false;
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
    if (this.materiales && this.materiales.length > 0) {
      const itemWidth = 150; // Ancho de cada item
      const margin = 16; // Margen entre items
      const totalItemsWidth = (itemWidth + margin) * this.materiales.length;

      // Si el ancho total de los items es menor o igual al ancho del contenedor, no necesitamos loop
      const shouldLoop = totalItemsWidth > this.carrouselWidth;

      // Actualizar las opciones del carrusel
      this.optionsMateriales = {
        ...this.optionsMateriales,
        loop: shouldLoop
      };


    }
  }

  fillData(data: any): void {
    let newArray: any[] = [];

    const parameters: any = this.parametersService.parameters || [];
    const confLabelNuevo: any = parameters.find((param: any) => param.key === 'CANT_MOSTRAR_MATERIAL');
    const campaignAscended = this.profileService.userDataStorage?.periodAscended;
    const currentRank = this.profileService.userDataStorage?.rank;
    const currentCampaign = this.homeService.currentcampaign?.campaign || 0;
    const currentYear = this.homeService.currentcampaign?.year || 0;

    let currentCampaignFormatted = currentYear * 100 + currentCampaign;
    let diffCampaignsReleased = currentCampaignFormatted - this.releaseCampaign;
    let isReleasedFlag = diffCampaignsReleased < 3 && currentRank >= 40 ? true : false;


    data.forEach((item: any) => {
      let object = {
        id: null,
        isCurrentCampaign: false,
        label: null,
        image: null,
        key: null,
        isNew: false,
        url:null,
        orden:null,
      }
      
      let isNew = false;
      
      if(isReleasedFlag){
        isNew = item.codigo === StorageKeys.PREMIOS_GANAMAS;
      }
      else if (confLabelNuevo && campaignAscended) {
        if (currentRank >= 30) {
          isNew = item.codigo === StorageKeys.PARA_INCORPORAR;
        }
        if (currentRank >= 40) {
          isNew = item.codigo === StorageKeys.PREMIOS_GANAMAS;
        }
      }

      if(item.codigo == StorageKeys.PREMIOS_GANAMAS){
        const labelGanamas = "Ganamás C" + currentCampaign;
        item.titulo = labelGanamas.replace('C0','C');
      }

      object.id = item.codigo;
      object.isCurrentCampaign = item.isCurrentCampaign;
      object.label = item.titulo;
      object.image = this.getUrlImagen(item.urlImagen);
      object.key = item.codigo;
      object.isNew = isNew;
      object.url = item.urlAccionable;
      object.orden = item.orden;

      newArray.push(object);
    });

    if ((confLabelNuevo && campaignAscended) || isReleasedFlag) {
      let tempArray: any[] = [];
      let ascendedYear = Math.floor(campaignAscended / 100);
      let ascendedCampaign = campaignAscended % 100;

      let flagOrdered = false;
      if(isReleasedFlag){
        flagOrdered = true;
      }
      else if (confLabelNuevo.valueString == 'CAMP') // comparar por la campaña
      {
        let diffCampaigns = currentYear > ascendedYear ? ascendedCampaign - 0 : currentCampaign - ascendedCampaign;
        //Para pruebas
        // diffCampaigns = 1;
        console.log("diffCampaigns", diffCampaigns);
        flagOrdered = diffCampaigns < confLabelNuevo.value;
      } else if (confLabelNuevo.valueString == 'WEEK') // comparar por la semana
      {
        // Teniendo en cuenta que los ascensos se dan la primera semana de cada campaña
        let currentWeek = parseInt(this.homeService.currentcampaign?.weekCampaign || '0');
        let ascendedWeek = 1;
        let diffWeeks = currentWeek - ascendedWeek;
        console.log("diffWeeks", diffWeeks);
        flagOrdered = diffWeeks < confLabelNuevo.value;
      }
      if (flagOrdered) {
        // Colocar todos los elementos isNew del arreglo newArray primero y luego los que no son isNew
        tempArray = newArray.filter((item: any) => item.isNew);
        let nonNewItems = newArray.filter((item: any) => !item.isNew);
        newArray = [...tempArray, ...nonNewItems];

      } else {
        newArray = newArray.map((item: any) => {
          item.isNew = false;
          return item;
        });
      }
    } else {
      newArray = newArray.map((item: any) => {
        item.isNew = false;
        return item;
      });
    }
    
    this.materiales = newArray.sort((a, b) => a.orden - b.orden);
  }

  getLabel(url: string): string {
    let currentCampaign: any = this.homeService.currentcampaign?.campaign || '';
    let nextCampaign: string = this.homeService.nextcampaign?.campaign || '';
    return url.replace('{currentCampaign}', currentCampaign).replace('{nextCampaign}', nextCampaign);
  }

  getUrlImagen(url: string): any {
    let currentCampaign: any = this.homeService.currentcampaign?.campaign || '';
    let currentYear: any = this.homeService.currentcampaign?.year || '';
    currentCampaign = currentCampaign.toString().padStart(2, '0')
    return url?.replace('{year}', currentYear).replace('{campaign}', currentCampaign);
  }

  getCampaign(isCurrentCampaign: boolean) {
    return isCurrentCampaign ? this.homeService.currentcampaign?.campaign : this.homeService.nextcampaign?.campaign;
  }


  getURLExternal(campaing: any, url:string,key:string) {
    
    this.urlRedirect = "";

    

    if(key == StorageKeys.PREMIOS_GANAMAS){
       this.urlRedirect = `/#/external/${ApplicationCodes.MaterialesGanaMas}`;
    }else if(key == StorageKeys.VER_TODO){
       this.urlRedirect = `/#/external/${ApplicationCodes.MaterialesVerTodo}`;
    }else if(key == StorageKeys.CATALOGO){
          if (url) {
            this.urlRedirect = url.replace('{consultant-code}', this.authService.getUserCode())
          }
    }else{
      this.urlRedirect = url;
    }
    return this.urlRedirect;
  }


  clickHandler($event: Event, campaing: any,key:string) {
    let path = this.router.url

    if(key == StorageKeys.PREMIOS_GANAMAS){
      this.dataLayerService.logEvent("event_click_premios_gana_mas_carrusel","Sección Material Campanha", path);
    }
    this.dataLayerService.logEvent("event_click_materiales_campana", key + "_c" + campaing, path);

    if(key == StorageKeys.PREMIOS_GANAMAS){
      this.modalPremiosGanamas = this.modalService.open(PremiosGanamasModalComponent, { 
        centered: false,
        windowClass: 'modal-976'
      });
      this.modalPremiosGanamas.componentInstance.campaign = 'C'+campaing;
    }

    if (key == StorageKeys.REPORTE_CAMPANAL) {
      this.dataLayerService.logEvent("event_click_materiales_campana","reporte_bplan", path);
      this.downloadReporteBPlan(campaing);
    }
  }

  openExternal($event: Event, name: any, campaing: any, url:string,key:string) {
    let path = this.router.url
    let link = document.createElement('a');
    this.urlRedirect = "";

    this.dataLayerService.logEvent("event_click_materiales_campana", key + "_c" + campaing, path);

    if(key == StorageKeys.PREMIOS_GANAMAS){
       this.urlRedirect = `/#/external/${ApplicationCodes.MaterialesGanaMas}`;
    }else if(key == StorageKeys.VER_TODO){
       this.urlRedirect = `/#/external/${ApplicationCodes.MaterialesVerTodo}`;
    }else if(key == StorageKeys.CATALOGO){
          if (url) {
            this.urlRedirect = url.replace('{consultant-code}', this.authService.getUserCode())
          }
    }else{
      this.urlRedirect = url;
    }
    CommonUtils.handleClickRedirect(link, this.urlRedirect);
  }

  openCardAdditional($event:Event,key:string,url:string){    
    if(key == 'CONF_MATERIAL_CARRERA_LIDERAZGO'
      || key == 'CONF_MATERIAL_CARD_INCORPORAR'
    ){
      let link = document.createElement('a');
      CommonUtils.handleClickRedirect(link, url);
    }    
}
  openExternalDAM($event: Event, type: any, name: any, campaing: any) {

    let path = this.router.url

    this.dataLayerService.logEvent("event_click_materiales_campana", name + "_c" + campaing, path);

    const parameters: any = this.parametersService.parameters || [];

    let link = document.createElement('a');
    let url = parameters.filter((item: any) => item.group === 'CONF_MATERIAL' && item.key === 'CONF_MATERIAL_GANAMAS_URL')[0].valueString2
    CommonUtils.handleClickRedirect(link, url);
  }

  clearForm() {

    let inputfirst_name: any = document.getElementById("first_name");
    inputfirst_name.value = ""

    let inputlast_name: any = document.getElementById("last_name");
    inputlast_name.value = ""


    let inputguid: any = document.getElementById("guid");
    inputguid.value = ""

    let inputemail: any = document.getElementById("email");
    inputemail.value = ""

    let inputredirection_url: any = document.getElementById("redirection_url");
    inputredirection_url.value = ""


    let inputroles: any = document.getElementById("roles");
    inputroles.value = ""

    let inputsignature: any = document.getElementById("signature");
    inputsignature.value = ""

    let inputtimestamp: any = document.getElementById("timestamp");
    inputtimestamp.value = ""

  }

  get currentcampaign() {
    return this.IS_SHOW && this.homeService.currentcampaign?.campaign
  }

  get nextCampaign() {
    return this.IS_SHOW && this.homeService.nextcampaign?.campaign;
  }

  openHerramientas() {
    let link = document.createElement('a');
    //let url = `/#/external/${ApplicationCodes.Herramientas}`;
    
    let url = this.urlVerTodo;
    CommonUtils.handleClickRedirect(link, url);

  }

  openMaterialesGanamas() {
    let link = document.createElement('a');
    let url = `/#/external/${ApplicationCodes.MaterialesGanaMas}`;
    CommonUtils.handleClickRedirect(link, url);
  }

  openMaterialesVerTodo() {

    let dataMenu = this.profileService.userDataStorage.menu.find((x:any)=>x.codigo==ApplicationCodes.Herramientas);

    if (dataMenu.target == null || dataMenu.target != "_blank") {
            this.openMisHerramientas();
    }else
    {
        this.dataLayerService.logEvent("event_click_material_campanha", "Ver todo", "/inicio");

        let link = document.createElement('a');
        let url = `/#/external/${ApplicationCodes.MaterialesVerTodo}`;
        CommonUtils.handleClickRedirect(link, url);
    }

  }

  downloadReporteBPlan(code: string) {
    if (this.isBPlanDownloading) {
      return;
    }
    
    this.isBPlanDownloading = true;
    let url = this.appConfig.getConfig().api.ggpGw + HttpUrls.URL_APP_REPORTE_CONTACTO;

    this.personalGroupService.downloadExcel(url).subscribe((_response: any) => {

      let file: any = _response.body;

      if (!file) {
        this.isBPlanDownloading = false;
        this.openModalReporteBplanNodisponible();
        return;
      }

      this.isBPlanDownloading = false;
      this.openModalReporteBplanDisponible(_response);
    }, error => {
      console.log(error);
      this.isBPlanDownloading = false;
      this.openModalReporteBplanNodisponible();
    });
  }
  
 


    async openMisHerramientas() {
      let urlDam = "";
      const urlFromParam = this.parametersService.parameters.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES && x.key == ApplicationCodes.NuevoDam)?.valueString;
      if(this.authService.isDamB2c()) {
        urlDam = urlFromParam ? urlFromParam.split('?')[0] : "";
      } else {
        urlDam = await this.profileService.generateTokenSateliteByCode(ApplicationCodes.NuevoDam, urlFromParam);
      }
      
      if (urlDam) window.location.href = urlDam;
    }

  openModalReporteBplanDisponible(response: any): void {
    const modalRef = this.modalService.open(ModalReporteBplanDisponibleComponent, {
      centered: true,
      windowClass: 'modal-reporte-bplan-disponible'
    });
    modalRef.componentInstance.response = response;
    modalRef.componentInstance.weekCampaign = this.homeService.currentcampaign?.weekCampaign ?? '';
    modalRef.componentInstance.currentCampaign = (this.homeService.currentcampaign?.year.toString() ?? '') + (this.homeService.currentcampaign?.campaign?.toString().padStart(2, '0') ?? '');
    modalRef.componentInstance.countryCode = this.authService.getCountryCode()?? '';
    modalRef.componentInstance.consultantCode = this.authService.getUserCode()?? '';
  }

  openModalReporteBplanNodisponible(): void {
    this.modalService.open(ModalReporteBplanNodisponibleComponent, {
      centered: true,
      windowClass: 'modal-reporte-bplan-nodisponible'
    });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }  
}