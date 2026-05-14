import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InicioGanadorInformativoComponent } from './inicio-ganador-informativo.component';

describe('InicioGanadorInformativoComponent', () => {
  let component: InicioGanadorInformativoComponent;
  let fixture: ComponentFixture<InicioGanadorInformativoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InicioGanadorInformativoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InicioGanadorInformativoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
