import { Injectable } from '@angular/core';
import { DataLayer } from '../models/data-layer/data-layer';
import { DataLayerWhts } from '../models/data-layer/data-layer-whts';
import { DataLayerDetalle } from '../models/data-layer/data-layer-detalle';
import { DataLayerSession } from '../models/data-layer/data-layer-session';
import { WindowReferenceService } from './window-reference.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ConstantesDataLayer } from 'src/app/shared/utils/ConstantesDataLayer';

@Injectable({
  providedIn: 'root',
})
export class DataLayerService {
  private window;

  constructor(
    _windowRef: WindowReferenceService,
    public authService: AuthService,
  ) {
    this.window = _windowRef.nativeWindow; // intialise the window to what we get from our window service
  }

  private setDataLayer(obj: DataLayerSession) {
    if (obj) this.window.dataLayer.push(obj);
  }
  private pingDataLayer(obj: DataLayer) {
    if (obj) this.window.dataLayer.push(obj);
  }

  private pingHomeCardWhats(obj: DataLayerWhts) {
    if (obj) this.window.dataLayer.push(obj);
  }

  private pingHomeCardDetalle(obj: DataLayerDetalle) {
    if (obj) this.window.dataLayer.push(obj);
  }

  private getDataLayerSession(): DataLayerSession {
    const userCode = this.authService.getUserCode();
    const countryCode = this.authService.getCountryCode();
    let userCodeLogin = this.authService.getUserCode();
    let userCountryLogin = this.authService.getCountryCode();
    let userTypeLogin = 'FFVV';
    let userTitleCode = this.authService.getUserTitleCode();
    if (this.authService.isStaff()) {
      userCodeLogin = this.authService.getUserCodeStaff();
      userCountryLogin = this.authService.getCountryCodeStaff();
      userTypeLogin = 'STAFF';
    }

    const hit: DataLayerSession = {
      code_ffvv: userCode,
      pais_ffvv: countryCode,
      titulo_ffvv: userTitleCode,
      user_code: userCodeLogin,
      user_country: userCountryLogin,
      user_type: userTypeLogin,
    };
    return hit;
  }

  logPageView(url: string) {
    const urlToContentNameMap: { [key: string]: string } = {
      [ConstantesDataLayer.URL_LOGIN]: ConstantesDataLayer.CONTENT_NAME_LOGIN,
      [ConstantesDataLayer.URL_LOGIN_GT]:
        ConstantesDataLayer.CONTENT_NAME_LOGIN_GT,
      [ConstantesDataLayer.URL_LOGIN_MX]:
        ConstantesDataLayer.CONTENT_NAME_LOGIN_MX,
      [ConstantesDataLayer.URL_LOGIN_NO_ANDINOS]:
        ConstantesDataLayer.CONTENT_NAME_LOGIN_NO_ANDINOS,
      [ConstantesDataLayer.URL_LOGIN_STAFF]:
        ConstantesDataLayer.CONTENT_NAME_LOGIN_STAFF,
      [ConstantesDataLayer.URL_INICIO]: ConstantesDataLayer.CONTENT_NAME_INICIO,
      [ConstantesDataLayer.URL_TERMINOS_Y_CONDICIONES]:
        ConstantesDataLayer.CONTENT_NAME_TERMINOS_Y_CONDICIONES,
      [ConstantesDataLayer.URL_GRUPO_PERSONAL]:
        ConstantesDataLayer.CONTENT_NAME_GRUPO_PERSONAL,
      [ConstantesDataLayer.URL_SEGUIMIENTO]:
        ConstantesDataLayer.CONTENT_NAME_SEGUIMIENTO,
      [ConstantesDataLayer.URL_INCORPORA_Y_GANA]:
        ConstantesDataLayer.CONTENT_NAME_INCORPORA_Y_GANA,
      [ConstantesDataLayer.URL_BOLETIN]:
        ConstantesDataLayer.CONTENT_NAME_BOLETIN,
      [ConstantesDataLayer.URL_REACTIVAR]:
        ConstantesDataLayer.CONTENT_NAME_REACTIVAR,
      [ConstantesDataLayer.URL_DEUDAS]: ConstantesDataLayer.CONTENT_NAME_DEUDAS,
      [ConstantesDataLayer.URL_RETENER]:
        ConstantesDataLayer.CONTENT_NAME_RETENER,
      [ConstantesDataLayer.URL_ACTIVAS]:
        ConstantesDataLayer.CONTENT_NAME_ACTIVAS,
      [ConstantesDataLayer.URL_SIN_PRIMER_PEDIDO]:
        ConstantesDataLayer.CONTENT_NAME_SIN_PRIMER_PEDIDO,
      [ConstantesDataLayer.URL_INICIO_GANADOR]:
        ConstantesDataLayer.CONTENT_NAME_INICIO_GANADOR,
      [ConstantesDataLayer.URL_FENIX]: ConstantesDataLayer.CONTENT_NAME_FENIX,
      [ConstantesDataLayer.URL_CONTACTANOS]:
        ConstantesDataLayer.CONTENT_NAME_CONTACTANOS,
      [ConstantesDataLayer.URL_GRUPO_PERSONAL_LEYENDA]:
        ConstantesDataLayer.CONTENT_NAME_GRUPO_PERSONAL_LEYENDA,
      [ConstantesDataLayer.URL_CELEBRACIONES]:
        ConstantesDataLayer.CONTENT_NAME_CELEBRACIONES,
      [ConstantesDataLayer.URL_GRUPO_PERSONAL_REPORTES]:
        ConstantesDataLayer.CONTENT_NAME_GRUPO_PERSONAL_REPORTES,
    };

    let content_name: string = urlToContentNameMap[url] || '';

    let hit: any = {};
    if (url == '/login' || url == '/login-staff') {
      hit = {
        event: 'content_view',
        content_page: url,
        content_name: content_name,
      };
    } else {
      const hit_session = this.getDataLayerSession();

      const hit_custom = {
        event: 'content_view',
        content_page: url,
        content_name: content_name,
      };

      hit = {
        ...hit_session,
        ...hit_custom,
      };
    }

    if (!(url.search('/detalle/') >= 0) && content_name) {
      this.pingDataLayer(hit);
    }
  }

