import { TestBed } from '@angular/core/testing';

import { HtmlExportService } from './html-export.service';

describe('HtmlExportService', () => {
  let service: HtmlExportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HtmlExportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
