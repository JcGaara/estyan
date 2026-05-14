import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InactivasComponent } from '@components/cards/inactivas/inactivas.component';

describe('InactivasComponent', () => {
  let component: InactivasComponent;
  let fixture: ComponentFixture<InactivasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InactivasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InactivasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
