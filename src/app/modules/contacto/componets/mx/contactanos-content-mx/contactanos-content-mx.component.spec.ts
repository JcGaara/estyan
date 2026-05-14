import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactanosContentMxComponent } from './contactanos-content-mx.component';

describe('ContactanosContentMxComponent', () => {
  let component: ContactanosContentMxComponent;
  let fixture: ComponentFixture<ContactanosContentMxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContactanosContentMxComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactanosContentMxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
