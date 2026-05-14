import { TestBed } from '@angular/core/testing';

import { GrupoPersonalService } from './grupo-personal.service';

describe('GrupoPersonalService', () => {
  let service: GrupoPersonalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GrupoPersonalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
