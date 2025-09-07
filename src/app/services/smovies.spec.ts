import { TestBed } from '@angular/core/testing';

import { Smovies } from './smovies';

describe('Smovies', () => {
  let service: Smovies;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Smovies);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
