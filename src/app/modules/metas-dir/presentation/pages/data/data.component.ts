import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { BadgeComponent } from 'src/app/shared/standalone/badge/badge.component';
import { ButtonAnimateComponent } from 'src/app/shared/standalone/button-animate/button-animate.component';
import { ButtonRoundComponent } from 'src/app/shared/standalone/button-round/button-round.component';
import { ButtonComponent } from 'src/app/shared/standalone/button/button.component';
// import { CardIndicatorsComponent } from 'src/app/shared/standalone/card-indicators/card-indicators.component';
import { CardMetaComponent } from 'src/app/shared/standalone/card-meta/card-meta.component';
import { DownloadLinkComponent } from 'src/app/shared/standalone/download-link/download-link.component';
import { IconComponent } from 'src/app/shared/standalone/icon/icon.component';
import { IndicatorComponent } from 'src/app/shared/standalone/indicator/indicator.component';
import { NotificationComponent } from 'src/app/shared/standalone/notification/notification.component';
// import { ProfileService } from 'src/app/modules/layout/profile.service';
// import { DetalleService } from 'src/app/shared/services/detalle.service';

@Component({
  selector: 'app-data',
  templateUrl: './data.component.html',
  styleUrls: ['./data.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IndicatorComponent,
    CardMetaComponent,
    // CardIndicatorsComponent,
    BadgeComponent,
    NotificationComponent,
    ButtonComponent,
    ButtonRoundComponent,
    ButtonAnimateComponent,
    IconComponent,
    DownloadLinkComponent
  ],
})
export class DataComponent implements OnInit {
  buttons: any;
  rounded: any;
  animated: any;
  deudoras: string = '6';
  constructor() // public campaginsChunksCompleteervice:CampaginsChunksCompleteService, // private modalService: NgbModal, // public profileService: ProfileService, // private backService: BackService, // public personalGroupService: GrupoPersonalService, // public lastUpdateService: LastUpdateService, // public translate: TranslateService, // public homeService: HomeService, // public dataLayerService: DataLayerService, // public seguimientoService: SeguimientoService, // public authService: AuthService,
  // public detalleService : DetalleService
  {
    this.animated = [
      {
        id: 1,
        textDesktop: 'Editar Meta',
        textMobile: 'Editar',
        animate: false,
      },
      // {
      //   id: 1,
      //   textDesktop: 'Editar Meta',
      //   textMobile: 'Editar',
      //   animate: true,
      // },
    ];
    this.buttons = [
      {
        id: 1,
        text: 'Ocultar',
        evento: () => this.actionButton(),
      },
      {
        id: 2,
        text: 'Detalle',
        iconRight: true,
      },
      {
        id: 3,
        text: 'Detalle',
        iconColor: 'white',
        color: 'danger',
      },
      {
        id: 4,
        iconRight: true,
        text: 'Detalle',
        iconColor: 'red',
      },
    ];
    this.rounded = [
      {
        id: 1,
        text: 'WhatsApp',
        icon: '/assets/v3/icons/whatsapp.svg',
        iconOne: false,
        evento: () => {
          console.log('Compartir');
        },
      },
      {
        id: 2,
        text: 'LLamar',
        icon: '/assets/v3/icons/call.svg',
        iconOne: false,
        evento: () => {},
      },
      {
        id: 3,
        text: '',
        icon: '/assets/v3/icons/organigram.svg',
        iconOne: true,
        evento: () => {},
      },
      {
        id: 4,
        text: 'Contactar deudoras (' + this.deudoras + ')',
        icon: '',
        iconOne: false,
        evento: () => {
          console.log('son ' + this.deudoras + ' deudoras');
        },
      },
      {
        id: 5,
        text: 'Solicitar Crédito Yanbal',
        icon: '',
        iconOne: false,
        evento: () => {},
      },
      {
        id: 6,
        text: 'Reiniciar',
        type: 'orange-border',
      },
      {
        id: 7,
        iconRight: true,
        text: 'Guardar Meta',
        type: 'orange',
        iconColor: 'red',
      },
    ];
  }
  ngOnInit(): void {
    // console.log(this.authService.getToken())
    // setTimeout(() => {
    //   console.log(this.detalleService.detail)
    //   console.log(this.profileService)
    // }, 2000);
  }
  actionButton() {
    console.log('¡Evento recibido en el componente padre! [[BUTTON]]');
  }

  //   get isConsultant() {
  //   return this.detalleService.detail
  // }
}
