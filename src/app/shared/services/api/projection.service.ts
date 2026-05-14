import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { AppConfig } from 'src/app/app.config';
import { HttpUrls } from '../../utils/ConstantesHttp';
import { GoalReachedSaveRequest, GoalReachedSaveResponse, GoalResponse, GoalSaveRequest } from '../../models/define-goal-response';
import { RespuestaCorrectaBase } from '../../models/base/RespuestaCorrectaBase';
import { map, Observable, of, tap } from 'rxjs';
import { StorageKeys } from '../../utils/Constantes';
import { LocalStorageService } from '../local-storage.service';
import { CAMPAING_FLAG, CampaingFlag } from '../../models/ui';

@Injectable({
  providedIn: 'root',
})
export class ProjectionService {
  private readonly appConfig = inject(AppConfig);
  private readonly http = inject(HttpClient);
  private readonly url = `${this.appConfig.getConfig().api.ggpGw}${HttpUrls.DEFINE_GOAL}`;

  public readonly showAlertDreamAsideCurrentCamp = signal<undefined | boolean>(undefined);

  getDataProjectionCacheServ(consultantCode: string, campaignkey: string, title: string, flagCampaign: CampaingFlag) {
    const cacheKey = this.getProjectionCacheKey(consultantCode, campaignkey);
    const cached = LocalStorageService.GetLocalStorage(cacheKey);

    if (cached) {
      const aux = JSON.parse(cached) as GoalResponse;
      this.setShowAlertDreamAsideCurrentCamp(flagCampaign, aux.showDreamGoalAlert);
      return of(aux);
    }

    return this.getDataProjectionServ(consultantCode, campaignkey, title, flagCampaign).pipe(
      tap(data => {
        this.setShowAlertDreamAsideCurrentCamp(flagCampaign, data.showDreamGoalAlert);
        LocalStorageService.SetLocalStorage(cacheKey, JSON.stringify(data));
      })
    );
  }

  getDataProjectionServ(consultantCode: string, campaignkey: string, title: string, flagCampaign: CampaingFlag): Observable<GoalResponse> {
    const params = new HttpParams().set('consultantCode', consultantCode).set('campaign', campaignkey).set('title', title);
    return this.http.get<RespuestaCorrectaBase<GoalResponse>>(this.url, { params }).pipe(
      map((response) => {
        return { ...response.data, auxCodeCamp: campaignkey, auxFlagCampaign: flagCampaign };
      }),
    );
  }

  saveGoalService(dataOut: GoalSaveRequest, consultantCode: string, campaignkey: string) {
    return this.http.post<RespuestaCorrectaBase<number>>(this.url, dataOut).pipe(
      tap(() => {
        LocalStorageService.RemoveLocalStorage(this.getProjectionCacheKey(consultantCode, campaignkey));
      })
    );
  }

  savegGoalReachedService(dataOut: GoalReachedSaveRequest, nameFile: string, campaignkey: string) {
    const url = `${this.appConfig.getConfig().api.ggpGw}${HttpUrls.DEFINE_GOAL_REACHED}`;
    const formData = new FormData();
    formData.append('id', dataOut.id);
    formData.append('countryCode', dataOut.countryCode);
    formData.append('consultantCode', dataOut.consultantCode);
    formData.append('yearNumber', dataOut.yearNumber.toString());
    formData.append('campaignNumber', dataOut.campaignNumber);
    formData.append('goalReached', String(dataOut.goalReached));
    formData.append('imgGoalReached', dataOut.imgGoalReached, nameFile);
    return this.http.post<RespuestaCorrectaBase<GoalReachedSaveResponse>>(url, formData).pipe(
      tap(() => {
        LocalStorageService.RemoveLocalStorage(this.getProjectionCacheKey(dataOut.consultantCode, campaignkey));
      })
    );
  }

  modalView(idGoal: string, code: string, campaignNum: number, campaignYear: number, campaignkey: string) {
    const url = `${this.appConfig.getConfig().api.ggpGw}${HttpUrls.DEFINE_MODAL_VIEW}`;
    let request = { id: Number(idGoal), consultantCode: code, campaignNumber: campaignNum?.toString(), yearNumber: campaignYear, };
    return this.http.post(url, request).pipe(
      tap(() => {
        LocalStorageService.RemoveLocalStorage(this.getProjectionCacheKey(code, campaignkey));
      })
    );
  }

  getUrlImageGoalReachedService(id: string, countryCode: string) {
    return `${this.appConfig.getConfig().api.ggpShared}${HttpUrls.DEFINE_GOAL_REACHED_SHARED}/share?reff=${id}&countryCode=${countryCode}`;
  }

  downloadGoalReachedService(id: string, countryCode: string) {
    return this.http.get<File>(
      `${this.appConfig.getConfig().api.ggpGw}${HttpUrls.DEFINE_GOAL_REACHED_EXTERNAL}?reff=${id}&countryCode=${countryCode}`,
      { responseType: 'blob' as any },
    );
  }

  private setShowAlertDreamAsideCurrentCamp(flagCampaign: CampaingFlag, value: boolean) {
    if (flagCampaign === CAMPAING_FLAG.CURRENT) this.showAlertDreamAsideCurrentCamp.set(value);
  }

  private getProjectionCacheKey(code: string, campaingkey: string): string {
    return `${StorageKeys.CONSULTANT_PROJECTION}-${code}-${campaingkey}`;
  }
}
