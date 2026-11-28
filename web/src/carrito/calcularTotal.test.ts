import { describe, expect, it } from 'vitest';
import { calcularTotal, type ItemCarrito } from './calcularTotal';

describe('calcularTotal', () => {
  it('devuelve 0 para un carrito vacío', () => {
    expect(calcularTotal([])).toBe(0);
  });

  it('aplica el descuento al producto', () => {
    const items: ItemCarrito[] = [
      { precio: 100, cantidad: 2, descuento: 0.15 },
    ];

    expect(calcularTotal(items)).toBe(170);
  });

  it('lanza un Error si alguna cantidad es negativa', () => {
    const items: ItemCarrito[] = [{ precio: 50, cantidad: -1 }];

    expect(() => calcularTotal(items)).toThrowError('Cantidad inválida');
  });

  it('redondea el total a dos decimales', () => {
    const items: ItemCarrito[] = [{ precio: 10.555, cantidad: 1 }];

    expect(calcularTotal(items)).toBe(10.56);
  });
});
