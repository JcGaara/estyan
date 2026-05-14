import { AfterViewInit, Component, Input, OnInit } from "@angular/core";
import { CommonUtils } from "src/app/shared/utils/common-utils";

@Component({
    selector: 'app-material-campanhal-card-incorporate',
    templateUrl: './material-campanhal-card-incorporate.component.html',
    styleUrls: ['./material-campanhal-card-incorporate.component.scss'],
    standalone: false
})  
export class MaterialCampanhalCardIncorporateComponent implements OnInit, AfterViewInit {
    
    @Input() linkIncorporate: string = "";
    constructor() {}

    ngOnInit(): void {
    }
    
    ngAfterViewInit(): void {
    }


    openExternal($event:Event){    
        let link = document.createElement('a');
        CommonUtils.handleClickRedirect(link, this.linkIncorporate);
    }
    
}
