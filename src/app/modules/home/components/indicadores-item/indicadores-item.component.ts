


import { Component, Input } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DataLayerService } from 'src/app/shared/services/data-layer.service';
@Component({
    selector: 'app-indicadores-item',
    templateUrl: './indicadores-item.component.html',
    styleUrls: ['./indicadores-item.component.scss'],
    standalone: false
})
export class IndicadoresItemComponent {
    
    @Input() isMobile: boolean = false;
    @Input() icon: string = '';
    @Input() title: string = '';
    @Input() value: string = '';
    @Input() url: string = '';
    @Input() alert: boolean = false;
    @Input() isNew: boolean = false;
    @Input() isEmployee: boolean = false;

    constructor(
        public translateService: TranslateService,
         private dataLayerService:DataLayerService
    ) { }

    openUrl(url: string, title:string) {
    if(!this.isEmployee){
        this.dataLayerService.logEvent("event_click_quicklinks_indicadores", title, "/inicio");
        const currentDomain = window.location.origin;
        let urlCurrentCampaign = `${currentDomain}/#/mi-campanha-actual`;
        let urlRedirect = urlCurrentCampaign + url;

        if (url.startsWith('#')) {
            window.location.href = urlRedirect;
        }
        else if (url.startsWith('http')) {
            window.open(url, '_blank');
        }else {
            window.location.href = urlCurrentCampaign;
        }
    }

    }

}