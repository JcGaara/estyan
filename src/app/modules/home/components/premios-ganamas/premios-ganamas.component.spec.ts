import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PremiosGanamasComponent } from './premios-ganamas.component';

describe('PremiosGanamasComponent', () => {
  let component: PremiosGanamasComponent;
  let fixture: ComponentFixture<PremiosGanamasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PremiosGanamasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PremiosGanamasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
