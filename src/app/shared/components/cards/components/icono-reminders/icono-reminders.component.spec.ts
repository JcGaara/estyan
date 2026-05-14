import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IconoRemindersComponent } from './icono-reminders.component';

describe('IconoRemindersComponent', () => {
  let component: IconoRemindersComponent;
  let fixture: ComponentFixture<IconoRemindersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IconoRemindersComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IconoRemindersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
