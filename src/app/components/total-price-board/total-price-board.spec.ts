import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TotalPriceBoard } from './total-price-board';

describe('TotalPriceBoard', () => {
  let component: TotalPriceBoard;
  let fixture: ComponentFixture<TotalPriceBoard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TotalPriceBoard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TotalPriceBoard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
