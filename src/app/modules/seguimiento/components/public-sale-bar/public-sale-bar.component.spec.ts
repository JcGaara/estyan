import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicSaleBarComponent } from './public-sale-bar.component';

describe('PublicSaleBarComponent', () => {
  let component: PublicSaleBarComponent;
  let fixture: ComponentFixture<PublicSaleBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PublicSaleBarComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicSaleBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
