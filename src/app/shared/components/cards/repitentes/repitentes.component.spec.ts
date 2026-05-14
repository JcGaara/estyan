import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RepitentesComponent } from './repitentes.component';

describe('RepitentesComponent', () => {
  let component: RepitentesComponent;
  let fixture: ComponentFixture<RepitentesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RepitentesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RepitentesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
