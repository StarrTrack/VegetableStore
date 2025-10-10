import { describe, it, expect, vi } from 'vitest';
import { ProductCard } from '../ProductCard';
import { render, screen, fireEvent } from '../../__tests__/test-utils'; 

const mockProduct = {
  id: 1,
  name: 'Apple - 1kg',
  price: 2.99,
  image: 'apple.jpg'
};

const mockAddToCart = vi.fn();
const mockUpdateQuantity = vi.fn();

describe('ProductCard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render product information correctly', () => {
    render(
      <ProductCard 
        product={mockProduct}
        addToCart={mockAddToCart}
        updateQuantity={mockUpdateQuantity}
      />
    );

    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.getByText('1kg')).toBeInTheDocument();
    expect(screen.getByText('$2.99')).toBeInTheDocument();
    expect(screen.getByAltText('Apple - 1kg')).toBeInTheDocument();
  });

  it('should call addToCart with correct parameters', () => {
    render(
      <ProductCard 
        product={mockProduct}
        addToCart={mockAddToCart}
        updateQuantity={mockUpdateQuantity}
      />
    );

    const addButton = screen.getByRole('button', { name: /add to cart/i });
    fireEvent.click(addButton);

    expect(mockAddToCart).toHaveBeenCalledWith(mockProduct, 1);
  });
});