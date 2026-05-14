import { TestBed } from '@angular/core/testing';

import { LayoutCampaingService } from './layout-campaing.service';

describe('LayoutCampaingService', () => {
  let service: LayoutCampaingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LayoutCampaingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
