import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecomendanteEditComponent } from './recomendante-edit.component';

describe('RecomendanteEditComponent', () => {
  let component: RecomendanteEditComponent;
  let fixture: ComponentFixture<RecomendanteEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RecomendanteEditComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecomendanteEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
