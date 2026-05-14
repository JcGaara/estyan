import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
@Component({
    selector: 'app-select-place',
    templateUrl: './select-place.component.html',
    styleUrls: ['./select-place.component.scss'],
    standalone: false
})

export class SelectPlaceComponent implements OnInit, AfterViewInit {

  @Input() id = "";
  @Input() labelHTML = ""
  @Input() model = [] as any;
  @Input() controlTarget: FormControl = new FormControl();
  @Input() required = true;
  @Output() changeEvent = new EventEmitter<any>();

  constructor() {

  }
  ngOnInit(): void {
     

    

  }

  ngAfterViewInit() {
    if (this.controlTarget.value) {
      const INPUT_TARGET = document.getElementById(`${this.id}_form`) as any;
      INPUT_TARGET.value = this.controlTarget.value
    }
  }
  public ngChange(event: any) {
    const selectElement = event.currentTarget;
    const selectedOption = selectElement.options[selectElement.selectedIndex];
    const INPUT_TARGET = document.getElementById(`${this.id}_form`) as any;
    INPUT_TARGET.value = selectedOption.innerHTML;
    this.changeEvent.emit({
      value: selectedOption.value,
      text: selectedOption.innerHTML,
    });
  }

  public ngFocusIn(event: any) {
    const parentElement = event.currentTarget.parentElement;
    parentElement.classList.add('focus-select');

    this.controlTarget.markAsTouched();
  }
  public ngBlur(event: any) {
    const parentElement = event.currentTarget.parentElement;
    parentElement.classList.remove('focus-select');

  }

}
