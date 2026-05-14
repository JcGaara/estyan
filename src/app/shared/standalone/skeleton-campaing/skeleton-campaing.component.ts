import { Component, input } from '@angular/core';
type typeCard = "tabs" | "ventas" | "activas" | "ganamas" | "cuadrante" | "morosidad" | "deuda" | "credito" | "ganancia" | "productiva" | "all" | "none";
@Component({
  selector: 'ynb-skeleton-campaing',
  imports: [],
  templateUrl: './skeleton-campaing.component.html',
  styleUrl: './skeleton-campaing.component.scss',
  standalone: true
})
export class SkeletonCampaingComponent {
  type = input<typeCard>('none');
  viewCamp = input<boolean>(true);
}
