import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactanosContentPeComponent } from './contactanos-content-pe.component';

describe('ContactanosContentPeComponent', () => {
  let component: ContactanosContentPeComponent;
  let fixture: ComponentFixture<ContactanosContentPeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContactanosContentPeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactanosContentPeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
