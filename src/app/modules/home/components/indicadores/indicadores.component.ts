import { Component, Input, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { HomeService } from '../../home.service';
import { TranslateService } from '@ngx-translate/core';
import { Subscription, forkJoin } from 'rxjs';
import { AppConfig } from 'src/app/app.config';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { DecimalPipe } from '@angular/common';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { kpiConfigList, StorageKeys } from 'src/app/shared/utils/Constantes';
import { ProfileService } from 'src/app/modules/layout/profile.service';


@Component({
    selector: 'app-indicadores',
    templateUrl: './indicadores.component.html',
    styleUrls: ['./indicadores.component.scss'],
    standalone: false
})
export class IndicadoresComponent implements OnInit, AfterViewInit, OnDestroy {
    translateComplete: boolean = false;
    optionsDesktop: any = {}
    optionsMobile: any = {}
    @Input()
    isMobile: boolean = false;
    kpis: any[] = [];
    showAlertStatus: boolean = false;
    @Input()
    completeHome: boolean = false;

    popperOptions = (options: any) => {
        return {
            ...options,
            modifiers: [
                ...(options.modifiers || []),
                {
                    name: 'offset',
                    options: {
                        offset: [0, 6] // [horizontal, vertical]  -> prueba 6, 8, 10
                    }
                }
            ]
        };
    };

    isEmployee = false;
    private translationSubscription: Subscription = new Subscription();
    private dataSubscription: Subscription = new Subscription();
    //private dataKpiIndicatorsSubscription: Subscription = new Subscription();


    constructor(public homeService: HomeService,
        public translateService: TranslateService,
        public appConfig: AppConfig,
        public parametersService: ParametersService,
        private decimalPipe: DecimalPipe,
        public profileService: ProfileService
    ) {
        // this.isMobile = false;
        this.isEmployee = this.profileService.userData.isEmployee;
    }

    getLocaleID() {
        const countryCode = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || "";
        return 'es-' + countryCode.toUpperCase();
    }

    ngOnInit(): void {
        // Mantener la suscripción original pero con manejo de traducciones
        this.dataSubscription = this.homeService.dataHome$.subscribe(dataHome => {
           
            if (dataHome) {
                this.fillDataWithTranslations(dataHome);
                let compareCurrentRankAndMainStart = this.profileService.userData.StatusTitleCode.toUpperCase() === this.profileService.userData.Role.toUpperCase();
                this.showAlertStatus = (dataHome.kpi?.find((item: any) => item.code === 'flag_alert_status')?.value || false) && !compareCurrentRankAndMainStart;

            } else {
                this.kpis = [];
            }

            if (this.isMobile) {
                this.setIntializeOptionsMobile();
            } else {
                this.setIntializeOptionsDesktop();
            }
        });

        //this.homeService.getHomeDataFromLocalStorageOrBackend();
        //this.homeService.getCurrentCampaignFromLocalStorage();
        /*
                this.dataKpiIndicatorsSubscription = this.homeService.dataKpiIndicators$.subscribe(dataKpiIndicators => {
                    if (dataKpiIndicators) {
                        const kpiIm = this.kpis.find(e => e.code == 'im');
                        if (kpiIm) {
                            kpiIm.value = dataKpiIndicators.IM;
                        }
                        const kpiActives = this.kpis.find(e => e.code == 'actives');
                        if (kpiActives) {
                            kpiActives.value = dataKpiIndicators.Actives;
                        }
                        const kpiFirstOrder = this.kpis.find(e => e.code == 'first_order');
                        if (kpiFirstOrder) {
                            kpiFirstOrder.value = dataKpiIndicators.FirstOrder;
                        }
                        const kpiQuadrant = this.kpis.find(e => e.code == 'quadrant');
                        if (kpiQuadrant) {
                            kpiQuadrant.value = dataKpiIndicators.Quadrant;
                        }
                        const kpiSales = this.kpis.find(e => e.code == 'sales');
                        if (kpiSales) {
                            kpiSales.value = dataKpiIndicators.PVGPAcum;
                        }
                    }
                });*/
    }

    ngAfterViewInit(): void {
        // Solo esperar a que las traducciones estén cargadas
        this.translationSubscription = this.translateService.get('home').subscribe(() => {
            console.log('✅ Traducciones de home cargadas, listo para procesar datos');
        });
    }

    ngOnDestroy(): void {
        this.translationSubscription.unsubscribe();
        this.dataSubscription.unsubscribe();
        // this.dataKpiIndicatorsSubscription.unsubscribe();
    }

    get GetCurrencySymbol() {

        const parameters: any = this.parametersService.parameters || [];
        if (parameters && parameters.find((param: any) => param.key === 'CurrencySymbol')) {
            return parameters.find((param: any) => param.key === 'CurrencySymbol').valueString;
        }
        return ""
    }
    fillDataWithTranslations(data: any): void {
        // Obtener todas las traducciones necesarias de una vez
        const kpiCodes = data.kpi?.map((item: any) => item.code) || [];
        const translationKeys = kpiCodes.map((code: string) => `home.kpi.${code}`);

        if (translationKeys.length > 0) {
            // Esperar a que todas las traducciones estén listas
            forkJoin(translationKeys.map((key: string) => this.translateService.get(key))).subscribe(() => {
                // Ahora que todas las traducciones están cargadas, procesar los datos
                this.fillData(data);
            });
        } else {
            this.fillData(data);
        }
    }

    fillData(data: any): void {
        let kpiConfig = kpiConfigList;
        let newArray: any[] = [];

        const parameters: any = this.parametersService.parameters || [];
        const confLabelNuevo: any = parameters.find((param: any) => param.key === 'CANT_MOSTRAR_KPI');

        //obtener el valor de la campaña que ascendio la consultora
        const campaignAscended = this.profileService.userDataStorage?.periodAscended;
        const currentRank = this.profileService.userDataStorage?.rank;

        if (data.kpi && data.kpi.length > 0) {
            newArray = data.kpi.reduce((accumulator: any[], item: any) => {
                let { code, value, isNew, alert } = item;
                const kpiItemConfig = kpiConfig.find((config: any) => config.code === code
                    && config.code != 'flag_alert_status');

                if (kpiItemConfig) {
                    let title =  (currentRank == 10 && code=='sales') ? this.getNameFromi18n(code) : (currentRank > 10 && code=='sales') ? this.getNameFromi18n('salesgp') : this.getNameFromi18n(code);
                    let valueFormatted = kpiItemConfig.isCurrency ? `${this.GetCurrencySymbol} ${this.decimalPipe.transform(value, '1.2-2', this.getLocaleID())}` : value;
                    if (code === 'im') {
                        valueFormatted = this.decimalPipe.transform(value * 100, '1.2-2', this.getLocaleID()) + '%';
                    }
                    isNew = false;
                    if (confLabelNuevo && campaignAscended) {
                        if (currentRank >= 30) {
                            isNew = code === 'actives' || code === 'first_order';
                        }
                        if (currentRank >= 40) {
                            isNew = code === 'im';
                        }
                        if (currentRank >= 70) {
                            isNew = code === 'quadrant';
                        }
                    }

                    accumulator.push({
                        code: code,
                        title: title,
                        value: valueFormatted,
                        icon: kpiItemConfig.icon,
                        url: kpiItemConfig.url,
                        alert: alert,
                        isNew: isNew
                    });
                }

                return accumulator;
            }, []);

            if (confLabelNuevo && campaignAscended) {
                let currentCampaign = this.homeService.currentcampaign?.campaign || 0;
                let currentYear = this.homeService.currentcampaign?.year || 0;

                let ascendedYear = Math.floor(campaignAscended / 100);
                let ascendedCampaign = campaignAscended % 100;

                let showNewLabel = false;
                if (confLabelNuevo.valueString == 'CAMP') // comparar por la campaña
                {
                    let diffCampaigns = currentYear > ascendedYear ? ascendedCampaign - 0 : currentCampaign - ascendedCampaign;
                    console.log("diffCampaigns", diffCampaigns);
                    showNewLabel = diffCampaigns <= confLabelNuevo.value;
                } else if (confLabelNuevo.valueString == 'WEEK') // comparar por la semana
                {
                    // Teniendo en cuenta que los ascensos se dan la primera semana de cada campaña
                    let currentWeek = parseInt(this.homeService.currentcampaign?.weekCampaign || '0');
                    let ascendedWeek = 1;
                    let diffWeeks = currentWeek - ascendedWeek;
                    console.log("diffWeeks", diffWeeks);
                    showNewLabel = diffWeeks <= confLabelNuevo.value;
                }

                if (!showNewLabel) {
                    newArray = newArray.map((item: any) => {
                        item.isNew = false;
                        return item;
                    });
                }
            } else {
                newArray = newArray.map((item: any) => {
                    item.isNew = false;
                    return item;
                });
            }
        }

        this.kpis = newArray;
        /*
                const dataKpiIndicators = this.homeService.dataKpiIndicators;
                if (dataKpiIndicators) {
                    const kpiIm = this.kpis.find(e => e.code == 'im');
                    if (kpiIm) {
                        kpiIm.value = dataKpiIndicators.IM;
                    }
                    const kpiActives = this.kpis.find(e => e.code == 'actives');
                    if (kpiActives) {
                        kpiActives.value = dataKpiIndicators.Actives;
                    }
                    const kpiFirstOrder = this.kpis.find(e => e.code == 'first_order');
                    if (kpiFirstOrder) {
                        kpiFirstOrder.value = dataKpiIndicators.FirstOrder;
                    }
                    const kpiQuadrant = this.kpis.find(e => e.code == 'quadrant');
                    if (kpiQuadrant) {
                        kpiQuadrant.value = dataKpiIndicators.Quadrant;
                    }
                    const kpiSales = this.kpis.find(e => e.code == 'sales');
                    if (kpiSales) {
                        kpiSales.value = dataKpiIndicators.PVGPAcum;
                    }
                }*/
    }

    getNameFromi18n(key: string): string {
        // Las traducciones ya están cargadas cuando se ejecuta este método
        return this.translateService.instant(`home.kpi.${key}`);
    }

    setIntializeOptionsDesktop(): void {
        this.optionsDesktop = {
            touchDrag: true,
            pullDrag: false,
            nav: false,
            autoWidth: true, // Deshabilitar autoWidth para evitar que se peguen
            dotsData: false,
            navSpeed: 700,
            margin: 8,
            autoHeight: false,

            loop: false, // Habilitar loop para navegación circular
            mouseDrag: false, // Habilitar mouse drag para desktop
            dots: false, // Habilitar dots para navegación
            autoplay: false,
            responsive: {
                0: {
                    items: 1,
                    margin: 8
                },
            }
        };
    }

    setIntializeOptionsMobile(): void {

        this.optionsDesktop = {
            responsive: {
                0: {
                    items: 1,
                    margin: 8
                },
                200: {
                    items: 1,
                    margin: 8
                },
                240: {
                    items: 1,
                    margin: 8
                },
                280: {
                    items: 2,
                    margin: 8
                },
                480: {
                    items: 3,
                    margin: 8
                },
                768: {
                    items: 4, // Desktop: mostrar 4 items
                    margin: 8
                },
                1024: {
                    items: 5, // Pantallas más grandes
                    margin: 8
                },
                1200: {
                    items: 6, // Pantallas muy grandes
                    margin: 8
                }
            },
            touchDrag: true,
            pullDrag: true,
            nav: false,
            autoWidth: true,
            navSpeed: 700,
            margin: 8,
            autoHeight: false,
            loop: false,
            mouseDrag: false,
            dots: true,
            autoplay: false,
        };


    }

    get showGanancia() {
        return this.parametersService.parameters?.find((x: any) => x.key === StorageKeys.SHOW_GANANCIA)?.valueBoolean;
    }

    valueAmount(value: string, code: string): any {

        if (code == "profit") {
            const visiblePart = value.match(/^([^\d]+)(\d[\d,.]*)$/);
            const simbolo = visiblePart![1].toString().trim();
            const hiddenPart = "--------";
            return simbolo + " " + hiddenPart;
        } else {
            return value
        }
    }

    get filteredKpis(): any[] {
        return this.kpis.filter((kpi: any) => {
            // Condición: (!isEmployee && (kpi.code=='profit' && showGanancia)) || (kpi.code!='profit')
            if (kpi.code !== 'profit') {
                return true;
            }
            // Si es 'profit', solo se muestra si no es empleado y showGanancia es true
            return !this.isEmployee && this.showGanancia;
        });
    }

    trackByKpiCode(index: number, item: any): any {
        return item?.code || index;
    }

}