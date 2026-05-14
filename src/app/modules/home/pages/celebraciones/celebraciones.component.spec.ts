import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CelebracionesComponent } from './celebraciones.component';

describe('CelebracionesComponent', () => {
  let component: CelebracionesComponent;
  let fixture: ComponentFixture<CelebracionesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CelebracionesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CelebracionesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
