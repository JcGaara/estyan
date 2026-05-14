export interface DeudaPagoResponse {
    personal: Personal | null;
    grupal: Grupal | null;
}

export interface Personal {
    currencyCode: string;
    currencySymbol: string;
    totalDebt?: number | null;
    debts?: PersonalDetalle[];
}

export interface PersonalDetalle {
    personalDebtCode: string;
    typeRecord: string;
    orderTypeCode: string | null;
    orderTypeDescription: string | null;
    personalDebt?: number | null;
    debtEnd?: number | null;
    debtEndDate?: Date | null;
    totalPayment?: number | null;
    paymentRegisterDate?: string | null;
    flgCancelDebt?: boolean | null;
    salesOrderCode: string | null;
    salesOrderCreationDate?: string | null;
    salesOrderCampaign: string | null;
    personalDebtOriginalAmount?: number | null;
    currencyCode: string;
    currencySymbol: string;
    // Propiedades adicionales para compatibilidad futura
    [key: string]: any;
}

export interface Grupal {
    currencyCode: string;
    currencySymbol: string;
    totalDebtGp?: number | null;
    capitalGp?: number | null;
    interestExpensesGp?: number | null;
    debtCountConsultant?: number | null;
    // Propiedades adicionales para compatibilidad futura
    [key: string]: any;
}