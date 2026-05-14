import { Component, EventEmitter, Output } from '@angular/core';
import { GrupoPersonalService } from '../../services/grupo-personal.service';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';

@Component({
    selector: 'app-ordenamiento',
    templateUrl: './ordenamiento.component.html',
    styleUrls: ['./ordenamiento.component.scss'],
    standalone: false
})


export class OrdenamientoComponent {
  visible: boolean = true;
  @Output() close: EventEmitter<any> = new EventEmitter();


  constructor(public personalGroupService: GrupoPersonalService,public dataLayerService: DataLayerService){
    
  }
  
  closeSorting(){
    this.close.emit(null);
  }

  onSort( event:Event,option:number,){
      event.preventDefault();
      let options=document.querySelectorAll(".new-sorting-options > li");
      options.forEach((option)=>{
          option.classList.remove("active");
      }); 
      
      let target:any=event.target ;
      target.parentElement.classList.add("active");
      this.personalGroupService.orderBYAux = option;
    
  }
  
  applySorting($event:any){
    $event.preventDefault();

    this.personalGroupService.orderBY = this.personalGroupService.orderBYAux;
    this.personalGroupService.applySorting();
    this.personalGroupService.showSortingModal=false;
    this.close.emit(null);
    this.dataLayerService.logEvent("event_click_ordenar", "ordenar_lista", "/grupo_personal");
 }


}
