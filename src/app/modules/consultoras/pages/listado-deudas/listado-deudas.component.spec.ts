import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoDeudasComponent } from './listado-deudas.component';

describe('ListadoDeudasComponent', () => {
  let component: ListadoDeudasComponent;
  let fixture: ComponentFixture<ListadoDeudasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListadoDeudasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListadoDeudasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
