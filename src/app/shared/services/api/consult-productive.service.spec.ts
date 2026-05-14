import { TestBed } from '@angular/core/testing';

import { ConsultProductiveService } from './consult-productive.service';

describe('ConsultProductiveService', () => {
  let service: ConsultProductiveService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConsultProductiveService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
