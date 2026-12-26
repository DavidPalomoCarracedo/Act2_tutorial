import { ComponentFixture, TestBed } from '@angular/core/testing';
import { conclusion } from './conclusion';

describe('conclusion', () => {
  let component: conclusion;
  let fixture: ComponentFixture<conclusion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [conclusion],
    }).compileComponents();

    fixture = TestBed.createComponent(conclusion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
