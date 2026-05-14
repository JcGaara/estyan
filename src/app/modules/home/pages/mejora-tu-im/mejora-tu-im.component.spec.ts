import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MejoraTuImComponent } from './mejora-tu-im.component';

describe('MejoraTuImComponent', () => {
  let component: MejoraTuImComponent;
  let fixture: ComponentFixture<MejoraTuImComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MejoraTuImComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MejoraTuImComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
