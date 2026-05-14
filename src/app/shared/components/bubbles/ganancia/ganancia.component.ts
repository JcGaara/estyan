import { CommonModule } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { BubbleGroupTemplateComponent } from 'src/app/shared/templates/bubble-group-template/bubble-group-template.component';
import { COMPONENTS_MAYA_MICAMPANIA, ParametersKeys, StorageKeys } from 'src/app/shared/utils/Constantes';
import { ButtonComponent } from 'src/app/shared/standalone/button/button.component';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { NotificationComponent } from "src/app/shared/standalone/notification/notification.component";
import { ICampaingKey } from 'src/app/shared/models/ui';
import { GoalResponse } from 'src/app/shared/models/define-goal-response';
import { GoReportComponent } from '@components/go-report/go-report.component';
import { QuadrantMapperService } from 'src/app/shared/services/mapper';

@Component({
  selector: 'app-ganancia',
  imports: [BubbleGroupTemplateComponent, NgxTranslateModule, CommonModule, ButtonComponent, NotificationComponent, GoReportComponent],
  templateUrl: './ganancia.component.html',
  styleUrls: ['./ganancia.component.scss'],
  standalone: true,
})
export class GananciaComponent {
  private readonly quadrantMapperService = inject(QuadrantMapperService);
  private readonly dataLayerService = inject(DataLayerService);
  public readonly detalleService = inject(DetalleService);
  private readonly utils = inject(CommonUtils);

  inCode = input<number>(0);
  inRankCamp = input<number>(0);
  inCurrencySimbol = input<string>("");
  projectionCampPrevius = input<GoalResponse | undefined>(undefined);
  inSelectedCamp = input<ICampaingKey>({} as ICampaingKey);
  inSelectedCampAll = input<ICampaingKey[]>([]);
  detail = input<any>({});
  detailLastCamp = input<any>({});
  inBonoQuadrante = input<number>(0);
  inOnShowReport = signal<boolean>(true);

  validate = signal<boolean>(true);
  originComponent = signal(ParametersKeys.CONF_COMPONENT_REPORT_APP_GANANCIA);
  tagComponent: string = COMPONENTS_MAYA_MICAMPANIA.APP_GANANCIA;

  isCurrentCamp = computed(() => this.inSelectedCamp().flagCampaign === 'current');
  isUserDir = computed(() => this.inRankCamp() >= StorageKeys.RANK_DIR_JNR);
  lastCampaign = computed(() => 'C' + parseInt(this.detalleService?.detail?.lastCampaign?.toString().substr(4, 2)).toString());
  profitLastCampaign = computed(() => this.detail()?.profitLastCampaign || 0);

  discountScale = computed(() => this.detail()?.discountScale || 0);
  amountScale = computed(() => this.detail()?.profitDiscountScale ? Math.round(this.detail().profitDiscountScale) : 0);
  amountIncorpora = computed(() => this.detail()?.profitJoinEarn ? Math.round(this.detail().profitJoinEarn) : 0);
  amountPersonal = computed(() => this.detail()?.profitPersonalGroup ? Math.round(this.detail().profitPersonalGroup) : 0);
  amountCrece = computed(() => this.detail()?.profitGrowByGrowing ? Math.round(this.detail().profitGrowByGrowing) : 0);
  amountFormate = computed(() => this.detail()?.profitTrainAsDir ? Math.round(this.detail().profitTrainAsDir) : 0);
  gananciaProfitTotal = computed(() => this.amountScale() + this.amountIncorpora() + this.amountPersonal()+ this.inBonoQuadrante() + this.amountCrece() + this.amountFormate());
  // gananciaProfit = computed(() => this.detail()?.profit || 0);

  formatHidden = computed(() => `${this.inCurrencySimbol()}______`);
  formatScale = computed(() => this.amountScale() ? this.getFormat(this.amountScale()) : `${this.inCurrencySimbol()}0`);
  formatIncorpora = computed(() => this.amountIncorpora() ? this.getFormat(this.amountIncorpora()) : `${this.inCurrencySimbol()}0`);
  formatPersonal = computed(() => this.amountPersonal() ? this.getFormat(this.amountPersonal()) : `${this.inCurrencySimbol()}0`);
  formatBonoQuadrant = computed(() => this.inBonoQuadrante() ? this.getFormat(this.inBonoQuadrante()) : `${this.inCurrencySimbol()}0`);
  formatCrece = computed(() => this.amountCrece() ? this.getFormat(this.amountCrece()) : `${this.inCurrencySimbol()}0`);
  formatFormate = computed(() => this.amountFormate() ? this.getFormat(this.amountFormate()) : `${this.inCurrencySimbol()}0`);
  formatGananciaTotal = computed(() => this.getFormat(this.gananciaProfitTotal()));
  formatProfitCampPrevius = computed(() => this.proftTotalCampPrevius() + this.bonoQuadTotalCampPrevius() ? this.getFormat(this.proftTotalCampPrevius() + this.bonoQuadTotalCampPrevius()) : `${this.inCurrencySimbol()}0`);

