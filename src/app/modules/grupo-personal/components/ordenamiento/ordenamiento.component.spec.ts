import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdenamientoComponent } from './ordenamiento.component';

describe('OrdenamientoComponent', () => {
  let component: OrdenamientoComponent;
  let fixture: ComponentFixture<OrdenamientoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrdenamientoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrdenamientoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
