import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { AppConfig } from 'src/app/app.config';
import { firstValueFrom, Subject, BehaviorSubject } from 'rxjs';
import { HttpUrls } from 'src/app/shared/utils/ConstantesHttp';

@Injectable({
  providedIn: 'root'
})
export class ReporteDePedidosService {

  orders:any = []

  // Subject para notificar cuando los datos están listos
  private dataLoadedSubject = new Subject<boolean>();
  public dataLoaded$ = this.dataLoadedSubject.asObservable();

  // BehaviorSubject para mantener el estado de carga
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  constructor(private http: HttpClient,private appConfig :AppConfig) { }
  
  getDataFromBackend() {
    this.loadingSubject.next(true); // Indica que está cargando
    
    this.http.get(this.appConfig.getConfig().api.ggpGw + HttpUrls.REPORT_ORDER_LIST).subscribe({
      next: (response: any) => {
        this.orders = response.data;
        this.removeIncompleteStatusIntermediate(this.orders);
        LocalStorageService.SetLocalStorage(StorageKeys.REPORTE_PEDIDOS, JSON.stringify(this.orders ));
        
        this.loadingSubject.next(false); // Termina la carga
        this.dataLoadedSubject.next(true); // Notifica que los datos están listos
      },
      error: (e: any) => {
        console.log(e);
        this.loadingSubject.next(false); // Termina la carga incluso en error
        this.dataLoadedSubject.next(false); // Notifica que hubo un error
      },
    });
  }

  async getUrlEvidence(orderCode: string, deliveryDate: any) : Promise<any> {
    let requestData = this.http.get<any>(this.appConfig.getConfig().api.ggpGw + HttpUrls.REPORT_PROFF_DISTRIBUTION + `?orderCode=${orderCode}&deliveryDate=${deliveryDate}`);
    return await firstValueFrom<any>(requestData);
  }

  async getDataFromLocalStorage() {
    let jsonData = LocalStorageService.GetLocalStorage(StorageKeys.REPORTE_PEDIDOS) || "{}";
    if (jsonData != '{}') {
      this.orders  = JSON.parse(jsonData);
    }
  }

  private removeIncompleteStatusIntermediate(data: any ) {
    data?.forEach((order: any ) => {
      let countStatus = order.order_status?.length ?? 0;

      let lastStatus = null;

      for (let index = 0; index < order?.order_status?.length; index++) {
        if(index == countStatus - 1){
          lastStatus = order?.order_status[index];
        }
      }
      if(lastStatus?.is_completed){
        order.order_status = order.order_status.filter((x:any) => x.is_completed === true);
      }
    });    
  }

}
