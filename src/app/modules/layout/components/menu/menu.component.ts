import { Component, EventEmitter, Input, Output, QueryList, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ApplicationCodes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { ProfileService } from '../../profile.service';
import { AppConfig } from 'src/app/app.config';
import { TranslateService } from '@ngx-translate/core';
import { GeneralService } from 'src/app/shared/services/general.service';
import { MenuService } from '../../menu.service';
import { NgbAccordionDirective } from '@ng-bootstrap/ng-bootstrap';
import { ParametersService } from 'src/app/shared/services/parameters.service';
@Component({
    selector: 'app-menu',
    templateUrl: './menu.component.html',
    styleUrls: ['./menu.component.scss'],
    standalone: false
})
export class MenuComponent {

  @Output() close: EventEmitter<any> = new EventEmitter();
  @Input() menuList: any[] = [];

  @Input() isDesktop: boolean = true;
  menuConfig = []
  item: any;

  @ViewChildren('accordion') accordions!: QueryList<NgbAccordionDirective>;

  constructor(
    private homeService: HomeService,
    public profileService: ProfileService,
    public authService: AuthService,
    private router: Router,
    public translate: TranslateService,
    private _dataLayerService: DataLayerService,
    public appConfig: AppConfig,
    public generalService: GeneralService,
    public menuService: MenuService,
    public parametersService: ParametersService
  ) {

  }


  ngOnInit() {

    console.log("data del menu", this.menuList);
    this.menuConfig = this.appConfig.getConfig().menu;
    this.menuService.accordionToggle$.subscribe((action: string | null) => {
      if (action) {
        if (this.accordions) {
          const accordionArray = this.accordions.toArray();
          if (action == "expand") {
            accordionArray.forEach(accordion => {
              accordion.expandAll()
            });
          }

          if (action == "collapse") {
            accordionArray.forEach(accordion => {
              accordion.collapseAll()
            });
          }
        }
      }
    });
  }


  handleNavegate($event: Event, itemMenu: any) {

    let path = this.router.url

    if (!itemMenu.isSatelite) {

      switch (itemMenu.codigo) {
        case ApplicationCodes.Inicio:
          this.sendStart()
          break
        case ApplicationCodes.Seguimiento:
          this.sendSeguimiento()
          break
        case ApplicationCodes.GrupoPersonal:
          this.sendGroupPersonal()
          break
        case ApplicationCodes.Contactanos:
          this.sendContactanos()
          break
        case ApplicationCodes.IncorporaYGana:
          this.sendIncorporaYGana()
          break
        case ApplicationCodes.ReporetePedidos:
          this._dataLayerService.logEvent("event_click_menu", "Mi Negocio - Reporte de Pedidos", path);
          if (this.authService.isStaff() && !this.authService.isAndinoCountry()) {
            $event.preventDefault();
            return;
          }
          break
        case ApplicationCodes.CertificadoRetenciones:
          this.openCertificadoRetenciones(itemMenu.codigo,itemMenu.target);
          $event.preventDefault();
          break
        default:
          break
      }

      this.close.emit(null)

    } else {


      switch (itemMenu.codigo) {
        case ApplicationCodes.Herramientas:
 
          this._dataLayerService.logEvent("event_click_menu", "Aprendizaje - Mis Herramientas", path);

          if (itemMenu.target == null || itemMenu.target != "_blank") {
            this.openMisHerramientas();
          }

          break;
        case ApplicationCodes.MisCursos:
          if (!this.authService.isStaff()) {
            this._dataLayerService.logEvent("event_click_menu", "Aprendizaje - Mis Cursos", path);
            if (itemMenu.target == null || itemMenu.target != "_blank") {
              this.openMisCursos();
            }
          }
          else {
            $event.preventDefault()
          }
          break
        case ApplicationCodes.CrediYanbal:

          this._dataLayerService.logEvent("event_click_menu", "CrediYanbal", path);

          if (itemMenu.target == null || itemMenu.target != "_blank") {
            this.openCrediyanbal(itemMenu.codigo);
          }
          break;
        case ApplicationCodes.MiCatalogoDigital:

          this._dataLayerService.logEvent("event_click_menu", "Mi Catálogo Digital", path);

          if (itemMenu.target == null || itemMenu.target != "_blank") {
            this.openCatalogoDigital(itemMenu.codigo);
          }

          break;
        case ApplicationCodes.IncorporaConYanbal:

          this._dataLayerService.logEvent("event_click_menu", "Incorporacion", path);

          if (!this.authService.isStaff()) {
            if (itemMenu.target == null || itemMenu.target != "_blank") {
              this.openIncorporaYanbal(itemMenu.codigo, itemMenu.target == '');
            }
          } else {
            $event.preventDefault()
          }


          break;
        case ApplicationCodes.MiNegocio:
          this._dataLayerService.logEvent("event_click_menu", "Mi negocio", path);
          break;
        case ApplicationCodes.Aprendizaje:
          this._dataLayerService.logEvent("event_click_menu", "Aprendizaje", path);
          break;
        case ApplicationCodes.MisPedidos:
          this._dataLayerService.logEvent("event_click_menu", "Mis Pedidos", path);
          break;
        case ApplicationCodes.MiTiendaVirtual:

          this._dataLayerService.logEvent("event_click_menu", "MiTiendaVirtual", path);
          if (!this.authService.isStaff()) {
            if (itemMenu.target == null || itemMenu.target != "_blank") {
              this.openSatelite(itemMenu.codigo);
            }
          } else {
            $event.preventDefault()
          }

          break;
        case ApplicationCodes.AppCuadrante:

          this._dataLayerService.logEvent("event_click_menu", "Mi Negocio - Cuadrante A", path);
          if (itemMenu.target == null || itemMenu.target != "_blank") {
            this.openSatelite(itemMenu.codigo);
          }


          break;
        case ApplicationCodes.AppParPlus:

          this._dataLayerService.logEvent("event_click_menu", "Mi Negocio - Par Plus", path);
          if (itemMenu.target == null || itemMenu.target != "_blank") {
            this.openSatelite(itemMenu.codigo);
          }

          break;
        case ApplicationCodes.DashboardDirectoras:

          this._dataLayerService.logEvent("event_click_menu", "Mi Negocio - Reportes DIR", path);
          if ((itemMenu.target == null || itemMenu.target != "_blank") && !itemMenu.sso){
            this.openSatelite(itemMenu.codigo);
          }

          break;
        case ApplicationCodes.PortaldeNegocio:

          if (!this.authService.isStaff()) {
            this._dataLayerService.logEvent("event_click_menu", "Mi Negocio - Portal de Negocio", path);
            if (itemMenu.target == null || itemMenu.target != "_blank") {
              this.openSatelite(itemMenu.codigo);
            }
          }
          else {
            $event.preventDefault()
          }
          break;


        default:

          this._dataLayerService.logEvent("event_click_menu", itemMenu.codigo, "/" + itemMenu.codigo);
      }

    }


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

  async openMisCursos() {
    let urlResponse: any = await this.authService.generateUrlMisCursos();
    if (urlResponse.data.endpoint) {
      let link = document.createElement('a');
      link.href = urlResponse.data.endpoint;
      link.click();
    }
  }

  openCrediyanbal(codigo: any) {
    let menu: any[] = this.appConfig.getConfig().menu;
    let url = menu.find(x => x.code == codigo).url
    if (url) {
      let link = document.createElement('a');
      link.href = url;
      link.click();
    }
  }

  openCatalogoDigital(codigo: any) {

    let menu: any[] = this.appConfig.getConfig().menu;
    let url = menu.find(x => x.code == codigo).url
    if (url) {
      url = url.replace('{idioma}', 'es')
        .replace('{codigo-pais}', this.authService.getCountryCode().toUpperCase())
        .replace('{año}', this.homeService.getCampaignYear())
        .replace('{campaña}', this.homeService.getCampaign().padStart(2, '0'))
        .replace('{codigo-consultora}', this.authService.getUserCode())

      if (url) {
        let link = document.createElement('a');
        link.href = url;
        link.click();
      }


    }
  }

  async openIncorporaYanbal(codigo: any, esNuevo: boolean = false) {
    let urlRedirect = "";
    if(this.authService.getCountryCode().toUpperCase()=='CO'){
      if(esNuevo){
        let appCode = ApplicationCodes.NuevoIncorporaConYanbal;

        const urlFromParam = this.parametersService.parameters.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES && x.key == appCode)?.valueString;

        urlRedirect = await this.profileService.generateTokenSateliteByCode(appCode, urlFromParam);
      }else{
        let appCode = ApplicationCodes.IncorporaConYanbal;
        
        const urlFromParam = this.parametersService.parameters.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES && x.key == appCode)?.valueString;

        urlRedirect = urlFromParam
          .replace('{codigo-pais}', this.authService.getCountryCode())
          .replace('{codigo-consultora}', this.authService.getUserCode());        
      }
      
    }else{
      let menu: any[] = this.appConfig.getConfig().menu;
      let url = menu.find(x => x.code == codigo).url
      if (url) {
        urlRedirect = url
          .replace('{codigo-pais}', this.authService.getCountryCode())
          .replace('{codigo-consultora}', this.authService.getUserCode())
      }
    }

    if (urlRedirect) {
      setTimeout(function () {
        window.location.href = urlRedirect
      }, 500);
    }
  }


  async openSatelite(codigo: any) {
    let urlFromParam = this.parametersService.parameters.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES && x.key == codigo)?.valueString;

    let urlResponse = await this.profileService.generateTokenSateliteByCode(codigo, urlFromParam);
    if (urlResponse) {
      let link = document.createElement('a');
      link.href = urlResponse;
      link.click();
    }
  }

    openCertificadoRetenciones(codigo: any,target:any) {
    let url = this.parametersService.parameters.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES && x.key == codigo)?.valueString2;
    
    if (url) {
      let link = document.createElement('a');
      link.href = url;
      link.target=target;
      link.click();
    }
  }

  sendStart() {

    let path = this.router.url

    this.homeService.step = 0
    this._dataLayerService.logEvent("event_click_menu", "Inicio", path);
  }

  sendSeguimiento() {
    let path = this.router.url
    this._dataLayerService.logEvent("event_click_menu", "Mi Negocio - Mi Campaña Actual", path);
  }

  sendGroupPersonal() {
    let path = this.router.url
    this._dataLayerService.logEvent("event_click_menu", "Mi grupo personal", path);
  }

  sendContactanos() {
    let path = this.router.url
    this._dataLayerService.logEvent("event_click_menu", "contactanos", path);
  }

  sendIncorporaYGana() {
    let path = this.router.url
    this._dataLayerService.logEvent("event_click_menu", "Incorpora y gana", path);
  }


  getMenuID(itemMenu: any) {
    let menuConfigItem: any = this.menuConfig.find((itemMenuConfig: any) => itemMenuConfig.code == itemMenu.codigo)
    let ID = ""
    if (menuConfigItem) {
      ID = menuConfigItem.code;
    }

    return ID
  }
  getMenuUrl(itemMenu: any) {
    let url: string = "";
    let urlFromParam = this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES && x.key == itemMenu.codigo)?.valueString;
    if (urlFromParam) {
      return urlFromParam;
    }

    let menuConfigItem: any = this.menuConfig.find((itemMenuConfig: any) => itemMenuConfig.code == itemMenu.codigo)

    if (menuConfigItem) {
      url = menuConfigItem.url;
    }

    return url
  }

  getMenuName(itemMenu: any) {
    let nameKey = "nav." + itemMenu.codigo + ".name"
    return nameKey
  }

  getMenuIcon(itemMenu: any) {
    let iconKey = "nav." + itemMenu.codigo + ".icon"
    return iconKey
  }

  getMenuIconTranslate(itemMenu: any, type: string = "") {
    let iconKey = "nav." + itemMenu.codigo + ".icon";
    const translatedIcon = this.translate.instant(iconKey);

    if (translatedIcon && translatedIcon != iconKey)
      return "../../../../../assets/v2/icons/" + translatedIcon + (type == "filled" ? "-filled" : "") + ".svg";
    else
      return ""
  }

  getMenuTarget(itemMenu: any) {

    return itemMenu.target;
  }

  getMenuIsSatelite(itemMenu: any) {
    return itemMenu.isSatelite
  }

  getMenuSSO(itemMenu: any) {
    return itemMenu.sso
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

    let inputroles: any = document.getElementById("roles");
    inputroles.value = ""

    let inputsignature: any = document.getElementById("signature");
    inputsignature.value = ""

    let inputtimestamp: any = document.getElementById("timestamp");
    inputtimestamp.value = ""

  }

  public get isMobile() {
    return StorageKeys.detectMob();
  }

}
