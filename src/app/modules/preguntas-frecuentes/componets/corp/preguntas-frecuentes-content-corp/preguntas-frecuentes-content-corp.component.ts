import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { PreguntasDto, PreguntasFrecuentesDto } from "src/app/shared/models/preguntas-frecuentes";
import { StorageKeys } from "src/app/shared/utils/Constantes";

@Component({
    selector: 'app-preguntas-frecuentes-content-corp',
    templateUrl: './preguntas-frecuentes-content-corp.component.html',
    styleUrls: ['./preguntas-frecuentes-content-corp.component.scss'],
    standalone: false
})
export class PreguntasFrecuentesContentCorpComponent {
  searchTerm ="";
  preguntasFrec: PreguntasFrecuentesDto[] = [];

  constructor(public translate: TranslateService)
  {
    this.CargarPreguntasFrecuentes();
  }

    search(){
        this.preguntasFrec = this.BusquedaAvanzada();
    }

    CargarPreguntasFrecuentes(){
      this.preguntasFrec =  [];

      this.translate.get(StorageKeys.FAQ_TEXT_I18N_KEY)
      .subscribe((res: any[]) => {
        this.preguntasFrec = res;
      });
    }

  BusquedaAvanzada() :PreguntasFrecuentesDto[]
  {

    this.CargarPreguntasFrecuentes();

    let resultBusqueda: PreguntasFrecuentesDto[] =[];
    let resultPreguntas:PreguntasDto[] =[];

    let pregFrecuentes: PreguntasFrecuentesDto =  new PreguntasFrecuentesDto();

    this.preguntasFrec?.forEach((item:PreguntasFrecuentesDto,index:number) => {

      pregFrecuentes =  new PreguntasFrecuentesDto();
      resultPreguntas = this.BusquedaPregunta(item.questions,index)

      if(resultPreguntas.length>0){
        pregFrecuentes.section = item.section;
        pregFrecuentes.questions = resultPreguntas;
      }else{

        if(item.section.toLocaleLowerCase().includes(this.searchTerm.toLocaleLowerCase()))
          {
            pregFrecuentes.section = item.section;
            resultPreguntas = []
          }
      }

      if(pregFrecuentes.section!="" || pregFrecuentes.questions.length>0)
      {
        resultBusqueda.push(pregFrecuentes)
      }

    });

    return resultBusqueda;
  }

  BusquedaPregunta(preguntas:PreguntasDto[],index:number) : PreguntasDto[]{
    let resultBusquedaPregunta:PreguntasDto[] = [];
    preguntas.forEach((item:PreguntasDto,idx:number) => {
        
      if(item.answer!=""){

      //1.- buscamos las respuestas q tengan el criterio de busqueda
      if(item.question.toLocaleLowerCase().includes(this.searchTerm.toLocaleLowerCase()))
        {
          resultBusquedaPregunta.push(item);
        }

      }

      //2.- buscamos las respuestas q tengan el criterio de busqueda
      if(item.question.toLocaleLowerCase().includes(this.searchTerm.toLocaleLowerCase()))
        {
          //validamos si ya se agrego anteriormente

          if(!resultBusquedaPregunta.find((x:PreguntasDto)=>x.question == item.question))
            {
              resultBusquedaPregunta.push(item);
            }
        }

    });

    
    return resultBusquedaPregunta;
  }
}