import { HttpClient } from "@angular/common/http";
import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BehaviorSubject } from 'rxjs';
import { AppConfig } from 'src/app/app.config';
import { IdlerTimerService } from 'src/app/shared/services/idler-timer.service';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { SessionTimerService } from 'src/app/shared/services/session-timer-service.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { HttpUrls } from 'src/app/shared/utils/ConstantesHttp';
import { AuthService } from '../../auth/auth.service';
import { SignalNotificationService } from '../../auth/signal-notification.service';
import { filtersAuxData } from '../config/filter-aux-data';
import { filtersData } from '../config/filter-data';
import { PersonalGroupList } from '../interfaces/grupo-persona.interfaces';
import { FilterType, FilterTypeIndexed, Filtervalue } from '../types/filter-type';


@Injectable({
  providedIn: 'root'
})

export class GrupoPersonalService {

  step: any = 0;
  itemConsultora: any = []
  searchTerm = "";
  showFiltersModal = false;
  showSortingModal = false;
  listLoaded = true;
  personalGroupList: PersonalGroupList[] = [];
  allpersonalGroupList: PersonalGroupList[] = [];
  orderBY = 1;
  orderBYAux = 1;
  filters: FilterType = filtersData;
  filtersAux: FilterType = filtersAuxData;
  codeSelected: any = '';
  private isTimeOutSession = new BehaviorSubject<boolean>(false);
  isTimeOutSession$ = this.isTimeOutSession.asObservable();

  constructor(private http: HttpClient, public appConfig: AppConfig, public authService: AuthService,
    public translateService: TranslateService,
    private idlerTimerService: IdlerTimerService,
    private sessionTimerService: SessionTimerService,
    public parametersService: ParametersService,
    private signalNotificationService: SignalNotificationService
  ) {
    this.filters.status = this.filters.status.map((s: Filtervalue) => {
      s.value = (!this.authService.isAndinoCountry() && s.value === '[CEMS]' ? '[CES]' : s.value);
      return s;
    });

    this.filtersAux.status = this.filtersAux.status.map((s: Filtervalue) => {
      s.value = (!this.authService.isAndinoCountry() && s.value === '[CEMS]' ? '[CES]' : s.value);
      return s;
    });
  }



  async getDataGrupoPersonalFromLocalStorageAndPopulate() {
    if (this.personalGroupList.length == 0) {
      this.listLoaded = false;
    } else {
      this.listLoaded = true;
    }

    this.clearFilters();


    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.GP_LIST) || "[]";
    if (jsonData != '[]') {
      this.allpersonalGroupList = JSON.parse(jsonData);
      this.personalGroupList = JSON.parse(jsonData);
      this.listLoaded = true;
    } else {
      this.allpersonalGroupList = [];
      this.personalGroupList = [];
      this.listLoaded = true;
    }

