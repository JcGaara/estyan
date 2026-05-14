import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialesCampanhaComponent } from './materiales-campanha.component';

describe('MaterialesCampanhaComponent', () => {
  let component: MaterialesCampanhaComponent;
  let fixture: ComponentFixture<MaterialesCampanhaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MaterialesCampanhaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaterialesCampanhaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
