import { HttpClient } from "@angular/common/http";
import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AppConfig } from 'src/app/app.config';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { HttpUrls } from 'src/app/shared/utils/ConstantesHttp';
import { AuthService } from '../../auth/auth.service';
import { GrupoPersonalService } from '../../grupo-personal/services/grupo-personal.service';
import { Participante } from '../interfaces/participante.interfaces';


@Injectable({
  providedIn: 'root'
})

export class IncorporaYGanaService {

  step: any = 0;
  listLoaded = true;
  incorporaYGanaList: Participante[] = [];
  parameters: any[] = [];

  public participanteSelected: Participante = {
    code: '',
    name: '',
    firstName: '',    
    firstNameLast:'',
    lastName: '',
    favoriteName: '',
    finalName: '',
    gender: '',
    profitAmount: 0,
    messageCode: '',
    campaigns: [],
    winningStartupPrize: {
      rank: 0,
      code: '',
      name: '',
      amount: 0,
    },
    nextPaymentDateYear: '',
    nextPaymentDateCampaign: '',
    nextPaymentDateWeek: '',
    incoporateDate: '',
    incorporateYear: '',
    incorporateCampaign: '',
    incorporateWeek: '',
    firstOrderDate: '',
    firstOrderYear: '',
    firstOrderCampaign: '',
    firstOrderWeek: '',
    currencyCode: '',
    currencySymbol: '',
    paidCampaign: '',
  };

  constructor(private http: HttpClient, public appConfig: AppConfig,public authService: AuthService,public translateService:TranslateService, public personalGroupService: GrupoPersonalService, public parametersService: ParametersService) { }
    
  async getDataIncorporaYGanaFromLocalStorageAndPopulate() {
    
      if (this.incorporaYGanaList.length == 0) {
        this.listLoaded = false;
      } else {
        this.listLoaded = true;
      }

      this.parameters = this.parametersService.parameters;

      let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.GP_INCORPORA_Y_GANA_PARTICIPANTS_LIST) || "[]";
      if (jsonData != '[]') {
        this.incorporaYGanaList = JSON.parse(jsonData);

        // Campos calculados
        this.incorporaYGanaList.forEach(participante => {          
          participante.firstName = participante.firstName || participante.favoriteName;
        
          const firstNameParts = participante.firstName.split(' ');
          const firstWordOfFirstName = firstNameParts[0];
        
          const firstLetterOfLastName = participante.lastName ? participante.lastName.charAt(0).toUpperCase() : '';
        
          participante.firstNameLast=`${firstWordOfFirstName} ${participante.lastName}.`.trimStart().trimEnd().toLocaleLowerCase();
          participante.finalName = `${firstWordOfFirstName}${firstLetterOfLastName ? ' ' + firstLetterOfLastName : ''}.`;
        });

        if (this.incorporaYGanaList.length > 0) {
          this.participanteSelected = this.incorporaYGanaList[0];
        }

        this.listLoaded = true;
      }else{        
        this.incorporaYGanaList = [];
      }
  }


  async getListIncorporaYGanaBackend() {
    this.listLoaded = false;
    this.http.get(this.appConfig.getConfig().api.ggpGw +  HttpUrls.INCORPORATE_AND_WIN).subscribe({
      next: (response: any) => {
        this.incorporaYGanaList = response.data;
        LocalStorageService.SetLocalStorage(StorageKeys.GP_INCORPORA_Y_GANA_PARTICIPANTS_LIST, JSON.stringify(this.incorporaYGanaList));
        this.getDataIncorporaYGanaFromLocalStorageAndPopulate();
        this.listLoaded = true;
      },
      error: (e: any) => {
        console.log(e);
      },
    })
  }

  clearParticipanteSelected() {
    this.incorporaYGanaList = [];
    this.participanteSelected = {
      code: '',
      name: '',
      firstName: '',
      firstNameLast:'',       
      lastName: '',
      favoriteName: '',
      finalName: '',
      gender: '',
      profitAmount: 0,
      messageCode: '',
      campaigns: [],
      winningStartupPrize: {
        rank: 0,
        code: '',
        name: '',
        amount: 0,
      },
      nextPaymentDateYear: '',
      nextPaymentDateCampaign: '',
      nextPaymentDateWeek: '',
      incoporateDate: '',
      incorporateYear: '',
      incorporateCampaign: '',
      incorporateWeek: '',
      firstOrderDate: '',
      firstOrderYear: '',
      firstOrderCampaign: '',
      firstOrderWeek: '',
      currencyCode: '',
      currencySymbol: '',
      paidCampaign: '',
    };
  }

}
