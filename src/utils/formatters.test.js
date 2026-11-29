import { describe, expect, test } from 'vitest';
import { calcularNoches, formatearPrecioUSD } from './formatters';

describe('Utilidades de formato (formatters)', () => {
  test('formatea montos numéricos en dólares (USD) con formato es-CL', () => {
    expect(formatearPrecioUSD(1450)).toMatch(/US\$\s*1\.450/);
    expect(formatearPrecioUSD(0)).toMatch(/US\$\s*0/);
  });

  test('calcula correctamente la cantidad de noches entre dos fechas', () => {
    expect(calcularNoches('2026-12-11', '2026-12-20')).toBe(9);
    expect(calcularNoches('2026-12-04', '2026-12-10')).toBe(6);
  });

  test('retorna al menos 1 noche si la fecha de salida no es posterior a la de entrada', () => {
    expect(calcularNoches('2026-12-20', '2026-12-20')).toBe(1);
    expect(calcularNoches('2026-12-20', '2026-12-18')).toBe(1);
  });
});
