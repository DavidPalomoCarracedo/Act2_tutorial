import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AplicacionEjemplo } from './como-usarlo';

describe('AplicacionEjemplo', () => {
  let component: AplicacionEjemplo;
  let fixture: ComponentFixture<AplicacionEjemplo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AplicacionEjemplo],
    }).compileComponents();

    fixture = TestBed.createComponent(AplicacionEjemplo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
