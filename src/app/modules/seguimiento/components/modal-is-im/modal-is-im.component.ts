import { CommonModule } from '@angular/common';
import { Component, inject, Input, model, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { BadgeComponent } from 'src/app/shared/standalone/badge/badge.component';
import { NotificationComponent } from 'src/app/shared/standalone/notification/notification.component';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';

@Component({
  selector: 'app-modal-is-im',
  imports: [
    CommonModule,
    BadgeComponent,
    NotificationComponent,
    NgxTranslateModule,
  ],
  templateUrl: './modal-is-im.component.html',
  styleUrl: './modal-is-im.component.scss',
  standalone: true,
})
export class ModalIsImComponent implements OnInit{
  dataRecibida = model<any>('');
  @Input() badgeTheme = ""; 

  utils = inject(CommonUtils);
  activeModal = inject(NgbActiveModal);
  lastUpdateService = inject(LastUpdateService);
  detalleService = inject(DetalleService);
  authService = inject(AuthService);
  parametersService = inject(ParametersService);

  maxImSano: string = "";
  minImContralado: string = "";
  maxImControlado: string = "";
  minImAlto: string = "";
  maxImAlto: string = "";
  minImNoCobro: string = "";
  maxImNoCobro: string = "";

  ngOnInit(): void {
    this.getParameters();
  }

  closeModal(): void {
    this.activeModal.dismiss();
  }

  get currentNumberFormat() {
    if (this.authService.getCountryCode().toLowerCase() === 'gt') {
      return '1.0-2';
    }
    return '1.0-1';
  }

  getParameters() {
    const parameters: any = this.parametersService.parameters || [];
    //const prefijoParameter = this.profileService.userData.Rank >= 70 ? 'IM_DIR': 'IM';
    const prefijoParameter = 'IM_DIR';//Se desactivo el parametro de CEM puesto q no viene datos de ODS

    let im1 = parameters.find((param: any) => param.key === prefijoParameter + '_RANGE_1');
    let im2 = parameters.find((param: any) => param.key === prefijoParameter + '_RANGE_2');
    let im3 = parameters.find((param: any) => param.key === prefijoParameter + '_RANGE_3');
    let im4 = parameters.find((param: any) => param.key === prefijoParameter + '_RANGE_4');

    if (im1) {
      this.maxImSano = im1.valueString.split("-")[1];
    }

    if (im2) {
      this.minImContralado = im2.valueString.split("-")[0];
      this.maxImControlado = im2.valueString.split("-")[1];
    }

    if (im3) {
      this.minImAlto = im3.valueString.split("-")[0];
      this.maxImAlto = im3.valueString.split("-")[1];
    }

    if (im4) {
      this.minImNoCobro = im4.valueString.split("-")[0];
      this.maxImNoCobro = im4.valueString.split("-")[1];
    }

  }
}
