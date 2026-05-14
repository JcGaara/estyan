import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactanosContentCorpComponent } from './contactanos-content-corp.component';

describe('ContactanosContentEcComponent', () => {
  let component: ContactanosContentCorpComponent;
  let fixture: ComponentFixture<ContactanosContentCorpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContactanosContentCorpComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactanosContentCorpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
