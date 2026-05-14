import { CommonModule, DecimalPipe } from '@angular/common';
import {
  Component,
  computed,
  CUSTOM_ELEMENTS_SCHEMA,
  inject,
  input,
  output,
} from '@angular/core';
import { ButtonAnimateComponent } from '../button-animate/button-animate.component';
// import { TranslateService } from '@ngx-translate/core';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { BadgeComponent } from '../badge/badge.component';
import { META } from '../../utils/metasdir.constants';
import {
  COMPONENTS_MAYA_MICAMPANIA,
  StorageKeys,
} from '../../utils/Constantes';
import { NotificationComponent } from '../notification/notification.component';
import { GoalResponse } from '../../models/define-goal-response';
import { DetalleService } from '../../services/detalle.service';
import { CommonUtils } from '../../utils/common-utils';
// import { TranslateService } from '@ngx-translate/core';
// import { CommonUtils } from 'src/app/shared/utils/common-utils';

@Component({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  selector: 'ynb-card-meta',
  templateUrl: './card-meta.component.html',
  styleUrls: ['./card-meta.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ButtonAnimateComponent,
    NgxTranslateModule,
    BadgeComponent,
    NotificationComponent,
  ],
  // providers: [TranslateService],
})
export class CardMetaComponent {
  tagComponent!: string;
  semana_edicion: string = META.SEMANA_1;
  inIsCampNow = input<boolean>(false);
  profile = input<any>('');
  titleCode = input<string>('');
  rank = input<number>(0);
  dataGoal = input<GoalResponse | undefined>({} as GoalResponse);
  campaign = input<string>('');
  week = input<string>('');
  dataGP = input<any>({});
  currentCampaign = input<any>('');
  actionCard = output<void>();
  detalleService = inject(DetalleService);
  decimalPipe = inject(DecimalPipe);
  utils = inject(CommonUtils);

  constructor() {
    this.tagComponent = COMPONENTS_MAYA_MICAMPANIA.APP_META;
  } // public translate: TranslateService,
  goalCompleted = computed(() => {
    // if (this.dataGoal()?.projectedSale == 0) {
    //   return false;
    // }
    if (
      Number(this.dataGoal()?.projectedSale) - Number(this.dataGP()?.gv) ===
        null ||
      isNaN(Number(this.dataGoal()?.projectedSale) - Number(this.dataGP()?.gv))
    ) {
      return false;
    }
    return (
      Number(this.dataGoal()?.projectedSale) - Number(this.dataGP()?.gv) <= 0
    );
  });
  // getCurrentCampaign = computed(() => {
  //   return (
  //     this.inIsCampNow() &&
  //     this.dataGP().directorTitle !== 'CNS' &&
  //     this.dataGP().directorTitle !== 'ASP' &&
  //     this.dataGP().directorTitle !== 'CEM' &&
  //     this.dataGP().directorTitle !== 'CEMS'
  //   );
  // });
  personalGroup = computed(() => {
    return this.dataGP()?.rangePlacement > 1;
  });

  getMissingDreamGoal = computed(() => {
    if (
      this.dataGP() &&
      this.dataGP()?.gv &&
      this.dataGoal() &&
      this.dataGoal()?.dreamGoal
    ) {
      return this.dataGoal()?.dreamGoal! - this.dataGP()?.gv;
    } else {
      return -1;
    }
  });

  showAlertDreamGoal = computed(() => {
    return (
      this.isUserDir &&
      this.inIsCampNow() &&
      this.goalCompleted() &&
      this.dataGoal()?.showDreamGoalAlert &&
      this.getMissingDreamGoal() > 0
    );
  });

  get showSeguimiento() {
    return this.rank() >= 30 && this.rank() <= 60 ? true : false;
  }
  get isUserCNS() {
    return this.rank() == 10 ? true : false;
  }
  get isUserDir() {
    return this.rank() >= StorageKeys.RANK_DIR_JNR;
  }

  get symbol() {
    return this.dataGP()?.currencySymbol;
  }

  get missing() {
    // Te falta
    // return Number(this.dataGP()?.growthGoal) - Number(this.dataGP()?.gv);
    return (
      Number(this.dataGoal()?.projectedSale) - Number(this.dataGP()?.gv ?? 0)
    );
  }
  get growthGoal(): string {
    // META
    return this.dataGP()?.growthGoal ?? '0';
  }
  get labelGoal(): string {
    return true
      ? 'home.bubbles.personalGroupSales.growGoalGanaMasLabel'
      : 'home.bubbles.personalGroupSales.totalCreditLabel';
  }
  get getLastCampaignFormatted() {
    return this.campaign;
    // return `C${this.grupoVentaPersonal.campaign.toString().substring(this.grupoVentaPersonal.campaign.toString().length - 2, this.grupoVentaPersonal.campaign.toString().length)}`;
  }
  get ganaMasLevel(): any {
    return 'Hola';
  }
  formatearCodigo(valor: string): string {
    return valor.replace(/^([A-Za-z]+)0+(\d+)$/, '$1$2');
  }
  // formatAmount(number: any) {
  //   return `${this.detalleService?.detail?.currencySymbol}${
  //     this.decimalPipe?.transform(number, '1.2-2', this.getLocaleID()) || ''
  //   }`;
  // }
  // getLocaleID() {
  //   const countryCode =
  //     LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || '';
  //   return 'es-' + countryCode.toUpperCase();
  // }
}
