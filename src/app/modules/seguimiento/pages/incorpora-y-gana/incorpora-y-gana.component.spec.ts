import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncorporaYGanaComponent } from './incorpora-y-gana.component';

describe('IncorporaYGanaComponent', () => {
  let component: IncorporaYGanaComponent;
  let fixture: ComponentFixture<IncorporaYGanaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IncorporaYGanaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IncorporaYGanaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
