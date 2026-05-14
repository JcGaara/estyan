import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YanbalRespondeContentCoComponent } from './yanbal-responde-content-co.component';

describe('YanbalRespondeContentCoComponent', () => {
  let component: YanbalRespondeContentCoComponent;
  let fixture: ComponentFixture<YanbalRespondeContentCoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ YanbalRespondeContentCoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(YanbalRespondeContentCoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
