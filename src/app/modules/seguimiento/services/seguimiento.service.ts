import { Injectable } from '@angular/core';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { HttpClient } from "@angular/common/http";
import { AuthService } from '../../auth/auth.service';
import { firstValueFrom } from 'rxjs';
import { AppConfig } from 'src/app/app.config';
import { ISeguimiento } from 'src/app/shared/models/seguimiento';
import { SeguimientoDto } from 'src/app/shared/models/seguimiento-dto';
import { HttpUrls } from 'src/app/shared/utils/ConstantesHttp';
import { CommonUtils } from 'src/app/shared/utils/common-utils';

@Injectable({
  providedIn: 'root'
})

export class SeguimientoService {

  seguimientoData:ISeguimiento | any = new SeguimientoDto(); 
  parameters: any[] = [];
  
  constructor(private http: HttpClient,public appConfig: AppConfig,public authService: AuthService) { 
  }

  async getDataFromLocalStorage()
  {
    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.SEGUIMIENTO_DATA);
    if (jsonData != '') {
      this.seguimientoData.setData(JSON.parse(jsonData));
    }
  }

  async getDataSeguimientoBackend(){
    const userCode =this.authService.getUserCode();

    let myuuid = CommonUtils.generateUuid();

    try {
      let requestData = this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERSONAL_GROUP_MY_DREAM + "?consultantCode"+"="+userCode+"&uuid="+myuuid);
      let dataSeguimiento : any = await firstValueFrom(requestData);
      LocalStorageService.SetLocalStorage(StorageKeys.SEGUIMIENTO_DATA,JSON.stringify(dataSeguimiento.data));
      this.seguimientoData.setData(dataSeguimiento.data); 
     
    } catch (err) {

      this.seguimientoData.clear()
      console.error(err);
    }
  }

   saveDream(dreamKey:any,dreamText:any){
    const userCode =this.authService.getUserCode();
    const params = {
      codigoConsultora: userCode,
      codigoSuenno: dreamKey,
      suenno: dreamText
    }
    return this.http.post(this.appConfig.getConfig().api.ggpGw + HttpUrls.USER_SET_SUENNO_CONSULTORA, params,{
      observe: "response"
    })
  }

  clear(){
    this.seguimientoData.code = "";
    this.seguimientoData.milestoneDream=0;
    this.seguimientoData.milestoneDreamKey= "000";
    this.seguimientoData.milestoneDreamDescription="";
  }

}

