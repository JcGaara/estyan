import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncorporaYGanaBoletinComponent } from './incorpora-y-gana-boletin.component';

describe('IncorporaYGanaComponent', () => {
  let component: IncorporaYGanaBoletinComponent;
  let fixture: ComponentFixture<IncorporaYGanaBoletinComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IncorporaYGanaBoletinComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IncorporaYGanaBoletinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
