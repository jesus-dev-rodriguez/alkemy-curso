import { describe, it, expect } from 'vitest';
import { calcularTotal, ItemCarrito } from './calcularTotal';

describe('calcularTotal', () => {
  it('debe devolver 0 cuando el carrito está vacío', () => {
    const items: ItemCarrito[] = [];
    const total = calcularTotal(items);

    expect(total).toBe(0);
  });

  it('debe calcular correctamente el total para un producto con descuento', () => {
    const items: ItemCarrito[] = [
      {
        precio: 100,
        cantidad: 2,
        descuento: 0.15, // 15% de descuento: 100 * 2 * 0.85 = 170
      },
    ];
    const total = calcularTotal(items);

    expect(total).toBe(170);
  });

  it('debe lanzar un Error con "Cantidad inválida" si alguna cantidad es negativa', () => {
    const items: ItemCarrito[] = [
      {
        precio: 50,
        cantidad: -1,
      },
    ];

    expect(() => calcularTotal(items)).toThrowError('Cantidad inválida');
  });

  it('debe redondear el total a 2 decimales correctamente', () => {
    const items: ItemCarrito[] = [
      {
        precio: 10.555,
        cantidad: 1,
        descuento: 0.1, // 10.555 * 0.9 = 9.4995 -> 9.5
      },
      {
        precio: 3.33,
        cantidad: 2, // 6.66
      },
    ];
    // 9.4995 + 6.66 = 16.1595 -> redondeado a 2 decimales: 16.16
    const total = calcularTotal(items);

    expect(total).toBe(16.16);
  });
});
