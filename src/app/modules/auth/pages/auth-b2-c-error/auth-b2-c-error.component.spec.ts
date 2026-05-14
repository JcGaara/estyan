import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthB2CErrorComponent } from './auth-b2-c-error.component';

describe('AuthB2CErrorComponent', () => {
  let component: AuthB2CErrorComponent;
  let fixture: ComponentFixture<AuthB2CErrorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AuthB2CErrorComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuthB2CErrorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
