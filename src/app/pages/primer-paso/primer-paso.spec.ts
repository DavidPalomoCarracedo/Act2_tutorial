import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HolaMundo } from './primer-paso';

describe('HolaMundo', () => {
  let component: HolaMundo;
  let fixture: ComponentFixture<HolaMundo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HolaMundo],
    }).compileComponents();

    fixture = TestBed.createComponent(HolaMundo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
