import { Component, input, output } from '@angular/core';
import { IBreadCrumd } from '../../models/ui';

@Component({
  selector: 'app-breadcrumb',
  imports: [],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss',
  standalone: true
})
export class BreadcrumbComponent {
  inBread = input<IBreadCrumd[]>([]);
  onUrl = output<number>();
}
