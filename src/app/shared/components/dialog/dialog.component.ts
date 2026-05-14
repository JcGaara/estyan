import { Component, ElementRef, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { dialogConfigmModel } from './model/dialog.model';
import * as bootstrap from 'bootstrap';

@Component({
    selector: 'app-dialog',
    templateUrl: './dialog.component.html',
    styleUrls: ['./dialog.component.scss'],
    standalone: false
})

export class DialogComponent implements OnInit {
  @Output() closedEvent = new EventEmitter<any>();
  @Output() confirmEvent = new EventEmitter<any>();
  @Input()config:dialogConfigmModel={} as dialogConfigmModel;
  @Input() isOpen = false;  
  @ViewChild('dialogConfirm', { static: true }) modalElement!: ElementRef;  
  private modalInstance: bootstrap.Modal | null = null;

  constructor() {
  }

  ngOnInit(): void {
  }

  ngClosedModal(isBackdoor:boolean){
    this.closedEvent.emit({closed:true,isBackdoor})
  }
  
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen'] && this.isOpen) {
      this.openModal();
    }
  }  
  ngOnDestroy(): void {
    if (this.modalInstance) {
      this.modalInstance.hide();
      this.modalInstance = null;
    }
  }
  
  ngConfirm(){
    this.confirmEvent.emit({closed:true});
    this.modalInstance?.hide();
  }
  
  openModal(): void {
    if (!this.modalInstance) {
      this.modalInstance = new bootstrap.Modal(this.modalElement.nativeElement);
    }

    this.modalElement.nativeElement.addEventListener('hidden.bs.modal', () => {
      this.isOpen = false;
      this.ngClosedModal(true);
    });

    this.modalInstance.show();
  }
}