  /**
   * Permite registrar un evento asociado a una pagina o vista
   * Ejm: content_view
   * @param event
   * @param content_page
   * @param content_name
   */
  logEventPage(event: string, content_page: string, content_name: string) {
    const hit_session = this.getDataLayerSession();

    const hit_custom = {
      event: event,
      content_page: content_page,
      content_name: content_name,
    };

    const hit = {
      ...hit_session,
      ...hit_custom,
    };
    this.pingDataLayer(hit);
  }

  logEventBubblePage(
    event: string,
    content_name: string,
    content_page: string,
    cns_codigo: string,
    cns_nombre: string,
  ) {
    const hit_session = this.getDataLayerSession();
    const hit_custom = {
      event: event,
      content_page: content_page,
      content_name: content_name,
    };

    let hit_current_cns = {};

    if (cns_nombre) {
      hit_current_cns = {
        ficha_nombre_cns: cns_nombre,
        ficha_codigo_cns: cns_codigo,
      };
    }

    console.log(hit_current_cns);

    const hit = {
      ...hit_session,
      ...hit_current_cns,
      ...hit_custom,
    };

    this.pingDataLayer(hit);
  }

  /**
   * Permite registrar un evento asociado a un boton o etiqueta
   * Ejm: event_click_accion
   * @param event
   * @param element
   * @param content_page
   */
  logEvent(event: string, element: string, content_page: string) {
    const hit_session = this.getDataLayerSession();

    const hit_custom = {
      event: event,
      element: element,
      content_page: content_page,
    };

    const hit = {
      ...hit_session,
      ...hit_custom,
    };

    this.pingDataLayer(hit);
  }

  logEventFilter(
    event: string,
    element: string,
    content_page: string,
    selection: string,
  ) {
    const hit_session = this.getDataLayerSession();

    const hit_custom = {
      event: event,
      element: element,
      content_page: content_page,
      selection: selection,
    };

    const hit = {
      ...hit_session,
      ...hit_custom,
    };

    this.pingDataLayer(hit);
  }

  logEventLogin(event: string, element: string, content_page: string) {
    const hit = {
      event: event,
      element: element,
      content_page: content_page,
    };
    this.pingDataLayer(hit);
  }

