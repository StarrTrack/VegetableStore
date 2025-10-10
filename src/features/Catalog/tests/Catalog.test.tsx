import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Catalog } from '../Catalog';
import { fetchProducts } from '../../../api/products';
import { useCart } from '../../../hooks/useCart';
import { MantineProvider } from '@mantine/core'; 

const mockProducts = [
  {
    id: 1,
    name: 'Apple - 1kg',
    price: 2.99,
    image: 'apple.jpg',
    category: 'fruits'
  }
];

const mockUseCart = {
  cart: [],
  addToCart: vi.fn(),
  updateQuantity: vi.fn(),
  isCartOpen: false,
  setIsCartOpen: vi.fn(),
};

vi.mock('../../../api/products');
vi.mock('../../../hooks/useCart');


vi.mock('../../../components/Header', () => ({
  Header: () => <div>Header Mock</div>
}));

describe('Catalog', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useCart).mockReturnValue(mockUseCart);
  });

  it('should display products after successful load', async () => {
    vi.mocked(fetchProducts).mockResolvedValue(mockProducts);

    render(
      <MantineProvider>
        <Catalog />
      </MantineProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Catalog')).toBeInTheDocument();
    });
  });
});