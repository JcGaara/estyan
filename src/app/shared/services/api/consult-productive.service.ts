import { inject, Injectable } from '@angular/core';
import { RespuestaCorrectaBase } from '../../models/base/RespuestaCorrectaBase';
import { AppConfig } from 'src/app/app.config';
import { HttpClient } from '@angular/common/http';
import { HttpUrls } from '../../utils/ConstantesHttp';
import { DtoConsultProductive } from '../../models/api';
import { map, Observable, of, tap } from 'rxjs';
import { StorageKeys } from '../../utils/Constantes';
import { LocalStorageService } from '../local-storage.service';

@Injectable({
  providedIn: 'root',
})
export class ConsultProductiveService {
  private readonly appConfig = inject(AppConfig);
  private readonly http = inject(HttpClient);
  private readonly url = `${this.appConfig.getConfig().api.ggpGw}${HttpUrls.CONSULTANT_PRODUCTIVES}`;

  getDataProductivesCacheServ(consultantCode: string, campaignkey: string) {
    const cacheKey = this.getProductiveCacheKey(consultantCode, campaignkey);
    const cached = LocalStorageService.GetLocalStorage(cacheKey);

    if (cached) return of(JSON.parse(cached) as DtoConsultProductive);

    return this.getDataProductivesServ(consultantCode, campaignkey).pipe(
      tap(data => {
        LocalStorageService.SetLocalStorage(this.getProductiveCacheKey(consultantCode, campaignkey), JSON.stringify(data));
      })
    );
  }

  getDataProductivesServ(consultantCode: string, campaignkey: string): Observable<DtoConsultProductive> {
    return this.http.get<RespuestaCorrectaBase<DtoConsultProductive>>(this.url, { params: { consultantCode: consultantCode, campaign: campaignkey } }).pipe(
      map(resp => {
        return { ...resp.data, auxCodeCamp: campaignkey };
      })
    );
  }

  private getProductiveCacheKey(code: string, campaingkey: string): string {
    return `${StorageKeys.CONSULTANT_PRODUCTIVE}-${code}-${campaingkey}`;
  }
}
