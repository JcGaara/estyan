
  export interface Status {
    color: String,
    title: String | null,
    titleCode: String,
    titleRank: number,
    statusTitle: String | null,
    statusTitleCode: String,
    statusTitleRank: Number
  }
  
  export interface PersonalGroupList {
    status: Status,
    code: String,
    codeIdentifier: String,
    name: String,
    firstName: String,
    lastName: String,
    phone: String,
    gender: String,
    birthday: String,
    email: String,
    levelPlacement: number,
    rangePlacement: number,
    pv: number,
    gv: number,
    currencyCode: String,
    currencySymbol: String,
    inactiveCampCnt: number,
    filterDebt: String,
    filterActivity: String,
    filterStatus: String,
    alertType:String,
    profitDiscountScale: number,
    discountScale: number,
    campaignWinningStart: number,

    
  }
  