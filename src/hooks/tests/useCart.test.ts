import { renderHook, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useCart } from '../useCart';

const mockProduct = {
  id: 1,
  name: 'Test Product - 1kg',
  price: 10.99,
  image: 'test.jpg'
};

describe('useCart', () => {
  it('should add product to cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(mockProduct, 2);
    });

    expect(result.current.cart).toHaveLength(1);
    expect(result.current.cart[0].product).toEqual(mockProduct);
    expect(result.current.cart[0].quantity).toBe(2);
  });

  it('should update quantity of existing product', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(mockProduct, 1);
    });

    act(() => {
      result.current.addToCart(mockProduct, 2);
    });

    expect(result.current.cart).toHaveLength(1);
    expect(result.current.cart[0].quantity).toBe(3);
  });
});