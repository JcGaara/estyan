import { DecimalPipe } from "@angular/common";
import { IGrupoPersonaDetalle } from "./grupo-personal-detalle";
import { DateHandling } from "../utils/date-handling";
import { LocalStorageService } from "../services/local-storage.service";
import { StorageKeys } from "../utils/Constantes";

export class GrupoPersonaDetalleDto implements IGrupoPersonaDetalle {

    code: string;
    rangePlacement: number;
    pv: number;
    gv: number;
    lastPV: number;
    lastGV: number;
    currencyCode: string;
    currencySymbol: string;
    inactiveCampCnt: number;
    repeatGrpCnt: number;
    reactiveGrpCnt: number;
    ppedGrpCnt: number;
    totalDebt: number;
    debtEnd: string;
    isLateDebt: boolean;
    im: number;
    minimumToPayForControlledIM: number;
    lateDebtorsCnt: number;
    lastCampaign: number;
    totalDebtGp: number;

    /* */
    pvDiffLastPvMessage: string = '';
    totalDebtAmount: string = '';
    totalDebtMessage: string = '';

    pvDiffLastPvMessageGroupSales: string = '';
    totalActivesConsultants: number = 0;

    imPercent:number = 0;
    imControlledFormatted: string = '';
    totalDebtAmountGp: string = '';
    abreviateLastCampaign: string = '';
    diffcurrentPvFormatted: string = '';
    diffcurrentGvFormatted: string = '';

    sponsorCode= "";
    sponsorPlacement= 0
    sponsorName= "";
    sponsorMobile= ""

    constructor(data: IGrupoPersonaDetalle,
        private decimalPipe: DecimalPipe,
    ) {
        this.code = data.code;
        this.rangePlacement = data.rangePlacement;
        this.pv = data.pv;
        this.gv = data.gv;
        this.lastPV = data.lastPV;
        this.lastGV = data.lastGV;
        this.currencyCode = data.currencyCode;
        this.currencySymbol = data.currencySymbol;
        this.inactiveCampCnt = data.inactiveCampCnt;
        this.repeatGrpCnt = data.repeatGrpCnt;
        this.reactiveGrpCnt = data.reactiveGrpCnt;
        this.ppedGrpCnt = data.ppedGrpCnt;
        this.totalDebt = data.totalDebt;
        this.debtEnd = data.debtEnd;
        this.isLateDebt = data.isLateDebt;
        this.im = data.im;
        this.minimumToPayForControlledIM = data.minimumToPayForControlledIM;
        this.lateDebtorsCnt = data.lateDebtorsCnt;
        this.lastCampaign = data.lastCampaign;
        this.totalDebtGp = data.totalDebtGp;

        const lastCampaignStr = `${data.lastCampaign}`;
        this.abreviateLastCampaign = `C${lastCampaignStr.substring(lastCampaignStr.length - 2, lastCampaignStr.length)}`;

        this.diffcurrentPvFormatted = this.getdiffcurrentPvFormatted();
        this.diffcurrentGvFormatted = this.getdiffcurrentGvFormatted();

        this.pvDiffLastPvMessage = this.getDiffLastPvMessage(this.pv, this.lastPV);
        this.totalDebtAmount = this.getTotalDebtAmount(this.totalDebt);
        this.totalDebtAmountGp = this.getTotalDebtAmount(this.totalDebtGp);
        this.totalDebtMessage = this.getTotalDebtMessage();

        this.pvDiffLastPvMessageGroupSales = this.getDiffLastPvMessage(this.gv, this.lastGV)
        this.totalActivesConsultants = this.ppedGrpCnt + this.repeatGrpCnt + this.reactiveGrpCnt;

        this.imPercent = this.im * 100;
        this.imControlledFormatted = this.getIMControlledFormatted();

        this.sponsorCode= data.sponsorCode;
        this.sponsorPlacement= data.sponsorPlacement;
        this.sponsorName= data.sponsorName ? data.sponsorName: "";
        this.sponsorMobile= data.sponsorMobile
        
    }

    
    public getDiffLastPvMessage(pv: number, lastPv: number): string {
        const currentPvRounded = Math.round(pv);
        const lastPvRounded = Math.round(lastPv);

        if (currentPvRounded == 0) {
            return 'grupoPersonal.detail.DiffLastPvMessage.NoSales';
        } else {
            if (currentPvRounded > lastPvRounded) {
                return 'grupoPersonal.detail.DiffLastPvMessage.currentPvMajorLastPv'
            }
            else if (currentPvRounded == lastPvRounded) {
                return 'grupoPersonal.detail.DiffLastPvMessage.currentPvEqualsLastPv';
            }
            else if (currentPvRounded < lastPvRounded) {
                return 'grupoPersonal.detail.DiffLastPvMessage.currentPvMinorLastPv';
            }
        }
        return '';
    }

    getTotalDebtAmount(totalDebt:number): any {
        if (totalDebt == null || totalDebt === 0) {
            return `Sin deuda`;
        }
        return `${this.currencySymbol} ${this.decimalPipe.transform(totalDebt, '1.2-2',this.getLocaleID())}`
    }

    getTotalDebtMessage(): string {
        if (this.totalDebt == null || !this.totalDebt) {
            return ``;
        }

        let today = new Date();
        today.setHours(0,0,0,0);
        let days = DateHandling.getDiffDays(today, new Date(this.debtEnd));

        return `${days < 0 ? 'Venció hace' : 'Vence en'} ${Math.abs(days)} días`;
    }

    getIMControlledFormatted() :string {
        return `${this.currencySymbol} ${this.decimalPipe.transform(this.minimumToPayForControlledIM, '1.1-1',this.getLocaleID())}`
    }

    getdiffcurrentPvFormatted() : string {
        const currentPvRounded = Math.round(this.pv);
        const lastPvRounded = Math.round(this.lastPV);

        const diffActualPvToLastPv = Math.abs(currentPvRounded - lastPvRounded);
        return `${this.currencySymbol} ${this.decimalPipe.transform(diffActualPvToLastPv, '1.0-0',this.getLocaleID())}`
    }

    getdiffcurrentGvFormatted() : string {
        const currentPvRounded = Math.round(this.gv);
        const lastPvRounded = Math.round(this.lastGV);

        const diffActualPvToLastPv = Math.abs(currentPvRounded - lastPvRounded);
        return `${this.currencySymbol} ${this.decimalPipe.transform(diffActualPvToLastPv, '1.0-0',this.getLocaleID())}`
    }

    getLocaleID(){

        const countryCode = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE) || "";
        return 'es-'+countryCode.toUpperCase();
  } 

}