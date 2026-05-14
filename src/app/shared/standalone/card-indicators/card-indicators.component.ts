import { CommonModule } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { IndicatorComponent } from "../indicator/indicator.component";
import { IconComponent } from '../icon/icon.component';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';
import { GoalResponse } from '../../models/define-goal-response';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { StorageKeys } from '../../utils/Constantes';
import { DataLayerService } from '../../services/data-layer.service';
import { DetalleService } from '../../services/detalle.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { ICampaingKey } from '../../models/ui';

@Component({
  selector: 'ynb-card-indicators',
  templateUrl: './card-indicators.component.html',
  styleUrls: ['./card-indicators.component.scss'],
  standalone: true,
  imports: [CommonModule, IndicatorComponent, IconComponent, NgbTooltipModule, NgxTranslateModule]
})
export class CardIndicatorsComponent {
  readonly router = inject(Router);
  readonly dataLayerService = inject(DataLayerService);
  readonly detalleService = inject(DetalleService);
  readonly authService = inject(AuthService);

  inDataDetail = input.required<any>();
  inDataMeta = input<GoalResponse | undefined>({} as GoalResponse);
  inRankCamp = input<number>(0);
  inIsUrlCamp = input<boolean>(false);
  inSelectedCamp = input<ICampaingKey>({} as ICampaingKey);

  isCurrentCamp = computed(() => this.inSelectedCamp().flagCampaign === 'current');

  activasTotal = computed(() => {
    return this.inDataDetail()?.statusCNSCnt + this.inDataDetail()?.statusCEMCnt + this.inDataDetail()?.statusCEMSCnt + this.inDataDetail()?.statusASPCnt + (this.inDataDetail()?.inactiveCampCnt == 0 ? 1 : 0) || "";
  });

  isRedirect = computed(() => this.inIsUrlCamp() && this.isCurrentCamp());
  isShowMeta = computed(() => this.inRankCamp() >= StorageKeys.RANK_DIR_JNR);

  btnRedirectUrl(url: string, nameBtn: any) {
    this.dataLayerService.logEventELEMENT(
      'event_click_card_metas',
      nameBtn,
      '/mi-campanha-actual/',
      this.detalleService.detail.code,
      this.authService.getCountryCode(),
      this.detalleService.detail.directorTitle,
    );
    if (!url) return;
    this.router.navigateByUrl(url);
  }
}
