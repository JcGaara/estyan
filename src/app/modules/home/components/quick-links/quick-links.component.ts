import { Component, Input, AfterViewInit, ChangeDetectorRef, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Subscription, forkJoin } from 'rxjs';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { GgpParameters } from 'src/app/shared/models/parameters';
import { QuickAccess } from 'src/app/shared/models/quick-access.model';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { ApplicationCodes, StorageKeys } from 'src/app/shared/utils/Constantes';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';

@Component({
    selector: 'app-quick-links',
    templateUrl: './quick-links.component.html',
    styleUrls: ['./quick-links.component.scss'],
    standalone: false
})
export class QuickLinksComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() completeIsQuickLinks: boolean = false;
  translateComplete: boolean = false;
  lstItems: QuickAccess[] = [];
  applicationCodes: any = ApplicationCodes

  isEmployee = false;
  private translationSubscription: Subscription = new Subscription();

  constructor(
    private parametersService: ParametersService,
    private translate: TranslateService,
    private authService: AuthService,
    private appConfig: AppConfig,
    private profileService: ProfileService,
    private dataLayerService: DataLayerService,
    private cdr: ChangeDetectorRef
  ) {

    this.isEmployee =  this.profileService.userData.isEmployee;

   }

  ngOnChanges(changes: SimpleChanges): void {
    // Si completeIsQuickLinks cambia después de la inicialización, marcar para verificación
    if (changes['completeIsQuickLinks'] && !changes['completeIsQuickLinks'].firstChange) {
      Promise.resolve().then(() => {
        this.cdr.markForCheck();
      });
    }
  }

  ngAfterViewInit(): void {
    // Esperar a que las traducciones estén cargadas antes de generar los links
    this.translationSubscription = this.translate.get('nav').subscribe(() => {
      this.generarLinksAsync();
    });
  }

  ngOnDestroy(): void {
    this.translationSubscription.unsubscribe();
  }

  generarLinksAsync() {
    const parametros = this.parametersService.parameters;

    this.lstItems = [];
    const paramRealizarPedido = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_QUICKLINKS &&
      x.key == ApplicationCodes.Pedidos);
    const paramIncorporayGana = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_QUICKLINKS &&
      x.key == ApplicationCodes.IncorporaYGana);
    const paramEligeCrecer = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_QUICKLINKS &&
      x.key == ApplicationCodes.EligeCrecer);
    const paramIncorporar = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_QUICKLINKS &&
      x.key == ApplicationCodes.IncorporaConYanbal);
    const paramParPlus = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_QUICKLINKS &&
      x.key == ApplicationCodes.AppParPlus);
    const paramMisCursos = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_QUICKLINKS &&
      x.key == ApplicationCodes.MisCursos);
    const paramReportes = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_QUICKLINKS &&
      x.key == ApplicationCodes.DashboardDirectoras);

    // Crear array de observables para las traducciones necesarias
    const translationObservables = [];

    // Agregar traducciones necesarias según los parámetros activos
    if (paramRealizarPedido?.valueBoolean ?? false) {
      translationObservables.push(this.translate.get('header.placeOrder'));
    }
    if (paramIncorporar?.valueBoolean ?? false) {
      translationObservables.push(this.translate.get('home.quickLinks.titleIncorporar'));
    }
    if (paramEligeCrecer?.valueBoolean ?? false) {
      translationObservables.push(this.translate.get('home.banner.ELIGE_CRECER.quickLink'));
    }
    if (paramIncorporayGana?.valueBoolean ?? false) {
      const itemMenu = this.obtenerMenu(ApplicationCodes.IncorporaYGana);
      if (itemMenu) {
        translationObservables.push(this.translate.get("nav." + itemMenu.codigo + ".name"));
      }
    }
    if (paramParPlus?.valueBoolean ?? false) {
      const itemMenu = this.obtenerMenu(ApplicationCodes.AppParPlus);
      if (itemMenu) {
        translationObservables.push(this.translate.get("nav." + itemMenu.codigo + ".name"));
      }
    }
    if (paramMisCursos?.valueBoolean ?? false) {
      const itemMenu = this.obtenerMenu(ApplicationCodes.MisCursos);
      if (itemMenu) {
        translationObservables.push(this.translate.get("nav." + itemMenu.codigo + ".name"));
      }
    }
    if (paramReportes?.valueBoolean ?? false) {
      const itemMenu = this.obtenerMenu(ApplicationCodes.DashboardDirectoras);
      if (itemMenu) {
        translationObservables.push(this.translate.get("nav." + itemMenu.codigo + ".name"));
      }
    }

    // Esperar a que todas las traducciones estén listas
    if (translationObservables.length > 0) {
      forkJoin(translationObservables).subscribe(() => {
        // Ahora generar todos los links con las traducciones ya cargadas
        this.generarLinks();
        // Usar Promise.resolve().then() para diferir el cambio al siguiente ciclo de micro-tareas
        // y markForCheck() para marcar el componente para verificación sin forzar detección inmediata
        Promise.resolve().then(() => {
          this.translateComplete = true;
          this.cdr.markForCheck();
        });
      });
    } else {
      // Si no hay traducciones necesarias, generar directamente
      this.generarLinks();
      // Usar Promise.resolve().then() para diferir el cambio al siguiente ciclo de micro-tareas
      // y markForCheck() para marcar el componente para verificación sin forzar detección inmediata
      Promise.resolve().then(() => {
        this.translateComplete = true;
        this.cdr.markForCheck();
      });
    }
  }

  generarLinks() {
    const isStaff: Boolean = this.authService.isStaff();
    const isAssistant: Boolean = this.authService.isAssistant;
    const isAndinoCountry: Boolean = this.authService.isAndinoCountry();
    const parametros = this.parametersService.parameters;
    const menuConfig: any[] = this.appConfig.getConfig().menu;
    const menu = this.profileService.userData.Menu;
    const rank = this.profileService.userData.Rank;

    this.lstItems = [];
    const paramRealizarPedido = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_QUICKLINKS &&
      x.key == ApplicationCodes.Pedidos);
    const paramIncorporayGana = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_QUICKLINKS &&
      x.key == ApplicationCodes.IncorporaYGana);
    const paramEligeCrecer = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_QUICKLINKS &&
      x.key == ApplicationCodes.EligeCrecer);
    const paramIncorporar = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_QUICKLINKS &&
      x.key == ApplicationCodes.IncorporaConYanbal);
    const paramParPlus = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_QUICKLINKS &&
      x.key == ApplicationCodes.AppParPlus);
    const paramMisCursos = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_QUICKLINKS &&
      x.key == ApplicationCodes.MisCursos);
    const paramConstancia = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_QUICKLINKS &&
      x.key == ApplicationCodes.Constancia);
    const paramReportes = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_QUICKLINKS &&
      x.key == ApplicationCodes.DashboardDirectoras);

    if (paramRealizarPedido?.valueBoolean ?? false)
      this.generarRealizarPedido(isStaff, isAssistant, isAndinoCountry, paramRealizarPedido, menuConfig, menu, parametros);
    if (paramIncorporayGana?.valueBoolean ?? false)
      this.generarIncorporayGana(isStaff, isAssistant, isAndinoCountry, paramIncorporayGana, menuConfig, menu, parametros);
    if (paramEligeCrecer?.valueBoolean ?? false)
      this.generarEligeCrecer(isStaff, isAssistant, isAndinoCountry, paramEligeCrecer, menuConfig, menu, parametros);
    if (paramIncorporar?.valueBoolean ?? false)
      this.generarIncorporar(isStaff, isAssistant, isAndinoCountry, paramIncorporar, menuConfig, menu, parametros);
    if (paramParPlus?.valueBoolean ?? false)
      this.generarParPlus(isStaff, isAssistant, isAndinoCountry, paramParPlus, menuConfig, menu, parametros);
    if (paramMisCursos?.valueBoolean ?? false)
      this.generarMisCursos(isStaff, isAssistant, isAndinoCountry, paramMisCursos, menuConfig, menu, parametros);
    if (paramConstancia?.valueBoolean ?? false)
      this.generarConstancia(isStaff, isAssistant, isAndinoCountry, paramConstancia, menuConfig, menu, parametros);
    if (paramReportes?.valueBoolean ?? false)
      this.generarReportes(isStaff, isAssistant, isAndinoCountry, paramReportes, menuConfig, menu, parametros);

    if(rank == 10){//CNS
      this.lstItems.forEach(item => {
        if (item.codigo === 'CURS') {
          item.order = 5;
        } else if (item.codigo === 'INCY') {
          item.order = 6;
        }
      });
    }
    return this.lstItems.sort((a, b) => a.order - b.order);
  }
  generarMisCursos(isStaff: Boolean, isAssistant: Boolean, isAndinoCountry: Boolean, parametro: GgpParameters, menuConfig: any, menu: any[], parametros: GgpParameters[]) {
    const itemMenu = this.obtenerMenu(ApplicationCodes.MisCursos);
    let img = "icon-courses";
    if (itemMenu) {
      this.generarLink(itemMenu, isStaff, menuConfig, parametro, parametros, img);
    }
  }
  generarParPlus(isStaff: Boolean, isAssistant: Boolean, isAndinoCountry: Boolean, parametro: GgpParameters, menuConfig: any, menu: any[], parametros: GgpParameters[]) {
    const itemMenu = this.obtenerMenu(ApplicationCodes.AppParPlus);
    let img = "par-mas-icon";
    if (itemMenu) {
      this.generarLink(itemMenu, isStaff, menuConfig, parametro, parametros, img);
    }
  }
  generarIncorporar(isStaff: Boolean, isAssistant: Boolean, isAndinoCountry: Boolean, parametro: GgpParameters, menuConfig: any, menu: any[], parametros: GgpParameters[]) {
    const itemMenu = this.obtenerMenu(ApplicationCodes.IncorporaConYanbal);
    if (itemMenu) {
      let img = "kiosk-icon";

      let menuUrl = this.getMenuUrl(itemMenu);
      if(itemMenu.target==''){
        menuUrl = this.getMenuUrlFromParameters(ApplicationCodes.NuevoIncorporaConYanbal);
      }
      const nameKey = "home.quickLinks.titleIncorporar";
      let translation = this.translate.instant(nameKey);
      this.lstItems.push({
        title: translation,
        link: menuUrl,
        icon: img,
        order: parametro.value,
        target: itemMenu.target,
        codigo: this.applicationCodes.IncorporaConYanbal,
        isSatelite: itemMenu.isSatelite,
        SSO: itemMenu.sso ? itemMenu.sso : false
      });
    }
  }
  generarEligeCrecer(isStaff: Boolean, isAssistant: Boolean, isAndinoCountry: Boolean, parametro: GgpParameters, menuConfig: any, menu: any[], parametros: GgpParameters[]) {
    const eligeCrecerParam = this.parametersService.parameters.filter((x: any) => x.group == StorageKeys.PARAMETER_GROUP_CONF_BANNER && x.key == "ELIGE_CRECER")
    if (eligeCrecerParam) {
      let link = '/external/' + this.applicationCodes.EligeCrecer;
      let target = "_blank";
      let img = "growth-icon";

      const nameKey = "home.banner.ELIGE_CRECER.quickLink";
      let translation = this.translate.instant(nameKey);

      this.lstItems.push({
        title: translation,
        link: link,
        icon: img,
        order: parametro.value,
        target: target,
        codigo: this.applicationCodes.EligeCrecer,
        isSatelite: false,
        SSO: false
      });
    }
  }
  generarIncorporayGana(isStaff: Boolean, isAssistant: Boolean, isAndinoCountry: Boolean, parametro: GgpParameters, menuConfig: any, menu: any[], parametros: GgpParameters[]) {
    const itemMenu = this.obtenerMenu(ApplicationCodes.IncorporaYGana);
    let img = "incorpora-gana-icon";
    if (itemMenu) {
      this.generarLink(itemMenu, isStaff, menuConfig, parametro, parametros, img);
    }
  }
  generarReportes(isStaff: Boolean, isAssistant: Boolean, isAndinoCountry: Boolean, parametro: GgpParameters, menuConfig: any, menu: any[], parametros: GgpParameters[]) {
    const itemMenu = this.obtenerMenu(ApplicationCodes.DashboardDirectoras);
    let img = "icon-reportes";
    if (itemMenu) {
      this.generarLink(itemMenu, isStaff, menuConfig, parametro, parametros, img);
    }
  }
  obtenerMenu(codigo: ApplicationCodes) {
    let itemMenu = this.profileService.userData.preMenu?.find((x: any) => x.codigo == codigo);

    if (!itemMenu)
      itemMenu = this.profileService.userData.bottomMenu?.find((x: any) => x.codigo == codigo);

    return itemMenu;
  }
  generarRealizarPedido(isStaff: Boolean, isAssistant: Boolean, isAndinoCountry: Boolean, parametro: GgpParameters, menuConfig: any, menu: any[], parametros: GgpParameters[]) {
    let translation = this.translate.instant(`header.placeOrder`);
    let link = "";
    let target = "";
    let img = "box-icon";

    if (isAndinoCountry) {
      if (!isStaff) {
        link = '/external/' + this.applicationCodes.Pedidos;
        target = "_blank";
      }
    }
    else {
      if (!isStaff) {
        link = parametros?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES &&
          x.key == ApplicationCodes.Pedidos)?.valueString ?? "";
      }
    }
    this.lstItems.push({
      title: translation,
      link: link,
      icon: img,
      order: parametro.value,
      target: target,
      codigo: this.applicationCodes.Pedidos,
      isSatelite: false,
      SSO: false
    });
  }

  generarConstancia(isStaff: Boolean, isAssistant: Boolean, isAndinoCountry: Boolean, parametro: any, menuConfig: any[], menu: any, parametros: any[] | GgpParameters[]) {
    let translation = this.translate.instant(`home.quickLinks.titleConstancia`);
    let link = "";
    let target = "_blank";
    let img = "icon-constancia";

    this.lstItems.push({
      title: translation,
      link: link,
      icon: img,
      order: parametro.value,
      target: target,
      codigo: this.applicationCodes.Constancia,
      isSatelite: false,
      SSO: true
    });
  }

  async generarLink(itemMenu: any, isStaff: Boolean, menuConfig: any, parametro: GgpParameters, parametros: GgpParameters[], icon: string) {
    const menuUrl = this.getMenuUrl(itemMenu);
    //const isSatelite = itemMenu.isSatelite;
    const target = itemMenu.target;
    //const navegate = await this.handleNavegate(itemMenu, menuConfig, isStaff, parametros);
    //const SSO = itemMenu.sso;
    const nameKey = "nav." + itemMenu.codigo + ".name";
    let translation = this.translate.instant(nameKey);
    this.lstItems.push({
      title: translation,
      link: menuUrl,
      icon: icon,
      order: parametro.value,
      target: target,
      codigo: itemMenu.codigo,
      isSatelite: itemMenu.isSatelite,
      SSO: itemMenu.sso
    });
  }

  handleNavegate($event: Event, itemMenu: any) {

    this.dataLayerService.logEvent("event_click_quicklinks", itemMenu.title, "/inicio");

    
     switch (itemMenu.codigo) {
      case ApplicationCodes.MisCursos:
        if (!this.authService.isStaff()) {
          if (itemMenu.target == null || itemMenu.target != "_blank") {
            this.openMisCursos();
          }
        }
        else {
          $event.preventDefault()
        }
        break
      case ApplicationCodes.IncorporaConYanbal:
        if (!this.authService.isStaff()) {
          if (itemMenu.target == null || itemMenu.target != "_blank") {
            this.openIncorporaYanbal(itemMenu.codigo, itemMenu.target == '');
          }
        } else {
          $event.preventDefault()
        }


        break;
      case ApplicationCodes.AppParPlus:
        if (itemMenu.target == null || itemMenu.target != "_blank") {
          this.openSatelite(itemMenu.codigo);
        }
        break;
      default:
        break;
    }
  }

  async openMisCursos() {
    let urlResponse: any = await this.authService.generateUrlMisCursos();
    if (urlResponse.data.endpoint) {
      let link = document.createElement('a');
      link.href = urlResponse.data.endpoint;
      link.click();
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


  getMenuID(itemMenu: any) {
    const menuConfig: any[] = this.appConfig.getConfig().menu;
    let menuConfigItem: any = menuConfig.find((itemMenuConfig: any) => itemMenuConfig.code == itemMenu.codigo)
    let ID = ""
    if (menuConfigItem) {
      ID = menuConfigItem.code;
    }

    return ID
  }

  getMenuUrlFromParameters(appCode: string) {
    let urlFromParam = this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES && x.key == appCode)?.valueString;
    if (urlFromParam) {
      return urlFromParam;
    }
    return '';
  }

  getMenuUrl(itemMenu: any) {
    let url: string = "";
    const menuConfig: any[] = this.appConfig.getConfig().menu;
    let urlFromParam = this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES && x.key == itemMenu.codigo)?.valueString;
    if (urlFromParam) {
      return urlFromParam;
    }

    let menuConfigItem: any = menuConfig.find((itemMenuConfig: any) => itemMenuConfig.code == itemMenu.codigo)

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

  getMenuIconTranslate(itemMenu: any) {
    let iconKey = "nav." + itemMenu.codigo + ".icon";
    const translatedIcon = this.translate.instant(iconKey);

    if (translatedIcon && translatedIcon != iconKey)
      return "../../../../../assets/v2/icons/" + translatedIcon + ".svg";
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
  blockStaff(code: any) {

    let appCodes = [
      ApplicationCodes.MisCursos,
      ApplicationCodes.Pedidos,
      ApplicationCodes.PedidosUser,
      ApplicationCodes.IncorporaConYanbal,
      ApplicationCodes.MiTiendaVirtual
    ]

    if (appCodes.indexOf(code) !== -1 && this.authService.isStaff()) {
      return true
    }

    if (code == ApplicationCodes.ReporetePedidos && this.authService.isStaff() && !this.authService.isAndinoCountry()) {
      //solo aplica para paises como MX y GT
      return true
    }

    return false
  }
  getUrl(codigo: any) {
    return this.getUrlOfParmeters(codigo);
  }



  getUrlOfParmeters(idItem: ApplicationCodes) {
    let parameter;
    if (idItem == ApplicationCodes.DashboardDirectoras ||
        idItem == ApplicationCodes.Constancia
    ) {
      if (this.authService.isStaff()) {
        parameter = this.parametersService.parameters?.find((x: any) =>
          x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES &&
          x.key == idItem &&
          x.valueString2 == "STAFF"
        );
      } else {
        parameter = this.parametersService.parameters?.find((x: any) =>
          x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES &&
          x.key == idItem &&
          x.valueString2 != "STAFF"
        );
      }
    } else {
      parameter = this.parametersService.parameters?.find((x: any) =>
        x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES &&
        x.key == idItem
      );
    }

    if (parameter && parameter.valueString) {
      return parameter.valueString.replace('{codigo-consultora}', this.authService.getUserCode());
    }

    return "";
  }

}