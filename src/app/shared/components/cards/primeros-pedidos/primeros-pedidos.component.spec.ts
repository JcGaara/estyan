import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimerosPedidosComponent } from './primeros-pedidos.component';

describe('PrimerosPedidosComponent', () => {
  let component: PrimerosPedidosComponent;
  let fixture: ComponentFixture<PrimerosPedidosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrimerosPedidosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrimerosPedidosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
