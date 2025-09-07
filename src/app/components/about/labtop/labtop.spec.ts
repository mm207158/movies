import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Labtop } from './labtop';

describe('Labtop', () => {
  let component: Labtop;
  let fixture: ComponentFixture<Labtop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Labtop]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Labtop);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
