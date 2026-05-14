
export interface DeudaConsultoraResponse {
    salesOrderCode: string;
    salesOrderCreationDate: Date;
    salesOrderCampaign: string;
    orderTypeCode: string;
    orderTypeDescription: string;
    personalDebt: number;
    personalDebtOriginalAmount: number;
    personalInterestExpenses: number;
    personalDebtCode: string;
    debtEnd: Date;
    debtStartPeriod: string;
    originalAmount: number;
}