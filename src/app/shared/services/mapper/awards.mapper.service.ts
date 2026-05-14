import { inject, Injectable } from '@angular/core';
import { CODE_CALENDAR_AWARD, IAwards, IAwardsDataExtra, IAwardsCalendar, TypeMsgAward, TYPE_MSG_AWARD, CodeCalendarAward } from '../../models/api';
import { HomeService } from 'src/app/modules/home/home.service';
import { AuthService } from 'src/app/modules/auth/auth.service';
import { CommonUtils } from '../../utils/common-utils';
import { ParametersService } from '../parameters.service';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class AwardsMapperService {
  private readonly homeService = inject(HomeService);
  private readonly authService = inject(AuthService);
  private readonly parametersService = inject(ParametersService);
  private readonly utils = inject(CommonUtils);
  private readonly translateService = inject(TranslateService);

  readonly CODE_CALENDAR_PENDING = new Set<CodeCalendarAward>([CODE_CALENDAR_AWARD.SEGUIR_CALIFICANDO, CODE_CALENDAR_AWARD.ENTREGA_PREMIO]);

  buildDataExtraAwards(data: IAwards[], numCampCurrent: number, simbolCurrent: string): IAwardsDataExtra[] {
    const valNumCamp = `C${numCampCurrent}`;
    return data.map(x => {
      const auxNumCamp = x.campaign.substring(4, 6);
      const auxYearCamp = x.campaign.substring(0, 4);
      const auxGenesis = !x.awardCalendar || !x.awardCalendar.length;
      const auxDataCalendar = auxGenesis ? [] : this.buildDataExtraCalendar(x.awardCalendar!, valNumCamp);
      return {
        ...x,
        auxIsJ6: auxGenesis,
        auxStatusCalendarDes: auxGenesis ? "Calificado" : (auxDataCalendar.some(y => y.isLastStatus && y.code === CODE_CALENDAR_AWARD.PREMIO_GANADO) ? 'Ganado' : (auxDataCalendar.some(y => y.isLastStatus && y.code === CODE_CALENDAR_AWARD.CALIFICADO) ? 'Calificado' : (auxDataCalendar.some(y => y.isLastStatus && y.code === CODE_CALENDAR_AWARD.NO_LOGRADO) ? 'No logrado' : ""))),
        auxBadgeTheme: auxGenesis ? "info_border2" : (auxDataCalendar.some(y => y.isLastStatus && y.code === CODE_CALENDAR_AWARD.PREMIO_GANADO) ? 'success_border' : (auxDataCalendar.some(y => y.isLastStatus && y.code === CODE_CALENDAR_AWARD.CALIFICADO) ? 'info_border2' : (auxDataCalendar.some(y => y.isLastStatus && y.code === CODE_CALENDAR_AWARD.NO_LOGRADO) ? 'danger_border' : ""))),
        auxLevelTitle: auxGenesis ? `Nivel ${x.levelAwardProduct || ''}` : (x.awardType === 'bi-campaign' ? `Bicampañal N${x.levelAwardProduct || ''}` : `Unicampañal N${x.levelAwardProduct || ''}`),
        awardCalendar: auxDataCalendar,
        auxCalendarJ6: auxGenesis ? [{ code: 'C', message: `${valNumCamp}: Calificado`, isBold: true, isCampCurrent: true, isLastStatus: true, auxCampName: valNumCamp }] : [],
        auxYearCamp: auxYearCamp,
        auxNumCampStr: auxNumCamp,
        auxKeyCampYear: `C${auxNumCamp}_${auxYearCamp}`,
        auxNameCamp: isNaN(Number(auxNumCamp)) ? "" : `C${Number(auxNumCamp)}`,
        auxNameCurrentCamp: valNumCamp,
        auxLinkImg: this.homeService.getImageProductLink(this.authService.getCountryCode(), auxYearCamp, auxNumCamp, x.productCode),
        auxAmountByNivelFormat: this.utils.formatAmountSimbolDecimal(this.parametersService.getValueLevelAwards(x.levelAwardProduct), { simbol: simbolCurrent, decimal: false }),
        auxShowBadge: this.validateShowBadge(auxDataCalendar),
        auxTypeMsg: this.validateTextAlert(auxDataCalendar),
      }
    });
  }

  buildDataExtraCalendar(data: IAwardsCalendar[], valNumCamp: string): IAwardsCalendar[] {
    const auxLabel = this.translateService.instant('home.bubbles.ganamas.label');
    const auxLabelMay = this.translateService.instant('home.bubbles.ganamas.labelMay');
    const auxData = data.map(item => {
      const auxNameCampMsg = item.message.split(':');
      return { ...item, message: this.getMessageCalendar(item.message, item.code, auxLabel, auxLabelMay), isCampCurrent: auxNameCampMsg[0] ? auxNameCampMsg[0] === valNumCamp : false, auxCampName: auxNameCampMsg[0] ? auxNameCampMsg[0] : "" }
    });

    let indexActual = -1;
    const indexCampCurrent = auxData.findIndex(item => item.auxCampName === valNumCamp);
    if (indexCampCurrent !== -1) {
      const esGuion = auxData[indexCampCurrent].code === CODE_CALENDAR_AWARD.GUION;
      indexActual = esGuion ? indexCampCurrent - 1 : indexCampCurrent;
    } else {
      indexActual = [...auxData].map((item, index) => ({ item, index })).reverse().find(x => x.item.code !== CODE_CALENDAR_AWARD.GUION)?.index ?? -1;
    }

    const auxData2 = auxData.map((item, index) => ({ ...item, isLastStatus: index === indexActual }));

    return auxData2.map(y => {
      return { ...y, isBold: y.auxCampName === valNumCamp && y.isLastStatus }
    })
  }

  getMessageCalendar(inMessage: string, inCodeCalendar: CodeCalendarAward, auxLabel: string, auxLabelMay: string): string {
    const aux = inMessage.split(':')?.[0] || "";
    switch (inCodeCalendar) {
      case CODE_CALENDAR_AWARD.CALIFICADO: return `${aux}: Calificado`;
      case CODE_CALENDAR_AWARD.NO_LOGRADO: return `${aux}: No logrado`;
      case CODE_CALENDAR_AWARD.PREMIO_GANADO: return `${aux}: ${auxLabelMay} ganado`;
      case CODE_CALENDAR_AWARD.SEGUIR_CALIFICANDO: return `${aux}: Seguir calificando`;
      case CODE_CALENDAR_AWARD.ENTREGA_PREMIO: return `${aux}: Entrega de ${auxLabel}`;
      case CODE_CALENDAR_AWARD.GUION: return `${aux}: -`;
      default: return "";
    }
  }

  validateShowBadge(awardCal: IAwardsCalendar[]): boolean {
    if (awardCal?.some(x => x.isCampCurrent && this.CODE_CALENDAR_PENDING.has(x.code))) return false;
    return true;
  }

  validateTextAlert(awardCal: IAwardsCalendar[]): TypeMsgAward | null {
    const auxCodeCalenCurrent = awardCal?.find(x => x.isCampCurrent)?.code || "";
    if (auxCodeCalenCurrent === CODE_CALENDAR_AWARD.CALIFICADO) return TYPE_MSG_AWARD.QUALIFIED;
    if (auxCodeCalenCurrent === CODE_CALENDAR_AWARD.ENTREGA_PREMIO) return TYPE_MSG_AWARD.PENDING;
    if (auxCodeCalenCurrent === CODE_CALENDAR_AWARD.SEGUIR_CALIFICANDO) return TYPE_MSG_AWARD.PENDING_AMOUNT;
    if (auxCodeCalenCurrent === CODE_CALENDAR_AWARD.PREMIO_GANADO) return TYPE_MSG_AWARD.WON;
    return null;
  }

  buildAwardsCarouselData(awards: IAwardsDataExtra[], isCurrentCamp: boolean): IAwardsDataExtra[] {
    if (isCurrentCamp) return awards;
    const auxPendientes = awards.filter(x => x.awardCalendar?.some(y => y.isCampCurrent && this.CODE_CALENDAR_PENDING.has(y.code)));
    const auxNotPendientes = awards.filter(x => !x.awardCalendar?.some(y => y.isCampCurrent && this.CODE_CALENDAR_PENDING.has(y.code)));
    return [
      ...auxPendientes,
      ...auxNotPendientes.filter(x => x.awardCalendar?.some(y => y.isLastStatus && y.code === CODE_CALENDAR_AWARD.CALIFICADO)),
      ...auxNotPendientes.filter(x => x.awardCalendar?.some(y => y.isLastStatus && y.code === CODE_CALENDAR_AWARD.PREMIO_GANADO)),
      ...auxNotPendientes.filter(x => x.awardCalendar?.some(y => y.isLastStatus && y.code === CODE_CALENDAR_AWARD.NO_LOGRADO))
    ];
  }

  buildAwardsBubbleData(dataAwardCarousel: IAwardsDataExtra[], awardsSelectedUn: IAwardsDataExtra[], awardsSelectedBi: IAwardsDataExtra[]) {
    if (!dataAwardCarousel.length) return [];
    if (dataAwardCarousel[0].auxIsJ6) {
      return [];
    } else {
      return [
        { show: !!awardsSelectedUn.length, title: "Unicampañal:", awards: this.buildAwardsGroup(awardsSelectedUn, false) },
        { show: !!awardsSelectedBi.length, title: "Bicampañal:", awards: this.buildAwardsGroup(awardsSelectedBi, false) }
      ];
    }
  }

  private buildAwardsGroup(list: IAwardsDataExtra[], isJ6: boolean) {
    const checkStatus = (x: IAwardsDataExtra, code: CodeCalendarAward) => {
      const calendar = isJ6 ? x.auxCalendarJ6 : x.awardCalendar;
      return calendar?.some(y => y.isLastStatus && y.code === code);
    };

    const checkPending = (x: IAwardsDataExtra) => {
      const calendar = isJ6 ? x.auxCalendarJ6 : x.awardCalendar;
      return calendar?.some(y => y.isLastStatus && this.CODE_CALENDAR_PENDING.has(y.code));
    };

    const createGroup = (filterFn: (x: IAwardsDataExtra) => boolean | undefined, status: string, badge: string) => {
      const filtered = list.filter(filterFn);
      return { list: filtered, plural: filtered.length > 1 ? "s" : "", status, badge };
    };

    return [
      createGroup(x => checkStatus(x, CODE_CALENDAR_AWARD.PREMIO_GANADO), "Ganado", "success_border"),
      createGroup(x => checkStatus(x, CODE_CALENDAR_AWARD.CALIFICADO), "Calificado", "info_border2"),
      createGroup(x => checkStatus(x, CODE_CALENDAR_AWARD.NO_LOGRADO), "No logrado", "danger_border"),
      createGroup(x => checkPending(x), "", "")
    ];
  }

  getAlertMessage(isCurrentCamp: boolean, hasSelectedAwards: boolean, showAlertSemana: boolean, awardsNotSelectedAndPending: IAwardsDataExtra[], currencySymbol: string): string {
    if (!isCurrentCamp) return "";
    if (hasSelectedAwards) return "";

    if (awardsNotSelectedAndPending.length) {
      if (awardsNotSelectedAndPending.length === 1) {
        const award = awardsNotSelectedAndPending[0];
        if (showAlertSemana) {
          if (award.awardCalendar?.find(x => x.isCampCurrent && x.code === CODE_CALENDAR_AWARD.ENTREGA_PREMIO)) {
            return this.translateService.instant('home.bubbles.ganamas.alertsCard.salesPersonalLost');
          }
          if (award.awardCalendar?.find(x => x.isCampCurrent && x.code === CODE_CALENDAR_AWARD.SEGUIR_CALIFICANDO)) {
            const auxAmountLevel = this.parametersService.getValueLevelAwards(award.levelAwardProduct);
            return this.translateService.instant('home.bubbles.ganamas.alertsCard.salesPersonalQualifiedAmount', { amount: this.utils.formatAmountSimbolDecimal(auxAmountLevel, { simbol: currencySymbol, decimal: false }) });
          }
        } else {
          return this.translateService.instant('home.bubbles.ganamas.alertsCard.salesPersonalWon', { camp: award.auxNameCamp });
        }
      } else {
        if (showAlertSemana) {
          let auxWithSeguirCalif = awardsNotSelectedAndPending.filter(x => x.awardCalendar?.some(y => y.isCampCurrent && y.code === CODE_CALENDAR_AWARD.SEGUIR_CALIFICANDO));

          if (auxWithSeguirCalif.length) {
            const auxLevels = auxWithSeguirCalif.map(x => x.levelAwardProduct);
            const mayorLevel = Math.max(...auxLevels.map(Number));
            const auxAmountLevel = this.parametersService.getValueLevelAwards(mayorLevel);
            return this.translateService.instant('home.bubbles.ganamas.alertsCard.salesPersonalQualifiedAmountPl', { amount: this.utils.formatAmountSimbolDecimal(auxAmountLevel, { simbol: currencySymbol, decimal: false }) });
          } else {
            return this.translateService.instant('home.bubbles.ganamas.alertsCard.salesPersonalLostPl');
          }
        } else {
          const auxListNameCamp = [...new Set(awardsNotSelectedAndPending.map(x => x.auxNameCamp))].join(" y ");
          return this.translateService.instant('home.bubbles.ganamas.alertsCard.salesPersonalWonPl', { num: awardsNotSelectedAndPending.length, camp: auxListNameCamp });
        }
      }
    } else {
      return this.translateService.instant('home.bubbles.ganamas.alertsCard.salesPersonalQualified');
    }
    return "";
  }

  getDataMock(): IAwards[] {
    return [
      // {
      //   "campaign": "202603", "awardType": "campaign", "status": "qualified", "levelAwardProduct": "1", "productDescription": "Set Pigment Control Antimanchas",
      //   "awardCalendar": [],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
      // {
      //   "campaign": "202603", "awardType": "campaign", "status": "qualified", "levelAwardProduct": "1", "productDescription": "Set Pigment Control Antimanchas",
      //   "awardCalendar": [],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
      // {
      //   "campaign": "202602", "awardType": "campaign", "status": "qualified", "levelAwardProduct": "1", "productDescription": "Set Pigment Control Antimanchas",
      //   "awardCalendar": [
      //     { code: "C", message: "C2: Calificado" },
      //     { code: "EDP", message: "C3: Entrega de premio" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
      // {
      //   "campaign": "202602", "awardType": "bi-campaign", "status": "qualified", "levelAwardProduct": "2", "productDescription": "Maleta Carry On Mocca",
      //   "awardCalendar": [
      //     { code: "C", message: "C2: Calificado" },
      //     { code: "SC", message: "C3: Seguir calificando" },
      //     { code: "EDP", message: "C4: Entrega de premio" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
      // {
      //   "campaign": "202602", "awardType": "bi-campaign", "status": "qualified", "levelAwardProduct": "3", "productDescription": "Maleta De Bodega 20 Kg Mocca",
      //   "awardCalendar": [
      //     { code: "C", message: "C2: Calificado" },
      //     { code: "SC", message: "C3: Seguir calificando" },
      //     { code: "EDP", message: "C4: Entrega de premio" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },


      // {
      //   "campaign": "202601", "awardType": "campaign", "status": "won", "levelAwardProduct": "1", "productDescription": "Set Pigment Control Antimanchas",
      //   "awardCalendar": [
      //     { code: "C", message: "C1: Calificado" },
      //     { code: "PG", message: "C2: Premio ganado" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
      // {
      //   "campaign": "202601", "awardType": "campaign", "status": "qualified", "levelAwardProduct": "1", "productDescription": "Set Pigment Control Antimanchas",
      //   "awardCalendar": [
      //     { code: "C", message: "C1: Calificado" },
      //     { code: "EDP", message: "C2: Entrega de premio" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
      // {
      //   "campaign": "202601", "awardType": "campaign", "status": "qualified", "levelAwardProduct": "1", "productDescription": "Set Pigment Control Antimanchas",
      //   "awardCalendar": [
      //     { code: "C", message: "C1: Calificado" },
      //     { code: "EDP", message: "C2: Entrega de premio" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
      // {
      //   "campaign": "202601", "awardType": "campaign", "status": "qualified", "levelAwardProduct": "1", "productDescription": "Set Pigment Control Antimanchas",
      //   "awardCalendar": [
      //     { code: "C", message: "C1: Calificado" },
      //     { code: "EDP", message: "C2: Entrega de premio" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
      // {
      //   "campaign": "202601", "awardType": "bi-campaign", "status": "qualified", "levelAwardProduct": "2", "productDescription": "Maleta Carry On Mocca",
      //   "awardCalendar": [
      //     { code: "C", message: "C1: Calificado" },
      //     { code: "C", message: "C2: Calificado" },
      //     { code: "EDP", message: "C3: Entrega de premio" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
      // {
      //   "campaign": "202601", "awardType": "bi-campaign", "status": "not-qualified", "levelAwardProduct": "3", "productDescription": "Maleta Carry On Mocca",
      //   "awardCalendar": [
      //     { code: "C", message: "C1: Calificado" },
      //     { code: "SC", message: "C2: Seguir calificando" },
      //     { code: "EDP", message: "C3: Entrega de premio" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
      // {
      //   "campaign": "202601", "awardType": "bi-campaign", "status": "qualified", "levelAwardProduct": "1", "productDescription": "Maleta Carry On Mocca",
      //   "awardCalendar": [
      //     { code: "C", message: "C1: Calificado" },
      //     { code: "SC", message: "C2: Seguir calificando" },
      //     { code: "EDP", message: "C3: Entrega de premio" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },


      // {
      //   "campaign": "202513", "awardType": "bi-campaign", "status": "won", "levelAwardProduct": "4", "productDescription": "Maleta Carry On Mocca",
      //   "awardCalendar": [
      //     { code: "C", message: "C13: Calificado" },
      //     { code: "C", message: "C1: Calificado" },
      //     { code: "PG", message: "C2: Premio ganado" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
      // {
      //   "campaign": "202513", "awardType": "bi-campaign", "status": "qualified", "levelAwardProduct": "4", "productDescription": "Maleta Carry On Mocca",
      //   "awardCalendar": [
      //     { code: "C", message: "C13: Calificado" },
      //     { code: "C", message: "C1: Calificado" },
      //     { code: "EDP", message: "C2: Entrega de premio" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
      // {
      //   "campaign": "202513", "awardType": "bi-campaign", "status": "not-qualified", "levelAwardProduct": "4", "productDescription": "Maleta Carry On Mocca",
      //   "awardCalendar": [
      //     { code: "C", message: "C13: Calificado" },
      //     { code: "NL", message: "C1: No logrado" },
      //     { code: "-", message: "C2: -" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
      // {
      //   "campaign": "202513", "awardType": "bi-campaign", "status": "qualified", "levelAwardProduct": "4", "productDescription": "Maleta Carry On Mocca",
      //   "awardCalendar": [
      //     { code: "C", message: "C13: Calificado" },
      //     { code: "C", message: "C1: Calificado" },
      //     { code: "EDP", message: "C2: Entrega de premio" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
      // {
      //   "campaign": "202513", "awardType": "campaign", "status": "qualified", "levelAwardProduct": "1", "productDescription": "Set Pigment Control Antimanchas",
      //   "awardCalendar": [
      //     { code: "C", message: "C13: Calificado" },
      //     { code: "NL", message: "C1: No logrado" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
      // {
      //   "campaign": "202513", "awardType": "campaign", "status": "won", "levelAwardProduct": "1", "productDescription": "Set Pigment Control Antimanchas",
      //   "awardCalendar": [
      //     { code: "C", message: "C13: Calificado" },
      //     { code: "PG", message: "C1: Premio Ganado" },
      //   ],
      //   "productCode": "93556", "flagCampaign": "previous", "qualifyingCampaignNumber": 1, "notAccumulative": false,
      // },
    ];
  }
}
