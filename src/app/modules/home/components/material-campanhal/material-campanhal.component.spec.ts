import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialCampanhalComponent } from './material-campanhal.component';

describe('MaterialCampanhalComponent', () => {
  let component: MaterialCampanhalComponent;
  let fixture: ComponentFixture<MaterialCampanhalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MaterialCampanhalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaterialCampanhalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
}); 