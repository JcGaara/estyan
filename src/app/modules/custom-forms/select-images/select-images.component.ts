import { Component, EventEmitter, Input, OnInit, Output, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Options } from '../options';
import { TranslateService } from '@ngx-translate/core';

@Component({
    selector: 'app-select-images',
    templateUrl: './select-images.component.html',
    styleUrls: ['./select-images.component.scss'],
    host: {
        '(document:click)': 'onDocumentClick($event)'
    },
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => SelectImagesComponent),
            multi: true
        }
    ],
    standalone: false
})
export class SelectImagesComponent implements ControlValueAccessor, OnInit {
  constructor(public translate: TranslateService) { }


  @Output() onChange: EventEmitter<any> = new EventEmitter();

  public isDropDownOpen: boolean = false;

  public optionSelected: any = { value: '', text: '', flag: '' }

  @Input('options') options: Options[] = [
    { value: "ec", text: 'Ecuador', flag: 'ecuador', codePrefix: "30" }

  ];
  @Input() _value = ''; // notice the '_'

  get value() {
    return this._value;
  }

  set value(val) {
    this._value = val;
    this.propagateChange(this._value);

  }


  ngOnInit() {
    this.options.forEach((opt) => {
      opt.isActive = false;

      if (this.value == opt.value) {
        opt.isActive = true;
        this.optionSelected = opt;
        console.log(opt)
        this.onChange.emit(opt);
      }
    });
    /*/*
        if(this.options.length==1){
       
          this.options[0].isActive=true;
          this.value = this.options[0].value;
           this.optionSelected=this.options[0];
           
        }*/

  }

  toggleDropdown(event: any) {
    event.stopPropagation();
    this.isDropDownOpen = !this.isDropDownOpen;
  }

  selectOption(evt: any, optionIndex: number) {
    this.options.forEach((opt: any, index: number) => {
      opt.isActive = optionIndex === index;
      if (opt.isActive) {
        this.value = opt.value;
        this.optionSelected = opt;
        this.isDropDownOpen = false;

        this.onChange.emit(opt);

      }
    });

  }

  onDocumentClick(ev: any) {

    if (this.isDropDownOpen) {

      this.isDropDownOpen = false;
    }
  }

  writeValue(value: any) {
    if (value !== undefined) {
      this.value = value;
    }
  }

  propagateChange = (_: any) => { };

  registerOnChange(fn: any) {
    this.propagateChange = fn;
  }

  registerOnTouched() { }
}


