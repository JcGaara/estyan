import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginAzureB2cIdComponent } from './login-azure-b2c-id.component';

describe('LoginAzureB2cIdComponent', () => {
  let component: LoginAzureB2cIdComponent;
  let fixture: ComponentFixture<LoginAzureB2cIdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoginAzureB2cIdComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginAzureB2cIdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
