import { Component, Input } from "@angular/core";
import { HomeService } from "src/app/modules/home/home.service";
import { CardTypes } from "src/app/shared/utils/Constantes";

@Component({
    selector: 'app-search-field-cards',
    templateUrl: './search-field-cards.component.html',
    styleUrls: ['./search-field-cards.component.scss'],
    standalone: false
})
export class SearchFieldCardsComponent {
  @Input() cardType!: CardTypes;

  constructor(
    public homeService: HomeService    
  ) {}

  search() {
    this.homeService.applyFilters(this.cardType);
  }
}