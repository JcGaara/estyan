import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalendarModalComponent } from './calendar-modal.component';

describe('CalendarModalComponent', () => {
  let component: CalendarModalComponent;
  let fixture: ComponentFixture<CalendarModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CalendarModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CalendarModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should parse date string correctly', () => {
    const dateString = '15/02/2025';
    const parsedDate = component.parseDateString(dateString);
    
    expect(parsedDate.getDate()).toBe(15);
    expect(parsedDate.getMonth()).toBe(1); // Febrero es mes 1 (0-indexed)
    expect(parsedDate.getFullYear()).toBe(2025);
  });

  it('should format date correctly', () => {
    const date = new Date(2025, 1, 15); // 15 de febrero de 2025
    const formattedDate = component.formatDate(date);
    
    expect(formattedDate).toBe('15/02/2025');
  });

  it('should detect today correctly', () => {
    const today = new Date();
    const isToday = component.isToday(today);
    
    expect(isToday).toBe(true);
  });

  it('should detect same date correctly', () => {
    const date1 = new Date(2025, 1, 15);
    const date2 = new Date(2025, 1, 15);
    const isSame = component.isSameDate(date1, date2);
    
    expect(isSame).toBe(true);
  });

  // it('should detect date in range correctly', () => {
  //   component.startDate = new Date(2025, 1, 1);
  //   component.endDate = new Date(2025, 1, 28);
    
  //   const dateInRange = new Date(2025, 1, 15);
  //   const dateOutOfRange = new Date(2025, 2, 1);
    
  //   expect(component.isInRange(dateInRange)).toBe(true);
  //   expect(component.isInRange(dateOutOfRange)).toBe(false);
  // });

  // it('should generate calendar correctly', () => {
  //   component.currentDate = new Date(2025, 1, 1); // Febrero 2025
  //   component.generateCalendar();
    
  //   expect(component.calendarDates.length).toBeGreaterThan(0);
  //   expect(component.calendarDates[0].length).toBe(7); // 7 días por semana
  // });

  // it('should emit date selected event', () => {
  //   spyOn(component.dateSelectedEvent, 'emit');
    
  //   const calendarDate = {
  //     date: new Date(2025, 1, 15),
  //     day: 15,
  //     month: 1,
  //     year: 2025,
  //     isCurrentMonth: true,
  //     isToday: false,
  //     isSelected: false,
  //     isInRange: false,
  //     isStartDate: false,
  //     isEndDate: false
  //   };
    
  //   component.selectDate(calendarDate);
    
  //   expect(component.dateSelectedEvent.emit).toHaveBeenCalledWith({
  //     date: '15/02/2025',
  //     formattedDate: '15/02/2025'
  //   });
  // });

  // it('should emit closed event', () => {
  //   spyOn(component.closedEvent, 'emit');
    
  //   component.ngClosedModal();
    
  //   expect(component.closedEvent.emit).toHaveBeenCalledWith({ closed: true });
  // });

  // it('should navigate to previous month', () => {
  //   const initialMonth = component.currentDate.getMonth();
  //   component.previousMonth();
    
  //   expect(component.currentDate.getMonth()).toBe(initialMonth === 0 ? 11 : initialMonth - 1);
  // });

  // it('should navigate to next month', () => {
  //   const initialMonth = component.currentDate.getMonth();
  //   component.nextMonth();
    
  //   expect(component.currentDate.getMonth()).toBe(initialMonth === 11 ? 0 : initialMonth + 1);
  // });

  // it('should get current month year string', () => {
  //   component.currentDate = new Date(2025, 1, 1); // Febrero 2025
  //   const monthYear = component.getCurrentMonthYear();
    
  //   expect(monthYear).toBe('Febrero 2025');
  // });

  // it('should parse config dates correctly', () => {
  //   const config: CalendarModalConfig = {
  //     startDate: '01/02/2025',
  //     endDate: '28/02/2025',
  //     debtDueDate: '19/02/2025',
  //     campaignEndDate: '22/02/2025'
  //   };
    
  //   component.config = config;
  //   component.parseDates();
    
  //   expect(component.startDate).toBeTruthy();
  //   expect(component.endDate).toBeTruthy();
  //   expect(component.debtDueDate).toBeTruthy();
  //   expect(component.campaignEndDate).toBeTruthy();
  // });
}); 