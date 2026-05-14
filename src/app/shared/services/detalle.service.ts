import { DecimalPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import dayjs from 'dayjs';
import { AppConfig } from 'src/app/app.config';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { DeudaResponse } from '../models/deudas-response';
import { StorageKeys } from '../utils/Constantes';
import { HttpUrls } from '../utils/ConstantesHttp';
import { LocalStorageService } from './local-storage.service';
import { DetailsCompleteCallBackend } from './detailsCompleteCallBackend';
import { DeudaPagoResponse } from '../models/deuda-pago-response';
import { DeudaDetalleResponse } from '../models/deuda-detalle-response';
import { firstValueFrom, tap } from 'rxjs';
import { DeudaConsultoraResponse } from '../models/deuda-consultora-response';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { RespuestaCorrectaBase } from '../models/base/RespuestaCorrectaBase';
import { IAwards } from '../models/api';

@Injectable({
  providedIn: 'root',
})
export class DetalleService {
  consultant: any = { rank: 0 };
  detail: any = null;
  selectedCampaign: any;
  awards: IAwards[] = [];
  debts: DeudaResponse = {} as DeudaResponse;
  from: any = '';
  cardName = '';
  name: any = null;
  codigo: any = null;
  debtsPayments: DeudaPagoResponse = {} as DeudaPagoResponse;
  debtsDetail: DeudaDetalleResponse = {} as DeudaDetalleResponse;
  consultantDebts: DeudaConsultoraResponse[] = {} as DeudaConsultoraResponse[];

  constructor(
    public http: HttpClient,
    public appConfig: AppConfig,
    private decimalPipe: DecimalPipe,
    private authService: AuthService,
    public detailsCompleteCallBackend: DetailsCompleteCallBackend,
  ) {
    this.initialiceData();
    this.authService.getLogoutNotifier().subscribe(() => {
      this.initialiceData();
    });
  }

  getDetailByCampFromLocalStorage(code: any, campaign: string): any | undefined {
    this.codigo = code;
    let jsonData: any = LocalStorageService.GetLocalStorage(StorageKeys.CONSULTANT_DETAIL + code + campaign) || undefined;
    if (jsonData) {
      const parsedData = JSON.parse(jsonData);
      return this.normalizeDetailData(parsedData);
    }
    return jsonData;
  }

  async getDataFromLocalStorage(code: any, campaign: string) {
    this.codigo = code;
    let jsonData: any =
      LocalStorageService.GetLocalStorage(
        StorageKeys.CONSULTANT_DETAIL + code + campaign,
      ) || '{}';
    if (jsonData != '{}') {
      const parsedData = JSON.parse(jsonData);
      // Normalizar los datos al leer del localStorage para asegurar que no haya null
      this.detail = this.normalizeDetailData(parsedData);
    }

    return jsonData;
  }

  getDataFromLocalStorageExists(code: any,campaign:string) {
    this.codigo= code;    
    let jsonData: any =LocalStorageService.GetLocalStorage(StorageKeys.CONSULTANT_DETAIL + code+campaign) || "{}";     
    if (jsonData != "{}") {
      const parsedData = JSON.parse(jsonData);
      // Normalizar los datos al leer del localStorage para asegurar que no haya null
      this.detail = this.normalizeDetailData(parsedData);
    }    
    return jsonData
  }

  async getAwardsFromLocalStorage(code: any) {
    this.codigo = code;
    let jsonData: any =
      LocalStorageService.GetLocalStorage(
        StorageKeys.CONSULTANT_AWARDS + code,
      ) || '{}';
    if (jsonData != '{}') {
      this.awards = JSON.parse(jsonData);
    }
    return jsonData;
  }

  async getDebtsFromLocalStorage(code: any) {
    let jsonData: any =
      LocalStorageService.GetLocalStorage(
        StorageKeys.CONSULTANT_DEBTS + code,
      ) || '{}';
    if (jsonData != '{}') {
      this.debts = JSON.parse(jsonData);
    }
    return jsonData;
  }

  async getDebtsPaymentsFromLocalStorage(code: any) {
    let jsonData: any =
      LocalStorageService.GetLocalStorage(
        StorageKeys.CONSULTANT_DEBTS_PAYMENTS + code,
      ) || '{}';
    if (jsonData != '{}') {
      this.debtsPayments = JSON.parse(jsonData);
    }
    return jsonData;
  }

  async getDebtsDetailFromLocalStorage(debtCode: any) {
    let jsonData: any =
      LocalStorageService.GetLocalStorage(
        StorageKeys.CONSULTANT_DEBTS_DETAIL + debtCode,
      ) || '{}';
    if (jsonData != '{}') {
      this.debtsDetail = JSON.parse(jsonData);
    }
    return jsonData;
  }

  /**
   * Normaliza los valores null del objeto de detalle, convirtiéndolos a valores por defecto apropiados
   * para evitar que se muestren "null" en los templates
   */
  private normalizeDetailData(data: any): any {
    if (!data || typeof data !== 'object') {
      return data;
    }

    const normalized = { ...data };

    const stringFields = [
      'code',
      'currencyCode',
      'currencySymbol',
      'creditStatus',
      'rejectionReason',
      'periodCampaign',
      'quadrant',
      'lastOrderCampaign',
      'birthday',
      'sponsorCode',
      'sponsorPlacement',
      'sponsorName',
      'sponsorMobile',
      'sponsorFirstSurname',
      'sponsorSecondSurname',
      'address',
      'latitude',
      'longitude',
      'documentType',
      'documentNumber',
      'directorCode',
      'directorFirstName',
      'directorLastName',
      'directorMobile',
      'directorEmail',
      'projectedCampaign',
    ];

    const numberFields = [
      'lateDebtorsCnt',
      'growthGoal',
      'growthGoalPercentage',
      'lastProfit',
      'familySaleCamp',
      'rangePlacement',
      'profit',
      'discountScale',
      'profitDiscountScale',
      'profitJoinEarn',
      'profitGrowByGrowing',
      'profitProjectedCampaign',
      'profitTrainAsDir',
      'profitPersonalGroup',
      'lastCampaign',
      'profitLastCampaign',
      'pv',
      'gv',
      'lastPV',
      'lastGV',
      'totalCredit',
      'creditUsed',
      'availableBalance',
      'creditBalanceInFavor',
      'im',
      'minimumToPayForControlledIM',
      'minimumToPayForHealthyIM',
      'overdueDebtGp',
      'netSaleGp',
      'repeatGrpCnt',
      'reactiveGrpCnt',
      'ppedGrpCnt',
      'statusCNSCnt',
      'statusCEMCnt',
      'statusCEMSCnt',
      'statusASPCnt',
      'inactiveCampCnt',
      'mainStart',
    ];

    // Normalizar campos string
    stringFields.forEach((field) => {
      if (normalized[field] === null || normalized[field] === undefined) {
        normalized[field] = '';
      }
    });

    // Normalizar campos number
    numberFields.forEach((field) => {
      if (normalized[field] === null || normalized[field] === undefined) {
        normalized[field] = 0;
      }
    });

    return normalized;
  }

  // async getDetailFromBackend(code: any,campaign:string) {
  //   let myuuid = CommonUtils.generateUuid();

  //   const params =
  //     'consultantCode=' + code + '&campaign=' + campaign + '&uuid=' + myuuid;
  //   this.http
  //     .get(
  //       this.appConfig.getConfig().api.ggpGw +
  //         HttpUrls.PERSONAL_GROUP_CONSULTANT_DETAIL +
  //         '?' +
  //         params
  //     )
  //     .subscribe({
  //       next: (response: any) => {
  //         LocalStorageService.SetLocalStorage(
  //           StorageKeys.CONSULTANT_DETAIL + code + campaign,
  //           JSON.stringify(response.data)
  //         );


  //         // Normalizar los datos antes de guardarlos
  //         const normalizedData = this.normalizeDetailData(response.data);
  //         LocalStorageService.SetLocalStorage(StorageKeys.CONSULTANT_DETAIL + code+campaign, JSON.stringify(normalizedData));
  //         this.detailsCompleteCallBackend.increment(campaign, normalizedData);
  //       },
  //       error: (e: any) => {
  //         console.log(e);
  //       },
  //     });
  // }
  async getDetailFromBackend(code: any, campaign: string): Promise<void> {
    const myuuid = CommonUtils.generateUuid();
    const params = "consultantCode=" + encodeURIComponent(code) + "&campaign=" + campaign+"&uuid="+myuuid;

    return new Promise((resolve, reject) => {
      this.http
        .get(
          `${this.appConfig.getConfig().api.ggpGw}${HttpUrls.PERSONAL_GROUP_CONSULTANT_DETAIL}?${params}`,
        )
        .subscribe({
          next: (response: any) => {
            LocalStorageService.SetLocalStorage(
              StorageKeys.CONSULTANT_DETAIL + code + campaign,
              JSON.stringify(response.data),
            );

            // Normalizar los datos antes de guardarlos
            const normalizedData = this.normalizeDetailData(response.data);
            LocalStorageService.SetLocalStorage(
              StorageKeys.CONSULTANT_DETAIL + code + campaign,
              JSON.stringify(normalizedData),
            );
            this.detail = normalizedData;
            this.detailsCompleteCallBackend.increment(campaign, normalizedData);
            resolve();
          },
          error: (e: any) => {
            console.log(e);
            reject(e);
          },
        });
    });
  }

  getAwardsFromBackend(code: number) {
    let myuuid = CommonUtils.generateUuid();
    return firstValueFrom(
      this.http.get<RespuestaCorrectaBase<IAwards[]>>(this.appConfig.getConfig().api.ggpGw + HttpUrls.PERSONAL_GROUP_CONSULTANT_DETAIL_AWARDS_V2 + '?consultantCode=' + encodeURIComponent(code) + '&uuid=' + myuuid
      ).pipe(
        tap({
          next: (response: RespuestaCorrectaBase<IAwards[]>) => {
            this.awards = response.data;
            LocalStorageService.SetLocalStorage(StorageKeys.CONSULTANT_AWARDS + code, JSON.stringify(this.awards));
          },
          error: (e: any) => console.log(e),
        })
      ));
  }

  async getDebtsFromBackend(code: any) {
    this.http
      .get(
        this.appConfig.getConfig().api.ggpGw +
          HttpUrls.PERSONAL_GROUP_CONSULTANT_DEBTS_PAYMENTS +
          '?consultantCode=' +
          encodeURIComponent(code),
      )
      .subscribe({
        next: (response: any) => {
          this.debts = response.data;
          LocalStorageService.SetLocalStorage(
            StorageKeys.CONSULTANT_DEBTS + code,
            JSON.stringify(this.debts),
          );
        },
        error: (e: any) => {
          console.log(e);
        },
      });
  }

  async getDebtsFromLocalStorageOrBackend(code: any) {
    let jsonData =
      LocalStorageService.GetLocalStorage(
        StorageKeys.CONSULTANT_GP_DEBTS + code,
      ) || '{}';
    if (jsonData === '{}') {
      await this.getConsultantDebtsFromBackend(code);
    } else {
      this.consultantDebts = JSON.parse(jsonData);
    }
  }

  async getDebtsPaymentsFromLocalStorageOrBackend(code: any) {
    let jsonData =
      LocalStorageService.GetLocalStorage(
        StorageKeys.CONSULTANT_DEBTS_PAYMENTS + code,
      ) || '{}';
    if (jsonData === '{}') {
      await this.getDebtsPaymentsFromBackend(code);
    } else {
      this.debtsPayments = JSON.parse(jsonData);
    }
  }

  async getConsultantDebtsFromBackend(code: any) {
    const requestData = this.http.get(
      this.appConfig.getConfig().api.ggpGw +
        HttpUrls.PERSONAL_GROUP_CONSULTANT_DEBTS,
    );
    try {
      const response: any = await firstValueFrom(requestData);
      this.consultantDebts = response.data;
      LocalStorageService.SetLocalStorage(
        StorageKeys.CONSULTANT_GP_DEBTS + code,
        JSON.stringify(this.consultantDebts),
      );
    } catch (error) {
      console.log(error);
    }
  }

  async getDebtsPaymentsFromBackend(code: any) {
    let myuuid = CommonUtils.generateUuid();

    const requestData = this.http.get(
      this.appConfig.getConfig().api.ggpGw +
        HttpUrls.PERSONAL_GROUP_CONSULTANT_DETAIL_DEBTS_PAYMENTS +
        '?consultantCode=' +
        encodeURIComponent(code) +
        '&uuid=' +
        myuuid,
    );

    try {
      const response: any = await firstValueFrom(requestData);
      this.debtsPayments = response.data;
      LocalStorageService.SetLocalStorage(
        StorageKeys.CONSULTANT_DEBTS_PAYMENTS + code,
        JSON.stringify(this.debtsPayments),
      );
    } catch (error) {
      console.log(error);
    }
  }

  clearDebtsDetail() {
    this.debtsDetail = {} as DeudaDetalleResponse;
  }

  async getDebtsDetailFromBackend(debtCode: any, consultantCode?: any) {
    this.http
      .get(
        this.appConfig.getConfig().api.ggpGw +
          HttpUrls.PERSONAL_GROUP_CONSULTANT_DEBTS_DETAIL +
          '?debtCode=' +
          debtCode +
          (consultantCode ? '&consultantCode=' + encodeURIComponent(consultantCode) : ''),
      )
      .subscribe({
        next: (response: any) => {
          this.debtsDetail = response.data;
          LocalStorageService.SetLocalStorage(
            StorageKeys.CONSULTANT_DEBTS_DETAIL + debtCode,
            JSON.stringify(this.debtsDetail),
          );
        },
        error: (e: any) => {
          console.log(e);
        },
      });
  }

  getTotalDebtGpFormatted(): string {
    return `${this.detail.currencySymbol} ${this.decimalPipe.transform(
      this.detail.totalDebtGp,
      '1.2-2',
      this.authService.getLocaleID(),
    )}`;
  }

  get getPvFormatted() {
    return `${this.detail.currencySymbol} ${this.decimalPipe.transform(
      this.detail.pv,
      '1.2-2',
      this.authService.getLocaleID(),
    )}`;
  }

  getLastCampaignFormatted() {
    return `C${this.detail.lastCampaign
      .toString()
      .substring(
        this.detail.lastCampaign.toString().length - 2,
        this.detail.lastCampaign.toString().length,
      )}`;
  }

  getDebtStartPeriodFormatted(debtStartPeriod: number) {
    if (debtStartPeriod) {
      return `C${debtStartPeriod
        .toString()
        .substring(
          debtStartPeriod.toString().length - 4,
          debtStartPeriod.toString().length - 2,
        )}`;
    }
    return '';
  }

  getDaysMessage(strDebtEnd: string) {
    if (strDebtEnd == null) return '';
    const today = dayjs().startOf('day');
    const dateDebtEnd = dayjs(strDebtEnd).startOf('day');
    let diff = dateDebtEnd.diff(today, 'days');
    let mensaje = '';

    if (diff < 0) {
      mensaje = 'Vencido: ' + Math.abs(diff) + ' días';
    }

    if (diff == -1) {
      mensaje = 'Venció ayer';
    }

    if (diff == 0) {
      mensaje = 'Vence hoy';
    }
    if (diff > 1) {
      mensaje = 'Vence en ' + diff + ' días';
    }

    if (diff == 1) {
      mensaje = 'Vence Mañana';
    }

    return mensaje;
  }

  getDays(strDebtEnd: string) {
    if (strDebtEnd == null) return 0;
    const today = dayjs().startOf('day');
    const dateDebtEnd = dayjs(strDebtEnd).startOf('day');
    let diff = dateDebtEnd.diff(today, 'days');
    return diff;
  }

  sanitizeData() {
    this.detail.code = this.detail.code ?? '';
    this.detail.currencyCode = this.detail.currencyCode ?? '';
    this.detail.currencySymbol = this.detail.currencySymbol ?? '';
    this.detail.isLateDebt = this.detail.isLateDebt ?? false;
    this.detail.lateDebtorsCnt = this.detail.lateDebtorsCnt ?? 0;
    this.detail.growthGoal = this.detail.growthGoal ?? 0.0;
    this.detail.milestoneDream = this.detail.milestoneDream ?? 0;
    this.detail.milestoneDreamDescription =
      this.detail.milestoneDreamDescription ?? '';
    this.detail.lastProfit = this.detail.lastProfit ?? 0;
    this.detail.familySaleCamp = this.detail.familySaleCamp ?? 0;
    this.detail.rangePlacement = this.detail.rangePlacement ?? 0;
    this.detail.profit = this.detail.profit;
    this.detail.discountScale = this.detail.discountScale ?? 0;
    this.detail.profitDiscountScale = this.detail.profitDiscountScale ?? 0.0;
    this.detail.projectedCampaign = this.detail.projectedCampaign ?? '';
    this.detail.profitPersonalGroup = this.detail.profitPersonalGroup ?? 0;
    this.detail.lastCampaign = this.detail.lastCampaign ?? 0;
    this.detail.profitLastCampaign = this.detail.profitLastCampaign ?? 0;
    this.detail.pv = this.detail.pv ?? 0.0;
    this.detail.gv = this.detail.gv ?? 0.0;
    this.detail.lastPV = this.detail.lastPV ?? 0.0;
    this.detail.lastGV = this.detail.lastGV ?? 0.0;
    this.detail.totalDebt = this.detail.totalDebt ?? 0;
    this.detail.totalDebtGp = this.detail.totalDebtGp ?? 0.0;
    this.detail.capitalGp = this.detail.capitalGp ?? 0.0;
    this.detail.interestExpensesGp = this.detail.interestExpensesGp ?? 0;
    this.detail.debtCountConsultant = this.detail.debtCountConsultant ?? 0;
    this.detail.totalCredit = this.detail.totalCredit ?? 0;
    this.detail.creditUsed = this.detail.creditUsed ?? 0.0;
    this.detail.availableBalance = this.detail.availableBalance ?? 0.0;
    this.detail.creditStatus = this.detail.creditStatus ?? '';
    this.detail.rejectionReason = this.detail.rejectionReason ?? '';
    this.detail.im = this.detail.im ?? 0.0;
    ((this.detail.minimumToPayForControlledIM =
      this.detail.minimumToPayForControlledIM ?? 0.0),
      (this.detail.periodCampaign = this.detail.periodCampaign ?? ''));
    this.detail.overdueDebtGp = this.detail.overdueDebtGp ?? 0;
    this.detail.netSaleGp = this.detail.netSaleGp ?? 0;
    this.detail.repeatGrpCnt = this.detail.repeatGrpCnt ?? 0;
    this.detail.reactiveGrpCnt = this.detail.reactiveGrpCnt ?? 0;
    this.detail.ppedGrpCnt = this.detail.ppedGrpCnt ?? 0;
    ((this.detail.statusCNSCnt = this.detail.statusCNSCnt ?? 0),
      (this.detail.statusCEMCnt = this.detail.statusCEMCnt ?? 0),
      (this.detail.statusCEMSCnt = this.detail.statusCEMSCnt ?? 0),
      (this.detail.statusASPCnt = this.detail.statusASPCnt ?? 0),
      (this.detail.quadrant = this.detail.quadrant ?? ''),
      (this.detail.inactiveCampCnt = this.detail.inactiveCampCnt ?? 0),
      (this.detail.lastOrderCampaign = this.detail.lastOrderCampaign ?? ''));
    this.detail.birthday = this.detail.birthday ?? '';
    this.detail.sponsorCode = this.detail.sponsorCode ?? '';
    this.detail.sponsorPlacement = this.detail.sponsorPlacement ?? '';
    this.detail.sponsorName = this.detail.sponsorName ?? '';
    this.detail.sponsorMobile = this.detail.sponsorMobile ?? '';
    this.detail.address = this.detail.address ?? '';
    this.detail.latitude = this.detail.latitude ?? '';
    this.detail.longitude = this.detail.longitude ?? '';
  }

  initialiceData() {
    this.detail = {
      code: '',
      currencyCode: '',
      currencySymbol: '',
      lateDebtorsCnt: null,
      growthGoal: null,
      lastProfit: null,
      familySaleCamp: '',
      rangePlacement: null,
      profit: null,
      discountScale: null,
      profitDiscountScale: null,
      profitJoinEarn: null,
      profitGrowByGrowing: null,
      projectedCampaign: null,
      profitProjectedCampaign: null,
      profitTrainAsDir: null,
      profitPersonalGroup: null,
      lastCampaign: null,
      profitLastCampaign: null,
      pv: null,
      gv: '',
      lastPV: null,
      lastGV: null,
      totalCredit: null,
      creditUsed: null,
      availableBalance: null,
      creditStatus: '',
      rejectionReason: null,
      im: null,
      minimumToPayForControlledIM: null,
      periodCampaign: '',
      overdueDebtGp: null,
      netSaleGp: null,
      repeatGrpCnt: null,
      reactiveGrpCnt: null,
      ppedGrpCnt: null,
      statusCNSCnt: null,
      statusCEMCnt: null,
      statusCEMSCnt: null,
      statusASPCnt: null,
      quadrant: '',
      inactiveCampCnt: null,
      lastOrderCampaign: '',
      birthday: '',
      sponsorCode: '',
      sponsorPlacement: null,
      sponsorName: '',
      sponsorMobile: '',
      address: '',
      latitude: null,
      longitude: null,
    };
    this.debts = {} as DeudaResponse;
  }
}