  logEventCardWhts(
    event: string,
    element: string,
    numero_whatsapp: string,
    nombre_cns: string,
    content_page: string,
    codigo_cns: string,
  ) {
    const hit_session = this.getDataLayerSession();

    const hit_custom = {
      event: event,
      element: element,
      numero_whatsapp: numero_whatsapp,
      nombre_cns_contactar: nombre_cns,
      content_page: content_page + '/' + nombre_cns.replace(/ /g, '-'),
      codigo_cns_contactar: codigo_cns,
    };

    const hit = {
      ...hit_session,
      ...hit_custom,
    };

    this.pingHomeCardWhats(hit);
  }

  logEventSeeMap(
    event: string,
    element: string,
    content_page: string,
    codigo_cns_ver_mapa: string,
    nombre_cns_ver_mapa: string,
  ) {
    const hit_session = this.getDataLayerSession();

    const hit_custom = {
      event: event,
      element: element,
      content_page: content_page,
      codigo_cns_ver_mapa: codigo_cns_ver_mapa,
      nombre_cns_ver_mapa: nombre_cns_ver_mapa,
    };

    const hit = {
      ...hit_session,
      ...hit_custom,
    };

    this.pingHomeCardWhats(hit);
  }

  getContentNamePageDetalle(from: string, content_name: string) {
    let str_content_name = 'Inicio | ' + from + ' | ' + content_name;
    if (from == 'grupo-personal') {
      str_content_name = 'Grupo Personal | ' + content_name;
    }
    return str_content_name;
  }

  getContentPagePageDetalle(from: string) {
    let str_content_page = '/inicio/' + from;
    if (from == 'grupo-personal') {
      str_content_page = '/grupo_personal';
    }
    return str_content_page;
  }

  getContentPagePageDetalleWithName(from: string, content_name: string) {
    return (
      this.getContentPagePageDetalle(from) +
      '/' +
      content_name.replace(/ /g, '-')
    );
  }

  logEventPageDetalle(
    from: string,
    event: string,
    content_name: string,
    cns_seleccionada_grupo_personal: string,
    cns_status_calificado: string,
    cns_codigo: string,
    cns_venta_publica: string,
    cns_deuda_total: string,
  ) {
    const hit_session = this.getDataLayerSession();

    let str_content_name = this.getContentNamePageDetalle(from, content_name);
    let str_content_page = this.getContentPagePageDetalleWithName(
      from,
      content_name,
    );

    const hit_custom = {
      event: event,
      content_page: str_content_page,
      content_name: str_content_name,
      cns_seleccionada_grupo_personal: cns_seleccionada_grupo_personal,
      cns_status_calificado: cns_status_calificado,
      cns_codigo: cns_codigo,
      cns_venta_publica: cns_venta_publica,
      cns_deuda_total: cns_deuda_total,
    };

    const hit = {
      ...hit_session,
      ...hit_custom,
    };

    this.pingHomeCardDetalle(hit);
  }

  logEventCardsDetalle(
    event: string,
    content_page: string,
    content_name: string,
    cns_seleccionada_grupo_personal: string,
    cns_status_calificado: string,
    cns_codigo: string,
    cns_venta_publica: string,
    cns_deuda_total: string,
  ) {
    const hit_session = this.getDataLayerSession();

    const hit_custom = {
      event: event,
      content_page: content_page + content_name.replace(/ /g, '-'),
      content_name: 'Grupo Personal  | ' + content_name,
      cns_seleccionada_grupo_personal: cns_seleccionada_grupo_personal,
      cns_status_calificado: cns_status_calificado,
      cns_codigo: cns_codigo,
      cns_venta_publica: cns_venta_publica,
      cns_deuda_total: cns_deuda_total,
    };

    const hit = {
      ...hit_session,
      ...hit_custom,
    };

    this.pingHomeCardDetalle(hit);
  }

  logEventElementCardsDetalle(
    event: string,
    content_page: string,
    element: string,
    cns_seleccionada_grupo_personal: string,
    cns_status_calificado: string,
    cns_codigo: string,
    cns_venta_publica: string,
    cns_deuda_total: string,
  ) {
    const hit_session = this.getDataLayerSession();

    const hit_custom = {
      event: event,
      content_page: content_page,
      element: element,
      cns_seleccionada_grupo_personal: cns_seleccionada_grupo_personal,
      cns_status_calificado: cns_status_calificado,
      cns_codigo: cns_codigo,
      cns_venta_publica: cns_venta_publica,
      cns_deuda_total: cns_deuda_total,
    };

    const hit = {
      ...hit_session,
      ...hit_custom,
    };

    this.pingHomeCardDetalle(hit);
  }

