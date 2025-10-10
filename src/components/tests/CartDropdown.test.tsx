import { describe, it, expect, vi } from 'vitest';
import { CartDropdown } from '../CartDropdown';
import { render, screen, fireEvent } from '../../__tests__/test-utils';

const mockProduct = {
  id: 1,
  name: 'Apple - 1kg',
  price: 2.99,
  image: 'apple.jpg'
};

const mockCartItem = {
  product: mockProduct,
  quantity: 2
};

const mockUpdateQuantity = vi.fn();

describe('CartDropdown', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should show empty cart message', () => {
    render(
      <CartDropdown cart={[]} updateQuantity={mockUpdateQuantity} total={0} />
    );

    expect(screen.getByText('Your cart is empty!')).toBeInTheDocument();
  });

  it('should display cart items', () => {
    render(
      <CartDropdown 
        cart={[mockCartItem]} 
        updateQuantity={mockUpdateQuantity} 
        total={5.98} 
      />
    );

    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.getByText('1kg')).toBeInTheDocument();
    expect(screen.getByText('$2.99')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });
});