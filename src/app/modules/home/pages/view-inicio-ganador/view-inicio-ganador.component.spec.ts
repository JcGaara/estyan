import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InicioGanadorComponent } from '@components/cards/inicio-ganador/inicio-ganador.component';

describe('InicioGanadorComponent', () => {
  let component: InicioGanadorComponent;
  let fixture: ComponentFixture<InicioGanadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InicioGanadorComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InicioGanadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
