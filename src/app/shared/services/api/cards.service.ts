import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, of, tap } from 'rxjs';
import { AppConfig } from 'src/app/app.config';
import { HttpUrls } from '../../utils/ConstantesHttp';
import { RespuestaCorrectaBase } from '../../models/base/RespuestaCorrectaBase';
import { CardResponseDto } from '../../models/card-response-dto';
import { LocalStorageService } from '../local-storage.service';
import { StorageKeys } from '../../utils/Constantes';

@Injectable({
  providedIn: 'root',
})
export class CardsService {
  private readonly appConfig = inject(AppConfig);
  private readonly http = inject(HttpClient);
  private readonly urlCards = `${this.appConfig.getConfig().api.ggpGw}${HttpUrls.CARDS}`;

  getCardCodeCampCacheServ(consultantCode: string, campaignkey: string): Observable<CardResponseDto> {
    const cacheKey = this.getCardCacheKey(consultantCode, campaignkey);
    const cached = LocalStorageService.GetLocalStorage(cacheKey);

    if (cached) return of(JSON.parse(cached) as CardResponseDto);

    return this.getCardCodeCampServ(consultantCode, campaignkey).pipe(
      tap(data => {
        LocalStorageService.SetLocalStorage(this.getCardCacheKey(consultantCode, campaignkey), JSON.stringify(data));
      })
    );
  }

  getCardCodeCampServ(consultantCode: string, campaignkey: string): Observable<CardResponseDto> {
    return this.http.get<RespuestaCorrectaBase<CardResponseDto>>(this.urlCards, { params: { consultantCode: consultantCode, campaign: campaignkey } }).pipe(
      map(resp => {
        return { ...resp.data, auxCampaignkey: campaignkey };
      })
    );
  }

  private getCardCacheKey(code: string, campaingkey: string): string {
    return `${StorageKeys.CONSULTANT_CARDS}-${code}-${campaingkey}`;
  }
}
