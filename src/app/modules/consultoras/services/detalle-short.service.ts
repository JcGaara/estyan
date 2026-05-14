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
export class DetalleShortService {

  detail: any = {
    code: "",
    codeIdentifier: "",
    name: "",
    firstName: "",
    lastName: "",
    knownAs: "",
    gender: "",
    mobile: "",
    color: "",
    main_Start: 0,
    titleCode: "",
    titleCodeDescription: null,
    main_PaidAs: 0,
    titleCodePaidAs: "",
    titleCodePaidAsDescription: null,
    rangePlacement: 0,
    pv: 0.0,
    totalDebt: 0.0,
    periods: []
  }

  constructor(public http: HttpClient, public appConfig: AppConfig) { }


  async getDataFromLocalStorage(code: any) {
    let jsonData: any = LocalStorageService.GetLocalStorage(StorageKeys.CONSULTANT_DETAIL_SHORT + code) || "{}";
    if (jsonData != "{}") {
      
      this.detail = JSON.parse(jsonData);
      console.log("detail local storege",this.detail);
    }

    return jsonData
  }

  async getDetailFromBackend(code: any) {
    let requestDataParameters = this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERSONAL_GROUP_CONSULTANT_DETAIL_SHORT + "?consultantCode=" + encodeURIComponent(code));
    let dataParameters: any = await firstValueFrom(requestDataParameters);
    if(dataParameters.data != null){
      this.detail = dataParameters.data;
      console.log("detail back storege",this.detail);
      LocalStorageService.SetLocalStorage(StorageKeys.CONSULTANT_DETAIL_SHORT + code, JSON.stringify(this.detail));
    }
  }

  getName() {
    return `${this.detail.name}`.toLowerCase();
  }

  getFullName() {
    return this.detail.firstName +' '+ this.detail.lastName
  }

  resetDetail(): void {
    this.detail = {
      code: "",
      codeIdentifier: "",
      name: "",
      firstName: "",
      lastName: "",
      knownAs: "",
      gender: "",
      mobile: "",
      color: "",
      main_Start: 0,
      titleCode: "",
      titleCodeDescription: null,
      main_PaidAs: 0,
      titleCodePaidAs: "",
      titleCodePaidAsDescription: null,
      rangePlacement: 0,
      pv: 0.0,
      totalDebt: 0.0,
      periods: []
    };
  }
}
