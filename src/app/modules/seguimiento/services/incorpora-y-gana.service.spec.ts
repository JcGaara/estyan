import { TestBed } from '@angular/core/testing';

import { IncorporaYGanaService } from './incorpora-y-gana.service';

describe('IncorporaYGanaService', () => {
  let service: IncorporaYGanaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IncorporaYGanaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
