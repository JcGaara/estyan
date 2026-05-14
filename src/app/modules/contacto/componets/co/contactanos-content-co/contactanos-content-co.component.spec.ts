import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactanosContentCoComponent } from './contactanos-content-co.component';

describe('ContactanosContentCoComponent', () => {
  let component: ContactanosContentCoComponent;
  let fixture: ComponentFixture<ContactanosContentCoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContactanosContentCoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactanosContentCoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
