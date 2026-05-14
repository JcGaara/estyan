import { AfterViewInit, Component, Input, OnInit } from "@angular/core";
import { CommonUtils } from "src/app/shared/utils/common-utils";

@Component({
    selector: 'app-material-campanhal-card-leader',
    templateUrl: './material-campanhal-card-leader.component.html',
    styleUrls: ['./material-campanhal-card-leader.component.scss'],
    standalone: false
})  
export class MaterialCampanhalCardLeaderComponent implements OnInit, AfterViewInit {
    
    @Input() linkLeader: string = "";
    constructor() {}

    ngOnInit(): void {
    }
    
    ngAfterViewInit(): void {
    }


    openExternal($event:Event){    
        let link = document.createElement('a');
        CommonUtils.handleClickRedirect(link, this.linkLeader);
    }
    
}
