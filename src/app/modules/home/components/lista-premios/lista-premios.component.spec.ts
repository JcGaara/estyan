import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaPremiosComponent } from './lista-premios.component';

describe('ListaPremiosComponent', () => {
  let component: ListaPremiosComponent;
  let fixture: ComponentFixture<ListaPremiosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListaPremiosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaPremiosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
