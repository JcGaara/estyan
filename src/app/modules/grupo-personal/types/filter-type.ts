export type Filtervalue = {
    text: string;
    value: string;
    selected: boolean;
}

export type FilterType = {
    name: string;
    status: Filtervalue[];
    activity: Filtervalue[];
    debts: Filtervalue[];
    sales: Filtervalue[];
    ganaMas: Filtervalue[];
    campaign: Filtervalue[];
    discountscale: Filtervalue[];
    inactivecampaigns: Filtervalue[];
}

export type FilterTypeIndexed = {
    [key: string]: Filtervalue[] | string;
};
