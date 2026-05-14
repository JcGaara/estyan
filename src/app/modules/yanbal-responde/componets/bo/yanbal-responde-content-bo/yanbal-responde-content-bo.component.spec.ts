import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YanbalRespondeContentBoComponent } from './yanbal-responde-content-bo.component';

describe('YanbalRespondeContentBoComponent', () => {
  let component: YanbalRespondeContentBoComponent;
  let fixture: ComponentFixture<YanbalRespondeContentBoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ YanbalRespondeContentBoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(YanbalRespondeContentBoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
