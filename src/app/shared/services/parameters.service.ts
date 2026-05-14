import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { firstValueFrom } from "rxjs";
import { AppConfig } from "src/app/app.config";
import { AuthService } from "src/app/modules/auth/auth.service";
import { GgpParameters } from "../models/parameters";
import { StorageKeys } from "../utils/Constantes";
import { HttpUrls } from "../utils/ConstantesHttp";
import { LocalStorageService } from "./local-storage.service";

@Injectable({
    providedIn: 'root'
})

export class ParametersService {

    public parameters: GgpParameters[] | any[] = [];
    public onboarding: any[] = [];

    constructor(private http: HttpClient,
        public appConfig: AppConfig,
        public authService: AuthService
    ) {
    }

    getParametersFromLocalStorage() {
        let dataParameters: any

        let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.GP_PARAMETERS) || "[]";
        if (jsonData != '[]') {
            dataParameters = JSON.parse(jsonData);
            this.parameters = dataParameters;

        }
    }


    getOnboardingListFromLocalStorage() {
        let dataOnboarding: any

        let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.ONBOARDING_DATA) || "[]";
        if (jsonData != '[]') {
            dataOnboarding = JSON.parse(jsonData);
            this.onboarding = dataOnboarding;

        }
    }



    async getParametersBackend() {
        try {

            let requestDataParameters = this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERSONAL_GROUP_PARAMETERS_LIST);
            if (requestDataParameters) {
                let dataParametersOld: any = await firstValueFrom(requestDataParameters);

                let dataParameters = dataParametersOld;

                let dataOnboardingLocalStorage = LocalStorageService.GetLocalStorage(StorageKeys.ONBOARDING_DATA) || "[]";
                let parsedDataOnboardingLocalStorage = JSON.parse(dataOnboardingLocalStorage);
                if (!this.areArraysEqual(parsedDataOnboardingLocalStorage, dataParameters.data.onboarding)) {
                    LocalStorageService.RemoveLocalStorage(StorageKeys.ONBOARDING);
                }
                let resultParameters = dataParameters.data;
                LocalStorageService.SetLocalStorage(StorageKeys.GP_PARAMETERS, JSON.stringify(resultParameters.parameters));
                LocalStorageService.SetLocalStorage(StorageKeys.ONBOARDING_DATA, JSON.stringify(resultParameters.onboarding));


                this.parameters = resultParameters.parameters;
                this.onboarding = resultParameters.onboarding;
            }
        } catch (error) {
            console.error('Error fetching parameters from backend:', error);
        }
    }

    async loadDataParameters() {

        let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.GP_PARAMETERS) || "{}";


        if (jsonData === "{}") {
            await this.getParametersBackend();
        } else {
            this.getParametersFromLocalStorage()
        }
    }

    private areArraysEqual(arr1: any[], arr2: any[]): boolean {
        if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
            return false;
        }
        if (arr1.length !== arr2.length) {
            return false;
        }
        return JSON.stringify(arr1) === JSON.stringify(arr2);
    }

    getValueLevelAwards(nivelNumber: string | number): number {
        const auxNivel = `N${nivelNumber}`;
        const auxValue = (this.parameters.find(x => x.group === "GANAMAS" && x.key === auxNivel) as GgpParameters)?.value;
        if(auxValue && !isNaN(auxValue)) return auxValue;
        return 0;
    }

    /*
        get parameters(): any[] {
            let dataParameters: any
        
            let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.GP_PARAMETERS) || "[]";
            if (jsonData != '[]') {
              dataParameters = JSON.parse(jsonData);
            }
        
            return dataParameters;
          }
        
          set parameters(value: any) {
            LocalStorageService.SetLocalStorage(StorageKeys.GP_PARAMETERS, JSON.stringify(value));
          }*/
}