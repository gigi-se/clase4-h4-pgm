import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscadorPalabras } from './buscador-palabras';

describe('BuscadorPalabras', () => {
  let component: BuscadorPalabras;
  let fixture: ComponentFixture<BuscadorPalabras>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscadorPalabras]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuscadorPalabras);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
