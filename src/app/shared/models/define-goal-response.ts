export interface GoalResponse {
  id: string | null;
  retained: number;
  reactivated: number;
  firstOrders: number;
  averageRetailSale: number;
  projectedSale: number;
  estimatedProfit: number;
  actives: number;
  dreamGoal: number;
  quadrantFirstOrders: number;
  quadrantBonus: number;
  quadrantBonusExtra: number;
  quadrantGoal: number;
  campaignGoal: number;
  defRetained: number;
  defReactivated: number;
  defFirstOrders: number;
  defAverageRetailSale: number;
  isProjectionEditable: boolean;
  showDreamGoalAlert: boolean;
  showPersonalSaleAlert: boolean;
  showBonoAlert: boolean;
  goalReachedFileName: string;
  goalReachedUUID: string | null;
  goalReached: boolean;
  projectionUpdateDate: Date | null;
  modalViewDate: Date | null;
  showModalProjectionHome: boolean;
  auxCodeCamp?: string;
  auxFlagCampaign?: string;
}

export interface GoalSaveRequest extends GoalResponse {
  countryCode: string;
  consultantCode: string;
  yearNumber: number;
  campaignNumber: string;
  dreamGoal: number;
  mainStart: number;
  sales: number;
}

export interface GoalReachedSaveRequest {
  id: string;
  countryCode: string;
  consultantCode: string;
  yearNumber: number;
  campaignNumber: string;
  goalReached: boolean;
  imgGoalReached: Blob;
}

export interface GoalReachedSaveResponse {
  id: number;
  fileName: string;
  goalReachedUUID: string;
}