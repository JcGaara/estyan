import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReactivarComponent } from './reactivar.component';

describe('ReactivarComponent', () => {
  let component: ReactivarComponent;
  let fixture: ComponentFixture<ReactivarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReactivarComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReactivarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
