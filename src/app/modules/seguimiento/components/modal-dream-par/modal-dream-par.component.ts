import { Component, computed, inject, model } from '@angular/core';
import { NotificationComponent } from 'src/app/shared/standalone/notification/notification.component';
import { ButtonRoundComponent } from 'src/app/shared/standalone/button-round/button-round.component';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SeguimientoService } from '../../services/seguimiento.service';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { META } from 'src/app/shared/utils/metasdir.constants';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { AuthService } from 'src/app/modules/auth/auth.service';

@Component({
  selector: 'modal-dream-par',
  imports: [
    NotificationComponent,
    ButtonRoundComponent,
    CommonModule,
    NgxTranslateModule,
  ],
  templateUrl: './modal-dream-par.component.html',
  styleUrl: './modal-dream-par.component.scss',
})
export class ModalDreamParComponent {
  data = model<any>('');

  utils = inject(CommonUtils);
  activeModal = inject(NgbActiveModal);
  seguimientoService = inject(SeguimientoService);
  profileService = inject(ProfileService);
  dataLayerService = inject(DataLayerService);
  detalleService = inject(DetalleService);
  authService = inject(AuthService);

  calcSale = computed(() => {
    let goal = this.data()?.ventagp?.growthGoal - this.data()?.ventagp?.gv < 0;
    let week = this.data()?.week == META.SEMANA_3 || this.data()?.week == META.SEMANA_4;
    return goal && week;
  });

  async btnAction() {
    this.dataLayerService.logEventModal(
      'event_click_suenho_par_reporte',
      '/mi-campanha-actual/',
      this.detalleService.detail.code,
      this.authService.getCountryCode(),
      this.detalleService.detail.directorTitle,
    );     
    let urlResponse = await this.profileService.generateTokenSateliteByCode(
      'APPL',
      undefined,
    );
    window.open(urlResponse);
  }

  closeModal(): void {
    this.activeModal.dismiss();
  }
}
