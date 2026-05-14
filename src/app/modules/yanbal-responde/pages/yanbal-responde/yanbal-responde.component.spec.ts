import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YanbalRespondeComponent } from './yanbal-responde.component';

describe('YanbalRespondeComponent', () => {
  let component: YanbalRespondeComponent;
  let fixture: ComponentFixture<YanbalRespondeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ YanbalRespondeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(YanbalRespondeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
