import { TestBed } from '@angular/core/testing';

import { LastUpdateService } from './last-update.service';

describe('LastUpdateService', () => {
  let service: LastUpdateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LastUpdateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
