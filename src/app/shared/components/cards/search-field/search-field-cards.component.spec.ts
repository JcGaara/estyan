import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchFieldCardsComponent } from './search-field-cards.component';

describe('SearchFieldCardsComponent', () => {
  let component: SearchFieldCardsComponent;
  let fixture: ComponentFixture<SearchFieldCardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchFieldCardsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchFieldCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
