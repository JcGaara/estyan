import { Component, computed, effect, ElementRef, inject, input, output, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ModalCuadranteComponent } from 'src/app/modules/seguimiento/components/modal-cuadrante/modal-cuadrante.component';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { GoalResponse } from 'src/app/shared/models/define-goal-response';
import { ICampaingKey } from 'src/app/shared/models/ui';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { QuadrantMapperService } from 'src/app/shared/services/mapper';
import { BadgeComponent } from 'src/app/shared/standalone/badge/badge.component';
import { NotificationComponent } from 'src/app/shared/standalone/notification/notification.component';
import { BubbleGroupTemplateComponent } from 'src/app/shared/templates/bubble-group-template/bubble-group-template.component';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { COMPONENTS_MAYA_MICAMPANIA } from 'src/app/shared/utils/Constantes';

@Component({
  selector: 'app-quadrant',
  imports: [BubbleGroupTemplateComponent, BadgeComponent, NgxTranslateModule, NotificationComponent],
  templateUrl: './quadrant.component.html',
  styleUrls: ['./quadrant.component.scss'],
  standalone: true
})
export class QuadrantComponent {
  private readonly quadrantMapperService = inject(QuadrantMapperService);
  private readonly dataLayerService = inject(DataLayerService);
  private readonly modalService = inject(NgbModal);
  private readonly detalleService = inject(DetalleService);
  public readonly utils = inject(CommonUtils);

  quadrant = input<string>("");
  projectionCamp = input<GoalResponse | undefined>({} as GoalResponse);
  inSelectedCamp = input<ICampaingKey>({} as ICampaingKey);
  detail = input<any>({});
  onBonoQuadTotal = output<number>();

  tagComponent: string = COMPONENTS_MAYA_MICAMPANIA.APP_QUADRANT;
  // urlredirect: string = '';
  showBadge = signal(false);
  loadingData = signal(false);

  constructor(public element: ElementRef) {
    // const parameters: any = this.parametersService.parameters || [];
    // const nameComponent: any = element.nativeElement.tagName;
    // let item = parameters.filter(
    //   (param: any) =>
    //     param.group == StorageKeys.CONF_COMPONENT_REPORT &&
    //     param.key == nameComponent.toUpperCase(),
    // )[0];
    // if (item) {
    //   this.urlredirect = item.valueString;
    //   // this.tagComponent = item.valueString2;
    // }

    effect(() => this.onBonoQuadTotal.emit(this.bonoQuadTotal()));
  }

  openModalCuadrante($event: Event) {
    $event.preventDefault();
    this.dataLayerService.logEventPage('content_view', '/detalle_consultora/cuadrante', 'Como alcanzo el Cuadrante A',);
    this.modalService.open(ModalCuadranteComponent, { centered: true });
  }

  open() {
    let contentPage: any = this.dataLayerService.logEventBubbleContentPage(
      this.detalleService.from,
      this.detalleService.cardName,
      this.detalleService.name,
    );
    let flagCampaign = this.detalleService.selectedCampaign.flagCampaign;

    this.dataLayerService.logEventBubble('event_click_desplegable', 'Cuadrante', contentPage, this.detalleService.codigo, this.detalleService.name, flagCampaign);
  }

  toggle(val: boolean) {
    this.showBadge.set(!val);
  }

  isCurrentCamp = computed(() => this.inSelectedCamp().flagCampaign === 'current');
  isSemanaFit = computed(() => !!this.projectionCamp()?.showBonoAlert);

  ppedDetail = computed(() => this.detail()?.ppedGrpCnt || 0);
  gvDetail = computed(() => this.detail()?.gv || 0);

  ppedRequerid = computed(() => this.projectionCamp()?.quadrantFirstOrders || 0);
  saleRequerid = computed(() => this.projectionCamp()?.quadrantGoal || 0);
  formatSaleRequerid = computed(() => this.utils.formatAmount(this.saleRequerid()));

  bono = computed(() => this.projectionCamp()?.quadrantBonus || 0);
  bonoExtra = computed(() => this.projectionCamp()?.quadrantBonusExtra || 0);
  formatBono = computed(() => this.utils.formatAmount(this.bono()));
  formatBonoExtra = computed(() => this.utils.formatAmount(this.bonoExtra()));

  isWinSaleRequerid = computed(() => this.quadrantMapperService.isSalesGoalMet(this.gvDetail(), this.saleRequerid()));
  isWinPpedRequerid = computed(() => this.quadrantMapperService.isPpedGoalMet(this.ppedDetail(), this.ppedRequerid()));
  isWinBonoExtraRequerid = computed(() => this.quadrantMapperService.isExtraBonusMet(this.ppedDetail(), this.ppedRequerid(), this.bonoExtra()));

  showAlertPpedExtra = computed(() => this.isCurrentCamp() && this.bonoExtra() && this.ppedDetail() <= this.ppedRequerid());
  showAlertWeekFitSale = computed(() => this.saleRequerid() > 0 && this.isSemanaFit() && this.isCurrentCamp() && !this.isWinSaleRequerid());
  showAlertWeekFitPped = computed(() => this.isSemanaFit() && this.isCurrentCamp() && !this.isWinPpedRequerid());

  calcPPEDAmount = computed(() => this.ppedRequerid() - this.ppedDetail() < 0 ? 0 : this.ppedRequerid() - this.ppedDetail());
  formatCalcSaleAmount = computed(() => this.utils.formatAmount(this.saleRequerid() - this.gvDetail()));

  private bonoQuadTotal = computed(() => {
    return this.quadrantMapperService.calculateTotalBonus(this.gvDetail(), this.ppedDetail(), this.saleRequerid(), this.ppedRequerid(), this.bono(), this.bonoExtra());
  });
}
