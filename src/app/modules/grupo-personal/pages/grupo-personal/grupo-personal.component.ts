import { Component, OnDestroy, OnInit, AfterViewInit, NgZone, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GrupoPersonalService } from '../../services/grupo-personal.service';
import { Router } from '@angular/router';
import { HomeService } from 'src/app/modules/home/home.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import dayjs from 'dayjs';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { Subject, Subscription, fromEvent } from 'rxjs';
import { AppConfig } from 'src/app/app.config';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { LastUpdateService } from 'src/app/shared/services/last-update.service';
import { ProfileService } from 'src/app/modules/layout/profile.service';
import { BackService } from 'src/app/shared/services/back.service';
import { HttpUrls } from 'src/app/shared/utils/ConstantesHttp';
import { takeUntil, throttleTime } from 'rxjs/operators';
import { DeniedNavigationUserService } from 'src/app/shared/services/denied-navigation-user';
import { CommonUtils } from 'src/app/shared/utils/common-utils';

@Component({
    selector: 'app-grupo-personal',
    templateUrl: './grupo-personal.component.html',
    styleUrls: ['./grupo-personal.component.scss'],
    standalone: false,
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class GrupoPersonalComponent implements OnInit, OnDestroy, AfterViewInit {
  donwnloading = false;
  modalDownload: any;
  private lastUpdateSubscription: Subscription | undefined;
  private destroy$ = new Subject<void>();
  active=1;
  isBack= false
  private unsubscribe$ = new Subject<void>();
  constructor(
    public translate: TranslateService,
    public authService: AuthService,
    private modalService: NgbModal,
    public personalGroupService: GrupoPersonalService,
    private router: Router,
    public homeService: HomeService,
    public dataLayerService: DataLayerService,
    public appConfig: AppConfig,
    public lastUpdateService: LastUpdateService,
    public profileService: ProfileService,
    private backService: BackService,    
    public deniedNavigationUserService: DeniedNavigationUserService,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef
  ) {
    
  }


  async ngOnInit() {

    this.backService.showBack = false;
    this.homeService.getHomeCampaign();
    this.backService.backNavigation$.pipe(takeUntil(this.destroy$)).subscribe(isBack => {
      
      if(!isBack){
        if (this.lastUpdateSubscription) {
          this.lastUpdateSubscription.unsubscribe();
        }
        this.lastUpdateSubscription = this.lastUpdateService.ObserveLastUpdate().pipe(takeUntil(this.unsubscribe$)).subscribe(async (res) => {   
    
            let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.GP_LIST) || "[]";
            if (res.lastUpdateChange || jsonData === "[]") {
              await this.personalGroupService.getListGrupoPersonalBackend();
            } else {
            
              await this.personalGroupService.getDataGrupoPersonalFromLocalStorageAndPopulate();             
            }
            this.cdr.markForCheck();
        });
      }else{
        this.search();
      }
    });
  }


  DetalleConsultora($event:Event,item: any) {
   
    $event.preventDefault();
    $event.stopPropagation();

    let targetElement: HTMLElement =($event.target as HTMLInputElement)
    
    
    if(!targetElement.classList.contains("warning") && !targetElement.classList.contains("warning-icon")  && !targetElement.classList.contains("tooltip-arrow") && !targetElement.classList.contains("name") )
   {
    
    this.personalGroupService.codeSelected = item.code;
    this.deniedNavigationUserService.updateRoleNavigationConfig('grupo-personal', 'detalle/' + encodeURIComponent(item.codeIdentifier));
    this.router.navigate(['grupo-personal', 'detalle', item.codeIdentifier]);
   }
  }


  openModalRead(content: any, $event: Event) {
    $event.preventDefault()
    this.dataLayerService.logEventPage("content_view", "/grupo_personal/leyenda", "Grupo Personal | Leyenda "+this.profileService.userData.Name)
    //this.modalService.open(content, { centered: true });
    this.router.navigate(['grupo-personal/leyenda']);
  }

    openModalReports(content: any, $event: Event) {
    $event.preventDefault()
    this.dataLayerService.logEventPage("content_view", "/grupo_personal/reportes", "Grupo Personal | Reportes "+this.profileService.userData.Name)
    //this.modalService.open(content, { centered: true });
    this.router.navigate(['grupo-personal/reportes']);
  }

  openModalDownload(content: any, $event: Event) {
    $event.preventDefault()
    this.dataLayerService.logEvent("event_click_ventana_mi_estructura", "Datos_ventana_mi_estructura", "/grupo_personal");
    this.modalDownload = this.modalService.open(content, { centered: true });
  }


  downloadPDF($event: Event) {

    $event.preventDefault();

    this.donwnloading = true;
    this.dataLayerService.logEvent("event_click_descarga_documento", "Descarga_estructura", "/grupo_personal");

    let url = this.appConfig.getConfig().api.ggpGw + HttpUrls.PERSONAL_GROUP_DGE;
    let params = {
      TextUpdateAt: "",
      TextActive: "",
      TextInactive: "",
      TextNewConsultant: "",
      TextDebtor: "",
      TextWithoutFirstOrder: "",
      TextMoreDescription: ""
    }
    this.translate.get('grupoPersonal.modalReadStructure').subscribe((res: any) => {


      let lastUpdateSTored = "";
      if (LocalStorageService.GetLocalStorage(StorageKeys.LAST_UPDATE_DATE) != '') {
        lastUpdateSTored = LocalStorageService.GetLocalStorage(StorageKeys.LAST_UPDATE_DATE) || "";
      }

      if(!this.lastUpdateService.showLastUpdate){
        const now = new Date();
        lastUpdateSTored =
          now.getFullYear() + '-' +
          String(now.getMonth() + 1).padStart(2, '0') + '-' +
          String(now.getDate()).padStart(2, '0') + 'T' +
          String(now.getHours()).padStart(2, '0') + ':' +
          String(now.getMinutes()).padStart(2, '0') + ':' +
          String(now.getSeconds()).padStart(2, '0');
      }

      let momentLasUdapte = dayjs(lastUpdateSTored);

      this.translate.get('updateAt', { "lastUpdate": momentLasUdapte.format("DD/MM/YYYY"), "lastUpdateHours": momentLasUdapte.format("hh:mm A") }).subscribe((lastUpdate: string) => {

        params.TextUpdateAt = lastUpdate;
        params.TextActive = res.active;
        params.TextInactive = res.inactive;
        params.TextNewConsultant = res.newConsultant;
        params.TextDebtor = res.debtor;
        params.TextWithoutFirstOrder = res.withoutFirstOrder;
        params.TextMoreDescription = res.moreDescription;


        url += "?" + encodeURI("TextUpdateAt=" + params.TextUpdateAt + "&TextActive=" + params.TextActive + "&TextInactive=" + params.TextInactive + "&TextNewConsultant=" + params.TextNewConsultant + "&TextDebtor=" + params.TextDebtor + "&TextWithoutFirstOrder=" + params.TextWithoutFirstOrder + "&TextMoreDescription=" + params.TextMoreDescription);

        this.personalGroupService.donwloadPDF(url).subscribe({
          next: (response) => {

            let file: any = response.body;
            let fileAtr: any = response.headers.get("Content-Disposition");

            let arrFileAtr = fileAtr.split(";")
            let fileData = arrFileAtr[1];
            let fileName = fileData.split("=")[1];

            let blob = new Blob([file], { type: 'application/pdf' });
            let url = window.URL.createObjectURL(blob);

            var link = document.createElement('a');
            link.href = url;
            link.download = fileName;
            link.click();
            window.URL.revokeObjectURL(url);
            link.remove();
            this.donwnloading = false;
            this.modalDownload.close();

          },
          error: (e) => {
            console.log(e);
          },
          complete: () => {
          }
        }
        );


      });

    });

  }

  openFilters($event: any) {
    $event.preventDefault();
    this.personalGroupService.syncFiltersToAux();
    this.personalGroupService.showFiltersModal = true;
    let bodyElement = document.querySelector('body');
    bodyElement?.classList.add('hideScroll');
  }

  openSortings($event: any) {
    $event.preventDefault();
    this.personalGroupService.showSortingModal = true;
    let bodyElement = document.querySelector('body');
    bodyElement?.classList.add('hideScroll');
  }


  onCloseFilter() {
    let bodyElement = document.querySelector('body');
    bodyElement?.classList.remove('hideScroll');

    this.personalGroupService.showFiltersModal = false;
  }

  onCloseSortings() {
    let bodyElement = document.querySelector('body');
    bodyElement?.classList.remove('hideScroll');

    this.personalGroupService.showSortingModal = false;
  }

  search(): void {
    this.personalGroupService.applyFilters();

  }

  ngOnDestroy(): void {
    if (this.lastUpdateSubscription) {
      this.lastUpdateSubscription.unsubscribe();
      this.unsubscribe$.next();
      // Completar el Subject para liberar recursos
      this.unsubscribe$.complete();
    }

    // Limpiar suscripción de scroll
    if (this.scrollSubscription) {
      this.scrollSubscription.unsubscribe();
    }

    this.destroy$.next();
    this.destroy$.complete();
  }

  getDaysLeftPaymentFormatted(item: any) :string {
    let days = item?.daysLeftPayment ?? 0;
    let dayLetter = days > 1 ? 'días' : 'día';
    return `${days} ${dayLetter}`;
  }

  trackByItemCode(index: number, item: any): any {
    return item?.code || index;
  }

  isStickyActive = false;
  private scrollSubscription?: Subscription;

  ngAfterViewInit() {
    if(this.personalGroupService.codeSelected != ''){
      //Redirecciona a la CNS seleccionada
      const elementToScroll = document.getElementById('personal-group-item-'+this.personalGroupService.codeSelected);
      if (elementToScroll) {
        setTimeout(() => {
          var headerOffset = 190;
          var elementPosition = elementToScroll.getBoundingClientRect().top;
          var offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          
          window.scrollTo({
              top: offsetPosition,
              behavior: "smooth"
          });   

        }, 800);
        this.personalGroupService.codeSelected = '';
      }
    }

    // Configurar scroll listener con throttling usando RxJS
    this.ngZone.runOutsideAngular(() => {
      this.scrollSubscription = fromEvent(window, 'scroll', { passive: true })
        .pipe(
          throttleTime(100), // Throttle a 100ms (10 veces por segundo máximo)
          takeUntil(this.destroy$)
        )
        .subscribe(() => {
          this.ngZone.run(() => {
            this.checkScroll();
          });
        });
    });
  }

  private checkScroll() {
    const scrollTrigger = document.querySelector('.scroll-trigger');
    if (scrollTrigger) {
      const triggerPosition = scrollTrigger.getBoundingClientRect().top;
      this.isStickyActive = window.scrollY >= triggerPosition;
    }
  }

  isShowReports():boolean{
    //let isPeruCountryTEC = this.authService.isPeruCountryTEC();
    //let showOnlyPeru = StorageKeys.SHOW_ONLY_PERU_FLAG;
    //return isPeruCountryTEC && showOnlyPeru;

    let isCountryTEC = this.authService.isCountryTEC();
    return isCountryTEC;
  }

    getValidateCurrentSymbol(currentSymbol:string|any){
      return CommonUtils.validateCurrencySymbol(currentSymbol.toString(),this.authService.getCountryCode());
    }
}
