import { TestBed } from '@angular/core/testing';

import { FrasesGuardar } from './frases-guardar';

describe('FrasesGuardar', () => {
  let service: FrasesGuardar;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FrasesGuardar);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
