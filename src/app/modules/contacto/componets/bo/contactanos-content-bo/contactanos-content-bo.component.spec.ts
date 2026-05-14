import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactanosContentBoComponent } from './contactanos-content-bo.component';

describe('ContactanosContentBoComponent', () => {
  let component: ContactanosContentBoComponent;
  let fixture: ComponentFixture<ContactanosContentBoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContactanosContentBoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactanosContentBoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
