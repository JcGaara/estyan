import { Component, computed, effect, ElementRef, inject, input, OnInit, signal } from '@angular/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { HomeService } from 'src/app/modules/home/home.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { DetalleService } from 'src/app/shared/services/detalle.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { COMPONENTS_MAYA_MICAMPANIA, StorageKeys } from 'src/app/shared/utils/Constantes';
import { BubbleGroupTemplateComponent } from 'src/app/shared/templates/bubble-group-template/bubble-group-template.component';
import { BadgeComponent } from 'src/app/shared/standalone/badge/badge.component';
import { NgxTranslateModule } from 'src/app/modules/translate/translate.module';
import { CommonModule } from '@angular/common';
import { CardResponseDto } from 'src/app/shared/models/card-response-dto';
import { IconComponent } from 'src/app/shared/standalone/icon/icon.component';
import { NotificationComponent } from 'src/app/shared/standalone/notification/notification.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';
import { ConstantesDataLayer } from 'src/app/shared/utils/ConstantesDataLayer';
import { SkeletonCampaingComponent } from 'src/app/shared/standalone/skeleton-campaing/skeleton-campaing.component';
import { IAwardsDataExtra, TYPE_AWARD } from 'src/app/shared/models/api';
import { ICampaingKey } from 'src/app/shared/models/ui';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { ModalAwardsComponent } from './components/modal-awards/modal-awards.component';
import { AwardsCampaingComponent } from './components/awards-campaing/awards-campaing.component';
import { ScreenService } from 'src/app/shared/services/iu';
import { CardsService } from 'src/app/shared/services/api';
import { forkJoin } from 'rxjs';
import { AwardsMapperService } from 'src/app/shared/services/mapper';