  showAlert = computed(() => this.isCurrentCamp() && this.isUserDir());
  showGP = computed(() => this.inRankCamp() >= StorageKeys.RANK_DIR_JNR);
  showBono = computed(() => this.inRankCamp() >= StorageKeys.RANK_DIR_JNR);
  showIncorpa = computed(() => {
    if (this.inRankCamp() == StorageKeys.RANK_DIR_JNR) {
      return !!this.detail()?.isThirdCampaignAsDirector
    } else {
      return this.inRankCamp() > StorageKeys.RANK_CNS && this.inRankCamp() < StorageKeys.RANK_DIR_JNR
    }
  });
  showCrece = computed(() => this.inRankCamp() === StorageKeys.RANK_CEMS || (this.inRankCamp() === StorageKeys.RANK_ASP && !!this.amountCrece()));
  showFormate = computed(() => this.inRankCamp() === StorageKeys.RANK_ASP && !this.amountCrece());
  showReport = computed(() => this.isUserDir() && this.isCurrentCamp() && this.inOnShowReport());

  campaingPrevius = computed(() => {
    return this.inSelectedCampAll().find(x => x.flagCampaign === "previous");
  })

  getDetailCampPrevius = computed(() => {
    if (this.isCurrentCamp() && this.campaingPrevius()) {
      return this.detalleService.getDetailByCampFromLocalStorage(this.inCode(), this.campaingPrevius()?.key!);
    } else {
      return undefined;
    }
  })

  public bonoQuadTotalCampPrevius = computed(() => {
    return this.isCurrentCamp() && this.projectionCampPrevius() && this.getDetailCampPrevius() ?
      this.quadrantMapperService.calculateTotalBonus(
        this.getDetailCampPrevius()?.gv || 0,
        this.getDetailCampPrevius()?.ppedGrpCnt || 0,
        this.projectionCampPrevius()?.quadrantGoal || 0,
        this.projectionCampPrevius()?.quadrantFirstOrders || 0,
        this.projectionCampPrevius()?.quadrantBonus || 0,
        this.projectionCampPrevius()?.quadrantBonusExtra || 0
      ) : 0;
  });

  public proftTotalCampPrevius = computed(() => {
    return this.isCurrentCamp() && this.getDetailCampPrevius() ?
      (this.getDetailCampPrevius()?.profitDiscountScale ? Math.round(this.getDetailCampPrevius().profitDiscountScale) : 0) +
      (this.getDetailCampPrevius()?.profitJoinEarn ? Math.round(this.getDetailCampPrevius().profitJoinEarn) : 0) +
      (this.getDetailCampPrevius()?.profitPersonalGroup ? Math.round(this.getDetailCampPrevius().profitPersonalGroup) : 0) +
      (this.getDetailCampPrevius()?.profitGrowByGrowing ? Math.round(this.getDetailCampPrevius().profitGrowByGrowing) : 0) +
      (this.getDetailCampPrevius()?.profitTrainAsDir ? Math.round(this.getDetailCampPrevius().profitTrainAsDir) : 0)
      : 0;
  });

  open() {
    let contentPage: any = this.dataLayerService.logEventBubbleContentPage(this.detalleService.from, this.detalleService.cardName, this.detalleService.name);
    this.dataLayerService.logEventBubble('event_click_desplegable', 'Ganancia', contentPage, this.detalleService.codigo, this.detalleService.name, this.inSelectedCamp().flagCampaign);
  }

  hidden() {
    let contentPage: any = this.dataLayerService.logEventBubbleContentPage(this.detalleService.from, this.detalleService.cardName, this.detalleService.name);
    this.dataLayerService.logEventBubble('event_click_mostrar_ganancia', 'Mostrar_ganancia', contentPage, this.detalleService.codigo, this.detalleService.name);
    this.validate.update((val) => !val);
  }

  getFormat(amount: number): string {
    return this.utils.formatAmountSimbolDecimal(amount, { simbol: this.inCurrencySimbol(), decimal: false })
  }
}
