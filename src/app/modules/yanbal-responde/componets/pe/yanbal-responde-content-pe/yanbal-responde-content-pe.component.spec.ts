import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YanbalRespondeContentPeComponent } from './yanbal-responde-content-pe.component';

describe('YanbalRespondeContentPeComponent', () => {
  let component: YanbalRespondeContentPeComponent;
  let fixture: ComponentFixture<YanbalRespondeContentPeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ YanbalRespondeContentPeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(YanbalRespondeContentPeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
