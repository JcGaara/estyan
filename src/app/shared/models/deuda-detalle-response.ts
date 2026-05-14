export interface DeudaDetalleResponse {
    capital: number | null;
    interestExpenses: number | null;
    payments?: Payment[];
}

export interface Payment {
    paymentRegisterDate: string | Date;
    paymentAmountOriginal: number | null;
    applicationPaymentAmount: number | null;
    flgCancelDebt: boolean | null;
}