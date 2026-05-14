import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampanhaActualComponent } from './campanha-actual.component';

describe('CampanhaActualComponent', () => {
  let component: CampanhaActualComponent;
  let fixture: ComponentFixture<CampanhaActualComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CampanhaActualComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampanhaActualComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
