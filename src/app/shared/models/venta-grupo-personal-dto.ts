import { DecimalPipe } from "@angular/common";
import { IVentaGrupoPersonal } from "./venta-grupo-personal";

export class VentaGrupoPersonalDto implements IVentaGrupoPersonal {
    rank: number;
    currencySymbol: string;
    mrm: number;
    saleAmount: number;
    familySaleCamp: number;
    saleGroupAmount: number;
    growthGoal: number;
    totalCredit: number;
    campaign: string;

    constructor(data: IVentaGrupoPersonal) {
        this.rank = data.rank;
        this.currencySymbol = data.currencySymbol;
        this.mrm = data.mrm;
        this.saleAmount = data.saleAmount;
        this.saleGroupAmount = data.saleGroupAmount;
        this.familySaleCamp = data.familySaleCamp;
        this.growthGoal = data.growthGoal;
        this.totalCredit = data.totalCredit;
        this.campaign = data.campaign;
    }

}