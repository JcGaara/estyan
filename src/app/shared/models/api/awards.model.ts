export interface IAwards {
  campaign: string;
  productCode: string;
  productDescription: string;
  levelAwardProduct: string;
  flagCampaign: string;
  status: StatusAward;
  awardType: string;
  qualifyingCampaignNumber: number;
  notAccumulative: boolean;
  awardCalendar: IAwardsCalendar[] | null;
}

export interface IAwardsDataExtra extends IAwards {
  auxLevelTitle: string;
  auxYearCamp: string;
  auxNumCampStr: string;
  auxNameCamp: string;
  auxKeyCampYear: string;
  auxStatusCalendarDes: string;
  auxBadgeTheme: string;
  auxIsJ6: boolean;
  auxCalendarJ6: IAwardsCalendar[];
  auxNameCurrentCamp: string;
  auxLinkImg: string;
  auxShowBadge: boolean;
  auxTypeMsg: TypeMsgAward | null;
  auxAmountByNivelFormat: string;
}

export interface IAwardsCalendar {
  code: CodeCalendarAward;
  message: string;
  isBold?: boolean;
  isCampCurrent?: boolean;
  isLastStatus?: boolean;
  auxCampName?: string;
}

export const STATUS_AWARD = {
  QUALIFIED: 'qualified',
  WON: 'won',
  NOT_QUALIFIED: 'not-qualified',
} as const;
export type StatusAward = typeof STATUS_AWARD[keyof typeof STATUS_AWARD];

export const TYPE_AWARD = {
  UN_CAMP: 'campaign',
  BI_CAMP: 'bi-campaign',
} as const;
export type TypeAward = typeof TYPE_AWARD[keyof typeof TYPE_AWARD];

export const TYPE_MSG_AWARD = {
  PENDING: 'PENDING',
  PENDING_AMOUNT: 'PENDING_AMOUNT',
  QUALIFIED: 'QUALIFIED',
  WON: 'WON',
} as const;
export type TypeMsgAward = typeof TYPE_MSG_AWARD[keyof typeof TYPE_MSG_AWARD];

export const CODE_CALENDAR_AWARD = {
  CALIFICADO: 'C',
  SEGUIR_CALIFICANDO: 'SC',
  ENTREGA_PREMIO: 'EDP',
  PREMIO_GANADO: 'PG',
  NO_LOGRADO: 'NL',
  GUION: '-',
} as const;
export type CodeCalendarAward = typeof CODE_CALENDAR_AWARD[keyof typeof CODE_CALENDAR_AWARD];
