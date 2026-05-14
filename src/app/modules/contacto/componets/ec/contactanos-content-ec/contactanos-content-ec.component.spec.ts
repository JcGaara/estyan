import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactanosContentEcComponent } from './contactanos-content-ec.component';

describe('ContactanosContentEcComponent', () => {
  let component: ContactanosContentEcComponent;
  let fixture: ComponentFixture<ContactanosContentEcComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContactanosContentEcComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactanosContentEcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
