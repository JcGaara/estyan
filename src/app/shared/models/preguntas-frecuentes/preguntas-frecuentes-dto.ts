import { PreguntasDto } from "./preguntas-dto";

export class PreguntasFrecuentesDto {
    section: string;
    questions: PreguntasDto[];
    constructor(){
        this.section = "";
        this.questions = [];
    }
}