  logEventBubbleContentPage(from: string, cardName: string, cnsName: string) {
    let contentPage = '';
    if (from == 'cards') {
      contentPage =
        '/inicio/' + cardName + '/' + cnsName.trim().replaceAll(' ', '_');
      if (cardName == 'deuda-por-vencer') {
        contentPage =
          '/inicio/deuda/por-vencer/' + cnsName.trim().replaceAll(' ', '_');
      }
      if (cardName == 'deuda-vencida') {
        contentPage =
          '/inicio/deuda/vencida/' + cnsName.trim().replaceAll(' ', '_');
      }
    }
    if (from == 'seguimiento') {
      contentPage = '/mi-campanha-actual';
    }

    if (from == 'grupo-personal') {
      contentPage = '/grupo_personal/' + cnsName.replace(' ', '-');
    }

    return contentPage;
  }

  logEventBubble(
    event: string,
    element: string,
    content_page: string,
    cns_codigo: string,
    cns_nombre: string,
    flagCampaign: string = '',
  ) {
    const campaignMapping: Record<string, string> = {
      current: 'camp_actual',
      previous: 'camp_previa_1',
      previous_previous: 'camp_previa_2',
    };

    flagCampaign = campaignMapping[flagCampaign] || flagCampaign;

    const hit_session = this.getDataLayerSession();
    const hit_custom: any = {
      event: event,
      element: element,
      content_page: content_page,
    };

    // Solo incluir seleccion_camp si flagCampaign tiene un valor válido
    if (flagCampaign && flagCampaign.trim() !== '') {
      hit_custom.seleccion_camp = flagCampaign;
    }
    let hit_current_cns = {};

    if (cns_nombre) {
      hit_current_cns = {
        ficha_nombre_cns: cns_nombre,
        ficha_codigo_cns: cns_codigo,
      };
    }

    console.log(hit_current_cns);

    const hit = {
      ...hit_session,
      ...hit_current_cns,
      ...hit_custom,
    };

    this.pingDataLayer(hit);
  }

  logEventButtomCampaign(
    event: string,
    element: string,
    content_page: string,
    cns_codigo: string,
    cns_nombre: string,
  ) {
    const campaignMapping: Record<string, string> = {
      current: 'camp_actual',
      previous: 'camp_previa_1',
      previous_previous: 'camp_previa_2',
    };

    element = campaignMapping[element] || element;

    const hit_session = this.getDataLayerSession();
    const hit_custom: any = {
      event: event,
      element: element,
      content_page: content_page,
    };

    let hit_current_cns = {};

    if (cns_nombre) {
      hit_current_cns = {
        ficha_nombre_cns: cns_nombre,
        ficha_codigo_cns: cns_codigo,
      };
    }

    console.log(hit_current_cns);

    const hit = {
      ...hit_session,
      ...hit_current_cns,
      ...hit_custom,
    };

    this.pingDataLayer(hit);
  }

  logEventModal(evento: string, page: string, code: string, country: string, title: string) {
    let layer = {
      event: evento,
      content_page: page,
      code_ffvv: code,
      pais_ffvv: country,
      titulo_ffvv: title,
      user_code: code,
      user_country: country,
      user_type: title,
    };
    this.setDataLayer(layer);
  }
    logEventELEMENT(evento: string,elementText: string, page: string, code: string, country: string, title: string) {
    let layer = {
      event: evento,
      element: elementText,
      content_page: page,
      code_ffvv: code,
      pais_ffvv: country,
      titulo_ffvv: title,
      user_code: code,
      user_country: country,
      user_type: title,
    }    
    this.setDataLayer(layer);
  }
    logCardForCamp(evento: string,elementText: string, page: string, camp: string, code: string, country: string, title: string) {
    let layer = {
      event: evento,
      element: elementText,
      content_page: page,
      seleccion_camp: camp,

      code_ffvv: code,
      pais_ffvv: country,
      titulo_ffvv: title,
      user_code: code,
      user_country: country,
      user_type: title,
    } 
    this.setDataLayer(layer);
  }
}
