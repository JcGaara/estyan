import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'app-premios-ganamas-modal',
    templateUrl: './premios-ganamas-modal.component.html',
    styleUrls: ['./premios-ganamas-modal.component.scss'],
    standalone: false
})
export class PremiosGanamasModalComponent implements OnInit {

   _initialized = false;
   @Input() campaign: string = "";

  constructor(
    public activeModal: NgbActiveModal,
  ) {}

  ngOnInit(): void {

    
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this._initialized = true;
    },400);
  }

}