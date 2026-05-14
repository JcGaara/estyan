import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { TycComponent } from './tyc.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('TycComponent', () => {
  let component: TycComponent;
  let fixture: ComponentFixture<TycComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    declarations: [TycComponent],
    imports: [],
    providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
})
    .compileComponents();

    fixture = TestBed.createComponent(TycComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
