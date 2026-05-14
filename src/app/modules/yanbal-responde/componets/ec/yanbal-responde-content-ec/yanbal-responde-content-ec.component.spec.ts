import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YanbalRespondeContentEcComponent } from './yanbal-responde-content-ec.component';

describe('YanbalRespondeContentEcComponent', () => {
  let component: YanbalRespondeContentEcComponent;
  let fixture: ComponentFixture<YanbalRespondeContentEcComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ YanbalRespondeContentEcComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(YanbalRespondeContentEcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
