import { ParticipanteCampaign } from "./participante-campaing.interfaces";
import { ParticipanteWinningStartupPrize } from "./participante-winning-startup-prize.interfaces";

export interface Participante {
	code: string;
	name: string;	
	firstName: string;
	lastName: string;
	favoriteName: string;
	finalName: string;
	firstNameLast:string;
	gender: string;
	profitAmount: number;
	messageCode: string;
	campaigns: ParticipanteCampaign[];
	winningStartupPrize: ParticipanteWinningStartupPrize;
	nextPaymentDateYear: string;
	nextPaymentDateCampaign: string;
	nextPaymentDateWeek: string;
	incoporateDate: string;
	incorporateYear: string;
	incorporateCampaign: string;
	incorporateWeek: string;
	firstOrderDate: string;
	firstOrderYear: string;
	firstOrderCampaign: string;
	firstOrderWeek: string;
	currencyCode: string;
    currencySymbol: string;
	paidCampaign: string;
}