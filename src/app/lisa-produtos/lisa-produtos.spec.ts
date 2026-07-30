import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LisaProdutos } from './lisa-produtos';

describe('LisaProdutos', () => {
  let component: LisaProdutos;
  let fixture: ComponentFixture<LisaProdutos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LisaProdutos],
    }).compileComponents();

    fixture = TestBed.createComponent(LisaProdutos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
