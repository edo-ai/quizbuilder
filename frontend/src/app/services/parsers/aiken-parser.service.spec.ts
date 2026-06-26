import { TestBed } from '@angular/core/testing';

import { AikenParserService } from './aiken-parser.service';

describe('AikenParserService', () => {
  let service: AikenParserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AikenParserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