@Component({
  selector: 'app-premios-del-ganamas',
  imports: [BubbleGroupTemplateComponent, BadgeComponent, NgxTranslateModule, IconComponent, NotificationComponent, SkeletonCampaingComponent, CommonModule, AwardsCampaingComponent],
  templateUrl: './premios-del-ganamas.component.html',
  styleUrls: ['./premios-del-ganamas.component.scss'],
  standalone: true
})
export class PremiosDelGanamasComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly modalService = inject(NgbModal);
  private readonly homeService = inject(HomeService);
  private readonly authService = inject(AuthService);
  private readonly parametersService = inject(ParametersService);
  private readonly detalleService = inject(DetalleService);
  private readonly dataLayerService = inject(DataLayerService);
  private readonly screenService = inject(ScreenService);
  private readonly utils = inject(CommonUtils);
  private readonly cardsService = inject(CardsService);
  private readonly awardsMapperService = inject(AwardsMapperService);

  inIsViewCamp = input<boolean>(false);
  inRankCamp = input<number>(0);
  inCode = input<number>();
  inShowAlertSemana = input<boolean>(false);
  inSalesPersonal = input<number>(0);
  inCurrencySimbol = input<string>("");
  inCampaings = input<ICampaingKey[]>([]);
  inSelectedCamp = input<ICampaingKey>({} as ICampaingKey);
  inLastUpdateChangeSeg = input<boolean>(false);
  inInfoCardHome = input<CardResponseDto>({} as CardResponseDto);

  public tagComponent: string = "";
  public urlredirect: string = "";
  loadingData = signal(false);
  loadingCards = signal(false);
  showBadge = signal(false);
  showCarousel = signal(true);
  listAwards = signal<IAwardsDataExtra[]>([]);
  listCards = signal<CardResponseDto[]>([]);

  constructor(public element: ElementRef) {
    effect(() => {
      this.getDataAwards(this.inLastUpdateChangeSeg());
    })

    const parameters: any = this.parametersService.parameters || [];
    const nameComponent: any = element.nativeElement.tagName;
    let item = parameters.filter((param: any) => param.group == StorageKeys.CONF_COMPONENT_REPORT && param.key == nameComponent.toUpperCase())[0];
    if (item) {
      this.urlredirect = item.valueString;
      // this.tagComponent = item.valueString2;
    }
    this.tagComponent = COMPONENTS_MAYA_MICAMPANIA.APP_PREMIOS_DEL_GANAMAS;
  }

  ngOnInit(): void {
    this.getDataCardsServ();
  }

  async getDataAwards(isUpdateChange: boolean) {
    this.loadingData.set(true);
    let jsonAwardsData = await this.detalleService.getAwardsFromLocalStorage(this.inCode());
    if (isUpdateChange || jsonAwardsData == '{}') {
      await this.detalleService.getAwardsFromBackend(this.inCode()!);
    }
    const auxData: IAwardsDataExtra[] = this.awardsMapperService.buildDataExtraAwards(this.detalleService.awards, this.homeService.currentcampaign?.campaign!, this.inCurrencySimbol());    
    this.listAwards.set(auxData);
    this.loadingData.set(false);
  }

  getDataCardsServ() {
    this.loadingCards.set(true);
    const auxRequests = this.inCampaings().filter(y => y.flagCampaign !== 'current').map(x => this.cardsService.getCardCodeCampCacheServ(this.inCode()?.toString()!, x?.key));
    if(auxRequests.length === 0) this.loadingCards.set(false);
    
    forkJoin(auxRequests).subscribe({
      next: resp => {
        this.listCards.set([...resp, { ...this.inInfoCardHome(), auxCampaignkey: this.inCampaings().find(x => x.flagCampaign === 'current')?.key }]);
        this.loadingCards.set(false);
      },
      error: () => this.loadingCards.set(false)
    });
  }

  loadingAll = computed(() => this.loadingData() || this.loadingCards());
  infoCardSelect = computed(() => this.listCards().find(x => x.auxCampaignkey === this.inSelectedCamp().key)!);
  numRetener = computed(() => this.infoCardSelect().inactiveRetainQty - this.infoCardSelect().winningStartQty);
  numActivas = computed(() => this.infoCardSelect().activeQty);

  formatPv = computed(() => {
    if (this.inSalesPersonal() && this.inSalesPersonal() > 0) return this.utils.formatAmountSimbolDecimal(this.inSalesPersonal(), { simbol: this.inCurrencySimbol(), decimal: false });
    else return `${this.inCurrencySimbol()}0`;
  });

  awardsSelected = computed(() => this.listAwards().filter(x => this.inSelectedCamp().key.includes(x.auxKeyCampYear!)));
  awardsNotSelectedAndPending = computed(() => this.listAwards().filter(x => !this.inSelectedCamp().key.includes(x.auxKeyCampYear!) && x.awardCalendar && x.awardCalendar.some(y => y.isCampCurrent && this.awardsMapperService.CODE_CALENDAR_PENDING.has(y.code))));
  awardsSelectedUn = computed(() => this.awardsSelected().filter(x => x.awardType === TYPE_AWARD.UN_CAMP));
  awardsSelectedBi = computed(() => this.awardsSelected().filter(x => x.awardType === TYPE_AWARD.BI_CAMP));

  showViewAwards = computed(() => !this.inIsViewCamp() || this.inRankCamp() < StorageKeys.RANK_CEMS);
  isCurrentCamp = computed(() => this.inSelectedCamp().flagCampaign === 'current');
  textBadge = computed(() => this.showViewAwards() ? this.dataAwardCarousel().length + "" : `${this.numRetener() + this.numActivas()} CNS`);
  showTitleValue = computed(() => this.showViewAwards() && this.screenService.isDesktop() && this.dataAwardCarousel().length);
  showTitleNumAwards = computed(() => this.showViewAwards() && !this.screenService.isDesktop() && this.dataAwardCarousel().length);
  campaingNameSelect = computed(() => this.inSelectedCamp().displayName);

  dataAwardCarousel = computed(() => {
    const auxData = [...structuredClone(this.awardsSelectedUn()), ...structuredClone(this.awardsSelectedBi())];
    return this.awardsMapperService.buildAwardsCarouselData(auxData, this.isCurrentCamp());
  });

  dataAwardsBurbble = computed(() => {
    return this.awardsMapperService.buildAwardsBubbleData(this.dataAwardCarousel(), this.awardsSelectedUn(), this.awardsSelectedBi());
  });

  showAlertCurrent = computed(() => {
    return this.awardsMapperService.getAlertMessage(
      this.isCurrentCamp(),
      this.awardsSelected().length > 0,
      this.inShowAlertSemana(),
      this.awardsNotSelectedAndPending(),
      this.inCurrencySimbol()
    );
  });

  //#region BOTONES
  btnGoReneter(element: string) {
    this.dataLayerService.logEventELEMENT(
      'event_click_card_ganamas',
      element,
      '/mi-campanha-actual/',
      this.detalleService.detail.code,
      this.authService.getCountryCode(),
      this.detalleService.detail.directorTitle,
    );
    this.router.navigateByUrl(ConstantesDataLayer.URL_RETENER);
  }

  btnGoActivas(element: string) {
    this.dataLayerService.logEventELEMENT(
      'event_click_card_ganamas',
      element,
      '/mi-campanha-actual/',
      this.detalleService.detail.code,
      this.authService.getCountryCode(),
      this.detalleService.detail.directorTitle,
    );
    this.router.navigateByUrl(ConstantesDataLayer.URL_ACTIVAS);
  }

  toggle(val: boolean) {
    this.showBadge.set(!val);
  }

  btnOpenModal(element: string) {
    this.dataLayerService.logEventELEMENT(
      'event_click_card_ganamas',
      element,
      '/mi-campanha-actual/',
      this.detalleService.detail.code,
      this.authService.getCountryCode(),
      this.detalleService.detail.directorTitle,
    );
    const modalRef = this.modalService.open(ModalAwardsComponent, { centered: true, windowClass: "modalnew_fit_fullsm" });
    modalRef.componentInstance.inAwardsSort = this.dataAwardCarousel();
    modalRef.componentInstance.inNameCampSelect = this.campaingNameSelect();
  }
  //#endregion

  eventClickCampanaActual() {
    let contentPage: any = this.dataLayerService.logEventBubbleContentPage(this.detalleService.from, this.detalleService.cardName, this.detalleService.name)
    this.dataLayerService.logEventBubble("event_click_pestanas", "ganamas_campaña_actual", contentPage, this.detalleService.codigo, this.detalleService.name)
  }

  eventClickCampanaAnterior() {
    let contentPage: any = this.dataLayerService.logEventBubbleContentPage(this.detalleService.from, this.detalleService.cardName, this.detalleService.name)
    this.dataLayerService.logEventBubble("event_click_pestanas", "ganamas_campaña_anterior", contentPage, this.detalleService.codigo, this.detalleService.name)
  }

  open() {
    let contentPage: any = this.dataLayerService.logEventBubbleContentPage(this.detalleService.from, this.detalleService.cardName, this.detalleService.name)
    this.dataLayerService.logEventBubble("event_click_desplegable", "Premios_del_ganamas", contentPage, this.detalleService.codigo, this.detalleService.name, this.detalleService.selectedCampaign.flagCampaign)
  }
}
