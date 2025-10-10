import { describe, it, expect, vi } from 'vitest';
import { Header } from '../Header';
import { render, screen } from '../../__tests__/test-utils';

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

describe('Header', () => {
  it('should display store name', () => {
    render(
      <Header 
        cart={[mockCartItem]}
        updateQuantity={mockUpdateQuantity}
        cartItemCount={2}
        cartTotalPrice={5.98}
      />
    );
    expect(screen.getByText('Vegetable')).toBeInTheDocument();
  });

  it('should display cart button with item count and total', () => {
    render(
      <Header 
        cart={[mockCartItem]}
        updateQuantity={mockUpdateQuantity}
        cartItemCount={2}
        cartTotalPrice={5.98}
      />
    );
    
    expect(screen.getByText('Cart 2 - $ 5.98')).toBeInTheDocument();
  });
});