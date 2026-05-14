export interface ICampaingKey {
  displayName: string;
  key: string;
  flagCampaign: CampaingFlag;
}

export const CAMPAING_FLAG = {
  CURRENT: 'current',
  PREVIOUS: 'previous',
  PREVIOUS_PREVIOUS: 'previous_previous',
} as const;

export type CampaingFlag = typeof CAMPAING_FLAG[keyof typeof CAMPAING_FLAG];