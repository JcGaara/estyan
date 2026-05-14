export interface CurrentCampaign {
    campaign: number;
    campaignActual: boolean;
    campaignActualWeek: boolean;
    code: string;
    endDateCampaign: string;
    endDateWeek: string;
    startDateCampaign: string;
    startDateWeek: string;
    weekCampaign: string;
    weekCampaignName: string;
    weekCampaignNumber: number;
    year: number;
    calendar?: Calendar[];
}

export interface Calendar {
    date: Date | null;
    month: number | null;
    day: number | null;
    dayOfWeek: number | null;
    today: boolean | null;
    endCampaign: boolean | null;
    debtDue: boolean | null;
}