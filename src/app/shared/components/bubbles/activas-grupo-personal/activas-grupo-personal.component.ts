import { Component, ElementRef } from '@angular/core';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';

@Component({
    selector: 'app-activas-grupo-personal',
    templateUrl: './activas-grupo-personal.component.html',
    styleUrls: ['./activas-grupo-personal.component.scss'],
    standalone: false
})
export class ActivasGrupoPersonalComponent {

  public tagComponent : string = "";
  public urlredirect : string = "";
  
  constructor(public detalleService:DetalleService,
              public dataLayerService: DataLayerService,
              public appConfig: AppConfig,
              public parametersService: ParametersService,
              public element: ElementRef,
              public authService:AuthService
  ){
      const parameters: any = this.parametersService.parameters || [];
      const nameComponent : any = element.nativeElement.tagName;
      let item = parameters.filter((param: any) => param.group == StorageKeys.CONF_COMPONENT_REPORT && param.key==nameComponent.toUpperCase())[0];

      if(item){
        this.urlredirect = item.valueString;
        // this.tagComponent = item.valueString2;
      }
      // this.tagComponent = COMPONENTS_MAYA_MICAMPANIA.APP_ACTIVAS_GRUPO_PERSONAL;
  }

  statusTotal(){
    return this.detalleService?.detail?.statusCNSCnt+this.detalleService?.detail?.statusCEMCnt+this.detalleService?.detail?.statusCEMSCnt+this.detalleService?.detail?.statusASPCnt + (this.detalleService?.detail?.inactiveCampCnt ==0 ? 1 : 0 ) || "";  
  }

  activityTotal(){
      return this.detalleService?.detail?.reactiveGrpCnt + this.detalleService?.detail?.repeatGrpCnt+this.detalleService?.detail?.ppedGrpCnt;
  }

  eventClickAccordionActivasPorActividad() {
    let contentPage:any= this.dataLayerService?.logEventBubbleContentPage(this.detalleService?.from,this.detalleService?.cardName,this.detalleService?.name )
    this.dataLayerService.logEventBubble("event_click_pestanas","Por_actividad_activas_grupo_personal",contentPage,this.detalleService?.codigo,this.detalleService?.name)
  }
  eventClickAccordionActivasPorNiveles() {
    let contentPage:any= this.dataLayerService.logEventBubbleContentPage(this.detalleService?.from,this.detalleService?.cardName,this.detalleService?.name )
    this.dataLayerService.logEventBubble("event_click_pestanas","Por_niveles_activas_grupo_personal",contentPage,this.detalleService?.codigo,this.detalleService?.name)
  }

  open(){
    let contentPage:any= this.dataLayerService.logEventBubbleContentPage(this.detalleService?.from,this.detalleService?.cardName,this.detalleService?.name )
    let flagCampaign= this.detalleService?.selectedCampaign?.flagCampaign 
    this.dataLayerService.logEventBubble("event_click_desplegable","Activas_Grupo_Personal",contentPage,this.detalleService?.codigo,this.detalleService?.name,flagCampaign)
   }
 

}
