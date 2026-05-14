import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
@Component({
    selector: 'app-select-place-v2',
    templateUrl: './select-place-v2.component.html',
    styleUrls: ['./select-place-v2.component.scss'],
    standalone: false
})

export class SelectPlacev2Component implements OnInit, AfterViewInit {

  @Input() id = "";
  @Input() labelHTML = ""
  @Input('model') model = [] as any;
  @Input() controlTarget: FormControl = new FormControl();
  @Input() required = true;

  @Input() isDropDownOpen = false;
  @Output() changeEvent = new EventEmitter<any>();
  @Output() onChange: EventEmitter<any> = new EventEmitter();
  @Output() ITEM_OPEN: EventEmitter<string> = new EventEmitter();
 
  IS_FIRST_LOAD = false;
  constructor() {
  }


  ngOnInit() {


  }

  ngMouseout(event: any) {

  }
  ngAfterViewInit(): void {

    if (this.controlTarget.value) { 
      const INPUT_TARGET = document.getElementById(`${this.id}_form`) as any;
      INPUT_TARGET.value = this.controlTarget.value
    }

    this.controlTarget.valueChanges.subscribe((item)=>{
    })
  }

  toggleDropdown(event: any) {
    this.IS_FIRST_LOAD = false;
    event.stopPropagation();    
    this.isDropDownOpen = !this.isDropDownOpen;    
    this.ITEM_OPEN.emit(this.id);
    this.controlTarget.updateValueAndValidity();
  }

  selectOption(evt: any, optionIndex: number, item: any) {
    this.model.forEach((opt: any, index: number) => {
      opt.isActive = optionIndex === index;
      if (opt.isActive) {
        this.isDropDownOpen = false;
        const INPUT_TARGET = document.getElementById(`${this.id}_form`) as any;
        INPUT_TARGET.value = item.text;
        this.controlTarget.setValue(item.value)
        this.changeEvent.emit({
          value: item.value,
          text: item.tex,
        });
      }
    });

  }

  onDocumentClick(ev: any) {

  }

  writeValue(value: any) {
  }

  propagateChange = (_: any) => { };

  registerOnChange(fn: any) { this.propagateChange = fn; }

  registerOnTouched() { }
}
