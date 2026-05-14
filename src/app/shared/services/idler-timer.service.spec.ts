import { TestBed } from '@angular/core/testing';

import { IdlerTimerService } from './idler-timer.service';

describe('IdlerTimerService', () => {
  let service: IdlerTimerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IdlerTimerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
