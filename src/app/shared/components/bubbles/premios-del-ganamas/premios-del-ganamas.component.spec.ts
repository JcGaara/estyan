import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PremiosDelGanamasComponent } from './premios-del-ganamas.component';

describe('PremiosDelGanamasComponent', () => {
  let component: PremiosDelGanamasComponent;
  let fixture: ComponentFixture<PremiosDelGanamasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PremiosDelGanamasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PremiosDelGanamasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
