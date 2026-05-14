export interface CardResponseDto {
    inactiveQty: number;
    debtorsExpireTodayQty: number;
    debtorsExpireWeekQty: number;
    debtorsExpiredCampaignQty: number;
    debtorsExpireCampaignQty: number;
    firstOrdersQty: number;
    inactiveReactivateQty: number;
    inactiveRetainQty: number;
    activeQty: number;
    winningStartQty:number;
    phoenixQty:number;
    celebrationQty:number;
    hasDebtPending:boolean;
    auxCampaignkey?: string;
}