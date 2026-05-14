import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import dayjs from 'dayjs';
//import * as utc from 'dayjs/plugin/utc';
import { Observable, ReplaySubject, firstValueFrom } from 'rxjs';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { StorageKeys } from '../utils/Constantes';
import { LocalStorageService } from './local-storage.service';
import { HttpUrls } from '../utils/ConstantesHttp';
import { ParametersService } from './parameters.service';

//moment.extend(utc);

@Injectable({
  providedIn: 'root'
})
export class LastUpdateService {

  SKIP_PATH = ['PERFIL', 'PERFIL/EDITAR', 'PERFIL/EDITAR-CELULAR', 'PERFIL/EDITAR-DIRECCION']
  lastUpdate: string = "";
  lastUpdateHora: string = "";
  lastUpdateDate: any;
  private onGetLastUpdate: ReplaySubject<{ lastUpdateChange: boolean, lastUpdateDate: Date, origin: string }> = new ReplaySubject<{ lastUpdateChange: boolean, lastUpdateDate: Date, origin: string }>(1);

  constructor(private http: HttpClient, public appConfig: AppConfig, public authService: AuthService, public parametersService: ParametersService) { }

  get showLastUpdate(): boolean {
    return this.authService.isAndinoCountry() ? true : false;
  }

  public async getLastUpdate(origin: string) {

    const currentURL = window.location.href;
    const findSkip = this.SKIP_PATH.filter(x => currentURL.toLocaleUpperCase().includes(x)).length > 0;
    if (findSkip) {
      return false;
    }
    dayjs.locale('es');


    let initLastUpdate: any = null;
    let newLastUpdate: any = null;


    if (this.authService.isAndinoCountry()) {
      try {

        let requestDataLastUpdate = this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERSONAL_GROUP_LAST_UPDATE);
        let dataLastUpdate: any = await firstValueFrom(requestDataLastUpdate);
        newLastUpdate = dayjs(dataLastUpdate.data);
      } catch (err) {
        console.log(err);
      }
    } else {

      let lastUpdateInitFromStorage = LocalStorageService.GetLocalStorage(StorageKeys.LAST_UPDATE_DATE_INIT) || "";
      let initToday = dayjs();

      if (lastUpdateInitFromStorage != '') {
        initLastUpdate = dayjs(lastUpdateInitFromStorage)
        newLastUpdate = initLastUpdate
        if (initLastUpdate) {
          let diffInit = initToday.diff(initLastUpdate, 'seconds');
          let tiemOut = this.getTimeOutLastUpdate();
          if (diffInit >= tiemOut) {
            newLastUpdate = initToday

          }
        }

      } else {
        newLastUpdate = initToday
      }

      LocalStorageService.SetLocalStorage(StorageKeys.LAST_UPDATE_DATE_INIT, newLastUpdate.format('YYYY-MM-DDTHH:mm:ss'));
      LocalStorageService.SetLocalStorage(StorageKeys.LAST_UPDATE_DATE_INIT + "_" + origin, newLastUpdate.format('YYYY-MM-DDTHH:mm:ss'));

    }
    let oldLastUpdate: any = null
    let lastUddateFromStorage = LocalStorageService.GetLocalStorage(StorageKeys.LAST_UPDATE_DATE) || "";

    if (lastUddateFromStorage != '') {
      oldLastUpdate = dayjs(lastUddateFromStorage)

      console.log("oldLastUpdate", oldLastUpdate)
    } else {
      console.log("oldLastUpdate", oldLastUpdate)
    }

    if (newLastUpdate) {
      LocalStorageService.SetLocalStorage(StorageKeys.LAST_UPDATE_DATE, newLastUpdate.format('YYYY-MM-DDTHH:mm:ss'));
      LocalStorageService.SetLocalStorage(StorageKeys.LAST_UPDATE_DATE + "_" + origin, newLastUpdate.format('YYYY-MM-DDTHH:mm:ss'));
      this.lastUpdateDate = newLastUpdate;
    }

    let today = dayjs();
    if (newLastUpdate) {
      let diffFromNow = today.startOf('day').diff(newLastUpdate.clone().startOf('day'), 'seconds');
      if (diffFromNow <= 0) {
        this.lastUpdate = " hoy a las " + this.lastUpdateDate.format("hh:mm A");
      } else {
        this.lastUpdate = " al " + newLastUpdate.format("DD/MM/YYYY") + " a las " + this.lastUpdateDate.format("hh:mm A");
      }
      this.lastUpdateHora = this.lastUpdateDate.format("hh:mm A");
    }

    this.lastUpdate = this.lastUpdate.replace("AM", "a.m.");
    this.lastUpdate = this.lastUpdate.replace("PM", "p.m.");

    this.lastUpdateHora = this.lastUpdateHora.replace("AM", "a.m.");
    this.lastUpdateHora = this.lastUpdateHora.replace("PM", "p.m.");



    if (oldLastUpdate && newLastUpdate) {
      let diff = newLastUpdate.diff(oldLastUpdate, 'seconds');



      if (diff > 0) {
        console.log("diff lastupdate", true)
        return true;
      } else {
        console.log("diff lastupdate", false)
        return false;
      }
    } else {
      console.log("diff lastupdate", true)
      return true;
    }

  }

  public refreshLastUpdate(origin: string) {

    let newLastUpdate: any = null;
    let initToday = dayjs();
    newLastUpdate = initToday;
    LocalStorageService.SetLocalStorage(StorageKeys.LAST_UPDATE_DATE_INIT, newLastUpdate.format('YYYY-MM-DDTHH:mm:ss'));
    LocalStorageService.SetLocalStorage(StorageKeys.LAST_UPDATE_DATE_INIT + "_" + origin, newLastUpdate.format('YYYY-MM-DDTHH:mm:ss'));
    this.lastUpdateDate = newLastUpdate;
  }

  public getLastUpdateFromBackend(origin: string): void {

    this.getLastUpdate(origin).then((res) => {
      this.onGetLastUpdate.next({ lastUpdateChange: res, lastUpdateDate: this.lastUpdateDate, origin: origin })
    })
  }

  getTimeOutLastUpdate(): number {
    const parameters: any = this.parametersService.parameters || [];
    const parameterFind = parameters.find((param: any) => param.group == StorageKeys.CONF_FREC_ACTUALIZACION && param.key == StorageKeys.CONF_TLASTUPD)

    if (parameterFind) {
      return parameterFind.value * 60;
    }

    return 600;

  }


  public getLastUpdateFromBackendOrLocalStore(origin: string): Promise<void> {

    return this.getLastUpdate(origin).then((res) => {

      this.onGetLastUpdate.next({ lastUpdateChange: res, lastUpdateDate: this.lastUpdateDate, origin: origin })
    })
  }

  public async getLastUpdateInit(origin: string) {

    let dataLastUpdate: any;
    let initLastUpdate: any = null;

    let requestDataLastUpdate = this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERSONAL_GROUP_LAST_UPDATE);
    dataLastUpdate = await firstValueFrom(requestDataLastUpdate);
    initLastUpdate = dayjs(dataLastUpdate.data);

    if (initLastUpdate) {
      LocalStorageService.SetLocalStorage(StorageKeys.LAST_UPDATE_DATE_INIT, dataLastUpdate.data);
      LocalStorageService.SetLocalStorage(StorageKeys.LAST_UPDATE_DATE_INIT + "_" + origin, dataLastUpdate.data);
    }
  }

  public ObserveLastUpdate(): Observable<{ lastUpdateChange: boolean, lastUpdateDate: Date, origin: string }> {
    return this.onGetLastUpdate.asObservable();
  }
}
