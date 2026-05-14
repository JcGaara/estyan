import { CardResponseDto } from "./card-response-dto";
import { SaludoResponseDto } from "./saludo-response-dto";

export interface HomeResponseDto {
    saludo: SaludoResponseDto;
    cards: CardResponseDto;
    kpi: any[];
}