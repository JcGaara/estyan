import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactanosContentGtComponent } from './contactanos-content-gt.component';

describe('ContactanosContentGtComponent', () => {
  let component: ContactanosContentGtComponent;
  let fixture: ComponentFixture<ContactanosContentGtComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContactanosContentGtComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactanosContentGtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
