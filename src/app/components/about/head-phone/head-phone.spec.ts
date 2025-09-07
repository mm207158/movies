import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeadPhone } from './head-phone';

describe('HeadPhone', () => {
  let component: HeadPhone;
  let fixture: ComponentFixture<HeadPhone>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeadPhone]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeadPhone);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
