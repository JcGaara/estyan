import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderDecisionComponent } from './order-decision.component';

describe('OrderDecisionComponent', () => {
  let component: OrderDecisionComponent;
  let fixture: ComponentFixture<OrderDecisionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrderDecisionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderDecisionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
