import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalRecomendanteComponent } from './modal-recomendante.component';

describe('ModalRecomendanteComponent', () => {
  let component: ModalRecomendanteComponent;
  let fixture: ComponentFixture<ModalRecomendanteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalRecomendanteComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalRecomendanteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