    if (this.allpersonalGroupList.length == 0) {
      this.applyFilters();
    }
  }


  async getListGrupoPersonalBackend(): Promise<void> {
    this.listLoaded = false;
    return new Promise((resolve) => {
      this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERSONAL_GROUP_LIST).subscribe({
        next: (response: any) => {
          this.personalGroupList = response.data;
          this.allpersonalGroupList = this.personalGroupList;
          LocalStorageService.SetLocalStorage(StorageKeys.GP_LIST, JSON.stringify(this.allpersonalGroupList));
          this.getDataGrupoPersonalFromLocalStorageAndPopulate();
          this.listLoaded = true;
          resolve();
        },
        error: (e: any) => {
          this.listLoaded = true;
          console.log(e);
          resolve();
        },
      });
    });
  }

  getSelectedFilters(): string {
    const filters: FilterTypeIndexed = this.filters;

    let strFilters = '';

    Object.keys(filters).forEach((filterKey: keyof FilterTypeIndexed) => {
      const filterValue: Filtervalue[] | string = filters[filterKey];
      if (Array.isArray(filterValue)) {
        const selectedItems = filterValue.filter((item: Filtervalue) => item.selected);
        const selectedValues = selectedItems.map((item: Filtervalue) => item.text);

        if (selectedValues.length) {
          strFilters += '&' + filterKey + '=' + selectedValues.join();
        }
      }
    });

    return strFilters;
  }

  hasSelectedFilters(): boolean {
    const filters: FilterTypeIndexed = this.filters;
    let count = 0;

    Object.keys(filters).forEach((filterKey: keyof FilterTypeIndexed) => {
      const filterValue: Filtervalue[] | string = filters[filterKey];
      if (Array.isArray(filterValue)) {
        const selectedItems = filterValue.filter((item: Filtervalue) => item.selected);
        count += selectedItems.length;
      }
    });

    return count > 0;
  }

  hasSelectedFiltersAux(): boolean {
    const filtersAux: FilterTypeIndexed = this.filtersAux;
    let count = 0;

    Object.keys(filtersAux).forEach((filterKey: keyof FilterTypeIndexed) => {
      const filterValue: Filtervalue[] | string = filtersAux[filterKey];
      if (Array.isArray(filterValue)) {
        const selectedItems = filterValue.filter((item: Filtervalue) => item.selected);
        count += selectedItems.length;
      }
    });

    return count > 0;
  }

  donwloadPDF(url: any) {

    return this.http.get(url, {
      observe: 'response',
      responseType: 'arraybuffer'
    });

  }

  downloadExcel(url: any) {

    return this.http.get(url, {
      observe: 'response',
      responseType: 'arraybuffer'
    });
  }

  syncFilters() {
    const filtersAux: FilterTypeIndexed = this.filtersAux;
    let filters: FilterTypeIndexed = this.filters;

    Object.keys(filtersAux).forEach((filterKey: keyof FilterTypeIndexed) => {
      const filterValue: Filtervalue[] | string = filtersAux[filterKey];
      if (Array.isArray(filterValue)) {
        filterValue.forEach((item: Filtervalue, i) => {
          if (Array.isArray(filters[filterKey])) {
            (filters[filterKey] as Filtervalue[])[i].selected = item.selected;
          }
        });
      }
    });

    this.filters = filters as FilterType;
  }

  syncFiltersToAux() {
    let filtersAux: FilterTypeIndexed = this.filtersAux;
    const filters: FilterTypeIndexed = this.filters;

    Object.keys(this.filters).forEach((filterKey: keyof FilterTypeIndexed) => {
      const filterValue: Filtervalue[] | string = filters[filterKey] as Filtervalue[];
      if (Array.isArray(filterValue)) {
        filterValue.forEach((item: Filtervalue, i) => {
          (filtersAux[filterKey] as Filtervalue[])[i].selected = item.selected;
        });
      }
    });

    this.filtersAux = filtersAux as FilterType;
  }

  clearFilters() {



    let filters: FilterTypeIndexed = this.filters;
    Object.keys(this.filters).forEach((filterKey: keyof FilterTypeIndexed) => {
      const filterValue: Filtervalue[] | string = filters[filterKey];
      if (Array.isArray(filterValue)) {
        filterValue.forEach((item: Filtervalue, i) => {
          (filters[filterKey] as Filtervalue[])[i].selected = false;
        });
      }
    });

    this.filters = filters as FilterType;

    this.showFiltersModal = false;
  }

  applySorting() {

    //const compareByLevelPlacement = (a: PersonalGroupList, b: PersonalGroupList) => a.levelPlacement - b.levelPlacement;
    const compareByName = (a: PersonalGroupList, b: PersonalGroupList) => a.firstName.toLowerCase().localeCompare(b.firstName.toLowerCase());
    const compareByLastName = (a: PersonalGroupList, b: PersonalGroupList) => a.lastName.toLowerCase().localeCompare(b.lastName.toLowerCase());
    const compareByPV = (a: PersonalGroupList, b: PersonalGroupList) => b.pv - a.pv;
    const compareByTitleRank = (a: PersonalGroupList, b: PersonalGroupList) => a.status.titleRank - b.status.titleRank;

    switch (this.orderBY) {
      case 1:
        this.personalGroupList = this.personalGroupList.sort(compareByTitleRank).reverse();
        break;
      case 2:
        this.personalGroupList = this.personalGroupList.sort(compareByName);
        break;
      case 3:
        this.personalGroupList = this.personalGroupList.sort(compareByLastName);
        break;
      case 4:
        this.personalGroupList = this.personalGroupList.sort(compareByPV);
        break;
      case 5:
        this.personalGroupList = this.personalGroupList.sort(compareByPV).reverse();
        break;
      default:
      // No se especifica ninguna acción por defecto, mantener la lista sin cambios
    }
  }

  applyFilters() {
    this.personalGroupList = this.allpersonalGroupList;
    this.filterBySearchTerm();
    this.filterByStatus();
    this.filterByActivity();
    this.filterByDebt();
    this.filterBySales();
    this.filterByGanaMas();
    this.filterByDiscountScale();
    this.filterByWinningStart();
    this.filterByInactivityCampaign();

    this.showFiltersModal = false;
  }

  filterBySearchTerm() {
    if (/^\d+$/.test(this.searchTerm)) {
      this.personalGroupList = this.allpersonalGroupList.filter(val =>
        val.code.toUpperCase().includes(this.searchTerm.toUpperCase())
      );
    } else {
      if (this.searchTerm) {
        this.personalGroupList = this.allpersonalGroupList.filter(val =>
          val.name.toUpperCase().includes(this.searchTerm.toUpperCase())
        );
      }
    }
  }

  filterByStatus() {
    const selectedStatus: Filtervalue[] = this.filters.status.filter(status => status.selected);
    if (selectedStatus.length > 0) {
      this.personalGroupList = this.personalGroupList.filter(item =>
        item.filterStatus.split(",").some(status => selectedStatus.some(s => s.value.split(",").includes(status)))
      );
    }
  }

  filterByActivity() {
    const selectedActivity: Filtervalue[] = this.filters.activity.filter(activity => activity.selected);
    if (selectedActivity.length > 0) {
      this.personalGroupList = this.personalGroupList.filter(item =>
        item.filterActivity.split(",").some(activity => selectedActivity.some(a => a.value === activity))
      );
    }
  }

  filterByDebt() {
    const selectedDebt: Filtervalue[] = this.filters.debts.filter(debt => debt.selected);
    if (selectedDebt.length > 0) {
      this.personalGroupList = this.personalGroupList.filter(item =>
        {
          const debts = item.filterDebt.split(",").map(d => d.trim());

          const selectedValues = selectedDebt.map(s => s.value);

          const isWithoutDebtMode =
            selectedValues.length === 1 && selectedValues[0] === "[WITHOUTDEBT]";

          if (isWithoutDebtMode) {
            return debts.every(d => d === "[WITHOUTDEBT]");
          }

          return debts.some(debt =>
            selectedDebt.some(sel => sel.value === debt)
          );
        }
      );
    }
  }

  filterBySales() {
    const selectedSales: Filtervalue[] = this.filters.sales.filter(sale => sale.selected);
    if (selectedSales.length > 0) {
      this.personalGroupList = this.personalGroupList.filter(item =>
        selectedSales.some(sale => this.checkSaleCondition(item.pv, sale.value))
      );
    }
  }

  filterByGanaMas() {
    const selectedGanaMas: Filtervalue[] = this.filters.ganaMas.filter(ganaMas => ganaMas.selected);
    if (selectedGanaMas.length > 0) {
      this.personalGroupList = this.personalGroupList.filter(item =>
        selectedGanaMas.some(ganaMas => this.checkGanaMasCondition(item.pv, ganaMas.value))
      );
    }
  }

  filterByDiscountScale() {
    const selectedDiscount: Filtervalue[] = this.filters.discountscale.filter(d => d.selected);
    if (selectedDiscount.length > 0) {
      this.personalGroupList = this.personalGroupList.filter(item =>
        selectedDiscount.some(s => s.value.toString() === item.discountScale.toString())
      );
    }
  }

  filterByInactivityCampaign() {
    const selectedInactivesCampaign: Filtervalue[] = this.filters.inactivecampaigns.filter(d => d.selected);
    if (selectedInactivesCampaign.length > 0) {
      this.personalGroupList = this.personalGroupList.filter(item => {
        return selectedInactivesCampaign.some(inact => this.checkInactiveCampaignCondition(item.inactiveCampCnt, inact.value))
      }
      );
    }
  }
  filterByWinningStart() {
    const selectedWinningStart: Filtervalue[] = this.filters.campaign.filter(d => d.selected);
    if (selectedWinningStart.length > 0) {
      this.personalGroupList = this.personalGroupList.filter(item => {
        return selectedWinningStart.some(s => s.value.toString() == item.campaignWinningStart.toString())
      }
      );
    }
  }

  checkSaleCondition(pv: number, value: string): boolean {
    let salesParams = this.parametersService.parameters.filter((x: any) => x.group == 'SALES');
    //let ganaMasLevelParams = this.parametersService.parameters.filter((x: any) => x.group == 'GANAMAS');
    switch (value) {
      case '<montoMinimo':
        return pv < salesParams.find((x:any) => x.key == 'MinimunAmountSales')?.value;
      case '>montoMinimo':
        return pv >= salesParams.find((x:any) => x.key == 'MinimunAmountSales')?.value;
      default:
        return true;
    }
  }

  checkGanaMasCondition(pv: number, value: string): boolean {
    let ganaMasLevelParams = this.parametersService.parameters.filter((x: any) => x.group == 'GANAMAS');
    switch (value) {
      case 'N':
        return pv >= ganaMasLevelParams[0]?.value && pv < ganaMasLevelParams.find((x:any) => x.key == 'N1')?.value;
      case 'N1':
        return pv >= ganaMasLevelParams.find((x:any) => x.key == 'N1')?.value && pv < ganaMasLevelParams.find((x:any) => x.key == 'N2')?.value;
      case 'N2':
        return pv >= ganaMasLevelParams.find((x:any) => x.key == 'N2')?.value && pv < ganaMasLevelParams.find((x:any) => x.key == 'N3')?.value;
      case 'N3':
        return pv >= ganaMasLevelParams.find((x:any) => x.key == 'N3')?.value && pv < ganaMasLevelParams.find((x:any) => x.key == 'N4')?.value;
      case 'N4':
        return pv >= ganaMasLevelParams.find((x:any) => x.key == 'N4')?.value && pv < ganaMasLevelParams.find((x:any) => x.key == 'N5')?.value;
      case 'N5':
        return pv >= ganaMasLevelParams.find((x:any) => x.key == 'N5')?.value;
      default:
        return true;
    }
  }

  checkInactiveCampaignCondition(inactiveCount: number, value: string): boolean {
    if (value == '4-11') {
      return inactiveCount >= 4 && inactiveCount <= 11
    } else {
      return inactiveCount == parseInt(value);
    }

    return false;
  }

  public setIdleTimeOutSession() {
    let idleTimeout = this.parametersService.parameters.find((x:any) => x.key == 'IDLE_TIMEOUT')?.value;
    if(idleTimeout){
      this.idlerTimerService.startWatching(idleTimeout);

      this.idlerTimerService.idleState.subscribe((state) => {
        if (state) {
          this.signalNotificationService.stopConnection();
          console.log('INACTIVITY_TIMEOUT');
          this.logoutSession();
        }
      });
    }
  }

  public setTimeOutEndSession() {
    let sessionExpirationTime = this.parametersService.parameters.find((x:any) => x.key == 'SESSION_TIMEOUT')?.value;
    if(sessionExpirationTime){
      this.sessionTimerService.startSessionWatcher(sessionExpirationTime);

      this.sessionTimerService.idleState.subscribe((state) => {
        if (state) {
          console.log('SESSION_TIMEOUT');
          this.logoutSession();
        }
      });
    }
  }

  private logoutSession():void {
    this.idlerTimerService.stopWatching();
    this.sessionTimerService.stopWatching();
    this.setTimeOutSession(true);
  }

  public setTimeOutSession(value: boolean) {
    this.isTimeOutSession.next(value);
  }
}
