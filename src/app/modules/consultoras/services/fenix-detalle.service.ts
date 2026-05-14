import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { AppConfig } from 'src/app/app.config';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { HttpUrls } from 'src/app/shared/utils/ConstantesHttp';

@Injectable({
  providedIn: 'root'
})
export class FenixDetalleService {

  detail: any = {
    code: "",
    color: "",
    directorCode: "",
    firstName: "",
    gender: "",
    knownAs: "",
    lastName: "",
    main_PaidAs: 0,
    main_Start: 0,
    mobile: "",
    name: "",
    titleCode: "",
    sponsorName: "",
    sponsorCode: "",
    sponsorMobile: "",
    birthday: "",
    address: ""
  }

  constructor(public http: HttpClient, public appConfig: AppConfig) { }


  async getDataFromLocalStorage(code: any) {
    let jsonData: any = LocalStorageService.GetLocalStorage(StorageKeys.CONSULTANT_DETAIL_FENIX + code) || "{}";
    if (jsonData != "{}") {
      this.detail = JSON.parse(jsonData);
    }
    return jsonData
  }

  async getDetailFromBackend(code: any) {

    try {
 
      let requestDataParameters = this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERSONAL_GROUP_CONSULTANT_PHOENIX_DETAIL + "?consultantCode=" + encodeURIComponent(code));
      let dataParameters: any = await firstValueFrom(requestDataParameters);
      if(dataParameters.data){
      this.detail = dataParameters.data;
      LocalStorageService.SetLocalStorage(StorageKeys.CONSULTANT_DETAIL_FENIX + code, JSON.stringify(this.detail));
      }
    }
    catch(err) {
       console.log(err);
    }

  }

  resetDetail() {
    this.detail = {
      code: "",
      color: "",
      directorCode: "",
      firstName: "",
      gender: "",
      knownAs: "",
      lastName: "",
      main_PaidAs: 0,
      main_Start: 0,
      mobile: "",
      name: "",
      titleCode: "",
      sponsorName: "",
      sponsorCode: "",
      sponsorMobile: "",
      birthday: "",
      address: ""
    }
  }

  getName() {

    return this.detail.name?.toLowerCase();
  }
}
