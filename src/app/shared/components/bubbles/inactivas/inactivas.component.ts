import { Component, computed, input } from '@angular/core';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
@Component({
  selector: 'app-campania-inactivas',
  imports: [NgxTranslateModule],
  templateUrl: './inactivas.component.html',
  styleUrls: ['./inactivas.component.scss'],
  standalone: true
})
export class CampaniaInactivasComponent {
  cantidadInactivas = input("");
  periodoInactivo = input("");

  // public urlredirect: string = "";

  // constructor(public dataLayerService: DataLayerService,
  //   public detalleService: DetalleService,
  //   public element: ElementRef,
  //   private parametersService: ParametersService,
  // ) {
  //   const parameters: any = this.parametersService.parameters || [];
  //   const nameComponent: any = element.nativeElement.tagName;
  //   let item = parameters.filter((param: any) => param.group == StorageKeys.CONF_COMPONENT_REPORT && param.key == nameComponent.toUpperCase())[0];
  //   if (item) {
  //     this.urlredirect = item.valueString;
  //   }
  // }

  getLastCampaignFormatted = computed(() => {
    const match = this.periodoInactivo().split('-');
    if(match[0]) {
      return match[0].replace("C0", "C");
    } else {
      return '';
    }
  })

  // open(){
  //   let contentPage:any= this.dataLayerService.logEventBubbleContentPage(this.detalleService.from,this.detalleService.cardName,this.detalleService.name )
  //   let flagCampaign= this.detalleService.selectedCampaign.flagCampaign 
  //   this.dataLayerService.logEventBubble("event_click_desplegable","Campana Inactiva",contentPage,this.detalleService.codigo,this.detalleService.name,flagCampaign)
  //  }
}
