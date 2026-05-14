import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { GrupoPersonalService } from '../../services/grupo-personal.service';
import { Filtervalue } from '../../types/filter-type';

@Component({
    selector: 'app-filtros',
    templateUrl: './filtros.component.html',
    styleUrls: ['./filtros.component.scss'],
    standalone: false
})
export class FiltrosComponent implements OnInit {

  visible: boolean = true;
  @Output() close: EventEmitter<any> = new EventEmitter();

  constructor(public personalGroupService: GrupoPersonalService, 
    public dataLayerService: DataLayerService,
    public parametersService: ParametersService
  ) { }

  ngOnInit(): void {
   
    let discounts: Filtervalue[] = this.parametersService.parameters.filter((x: any) => x.group == 'DISCOUNT')
      .map((x: any) => ({
        text: `${x.key}%`,
        value: x.value,
        selected: false
      } as Filtervalue));

    this.personalGroupService.filtersAux.discountscale = discounts;
    this.personalGroupService.filters.discountscale = discounts;
  }

  closeFilter(){
    this.close.emit(null);
  }

  selectStatus(index:any,$event:any){
   $event.preventDefault();
    this.personalGroupService.filtersAux.status[index].selected=!this.personalGroupService.filtersAux.status[index].selected;
  }

  selectactivity(index:any,$event:any){
    $event.preventDefault();
     this.personalGroupService.filtersAux.activity[index].selected=!this.personalGroupService.filtersAux.activity[index].selected;
   }

   selectdebts(index:any,$event:any){
    $event.preventDefault();
     this.personalGroupService.filtersAux.debts[index].selected=!this.personalGroupService.filtersAux.debts[index].selected;
   }

   selectsales(index:any,$event:any){
    $event.preventDefault();
     this.personalGroupService.filtersAux.sales[index].selected=!this.personalGroupService.filtersAux.sales[index].selected;
   }
   

   selectcampaign(index:any,$event:any){
    $event.preventDefault();
     this.personalGroupService.filtersAux.campaign[index].selected=!this.personalGroupService.filtersAux.campaign[index].selected;
   }

   selectGanaMas(index:any,$event:any){
    $event.preventDefault();
     this.personalGroupService.filtersAux.ganaMas[index].selected=!this.personalGroupService.filtersAux.ganaMas[index].selected;
   }
  

   selectdiscountscale(index:any,$event:any){
    $event.preventDefault();
     this.personalGroupService.filtersAux.discountscale[index].selected=!this.personalGroupService.filtersAux.discountscale[index].selected;
   }

   selectinactivecampaigns(index:any,$event:any){
    $event.preventDefault();
     this.personalGroupService.filtersAux.inactivecampaigns[index].selected=!this.personalGroupService.filtersAux.inactivecampaigns[index].selected;
   }

   clearFilters($event:any){
    $event.preventDefault();
    this.personalGroupService.clearFilters();
    this.personalGroupService.syncFiltersToAux()
    this.personalGroupService.applyFilters();

    this.close.emit();
   }

   applyFilters($event:any){
    
      $event.preventDefault();

      this.personalGroupService.syncFilters()
      this.dataLayerService.logEventFilter("event_click_filtros","aplicar_filtros","/grupo_personal", this.personalGroupService.getSelectedFilters() );
      this.personalGroupService.applyFilters();
      this.personalGroupService.applySorting();

      this.close.emit();
   }

}
