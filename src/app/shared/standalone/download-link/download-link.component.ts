import { Component, input, output } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-download-link',
  imports: [IconComponent],
  templateUrl: './download-link.component.html',
  styleUrl: './download-link.component.scss',
  standalone: true
})
export class DownloadLinkComponent {
  inLabel = input<string>("");
  onDownload = output<void>();
}
