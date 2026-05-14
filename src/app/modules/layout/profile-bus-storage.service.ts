import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, tap } from "rxjs";
import { AppConfig } from "src/app/app.config";
import { LocalStorageService } from "src/app/shared/services/local-storage.service";
import { StorageKeys } from "src/app/shared/utils/Constantes";
import { HttpUrls } from "src/app/shared/utils/ConstantesHttp";

@Injectable({
    providedIn: 'root'
  })
  
  export class ProfileBusStorage {
    private readonly storageKey = StorageKeys.PROFILE_ME_KEY; 
    private datosSubject = new BehaviorSubject<any>(null);
    public datos$ = this.datosSubject.asObservable();

    constructor(private http: HttpClient,private appConfig: AppConfig) {
    }

    public obtenerDatosDesdeFrontendOrAPI() { 
      const datoEnLocalStorage = LocalStorageService.GetLocalStorage(this.storageKey);
      if (datoEnLocalStorage) {
        this.datosSubject.next(JSON.parse(datoEnLocalStorage));
      } else {
        this.obtenerDatosDesdeAPI().subscribe();
      }
    }

    private obtenerDatosDesdeAPI() {       
      return this.http.post(this.appConfig.getConfig().api.ggpGw + HttpUrls.PROFILE_ME, null, {
        observe: "response"
      }).pipe(
        tap(dato => { 
          LocalStorageService.SetLocalStorage(this.storageKey,JSON.stringify(dato));
          this.datosSubject.next(dato); 
        })
      )          
    }
     

    refresh(){
      localStorage.removeItem(this.storageKey);
      this.obtenerDatosDesdeAPI().subscribe();
    }

  }