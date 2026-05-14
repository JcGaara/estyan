import { Component, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'app-modal-confirm-country',
    templateUrl: './modal-confirm-country.html',
    styleUrls: ['./modal-confirm-country.scss'],
    standalone: false
})
export class ModalConfirmCountryComponent {
  cargos: any[] = [];
  @Input() countryName!: string;
  constructor(public activeModal: NgbActiveModal
  ) {
  }

  ngOnInit(){
  }

  goLoginIAM($event:Event): void {
    $event.preventDefault();
    this.activeModal.dismiss();
    window.location.href = window.location.origin + '/#id';
  }

  closeModal($event:Event): void {
    $event.preventDefault();
    this.activeModal.dismiss();
  }
}  