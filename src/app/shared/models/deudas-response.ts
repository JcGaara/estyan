export interface DeudaResponse {
    code: string;
    currencyCode: string;
    currencySymbol: string;
    totalDebt: number;
    debts?: Debt[];
    totalDebtGp: number;
    capitalGp: number;
    interestExpensesGp: number;
    debtCountConsultant: number;
}

export interface Debt {
    personalDebt: number;
    personalCapital: number;
    personalInterestExpenses: number;
    payments?: Payment[];
    personalDebtCode: number;
    debtEnd: string;
    debtStartPeriod: number;
    originalAmount: number;
}

export interface Payment {
    totalPayment: number;
    personalDebtCode: number;
    paymentsDebts?: PaymentsDebt[];
}

export interface PaymentsDebt {
    campaign: number;
    flagPayment: boolean;
    paymentAmount: number;
    expiration?: string | string;
}